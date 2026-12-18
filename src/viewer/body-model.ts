// The body in the scene: loads layer files on demand and owns everything
// about how parts look: visibility, opacity, selection and hover highlight.
import * as THREE from 'three';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import type { Mark } from '../content/movements';
import type { Catalog } from '../model/catalog';
import { alongColumn, type ColumnStep, type Shares } from '../model/movement';
import { columnUniforms, drawsColumn, LEVEL_ATTRIBUTE, setColumn as putColumn } from './column-card';
import { drawnInFront, drawnWithinSkin, marksItsPixels } from './skin-depth';

export type LayerStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface LayerState {
  id: string;
  status: LayerStatus;
  visible: boolean;
  opacity: number;
  /** 0 to 1 while loading. */
  progress: number;
  error: string | null;
}

/** Parts in a layer at or below this opacity let clicks pass through. */
export const PICK_THROUGH_OPACITY = 0.5;
const GHOST_OPACITY = 0.1;
const SELECTED_EMISSIVE = new THREE.Color('#2f7fd6');
const HOVER_EMISSIVE = new THREE.Color('#4a4a4a');

/** Groups whose parts are hard: in the Move mode they turn as a whole and stay solid. */
export const HARD_GROUPS: ReadonlySet<string> = new Set(['bone', 'tooth', 'cartilage']);

/**
 * How the Move mode shows the role of a part. None is told from another
 * by red against green: light yellow, dark blue, white, dark grey, light
 * purple. No two that are shown together have the same brightness: a
 * movement's eight colours stand ten
 * steps of lightness apart (CIE L* 100, 90, 80, 70, 60, 50, 40, 30 in the
 * order tight, tightens, works, differs, helps, slackens, gives way, slack),
 * so each is told from the others without its hue. The light in the view
 * and the glow change what reaches the eye; the order stays.
 * A helper is a duller, darker yellow than a muscle that works, and does
 * not glow.
 */
export const MARK_COLORS: Record<Mark, { color: string; glow: number }> = {
  works: { color: '#f9bd19', glow: 0.45 },
  helps: { color: '#ae8c3c', glow: 0 },
  'gives way': { color: '#2f52d2', glow: 0 },
  tight: { color: '#ffffff', glow: 0.7 },
  tightens: { color: '#dee3ea', glow: 0.15 },
  slack: { color: '#464650', glow: 0 },
  slackens: { color: '#767681', glow: 0 },
  differs: { color: '#c39aea', glow: 0.15 },
  // A process's two marks of its own, a blue and a red-orange. A process shows them with "works" and "differs" and
  // never with a movement's other marks: among those four each step of brightness is kept, 80, 70, 60 and 50.
  // They lie near a process's own colours below, so a rule of the form lets a file have marks or colours, not both.
  'takes up': { color: '#1f9ad6', glow: 0.3 },
  'gives out': { color: '#cf4c0b', glow: 0.35 },
};
const DIM_OPACITY = 0.1;
/** Fainter than see-through: what takes no part in a process whose file asks for it, so that what takes part stands out. By the builder's eye. */
const FAINT_OPACITY = 0.04;

/**
 * The colours that a process may give to parts for as long as it is chosen, by the names its file uses. The blue
 * and the red of the blood are a convention of drawing.
 */
export const PROCESS_COLOURS = { blue: '#3f7be0', red: '#d93a34' } as const;
export type ProcessColourName = keyof typeof PROCESS_COLOURS;

/** How a process is drawn beyond its marks. */
export interface ProcessLook {
  /** The parts that take part and are drawn see-through. */
  seeThrough: ReadonlySet<number>;
  /** Whether every part that takes no part is drawn fainter than see-through. */
  faint: boolean;
  /** The parts that are drawn in a colour of the process's own, solid or see-through as they are. */
  colours: ReadonlyMap<number, ProcessColourName>;
}

/** A part's points in the model's space, to be bent in place. */
export interface PoseBuffers {
  /** The points in the rest position: x y z each. */
  rest: Float32Array;
  restNormals: Float32Array | null;
  /** The drawn points; write the bent ones here. */
  positions: Float32Array;
  normals: Float32Array | null;
  /** The corners of the part's triangles, three numbers of points each; null for a part that is drawn without them. For a change that needs the part's surface. */
  triangles?: ArrayLike<number> | null;
  /** Call after writing. */
  changed(): void;
}

