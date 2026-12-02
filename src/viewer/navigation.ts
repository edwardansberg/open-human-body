// Camera navigation. One controller for two modes:
//
//   orbit: drag turns the camera around the point you grabbed;
//   fly:   drag looks around from where the camera is.
//
// In both modes the wheel moves towards the point under the cursor and goes
// through surfaces, and the keys W A S D Q E fly. Nothing limits where the
// camera may go, so it can enter the nose, the ear canal or the heart.
import * as THREE from 'three';
import type { Vec3 } from '../model/types';

export type NavigationMode = 'orbit' | 'fly';

export interface View {
  /** Camera position in metres. */
  position: Vec3;
  /** The point the camera looks at and, in orbit mode, turns around. */
  target: Vec3;
}

export interface NavigationHost {
  /** The surface point under a screen position, or null over empty space. */
  surfaceAt(clientX: number, clientY: number): THREE.Vector3 | null;
  /** The distance to the nearest surface straight ahead, or null. */
  distanceAhead(): number | null;
  onTap(clientX: number, clientY: number): void;
  onDoubleTap(clientX: number, clientY: number): void;
  onHover(clientX: number, clientY: number): void;
  onHoverEnd(): void;
  /**
   * Asked when a drag with the main button starts. If the host takes the
   * drag, it returns what to do with every further position of the pointer,
   * and the camera stays where it is: the Move mode drags a limb this way.
   */
  grab?(clientX: number, clientY: number): ((clientX: number, clientY: number) => void) | null;
  /** Called whenever the camera moved or the mode changed. */
  onChange(): void;
}

const MAX_PITCH = THREE.MathUtils.degToRad(89);
const ROTATE_SPEED = 0.005; // radians per pixel
const KEY_TURN_SPEED = 1.4; // radians per second
const MIN_STEP = 0.004; // metres: the smallest wheel step, to pass through surfaces
const MIN_FLY_SPEED = 0.02; // metres per second
const MAX_FLY_SPEED = 1.2;
const TAP_DISTANCE = 5; // pixels
const DOUBLE_TAP_MS = 350;

const MOVE_KEYS: Record<string, Vec3> = {
  KeyW: [0, 0, -1],
  KeyS: [0, 0, 1],
  KeyA: [-1, 0, 0],
  KeyD: [1, 0, 0],
  KeyQ: [0, -1, 0],
  KeyE: [0, 1, 0],
};
const TURN_KEYS: Record<string, [number, number]> = {
  ArrowLeft: [1, 0],
  ArrowRight: [-1, 0],
  ArrowUp: [0, 1],
  ArrowDown: [0, -1],
};

interface Flight {
  fromPosition: THREE.Vector3;
  toPosition: THREE.Vector3;
  fromQuaternion: THREE.Quaternion;
  toQuaternion: THREE.Quaternion;
  toPivot: THREE.Vector3;
  /** performance.now() at the start, in milliseconds. */
  startedAt: number;
  /** Seconds. */
  duration: number;
}

export class Navigation {
  mode: NavigationMode = 'orbit';
  /** The point the camera turns around in orbit mode. */
  readonly pivot = new THREE.Vector3();

  private yaw = 0;
  private pitch = 0;
  private readonly keys = new Set<string>();
  private readonly pointers = new Map<number, { x: number; y: number }>();
  private dragButton = 0;
  private dragStart = { x: 0, y: 0, time: 0 };
  private dragMoved = false;
  /** Set while the host has taken the drag. */
  private grabbed: ((clientX: number, clientY: number) => void) | null = null;
  private pinchDistance = 0;
  private lastTap = { x: 0, y: 0, time: 0 };
  private flight: Flight | null = null;
  private flySpeed = 0.5;
  private speedSampleAge = Infinity;
  private dirty = true;

  constructor(
    private readonly camera: THREE.PerspectiveCamera,
    private readonly element: HTMLElement,
    private readonly host: NavigationHost,
  ) {
    element.addEventListener('pointerdown', this.onPointerDown);
    element.addEventListener('pointermove', this.onPointerMove);
    element.addEventListener('pointerup', this.onPointerUp);
    element.addEventListener('pointercancel', this.onPointerUp);
    element.addEventListener('pointerleave', () => this.host.onHoverEnd());
    element.addEventListener('wheel', this.onWheel, { passive: false });
    element.addEventListener('contextmenu', (event) => event.preventDefault());
    element.addEventListener('keydown', this.onKeyDown);
    element.addEventListener('keyup', (event) => this.keys.delete(event.code));
    element.addEventListener('blur', () => this.keys.clear());
  }

