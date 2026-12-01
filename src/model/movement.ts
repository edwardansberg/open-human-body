// Moving the body at its joints: the geometry, with no drawing in it.
//
// The model has no skeleton. A joint is a point and an axis, measured by the
// build from the bones (public/data/joints.json). Every point of a part of a
// limb has, for each joint, a share between 0 and 1: 0 above the joint, 1
// below it, rising smoothly across a zone at the joint. When the joint turns
// by an angle, the point turns around the joint's axis by the angle times
// its share. A bone turns as a whole; a muscle that crosses the joint bends
// in an arc, shorter on the inside of the bend and longer on the outside.
//
// This is a rule for drawing, the same for every tissue. It is no
// simulation: nothing bulges, nothing slides, and a joint is a pin.
import type { Vec3 } from './types';

export interface Joint {
  id: string;
  name: string;
  side: 'left' | 'right';
  /** The limb it belongs to, for example "left-arm". */
  chain: string;
  /** Its place in the limb, counted from the trunk: 1 shoulder or hip, 2 elbow or knee, and so on. */
  order: number;
  point: Vec3;
  /** Unit vector from the joint down the limb, at a right angle to its axes. */
  along: Vec3;
  /** Metres on both sides of the joint over which a part bends. */
  zone: number;
  /** Unit axis for each movement the joint has; a positive angle is the movement the axis is named after. */
  axes: Record<string, Vec3>;
  /** Ids of rigid parts that go with the part of the limb below the joint although they lie at it. */
  carries: string[];
  measured: string;
}

/** A bone as a line between its two ends, with the limb it belongs to; null for trunk and head. */
export interface BoneLine {
  a: Vec3;
  b: Vec3;
  chain: string | null;
}

export interface JointsFile {
  formatVersion: number;
  about: string;
  joints: Joint[];
  /** The parts of each limb: `parts` lie in it whole, `mixed` only with some of their points. */
  chains: Record<string, { side: string; parts: string[]; mixed: string[] }>;
  bones: BoneLine[];
}

/** Angles in radians: joint id, then axis id. */
export type Pose = Record<string, Record<string, number>>;

/** How much of a joint's turn a point takes: 0 above the joint, 1 below, smooth in between. */
export function shareAt(joint: Joint, x: number, y: number, z: number): number {
  const s = (x - joint.point[0]) * joint.along[0] + (y - joint.point[1]) * joint.along[1] + (z - joint.point[2]) * joint.along[2];
  const t = Math.min(1, Math.max(0, (s + joint.zone) / (2 * joint.zone)));
  return t * t * (3 - 2 * t);
}

/**
 * Turns the point at `offset` in `out` around an axis through `origin` by
 * `angle`, in place. With `direction` true the origin is left out: for normals.
 */
export function turnInPlace(out: Float32Array, offset: number, origin: Vec3, axis: Vec3, angle: number, direction = false): void {
  const vx = out[offset]! - (direction ? 0 : origin[0]);
  const vy = out[offset + 1]! - (direction ? 0 : origin[1]);
  const vz = out[offset + 2]! - (direction ? 0 : origin[2]);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const along = (axis[0] * vx + axis[1] * vy + axis[2] * vz) * (1 - cos);
  const kx = axis[1] * vz - axis[2] * vy;
  const ky = axis[2] * vx - axis[0] * vz;
  const kz = axis[0] * vy - axis[1] * vx;
  out[offset] = vx * cos + kx * sin + axis[0] * along + (direction ? 0 : origin[0]);
  out[offset + 1] = vy * cos + ky * sin + axis[1] * along + (direction ? 0 : origin[1]);
  out[offset + 2] = vz * cos + kz * sin + axis[2] * along + (direction ? 0 : origin[2]);
}

/**
 * How much each point of a part belongs to a limb: 1 where a bone of the
 * limb is the nearest bone, 0 where another bone is nearer, and a smooth
 * step in between, `band` metres wide, so that a part that reaches from the
 * trunk into a limb does not tear. Returns one number if all points agree.
 */
export function membership(points: Float32Array, bones: readonly BoneLine[], chain: string, band = 0.015): Shares {
  const out = new Float32Array(points.length / 3);
  let allIn = true;
  let allOut = true;
  for (let i = 0, k = 0; i < points.length; i += 3, k++) {
    const px = points[i]!;
    const py = points[i + 1]!;
    const pz = points[i + 2]!;
    let own = Infinity;
    let other = Infinity;
    for (const bone of bones) {
      const abx = bone.b[0] - bone.a[0];
      const aby = bone.b[1] - bone.a[1];
      const abz = bone.b[2] - bone.a[2];
      const length2 = abx * abx + aby * aby + abz * abz || 1;
      const t = Math.min(1, Math.max(0, ((px - bone.a[0]) * abx + (py - bone.a[1]) * aby + (pz - bone.a[2]) * abz) / length2));
      const dx = px - (bone.a[0] + abx * t);
      const dy = py - (bone.a[1] + aby * t);
      const dz = pz - (bone.a[2] + abz * t);
      const d = dx * dx + dy * dy + dz * dz;
      if (bone.chain === chain) {
        if (d < own) own = d;
      } else if (d < other) other = d;
    }
    const t = Math.min(1, Math.max(0, 0.5 + (Math.sqrt(other) - Math.sqrt(own)) / (2 * band)));
    const share = t * t * (3 - 2 * t);
    out[k] = share;
    if (share < 1) allIn = false;
    if (share > 0) allOut = false;
  }
  return allIn ? 1 : allOut ? 0 : out;
}