/** A part that the spine carries while the graphics card makes the spine's bend. */
interface Carried {
  levels: Shares;
  /** The lowest and the highest level of its points. */
  lo: number;
  hi: number;
  /** The sphere round its points as the main processor leaves them: bent by the limbs, not by the spine. */
  limb: THREE.Sphere;
  /** Its points with the spine's bend, worked out when something asks for them, and the bend they were worked out for. */
  drawn: Float32Array | null;
  drawnFor: number;
}

interface GroupMaterials {
  layer: string;
  /** Nearly see-through: what is not marked while the Move mode marks parts. */
  dim: THREE.MeshStandardMaterial;
  /** Fainter still: what takes no part in a process that asks for it. */
  faint: THREE.MeshStandardMaterial;
  base: THREE.MeshStandardMaterial;
  selected: THREE.MeshStandardMaterial;
  hovered: THREE.MeshStandardMaterial;
}

export class BodyModel {
  /** The scene node that holds every layer. */
  readonly root = new THREE.Group();
  /** Called after any change that needs a new frame or a UI refresh. */
  onChange: () => void = () => {};

  private readonly layerStates = new Map<string, LayerState>();
  private readonly layerNodes = new Map<string, THREE.Group>();
  private readonly loading = new Map<string, Promise<void>>();
  private readonly groupVisible = new Map<string, boolean>();
  private readonly materials = new Map<string, GroupMaterials>();
  private readonly meshes: (THREE.Mesh | undefined)[];
  private readonly hidden = new Set<number>();
  private isolated: Set<number> | null = null;
  private selected = new Set<number>();
  private hovered: number | null = null;
  private ghost = false;
  private marks: Map<number, Mark> | null = null;
  /** While a process is chosen: the parts that it draws solid. Every other part is drawn see-through then, the hard ones too. */
  private solid: ReadonlySet<number> | null = null;
  private look: ProcessLook | null = null;
  private readonly colourMaterials = new Map<string, THREE.MeshStandardMaterial>();
  private readonly markMaterials = new Map<Mark, THREE.MeshStandardMaterial>();
  /**
   * The see-through materials that never change, the dimmed and the faint ones, each as two: its back faces and its
   * front faces. A part drawn with them is drawn as three.js draws a see-through part that shows both faces, first
   * the back and then the front, but three.js then rebuilds the one material twice for each part in every picture;
   * with 2,500 dimmed parts that took 40 ms of each picture.
   */
  private readonly twoSided = new Map<THREE.Material, THREE.Material[]>();
  private readonly poses = new Map<number, PoseBuffers>();
  private readonly loader: GLTFLoader;
  /** The spine's bend as the graphics card has it: one table for every material of the body (column-card.ts). */
  private readonly columnUniforms = columnUniforms();
  /** The bent column; null at rest. */
  private column: ColumnStep | null = null;
  /** Counts each change of a carried part's points or of the column: drawn points are worked out again after one. */
  private drawnCount = 0;
  private readonly carried = new Map<number, Carried>();
  /** Whether the skin is drawn solid, so that nothing else is drawn beyond its outline (skin-depth.ts). */
  private covers = false;
  /** While a movement or a process is chosen: the parts left out while the skin is off (src/content/free-nerves.ts). */
  private leftOut: ReadonlySet<number> | null = null;