  // ---- public --------------------------------------------------------------

  setMode(mode: NavigationMode): void {
    if (mode === this.mode) return;
    this.mode = mode;
    if (mode === 'orbit') {
      // Turn around what is straight ahead, at a sensible distance.
      const distance = this.host.distanceAhead() ?? Math.max(0.3, this.camera.position.distanceTo(this.pivot));
      this.pivot.copy(this.camera.position).addScaledVector(this.forward(), distance);
    }
    this.host.onChange();
  }

  getView(): View {
    const distance = Math.max(0.01, this.camera.position.distanceTo(this.pivot));
    const target = this.camera.position.clone().addScaledVector(this.forward(), distance);
    return { position: this.camera.position.toArray() as Vec3, target: target.toArray() as Vec3 };
  }

  /** Jumps to a view at once. */
  setView(view: View): void {
    this.flight = null;
    this.camera.position.fromArray(view.position);
    this.pivot.fromArray(view.target);
    this.lookAtPivot();
    this.changed();
  }

  /** Flies to a view smoothly. Any user input stops the flight. */
  flyTo(view: View, duration = 0.9): void {
    const toPosition = new THREE.Vector3().fromArray(view.position);
    const toPivot = new THREE.Vector3().fromArray(view.target);
    const { yaw, pitch } = anglesTowards(toPosition, toPivot, this.yaw);
    this.flight = {
      fromPosition: this.camera.position.clone(),
      toPosition,
      fromQuaternion: this.camera.quaternion.clone(),
      toQuaternion: quaternionOf(yaw, pitch),
      toPivot,
      startedAt: performance.now(),
      duration: Math.max(0.01, duration),
    };
    this.dirty = true;
  }

  /**
   * True while a flight started by flyTo is under way. A flight whose time
   * is over is finished here, so that it also ends when the browser draws
   * no frames, as in a background tab.
   */
  isFlying(): boolean {
    if (this.flight && performance.now() - this.flight.startedAt >= this.flight.duration * 1000) this.advanceFlight();
    return this.flight !== null;
  }

