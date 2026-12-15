// The 3D view: renderer, camera, lights, the frame loop and ray picking.
import * as THREE from 'three';
import type { Bounds } from '../model/catalog';
import type { BodyModel } from './body-model';

export interface PickResult {
  partIndex: number;
  point: THREE.Vector3;
  distance: number;
  /** A corner of the triangle that was hit, as a number of the part's points; null if unknown. */
  vertex: number | null;
}

const NEAR_MIN = 0.0005; // half a millimetre: close enough for the ear canal
const NEAR_MAX = 0.1;
const FAR = 40;

export class Viewer {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(45, 1, 0.01, FAR);
  /** Called every frame with the seconds since the last one; return true to draw. */
  onFrame: (dt: number) => boolean = () => false;

  private readonly renderer: THREE.WebGLRenderer;
  private readonly raycaster = new THREE.Raycaster();
  private readonly bodyBox: THREE.Box3;
  private needsRender = true;
  private lastTime = 0;
  private frames = 0;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly model: BodyModel,
    bounds: Bounds,
  ) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(new THREE.Color('#15181d'));
    this.bodyBox = new THREE.Box3(new THREE.Vector3(...bounds.min), new THREE.Vector3(...bounds.max));

    // Light comes from the sky and from a lamp on the camera, so that the
    // inside of a cavity is lit wherever the camera goes.
    this.scene.add(new THREE.HemisphereLight('#ffffff', '#6b6258', 1.5));
    const headlamp = new THREE.DirectionalLight('#ffffff', 2.2);
    headlamp.position.set(0.3, 0.4, 1);
    this.camera.add(headlamp);
    this.camera.add(headlamp.target);
    headlamp.target.position.set(0, 0, -1);
    this.scene.add(this.camera);
    this.scene.add(model.root);

    new ResizeObserver(() => this.resize()).observe(canvas);
    this.resize();
    this.renderer.setAnimationLoop((time) => this.frame(time));
  }

  private floor: THREE.Mesh | null = null;

  /**
   * Shows or hides a floor under the body: a thin slab at height 0, long in
   * the direction of walking. It is drawn only; nothing can be picked on it.
   */
  setFloor(on: boolean): void {
    if (on && !this.floor) {
      this.floor = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.006, 1.7), new THREE.MeshBasicMaterial({ color: '#5d6672', transparent: true, opacity: 0.55, depthWrite: false }));
      this.floor.position.set(0, -0.003, 0.05);
      this.floor.name = 'floor';
      this.scene.add(this.floor);
    }
    if (this.floor) this.floor.visible = on;
    this.needsRender = true;
  }

  /** Lifts or lowers the whole body by so much, in metres, as one piece. The view does not follow. */
  setBodyLift(metres: number): void {
    if (this.model.root.position.y === metres) return;
    this.model.root.position.y = metres;
    this.needsRender = true;
  }

  /** Asks for a new frame. */
  invalidate(): void {
    this.needsRender = true;
  }

  /** Frames drawn so far: a cheap sign of life for checks. */
  frameCount(): number {
    return this.frames;
  }

  /** The nearest clickable part under a screen position. */
  pick(clientX: number, clientY: number): PickResult | null {
    const ray = this.rayAt(clientX, clientY);
    const solid = this.cast(ray, this.model.pickable());
    if (solid || !this.model.passesThrough()) return solid;
    // See-through mode, or a process: a click that misses what is solid selects the
    // see-through part under the cursor.
    return this.cast(ray, this.model.visibleMeshes());
  }

  /** The nearest visible surface under a screen position, for navigation. */
  surfaceAt(clientX: number, clientY: number): THREE.Vector3 | null {
    return this.cast(this.rayAt(clientX, clientY), this.model.visibleMeshes())?.point ?? null;
  }

  /** The distance to the nearest visible surface straight ahead. */
  distanceAhead(): number | null {
    this.camera.updateMatrixWorld();
    this.raycaster.setFromCamera(new THREE.Vector2(0, 0), this.camera);
    return this.cast(this.raycaster, this.model.visibleMeshes())?.distance ?? null;
  }

  private rayAt(clientX: number, clientY: number): THREE.Raycaster {
    const rect = this.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1,
    );
    // The camera may have moved since the last drawn frame.
    this.camera.updateMatrixWorld();
    this.raycaster.setFromCamera(ndc, this.camera);
    return this.raycaster;
  }

  private cast(raycaster: THREE.Raycaster, meshes: THREE.Mesh[]): PickResult | null {
    raycaster.near = this.camera.near;
    raycaster.far = this.camera.far;
    const hit = raycaster.intersectObjects(meshes, false)[0];
    if (!hit) return null;
    return { partIndex: hit.object.userData.partIndex as number, point: hit.point, distance: hit.distance, vertex: hit.face?.a ?? null };
  }

  private resize(): void {
    const width = Math.max(1, this.canvas.clientWidth);
    const height = Math.max(1, this.canvas.clientHeight);
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.needsRender = true;
  }

  private frame(time: number): void {
    const dt = Math.min(0.1, (time - this.lastTime) / 1000);
    this.lastTime = time;
    if (this.onFrame(dt)) this.needsRender = true;
    if (!this.needsRender) return;
    this.needsRender = false;
    // Outside the body the near plane moves out, which keeps depth precise.
    // Inside it comes in to half a millimetre.
    const outside = this.bodyBox.distanceToPoint(this.camera.position);
    const near = THREE.MathUtils.clamp(outside * 0.3, NEAR_MIN, NEAR_MAX);
    if (near !== this.camera.near) {
      this.camera.near = near;
      this.camera.updateProjectionMatrix();
    }
    this.renderer.render(this.scene, this.camera);
    this.frames++;
  }
}

export function webglAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}