  constructor(
    private readonly catalog: Catalog,
    private readonly dataUrl: string,
  ) {
    this.root.name = 'body';
    this.meshes = new Array<THREE.Mesh | undefined>(catalog.parts.length);
    this.loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    for (const layer of catalog.layers) {
      this.layerStates.set(layer.id, { id: layer.id, status: 'idle', visible: false, opacity: 1, progress: 0, error: null });
    }
    for (const [id, group] of Object.entries(catalog.index.groups)) {
      // A group that covers what lies under it starts switched off.
      this.groupVisible.set(id, !group.hiddenAtFirst);
      const base = new THREE.MeshStandardMaterial({
        name: id,
        color: new THREE.Color(group.color),
        roughness: 0.62,
        metalness: 0,
        side: THREE.DoubleSide,
      });
      const selected = base.clone();
      selected.name = `${id}:selected`;
      selected.emissive = SELECTED_EMISSIVE.clone();
      selected.emissiveIntensity = 0.55;
      selected.color.lerp(new THREE.Color('#9cc8ff'), 0.45);
      const hovered = base.clone();
      hovered.name = `${id}:hovered`;
      hovered.emissive = HOVER_EMISSIVE.clone();
      hovered.emissiveIntensity = 0.5;
      const dim = base.clone();
      dim.name = `${id}:dim`;
      dim.transparent = true;
      dim.opacity = DIM_OPACITY;
      dim.depthWrite = false;
      const faint = dim.clone();
      faint.name = `${id}:faint`;
      faint.opacity = FAINT_OPACITY;
      for (const material of [dim, faint]) this.twoSided.set(material, backAndFront(material));
      this.materials.set(id, { layer: group.layer, dim, faint, base, selected, hovered });
    }
    for (const [mark, look] of Object.entries(MARK_COLORS) as [Mark, { color: string; glow: number }][]) {
      const material = new THREE.MeshStandardMaterial({ name: `mark:${mark}`, color: new THREE.Color(look.color), roughness: 0.55, metalness: 0, side: THREE.DoubleSide });
      material.emissive = new THREE.Color(look.color);
      material.emissiveIntensity = look.glow;
      this.markMaterials.set(mark, material);
    }
  }

  // ---- layers --------------------------------------------------------------

  layerState(id: string): LayerState {
    const state = this.layerStates.get(id);
    if (!state) throw new Error(`Unknown layer "${id}".`);
    return state;
  }

  layerStatesList(): LayerState[] {
    return this.catalog.layers.map((l) => this.layerState(l.id));
  }

  /** Shows or hides a layer. Showing loads its file the first time. */
  setLayerVisible(id: string, visible: boolean): Promise<void> {
    const state = this.layerState(id);
    state.visible = visible;
    this.applyVisibility();
    this.onChange();
    return visible ? this.loadLayer(id) : Promise.resolve();
  }

  setLayerOpacity(id: string, opacity: number): void {
    this.layerState(id).opacity = Math.min(1, Math.max(0.05, opacity));
    this.applyMaterials();
    this.onChange();
  }

  isGroupVisible(group: string): boolean {
    return this.groupVisible.get(group) ?? true;
  }

  setGroupVisible(group: string, visible: boolean): void {
    this.groupVisible.set(group, visible);
    this.applyVisibility();
    this.onChange();
  }

  /** Loads a layer's files. Safe to call again: retries after an error. */
  loadLayer(id: string): Promise<void> {
    const state = this.layerState(id);
    if (state.status === 'ready') return Promise.resolve();
    const running = this.loading.get(id);
    if (running) return running;
    const info = this.catalog.layers.find((l) => l.id === id)!;
    state.status = 'loading';
    state.progress = 0;
    state.error = null;
    this.onChange();
    const totalBytes = info.files.reduce((n, f) => n + f.bytes, 0);
    const loaded = info.files.map(() => 0);
    // Progress of this attempt only: once it has failed or finished, files
    // that are still arriving must not write into the state of a retry.
    let current = true;
    const promise = Promise.all(
      info.files.map((file, i) =>
        this.loader.loadAsync(`${this.dataUrl}${file.file}?v=${this.catalog.index.revision}`, (event) => {
          if (!current) return;
          loaded[i] = Math.min(event.loaded, file.bytes);
          state.progress = Math.min(0.99, loaded.reduce((n, b) => n + b, 0) / totalBytes);
          this.onChange();
        }),
      ),
    )
      .then((gltfs) => {
        this.adoptLayer(id, gltfs.map((gltf) => gltf.scene));
        state.status = 'ready';
        state.progress = 1;
        this.applyVisibility();
      })
      .catch((error: unknown) => {
        state.status = 'error';
        state.error = error instanceof Error ? error.message : 'A file of the layer could not be loaded.';
      })
      .finally(() => {
        current = false;
        this.loading.delete(id);
        this.onChange();
      });
    this.loading.set(id, promise);
    return promise;
  }