/** Two sets of shares for the same points, multiplied. */
export function timesShares(a: Shares, b: Shares): Shares {
  if (typeof a === 'number' && typeof b === 'number') return a * b;
  if (typeof a === 'number') return a === 1 ? b : a === 0 ? 0 : (b as Float32Array).map((v) => v * a);
  if (typeof b === 'number') return timesShares(b, a);
  return a.map((v, i) => v * b[i]!);
}

/** The shares of one part for one joint: one number per point, or one for the whole part if it is rigid. */
export type Shares = Float32Array | number;

/**
 * The shares of a part's points for a joint.
 * @param rest the part's points in the rest position, x y z each
 * @param rigid a bone turns as a whole: it takes the share of its middle
 */
export function sharesOf(joint: Joint, rest: Float32Array, rigid: boolean, carried: boolean): Shares {
  if (carried) return 1;
  if (rigid) {
    let x = 0;
    let y = 0;
    let z = 0;
    for (let i = 0; i < rest.length; i += 3) {
      x += rest[i]!;
      y += rest[i + 1]!;
      z += rest[i + 2]!;
    }
    const n = rest.length / 3 || 1;
    return shareAt(joint, x / n, y / n, z / n) >= 0.5 ? 1 : 0;
  }
  const shares = new Float32Array(rest.length / 3);
  let any = false;
  for (let i = 0, k = 0; i < rest.length; i += 3, k++) {
    shares[k] = shareAt(joint, rest[i]!, rest[i + 1]!, rest[i + 2]!);
    if (shares[k]! > 0) any = true;
  }
  return any ? shares : 0;
}

/** One joint's turn, as the bending needs it. */
export interface Turn {
  joint: Joint;
  axis: Vec3;
  angle: number;
  shares: Shares;
}

/**
 * Bends a part: writes the turned points into `out`, and the turned normals
 * into `outNormals` if given. `turns` must be sorted from the far end of the
 * limb towards the trunk, so that a joint nearer the trunk carries what the
 * farther ones have already turned.
 */
export function bend(
  rest: Float32Array,
  out: Float32Array,
  turns: readonly Turn[],
  restNormals?: Float32Array,
  outNormals?: Float32Array,
): void {
  out.set(rest);
  if (restNormals && outNormals) outNormals.set(restNormals);
  for (const { joint, axis, angle, shares } of turns) {
    if (angle === 0 || shares === 0) continue;
    for (let i = 0, k = 0; i < rest.length; i += 3, k++) {
      const share = typeof shares === 'number' ? shares : shares[k]!;
      if (share === 0) continue;
      turnInPlace(out, i, joint.point, axis, angle * share);
      if (restNormals && outNormals) turnInPlace(outNormals, i, joint.point, axis, angle * share, true);
    }
  }
}

/** The length of a part along the limb: how far its points reach along a direction, in metres. */
export function reachAlong(points: Float32Array, direction: Vec3): number {
  let low = Infinity;
  let high = -Infinity;
  for (let i = 0; i < points.length; i += 3) {
    const t = points[i]! * direction[0] + points[i + 1]! * direction[1] + points[i + 2]! * direction[2];
    if (t < low) low = t;
    if (t > high) high = t;
  }
  return points.length === 0 ? 0 : high - low;
}

/**
 * The length of a bent part, measured along its own middle line: the part is
 * cut into slices along the limb in the rest position, and the middles of
 * the slices are followed through the bend. For a muscle that crosses a
 * joint this is close to its drawn length.
 */
export function pathLength(rest: Float32Array, bent: Float32Array, along: Vec3, slices = 12): number {
  if (rest.length === 0) return 0;
  let low = Infinity;
  let high = -Infinity;
  for (let i = 0; i < rest.length; i += 3) {
    const t = rest[i]! * along[0] + rest[i + 1]! * along[1] + rest[i + 2]! * along[2];
    if (t < low) low = t;
    if (t > high) high = t;
  }
  const span = high - low || 1;
  const sums = new Float64Array(slices * 3);
  const counts = new Uint32Array(slices);
  for (let i = 0; i < rest.length; i += 3) {
    const t = rest[i]! * along[0] + rest[i + 1]! * along[1] + rest[i + 2]! * along[2];
    const slice = Math.min(slices - 1, Math.floor(((t - low) / span) * slices));
    sums[slice * 3] = sums[slice * 3]! + bent[i]!;
    sums[slice * 3 + 1] = sums[slice * 3 + 1]! + bent[i + 1]!;
    sums[slice * 3 + 2] = sums[slice * 3 + 2]! + bent[i + 2]!;
    counts[slice] = counts[slice]! + 1;
  }
  let length = 0;
  let previous: [number, number, number] | null = null;
  for (let s = 0; s < slices; s++) {
    if (counts[s] === 0) continue;
    const middle: [number, number, number] = [sums[s * 3]! / counts[s]!, sums[s * 3 + 1]! / counts[s]!, sums[s * 3 + 2]! / counts[s]!];
    if (previous) length += Math.hypot(middle[0] - previous[0], middle[1] - previous[1], middle[2] - previous[2]);
    previous = middle;
  }
  return length;
}
