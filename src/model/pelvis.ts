// The pelvis of a movement: a turn of the whole body, as one piece, about the middle point between the two hip
// joints. The legs, the trunk and the head all go with it, as in the study whose runner the app plays, where the
// pelvis is set in the room and everything else hangs on it. The app gives the turn to the body's root in the scene;
// the tests turn the points with the same function. Pure functions; nothing here knows the 3D view.
import type { Vec3 } from './types';

/** The joint name of a pelvis track in an animation file. */
export const PELVIS = 'pelvis';

/**
 * The pelvis's three angles, in degrees, as a file gives them, each positive in one way:
 * - `tilt`: the front of the pelvis down, the body leaning forward;
 * - `list`: the right side of the pelvis down;
 * - `rotation`: the right side of the pelvis forward, the body turned to the left.
 */
export const PELVIS_AXES = ['tilt', 'list', 'rotation'] as const;
export type PelvisAxis = (typeof PELVIS_AXES)[number];
export type PelvisAngles = Record<PelvisAxis, number>;

export const PELVIS_AT_REST: PelvisAngles = { tilt: 0, list: 0, rotation: 0 };

export function isPelvisAxis(axis: string): axis is PelvisAxis {
  return (PELVIS_AXES as readonly string[]).includes(axis);
}

/** Whether the angles turn the body at all. */
export function pelvisMoves(angles: PelvisAngles): boolean {
  return angles.tilt !== 0 || angles.list !== 0 || angles.rotation !== 0;
}

/**
 * The turn of the whole body about `centre`, as a 3 by 4 matrix in rows: a point p goes to R p + t. This model's
 * axes run to the left, up and forward. The three turns are made in the order tilt, list, rotation, each about the
 * axes as the turns before it left them: R = Rx(tilt) Rz(list) Ry(rotation). That is the builder's reading of the
 * study's model, which names this order; its markers fit it better than the other reading.
 */
export function pelvisTurn(angles: PelvisAngles, centre: Vec3): number[] {
  const d = Math.PI / 180;
  const [ct, st] = [Math.cos(angles.tilt * d), Math.sin(angles.tilt * d)];
  const [cl, sl] = [Math.cos(angles.list * d), Math.sin(angles.list * d)];
  const [cr, sr] = [Math.cos(angles.rotation * d), Math.sin(angles.rotation * d)];
  const x = [1, 0, 0, 0, ct, -st, 0, st, ct];
  const z = [cl, -sl, 0, sl, cl, 0, 0, 0, 1];
  const y = [cr, 0, sr, 0, 1, 0, -sr, 0, cr];
  const r = times(times(x, z), y);
  const [cx, cy, cz] = centre;
  const m: number[] = [];
  for (let row = 0; row < 3; row++) {
    const a = r[row * 3]!;
    const b = r[row * 3 + 1]!;
    const c = r[row * 3 + 2]!;
    m.push(a, b, c, centre[row]! - (a * cx + b * cy + c * cz));
  }
  return m;
}

function times(a: number[], b: number[]): number[] {
  const out: number[] = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) out.push(a[i * 3]! * b[j]! + a[i * 3 + 1]! * b[3 + j]! + a[i * 3 + 2]! * b[6 + j]!);
  return out;
}

/** A point of the model where the turn puts it. */
export function turnedPoint(m: readonly number[], p: readonly number[]): Vec3 {
  return [
    m[0]! * p[0]! + m[1]! * p[1]! + m[2]! * p[2]! + m[3]!,
    m[4]! * p[0]! + m[5]! * p[1]! + m[6]! * p[2]! + m[7]!,
    m[8]! * p[0]! + m[9]! * p[1]! + m[10]! * p[2]! + m[11]!,
  ];
}

/** The height of a point of the model where the turn puts it: the second row alone. */
export function turnedHeight(m: readonly number[], x: number, y: number, z: number): number {
  return m[4]! * x + m[5]! * y + m[6]! * z + m[7]!;
}

/** The middle point between the two hip joints, about which the pelvis turns the body. */
export function hipCentre(right: Vec3, left: Vec3): Vec3 {
  return [(right[0] + left[0]) / 2, (right[1] + left[1]) / 2, (right[2] + left[2]) / 2];
}