  private adoptLayer(id: string, scenes: THREE.Group[]): void {
    const node = new THREE.Group();
    node.name = `layer:${id}`;
    for (const scene of scenes) {
      const found: THREE.Mesh[] = [];
      scene.traverse((object) => {
        if ((object as THREE.Mesh).isMesh) found.push(object as THREE.Mesh);
      });
      scene.updateMatrixWorld(true);
      for (const mesh of found) {
        const selection = this.catalog.find(mesh.name);
        if (!selection || selection.type !== 'part') {
          console.warn(`The layer file of "${id}" holds a mesh that the index does not know: ${mesh.name}`);
          continue;
        }
        const part = this.catalog.parts[selection.index]!;
        // Keep the world transform: the files store quantized positions and
        // put the scale and offset on the node.
        mesh.matrix.copy(mesh.matrixWorld);
        mesh.matrixAutoUpdate = false;
        (mesh.material as THREE.Material).dispose();
        mesh.material = this.materials.get(part.group)!.base;
        mesh.userData.partIndex = selection.index;
        // The skin's layer is drawn in front of what lies just outside it, and a click there is on it (skin-depth.ts).
        if (id === 'skin') mesh.userData.skin = true;
        this.meshes[selection.index] = mesh;
        node.add(mesh);
      }
    }
    node.updateMatrixWorld(true);
    this.layerNodes.set(id, node);
    this.root.add(node);
    this.applyPartMaterials();
  }

  // ---- per-part state ------------------------------------------------------

  hideParts(parts: readonly number[]): void {
    for (const p of parts) this.hidden.add(p);
    this.applyVisibility();
    this.onChange();
  }

  /** Shows only these parts, in whatever layers are visible. */
  isolate(parts: readonly number[] | null): void {
    this.isolated = parts ? new Set(parts) : null;
    this.applyVisibility();
    this.onChange();
  }

  /** Makes parts visible again that "hide" or "isolate" had removed. */
  unhide(parts: readonly number[]): void {
    let changed = false;
    for (const p of parts) {
      if (this.hidden.delete(p)) changed = true;
      if (this.isolated && !this.isolated.has(p)) {
        this.isolated.add(p);
        changed = true;
      }
    }
    if (!changed) return;
    this.applyVisibility();
    this.onChange();
  }

  showAll(): void {
    this.hidden.clear();
    this.isolated = null;
    this.applyVisibility();
    this.onChange();
  }

  hiddenCount(): number {
    return this.hidden.size;
  }

  isIsolating(): boolean {
    return this.isolated !== null;
  }

  setSelected(parts: readonly number[]): void {
    this.selected = new Set(parts);
    // A selected part of a group that is switched off is shown while it is selected.
    this.applyVisibility();
    this.applyPartMaterials();
    this.onChange();
  }

  setHovered(part: number | null): void {
    if (part === this.hovered) return;
    this.hovered = part;
    this.applyPartMaterials();
    this.onChange();
  }

  /**
   * Marks parts by their role in a movement and dims everything else that
   * is soft; bones stay as they are. Null ends the marking.
   * A process names the parts that it draws `solid`: they keep their own colour, and every other part that is not
   * marked is dimmed, the bones too, whether or not anything is marked just now. So the look of the body does not
   * switch when a row begins or ends.
   */
  setMarks(marks: Map<number, Mark> | null, solid: ReadonlySet<number> | null = null, look: ProcessLook | null = null): void {
    this.marks = marks && marks.size > 0 ? marks : null;
    this.solid = solid;
    this.look = solid ? look : null;
    this.applyVisibility();
    this.applyPartMaterials();
    this.onChange();
  }

  /**
   * A part's points in the model's space, for bending. The files store
   * positions as small integers with scale and offset on the mesh; the first
   * call turns them into plain numbers once. Null while the part's layer is
   * not loaded.
   */
  /** The pose buffers of a part if it has been bent before; a part without them is at rest. */
  posed(index: number): PoseBuffers | undefined {
    return this.poses.get(index);
  }