  /**
   * A view that frames a box, whatever the shape of the window.
   * @param fill how much of the view the box may take, 0 to 1
   * @param direction from the box towards the camera; default: keep the
   *   current viewing direction
   */
  viewOfBox(min: Vec3, max: Vec3, fill = 0.7, direction?: Vec3): View {
    const center = new THREE.Vector3((min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2);
    const away = direction ? new THREE.Vector3(...direction).normalize() : this.forward().negate();
    // The camera's axes when it looks at the centre from that direction.
    const angles = anglesTowards(away, new THREE.Vector3(), this.yaw);
    const orientation = quaternionOf(angles.yaw, angles.pitch);
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(orientation);
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(orientation);
    // How far the box reaches sideways, upwards and towards the camera.
    let halfWidth = 0.005;
    let halfHeight = 0.005;
    let halfDepth = 0;
    const corner = new THREE.Vector3();
    for (let i = 0; i < 8; i++) {
      corner.set(i & 1 ? max[0] : min[0], i & 2 ? max[1] : min[1], i & 4 ? max[2] : min[2]).sub(center);
      halfWidth = Math.max(halfWidth, Math.abs(corner.dot(right)));
      halfHeight = Math.max(halfHeight, Math.abs(corner.dot(up)));
      halfDepth = Math.max(halfDepth, Math.abs(corner.dot(away)));
    }
    const tan = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const distance = Math.max(halfHeight / tan, halfWidth / (tan * this.camera.aspect)) / fill + halfDepth;
    const position = center.clone().addScaledVector(away, distance);
    return { position: position.toArray() as Vec3, target: center.toArray() as Vec3 };
  }

  /** Advances keys and flights. Returns true when the camera moved. */
  update(dt: number): boolean {
    if (this.flight) this.advanceFlight();
    if (this.keys.size > 0) this.advanceKeys(dt);
    const moved = this.dirty;
    this.dirty = false;
    return moved;
  }

  // ---- maths ---------------------------------------------------------------

  private forward(): THREE.Vector3 {
    return new THREE.Vector3(0, 0, -1).applyQuaternion(quaternionOf(this.yaw, this.pitch));
  }

  private applyOrientation(): void {
    this.camera.quaternion.copy(quaternionOf(this.yaw, this.pitch));
  }

  private lookAtPivot(): void {
    const angles = anglesTowards(this.camera.position, this.pivot, this.yaw);
    this.yaw = angles.yaw;
    this.pitch = angles.pitch;
    this.applyOrientation();
  }

  /** Ends a flight where it is and takes over its orientation. */
  private stopFlight(): void {
    if (!this.flight) return;
    this.flight = null;
    const euler = new THREE.Euler().setFromQuaternion(this.camera.quaternion, 'YXZ');
    this.yaw = euler.y;
    this.pitch = THREE.MathUtils.clamp(euler.x, -MAX_PITCH, MAX_PITCH);
    const distance = Math.max(0.05, this.camera.position.distanceTo(this.pivot));
    this.pivot.copy(this.camera.position).addScaledVector(this.forward(), distance);
  }

  private changed(): void {
    this.dirty = true;
    this.host.onChange();
  }

  /** Turns by the given angles: around the pivot in orbit mode, in place in fly mode. */
  private turn(dYaw: number, dPitch: number): void {
    const newPitch = THREE.MathUtils.clamp(this.pitch + dPitch, -MAX_PITCH, MAX_PITCH);
    dPitch = newPitch - this.pitch;
    if (this.mode === 'orbit') {
      const offset = this.camera.position.clone().sub(this.pivot);
      const right = new THREE.Vector3(1, 0, 0).applyQuaternion(quaternionOf(this.yaw, 0));
      offset.applyAxisAngle(right, dPitch);
      offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), dYaw);
      this.camera.position.copy(this.pivot).add(offset);
    }
    this.yaw += dYaw;
    this.pitch = newPitch;
    this.applyOrientation();
    this.changed();
  }

  /** Moves camera and pivot together, in camera axes. */
  private translate(right: number, up: number, forward: number): void {
    const q = quaternionOf(this.yaw, this.pitch);
    const delta = new THREE.Vector3(right, up, -forward).applyQuaternion(q);
    this.camera.position.add(delta);
    this.pivot.add(delta);
    this.changed();
  }

  private pan(dx: number, dy: number): void {
    const distance = Math.max(0.02, this.camera.position.distanceTo(this.pivot));
    const perPixel = (2 * distance * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2))) / this.element.clientHeight;
    this.translate(-dx * perPixel, dy * perPixel, 0);
  }

  /** Moves along the ray through a screen point. amount > 0 moves closer. */
  private dolly(clientX: number, clientY: number, amount: number): void {
    const surface = this.host.surfaceAt(clientX, clientY);
    const direction = surface
      ? surface.clone().sub(this.camera.position).normalize()
      : this.rayDirection(clientX, clientY);
    const distance = surface ? surface.distanceTo(this.camera.position) : this.camera.position.distanceTo(this.pivot);
    // Far away: a share of the distance. Close up: fixed small steps, which
    // carry the camera through the surface and on into what is behind it.
    // The floor shrinks with the input, so that a trackpad's many small
    // events add up to the same speed as a wheel's few large ones.
    const floor = MIN_STEP * Math.min(1, Math.abs(amount));
    const step = Math.max(floor, distance * (1 - Math.pow(0.85, Math.abs(amount))));
    this.camera.position.addScaledVector(direction, Math.sign(amount) * step);
    if (this.mode === 'fly') this.pivot.copy(this.camera.position).addScaledVector(this.forward(), Math.max(0.05, distance));
    this.changed();
  }

  private rayDirection(clientX: number, clientY: number): THREE.Vector3 {
    const rect = this.element.getBoundingClientRect();
    const ndc = new THREE.Vector3(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1,
      0.5,
    );
    return ndc.unproject(this.camera).sub(this.camera.position).normalize();
  }

  private advanceFlight(): void {
    const flight = this.flight!;
    // By the clock, not by frames: a flight ends on time on a slow device.
    const t = Math.min(1, (performance.now() - flight.startedAt) / 1000 / flight.duration);
    const eased = t * t * (3 - 2 * t);
    this.camera.position.lerpVectors(flight.fromPosition, flight.toPosition, eased);
    this.camera.quaternion.slerpQuaternions(flight.fromQuaternion, flight.toQuaternion, eased);
    if (t >= 1) {
      this.pivot.copy(flight.toPivot);
      this.flight = null;
      this.lookAtPivot();
    }
    this.changed();
  }

  private advanceKeys(dt: number): void {
    let right = 0;
    let up = 0;
    let forward = 0;
    let turnYaw = 0;
    let turnPitch = 0;
    for (const code of this.keys) {
      const move = MOVE_KEYS[code];
      if (move) {
        right += move[0];
        up += move[1];
        forward -= move[2];
      }
      const turn = TURN_KEYS[code];
      if (turn) {
        turnYaw += turn[0];
        turnPitch += turn[1];
      }
    }
    if (right !== 0 || up !== 0 || forward !== 0) {
      this.speedSampleAge += dt;
      if (this.speedSampleAge > 0.12) {
        // Slow down near surfaces, so that small spaces stay flyable.
        const ahead = this.host.distanceAhead();
        this.flySpeed = THREE.MathUtils.clamp((ahead ?? 2) * 0.7, MIN_FLY_SPEED, MAX_FLY_SPEED);
        this.speedSampleAge = 0;
      }
      const boost = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') ? 3 : 1;
      const length = Math.hypot(right, up, forward);
      const distance = (this.flySpeed * boost * dt) / length;
      this.translate(right * distance, up * distance, forward * distance);
    }
    if (turnYaw !== 0 || turnPitch !== 0) {
      // In orbit mode the arrow keys move the camera around the body, so the
      // signs flip compared with looking around in place.
      const sign = this.mode === 'orbit' ? -1 : 1;
      this.turn(sign * turnYaw * KEY_TURN_SPEED * dt, sign * turnPitch * KEY_TURN_SPEED * dt);
    }
  }

  // ---- input ---------------------------------------------------------------

  private readonly onKeyDown = (event: KeyboardEvent): void => {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      // With a modifier held, some systems send no key-up for the other
      // keys; forget them, so that none stays pressed.
      this.keys.clear();
      return;
    }
    if (event.code in MOVE_KEYS || event.code in TURN_KEYS || event.code.startsWith('Shift')) {
      this.keys.add(event.code);
      this.stopFlight();
      this.dirty = true;
      if (event.code in TURN_KEYS) event.preventDefault();
    } else if (event.key === '+' || event.key === '=') {
      this.dollyCenter(1.5);
    } else if (event.key === '-') {
      this.dollyCenter(-1.5);
    }
  };

  private dollyCenter(amount: number): void {
    const rect = this.element.getBoundingClientRect();
    this.stopFlight();
    this.dolly(rect.left + rect.width / 2, rect.top + rect.height / 2, amount);
  }

  private readonly onPointerDown = (event: PointerEvent): void => {
    this.element.focus({ preventScroll: true });
    this.element.setPointerCapture(event.pointerId);
    this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    this.stopFlight();
    this.host.onHoverEnd();
    if (this.pointers.size === 1) {
      this.dragButton = event.button;
      this.dragStart = { x: event.clientX, y: event.clientY, time: performance.now() };
      this.dragMoved = false;
      this.grabbed = event.button === 0 && !event.shiftKey ? (this.host.grab?.(event.clientX, event.clientY) ?? null) : null;
      if (this.mode === 'orbit' && event.button === 0 && !event.shiftKey) {
        const surface = this.host.surfaceAt(event.clientX, event.clientY);
        if (surface) this.pivot.copy(surface);
      }
    } else if (this.pointers.size === 2) {
      this.dragMoved = true;
      this.grabbed = null;
      this.pinchDistance = this.pointerSpread();
    }
  };

  private readonly onPointerMove = (event: PointerEvent): void => {
    const previous = this.pointers.get(event.pointerId);
    if (!previous) {
      if (event.pointerType === 'mouse') this.host.onHover(event.clientX, event.clientY);
      return;
    }
    const dx = event.clientX - previous.x;
    const dy = event.clientY - previous.y;
    previous.x = event.clientX;
    previous.y = event.clientY;
    if (this.pointers.size === 1) {
      if (!this.dragMoved) {
        const total = Math.hypot(event.clientX - this.dragStart.x, event.clientY - this.dragStart.y);
        if (total < TAP_DISTANCE) return;
        this.dragMoved = true;
      }
      if (this.grabbed) {
        this.grabbed(event.clientX, event.clientY);
        return;
      }
      const panning = this.dragButton === 2 || this.dragButton === 1 || event.shiftKey;
      // Orbit: the body follows the hand. Fly: the view follows the hand, as
      // when dragging a panorama.
      const sign = this.mode === 'orbit' ? -1 : 1;
      if (panning) this.pan(dx, dy);
      else this.turn(sign * dx * ROTATE_SPEED, sign * dy * ROTATE_SPEED);
    } else if (this.pointers.size === 2) {
      // Two fingers: pinch moves closer or away, dragging both pans.
      const spread = this.pointerSpread();
      const center = this.pointerCenter();
      if (this.pinchDistance > 0 && spread > 0) {
        const amount = Math.log(spread / this.pinchDistance) / Math.log(1 / 0.85);
        // Keep the reference until the fingers have moved enough, so that a
        // slow pinch adds up instead of being lost.
        if (Math.abs(amount) > 0.01) {
          this.dolly(center.x, center.y, amount);
          this.pinchDistance = spread;
        }
      } else {
        this.pinchDistance = spread;
      }
      this.pan(dx / 2, dy / 2);
    }
  };

  private readonly onPointerUp = (event: PointerEvent): void => {
    if (!this.pointers.delete(event.pointerId)) return;
    if (this.pointers.size === 0) this.grabbed = null;
    if (this.element.hasPointerCapture(event.pointerId)) this.element.releasePointerCapture(event.pointerId);
    // A third finger lifted: measure the pinch anew from the two that stay.
    if (this.pointers.size === 2) this.pinchDistance = this.pointerSpread();
    if (this.pointers.size > 0 || this.dragMoved || event.type === 'pointercancel' || this.dragButton !== 0) return;
    const now = performance.now();
    const isDouble =
      now - this.lastTap.time < DOUBLE_TAP_MS &&
      Math.hypot(event.clientX - this.lastTap.x, event.clientY - this.lastTap.y) < TAP_DISTANCE * 3;
    this.lastTap = { x: event.clientX, y: event.clientY, time: isDouble ? 0 : now };
    if (isDouble) this.host.onDoubleTap(event.clientX, event.clientY);
    else this.host.onTap(event.clientX, event.clientY);
  };

  private readonly onWheel = (event: WheelEvent): void => {
    event.preventDefault();
    this.stopFlight();
    const pixels = event.deltaMode === 1 ? event.deltaY * 33 : event.deltaY;
    this.dolly(event.clientX, event.clientY, THREE.MathUtils.clamp(-pixels / 100, -3, 3));
  };

  private pointerSpread(): number {
    const [a, b] = [...this.pointers.values()];
    return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
  }

  private pointerCenter(): { x: number; y: number } {
    const [a, b] = [...this.pointers.values()];
    return a && b ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } : { x: 0, y: 0 };
  }
}

/** Camera orientation from yaw (around the world's up) and pitch. */
export function quaternionOf(yaw: number, pitch: number): THREE.Quaternion {
  return new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, yaw, 0, 'YXZ'));
}

/** Yaw and pitch that make a camera at `from` look at `to`. */
export function anglesTowards(from: THREE.Vector3, to: THREE.Vector3, fallbackYaw = 0): { yaw: number; pitch: number } {
  const d = to.clone().sub(from);
  const horizontal = Math.hypot(d.x, d.z);
  if (d.lengthSq() < 1e-12) return { yaw: fallbackYaw, pitch: 0 };
  const pitch = THREE.MathUtils.clamp(Math.atan2(d.y, horizontal), -MAX_PITCH, MAX_PITCH);
  const yaw = horizontal < 1e-9 ? fallbackYaw : Math.atan2(-d.x, -d.z);
  return { yaw, pitch };
}