  poseBuffers(index: number): PoseBuffers | null {
    const known = this.poses.get(index);
    if (known) return known;
    const mesh = this.meshes[index];
    if (!mesh) return null;
    const old = mesh.geometry;
    const position = old.getAttribute('position');
    const normal = old.getAttribute('normal');
    const count = position.count;
    const rest = new Float32Array(count * 3);
    const restNormals = normal ? new Float32Array(count * 3) : null;
    const v = new THREE.Vector3();
    const normalMatrix = new THREE.Matrix3().getNormalMatrix(mesh.matrix);
    for (let i = 0; i < count; i++) {
      v.fromBufferAttribute(position, i).applyMatrix4(mesh.matrix);
      rest[i * 3] = v.x;
      rest[i * 3 + 1] = v.y;
      rest[i * 3 + 2] = v.z;
      if (normal && restNormals) {
        v.fromBufferAttribute(normal, i).applyMatrix3(normalMatrix).normalize();
        restNormals[i * 3] = v.x;
        restNormals[i * 3 + 1] = v.y;
        restNormals[i * 3 + 2] = v.z;
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setIndex(old.index);
    for (const group of old.groups) geometry.addGroup(group.start, group.count, group.materialIndex);
    const positions = new THREE.BufferAttribute(rest.slice(), 3);
    positions.setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute('position', positions);
    let normals: THREE.BufferAttribute | null = null;
    if (restNormals) {
      normals = new THREE.BufferAttribute(restNormals.slice(), 3);
      normals.setUsage(THREE.DynamicDrawUsage);
      geometry.setAttribute('normal', normals);
    }
    geometry.computeBoundingSphere();
    mesh.geometry = geometry;
    old.dispose();
    mesh.matrix.identity();
    mesh.updateMatrixWorld(true);
    const buffers: PoseBuffers = {
      rest,
      restNormals,
      positions: positions.array as Float32Array,
      normals: normals ? (normals.array as Float32Array) : null,
      triangles: old.index ? old.index.array : null,
      changed: () => {
        positions.needsUpdate = true;
        if (normals) normals.needsUpdate = true;
        const carried = this.carried.get(index);
        if (carried) {
          boxSphere(positions.array as Float32Array, carried.limb);
          carried.drawn = null;
          this.drawnSphere(carried, geometry.boundingSphere!);
        } else boxSphere(positions.array as Float32Array, geometry.boundingSphere!);
        this.onChange();
      },
    };
    this.poses.set(index, buffers);
    return buffers;
  }

  // ---- the spine's bend on the graphics card ---------------------------------

  /**
   * Gives a part that the spine carries its level at each point, for the graphics card. Its points stay as the main
   * processor bends them, by the limbs alone; the card adds the spine's bend as it draws them. A click, the bounds
   * and the lengths ask for the drawn points, which are worked out then.
   */
  setColumnLevels(index: number, levels: Shares): void {
    const buffers = this.poseBuffers(index);
    const mesh = this.meshes[index];
    if (!buffers || !mesh) return;
    const count = buffers.rest.length / 3;
    const values = typeof levels === 'number' ? new Float32Array(count).fill(levels) : Float32Array.from(levels);
    let lo = Infinity;
    let hi = -Infinity;
    for (const v of values) {
      if (v < lo) lo = v;
      if (v > hi) hi = v;
    }
    const geometry = mesh.geometry;
    geometry.setAttribute(LEVEL_ATTRIBUTE, new THREE.BufferAttribute(values, 1));
    const carried: Carried = { levels, lo: count > 0 ? lo : 0, hi: count > 0 ? hi : 0, limb: new THREE.Sphere(), drawn: null, drawnFor: -1 };
    boxSphere(buffers.positions, carried.limb);
    this.carried.set(index, carried);
    this.drawnSphere(carried, geometry.boundingSphere ?? (geometry.boundingSphere = new THREE.Sphere()));
    const sphere = new THREE.Sphere();
    mesh.raycast = (raycaster, intersects) => {
      if (!this.column) return THREE.Mesh.prototype.raycast.call(mesh, raycaster, intersects);
      // The drawn sphere first, so that the points are worked out only for a part the ray may meet.
      sphere.copy(geometry.boundingSphere!).applyMatrix4(mesh.matrixWorld);
      if (!raycaster.ray.intersectsSphere(sphere)) return;
      const attribute = geometry.getAttribute('position') as THREE.BufferAttribute;
      const held = attribute.array;
      attribute.array = this.drawnPoints(index);
      try {
        THREE.Mesh.prototype.raycast.call(mesh, raycaster, intersects);
      } finally {
        attribute.array = held;
      }
    };
  }

  /** The spine's bend for the graphics card: the bent column, or null at rest. */
  setColumn(column: ColumnStep | null): void {
    this.column = column;
    this.drawnCount++;
    putColumn(this.columnUniforms, column);
    for (const [index, carried] of this.carried) {
      const geometry = this.meshes[index]?.geometry;
      if (geometry?.boundingSphere) this.drawnSphere(carried, geometry.boundingSphere);
    }
    this.onChange();
  }

  /** A part's points as they are drawn, with the spine's bend when the graphics card makes it. Its own points otherwise. Empty for a part that is not loaded. */
  drawnPoints(index: number): Float32Array {
    const buffers = this.poseBuffers(index);
    if (!buffers) return new Float32Array(0);
    const carried = this.carried.get(index);
    if (!carried || !this.column) return buffers.positions;
    if (!carried.drawn || carried.drawnFor !== this.drawnCount) {
      carried.drawn = Float32Array.from(buffers.positions);
      alongColumn(carried.drawn, undefined, this.column, carried.levels);
      carried.drawnFor = this.drawnCount;
    }
    return carried.drawn;
  }

  /**
   * A sphere that holds a carried part's drawn points, without working them out. Each point is placed by a blend of
   * the two stops of the table on either side of its level; a blend of turns moves no point further from the
   * sphere's middle than the turns do. So the middle is placed by the part's middle level, and the radius grows by
   * the furthest that any stop between the part's lowest and highest level puts the middle from there.
   */
  private drawnSphere(carried: Carried, out: THREE.Sphere): void {
    const column = this.column;
    if (!column || carried.limb.isEmpty()) {
      out.copy(carried.limb);
      return;
    }
    const { table, steps } = column;
    const stops = table.length / 12 - 1;
    const c = carried.limb.center;
    const place = (stop: number, t: number, into: THREE.Vector3) => {
      const a = stop * 12;
      const m = (n: number) => table[a + n]! + (table[a + 12 + n]! - table[a + n]!) * t;
      into.set(m(0) * c.x + m(1) * c.y + m(2) * c.z + m(3), m(4) * c.x + m(5) * c.y + m(6) * c.z + m(7), m(8) * c.x + m(9) * c.y + m(10) * c.z + m(11));
    };
    const at = (level: number, into: THREE.Vector3) => {
      const f = Math.min(stops, Math.max(0, level * steps));
      const stop = Math.min(stops - 1, Math.floor(f));
      place(stop, f - stop, into);
    };
    const middle = new THREE.Vector3();
    at((carried.lo + carried.hi) / 2, middle);
    let reach = 0;
    const p = new THREE.Vector3();
    for (const level of [carried.lo, carried.hi]) {
      at(level, p);
      reach = Math.max(reach, p.distanceTo(middle));
    }
    const first = Math.max(0, Math.min(stops, Math.ceil(carried.lo * steps)));
    const last = Math.max(0, Math.min(stops, Math.floor(carried.hi * steps)));
    for (let stop = first; stop <= last; stop++) {
      place(Math.min(stops - 1, stop), stop === stops ? 1 : 0, p);
      reach = Math.max(reach, p.distanceTo(middle));
    }
    out.center.copy(middle);
    out.radius = carried.limb.radius + reach;
  }

  /** Makes everything except the selection nearly transparent. */
  setGhost(ghost: boolean): void {
    this.ghost = ghost;
    this.applyMaterials();
    this.onChange();
  }

  isGhost(): boolean {
    return this.ghost;
  }

  isPartVisible(index: number): boolean {
    const part = this.catalog.parts[index]!;
    return (
      this.layerState(part.layer).visible &&
      (this.isGroupVisible(part.group) || this.selected.has(index) || this.marks?.has(index) === true || this.solid?.has(index) === true) &&
      !this.hidden.has(index) &&
      (this.isolated === null || this.isolated.has(index)) &&
      // A part left out is still drawn while the user has chosen it, or shows it alone.
      !(this.leftOut?.has(index) === true && !this.selected.has(index) && this.isolated?.has(index) !== true && !this.layerState('skin').visible)
    );
  }

  /** The parts that are not drawn while the skin is off, from choosing a movement or a process until it is left; null otherwise. */
  setLeftOut(parts: ReadonlySet<number> | null): void {
    this.leftOut = parts;
    this.applyVisibility();
    this.onChange();
  }

  /**
   * Meshes that a click hits first: visible and not see-through. In
   * see-through mode that is the selection only; the viewer falls back to
   * every visible mesh when the click misses these.
   */
  pickable(): THREE.Mesh[] {
    const out: THREE.Mesh[] = [];
    for (let i = 0; i < this.meshes.length; i++) {
      const mesh = this.meshes[i];
      if (!mesh || !mesh.visible) continue;
      if (!this.selected.has(i)) {
        if (this.ghost) continue;
        // In a process a click goes through what is drawn see-through, to the parts that take part.
        if (this.solid && !this.solid.has(i) && this.marks?.has(i) !== true) continue;
        if (this.layerState(this.catalog.parts[i]!.layer).opacity <= PICK_THROUGH_OPACITY) continue;
      }
      out.push(mesh);
    }
    return out;
  }

  /** Whether parts are drawn see-through that a click passes: in see-through mode, and while a process is chosen. A click that meets no solid part then takes the see-through part under it. */
  passesThrough(): boolean {
    return this.ghost || this.solid !== null;
  }

  /** Every visible mesh, also the see-through ones: for camera navigation. */
  visibleMeshes(): THREE.Mesh[] {
    return this.meshes.filter((m): m is THREE.Mesh => !!m && m.visible);
  }

  // ---- applying state to the scene ----------------------------------------

  private applyVisibility(): void {
    for (let i = 0; i < this.meshes.length; i++) {
      const mesh = this.meshes[i];
      if (mesh) mesh.visible = this.isPartVisible(i);
    }
    this.applySkinCover();
  }

  /** Whether the skin is shown and drawn solid: then nothing else is drawn beyond its outline. */
  skinCovers(): boolean {
    return this.covers;
  }

  /**
   * While the skin itself is shown and drawn solid, its layer is drawn first and marks its pixels, and every other
   * part is drawn on those pixels only (skin-depth.ts). Otherwise every part is drawn as before.
   */
  private applySkinCover(): void {
    const skin = this.meshes.find((mesh) => mesh?.userData.skin === true && this.catalog.parts[mesh.userData.partIndex as number]!.name === 'skin');
    const material = skin?.material;
    this.covers = skin !== undefined && skin.visible && material !== undefined && !Array.isArray(material) && !material.transparent;
    const marks = new Set<THREE.Material>(this.markMaterials.values());
    for (let i = 0; i < this.meshes.length; i++) {
      const mesh = this.meshes[i];
      if (!mesh) continue;
      const own = mesh.userData.skin === true;
      for (const one of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
        if (own) {
          if (!marks.has(one)) marksItsPixels(one, this.covers);
        } else drawnWithinSkin(one, this.covers);
      }
      // Drawn first while it covers; otherwise the selection is drawn last, so that it shows through see-through layers.
      mesh.renderOrder = own && this.covers ? -1 : this.selected.has(i) ? 1 : 0;
    }
  }

  private applyMaterials(): void {
    for (const [group, { layer, base, hovered }] of this.materials) {
      const opacity = this.ghost ? GHOST_OPACITY : this.layerState(layer).opacity;
      // A solid colour of a process is see-through with its layer and with the "See through" button, as the part's own colour is.
      const coloured = (Object.keys(PROCESS_COLOURS) as ProcessColourName[]).flatMap((name) => this.colourMaterials.get(`${group}:${name}:solid`) ?? []);
      for (const material of [base, hovered, ...coloured]) {
        const transparent = opacity < 1;
        if (material.transparent !== transparent) material.needsUpdate = true;
        material.transparent = transparent;
        material.opacity = opacity;
        material.depthWrite = !transparent;
      }
    }
    this.applyPartMaterials();
  }

  /**
   * The material of a process's own colour for the parts of one group: solid, or see-through as the dimmed parts are.
   * Made once for each. The solid one is as see-through as the group's own colour is at that moment (applyMaterials).
   */
  private colourMaterial(group: string, name: ProcessColourName, solid: boolean): THREE.MeshStandardMaterial {
    const key = `${group}:${name}:${solid ? 'solid' : 'dim'}`;
    let material = this.colourMaterials.get(key);
    if (!material) {
      material = new THREE.MeshStandardMaterial({ name: `colour:${solid ? 'solid' : 'dim'}:${name}`, color: new THREE.Color(PROCESS_COLOURS[name]), roughness: 0.62, metalness: 0, side: THREE.DoubleSide });
      const like = solid ? this.materials.get(group)!.base : null;
      material.transparent = like ? like.transparent : true;
      material.opacity = like ? like.opacity : DIM_OPACITY;
      material.depthWrite = like ? like.depthWrite : false;
      this.colourMaterials.set(key, material);
      if (!solid) this.twoSided.set(material, backAndFront(material));
    }
    return material;
  }

  private applyPartMaterials(): void {
    for (let i = 0; i < this.meshes.length; i++) {
      const mesh = this.meshes[i];
      if (!mesh) continue;
      const set = this.materials.get(this.catalog.parts[i]!.group)!;
      const selected = this.selected.has(i);
      const mark = this.marks?.get(i);
      const colour = this.look?.colours.get(i);
      const unmarked = this.solid
        ? colour
          ? this.colourMaterial(this.catalog.parts[i]!.group, colour, this.solid.has(i))
          : this.solid.has(i)
            ? set.base
            : this.look?.faint && !this.look.seeThrough.has(i)
              ? set.faint
              : set.dim
        : this.marks && !HARD_GROUPS.has(this.catalog.parts[i]!.group)
          ? set.dim
          : set.base;
      // A mark and a colour of the process are kept under the pointer: the legend names them.
      const material = selected ? set.selected : mark ? this.markMaterials.get(mark)! : i === this.hovered && !(this.solid && colour) ? set.hovered : unmarked;
      const pair = this.twoSided.get(material);
      if (pair) bothFaces(mesh.geometry);
      for (const one of pair ?? [material]) {
        drawsColumn(one, this.columnUniforms);
        // Not a mark's material, which the parts of every layer share.
        if (mesh.userData.skin && (selected || !mark)) drawnInFront(one);
      }
      mesh.material = pair ?? material;
    }
    // The order of drawing, and whether the skin's outline holds the other parts (applySkinCover).
    this.applySkinCover();
  }
}

/**
 * The sphere round the box of a bent part's points, in one pass over them. The view uses it to leave out a part that
 * lies outside the picture, and a click to pass a part it cannot hit. It holds every point, and its radius is at
 * most 1.74 times the smallest that does; three.js's own sphere is tighter and takes a second pass over the points.
 */
export function boxSphere(points: Float32Array, sphere: THREE.Sphere): void {
  let x0 = Infinity;
  let y0 = Infinity;
  let z0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  let z1 = -Infinity;
  for (let i = 0; i < points.length; i += 3) {
    const x = points[i]!;
    const y = points[i + 1]!;
    const z = points[i + 2]!;
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
    if (z < z0) z0 = z;
    if (z > z1) z1 = z;
  }
  if (x0 > x1) {
    sphere.makeEmpty();
    return;
  }
  sphere.center.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  sphere.radius = Math.hypot(x1 - x0, y1 - y0, z1 - z0) / 2;
}

/** A see-through material that shows both faces, as two: one for the back faces, one for the front. */
export function backAndFront(material: THREE.Material): THREE.Material[] {
  return ([THREE.BackSide, THREE.FrontSide] as const).map((side) => {
    const one = material.clone();
    one.name = `${material.name}:${side === THREE.BackSide ? 'back' : 'front'}`;
    one.side = side;
    return one;
  });
}

/**
 * Two groups over the whole of a part, the first for the back faces' material and the second for the front's. A part
 * drawn with one material ignores them. three.js sorts the two by the part's distance and then keeps them in this
 * order, the back first, as in its own two passes.
 */
export function bothFaces(geometry: THREE.BufferGeometry): void {
  if (geometry.groups.length > 0) return;
  const count = geometry.index ? geometry.index.count : geometry.getAttribute('position').count;
  geometry.addGroup(0, count, 0);
  geometry.addGroup(0, count, 1);
}
