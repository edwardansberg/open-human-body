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
  /** "both" for the jaw, which has no side. */
  side: 'left' | 'right' | 'both';
  /** The limb it belongs to, for example "left-arm". */
  chain: string;
  /** Its place in the limb, counted from the trunk: 1 shoulder or hip, 2 elbow or knee, and so on; -1 the collarbone and 0 the shoulder blade, on which the arm hangs. */
  order: number;
  point: Vec3;
  /** Unit vector from the joint down the limb, at a right angle to its axes. */
  along: Vec3;
  /** Metres on both sides of `point` over which a part bends. */
  zone: number;
  /**
   * For a joint that wrings a part instead of bending it, the forearm's
   * turn: the share rises evenly from 0 at `point` to 1 this many metres
   * down the limb.
   */
  span?: number;
  /** The point that the axes pass through, if it is not `point`: the jaw turns at its heads and bends lower down. */
  pivot?: Vec3;
  /**
   * How far the joint is bent around an axis as the model stands, in
   * degrees: the elbows of this body are a little bent. Typical ranges count
   * from a straight limb, so the app takes this off them.
   */
  bentAtRest?: Record<string, number>;
  /** Two distances below the joint between which the share falls back to nothing: what hangs below the chin does not follow the jaw. */
  fade?: [number, number];
  /** Unit axis for each movement the joint has; a positive angle is the movement the axis is named after. */
  axes: Record<string, Vec3>;
  /** Ids of parts that turn with the joint whole, wherever they lie: the kneecap, the radius, the teeth of the lower jaw. */
  carries: string[];
  /** Ids of parts that do not turn with the joint although they lie below it: the ulna when the forearm turns. */
  stays: string[];
  /**
   * Set for a joint that carries everything that hangs on it, wherever it
   * lies: the collarbone and the shoulder blade. The bones that hang on it
   * are those of its limb whose level (`after`) is at least this.
   */
  from?: number;
  /**
   * Around these axes the joint turns its own bone alone; what hangs on the
   * bone's far end, `end`, is carried along by that end and is not turned.
   * So the raised collarbone lifts the shoulder blade and the arm and does
   * not tip them over.
   */
  slides?: { end: Vec3; axes: string[] };
  /** For such a joint: ids of the parts that hang on it whole. */
  whole?: string[];
  /** For such a joint: ids of the parts that hang on it with some of their points; the app decides for each point. */
  partly?: string[];
  measured: string;
}

/** A bone as a line between its two ends, with the limb it belongs to; null for trunk and head. */
export interface BoneLine {
  a: Vec3;
  b: Vec3;
  chain: string | null;
  /** How far the flesh around the bone reaches, in metres: beyond it the bone counts as farther away than it is. */
  reach: number;
  /** For a bone between trunk and limb, its level: -1 the collarbone, 0 the shoulder blade. A limb's own bones have none and count as 1. */
  after?: number;
}

export interface JointsFile {
  formatVersion: number;
  about: string;
  joints: Joint[];
  /** The parts of each limb: `parts` lie in it whole, `mixed` only with some of their points. */
  chains: Record<string, { side: string; parts: string[]; mixed: string[] }>;
  bones: BoneLine[];
  /** Beyond a bone's reach, each metre counts as one and this many more. */
  beyond: number;
}

/**
 * Movements that have no handle in the view and are made with their slider:
 * a limb turning around itself, and the shoulder blade turning on the ribs.
 * A drag follows the pointer, and these do not carry the grabbed place
 * along the pointer's way.
 */
export const NO_HANDLE = /rotation|pronation/;

/** Angles in radians: joint id, then axis id. */
export type Pose = Record<string, Record<string, number>>;

/** How much of a joint's turn a point takes: 0 above the joint, 1 below, smooth in between. */
export function shareAt(joint: Joint, x: number, y: number, z: number): number {
  if (joint.from !== undefined) return 1;
  const s = (x - joint.point[0]) * joint.along[0] + (y - joint.point[1]) * joint.along[1] + (z - joint.point[2]) * joint.along[2];
  if (joint.span) return Math.min(1, Math.max(0, s / joint.span));
  const t = Math.min(1, Math.max(0, (s + joint.zone) / (2 * joint.zone)));
  const share = t * t * (3 - 2 * t);
  if (!joint.fade) return share;
  const f = Math.min(1, Math.max(0, (joint.fade[1] - s) / (joint.fade[1] - joint.fade[0])));
  return share * f * f * (3 - 2 * f);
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
 * trunk into a limb does not tear. Beyond its reach a bone counts as
 * farther away than it is, by `beyond` times the excess: the hand is thin,
 * so skin of the thigh beside the hanging hand is the thigh's although the
 * hand's bones are nearer. `from` says from which level on a bone of the
 * limb counts as the limb's: 1 for the limb itself, lower for what hangs on
 * the shoulder blade or the collarbone. Returns one number if all points agree.
 */
export function membership(points: Float32Array, bones: readonly BoneLine[], chain: string, beyond: number, band = 0.015, from = 1): Shares {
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
      let d = dx * dx + dy * dy + dz * dz;
      if (d > bone.reach * bone.reach) {
        const metres = Math.sqrt(d);
        const counted = metres + beyond * (metres - bone.reach);
        d = counted * counted;
      }
      if (bone.chain === chain && (bone.after ?? 1) >= from) {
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

/**
 * The place of a turn among the turns of one joint. All turns go around
 * the axes as they lie at rest, one after the other, so their order
 * decides the pose; it is fixed, and the same slider values always give the
 * same pose. First the turn of the limb around itself, then the movement
 * sideways, then the others: so the arm that is raised forwards and then
 * turned inwards turns around its own length, not across the body.
 */
export function turnRank(joint: Joint, axis: string): number {
  const direction = joint.axes[axis];
  if (!direction) return 3;
  const around = Math.abs(direction[0] * joint.along[0] + direction[1] * joint.along[1] + direction[2] * joint.along[2]);
  return around > 0.7 ? 0 : axis === 'abduction' ? 1 : 2;
}

/** Turns in the order in which they are made: the far joints first, and within a joint by `turnRank`. */
export function inOrder<T extends { joint: Joint; axis: string }>(turns: T[]): T[] {
  return turns.sort((a, b) => b.joint.order - a.joint.order || turnRank(a.joint, a.axis) - turnRank(b.joint, b.axis) || (a.axis < b.axis ? -1 : a.axis > b.axis ? 1 : 0));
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
export function sharesOf(joint: Joint, rest: Float32Array, rigid: boolean, carried: boolean, stays = false): Shares {
  if (stays) return 0;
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

/**
 * A muscle that runs from the trunk into a limb, as the bending needs it:
 * how far each point is along the muscle's run, and the two ends of the run.
 */
export interface Span {
  /** For each point: 0 where the muscle still lies on the trunk, 1 at its far end, rising evenly in between. */
  run: Float32Array;
  /** The middle of the muscle where it leaves the trunk, at rest. */
  from: Vec3;
  /** The middle of its far end, at rest. */
  to: Vec3;
  /** The number of the point that lies farthest along the run. */
  far: number;
}

/**
 * The run of a part that lies in a limb only in part. `member` says for each
 * point whether the limb's bones are nearest (1) or others (0). The run is
 * measured along the line from the middle of the trunk's points to the
 * middle of the limb's, from the place where the two meet to the far end.
 * Null if the part does not reach from the one into the other.
 */
export function spanOf(rest: Float32Array, member: Shares): Span | null {
  if (typeof member === 'number') return null;
  const n = member.length;
  const trunk = [0, 0, 0, 0];
  const limb = [0, 0, 0, 0];
  for (let k = 0; k < n; k++) {
    const sum = member[k]! >= 0.5 ? limb : trunk;
    sum[0]! += rest[k * 3]!;
    sum[1]! += rest[k * 3 + 1]!;
    sum[2]! += rest[k * 3 + 2]!;
    sum[3]! += 1;
  }
  if (trunk[3]! < 3 || limb[3]! < 3) return null;
  const direction: Vec3 = [limb[0]! / limb[3]! - trunk[0]! / trunk[3]!, limb[1]! / limb[3]! - trunk[1]! / trunk[3]!, limb[2]! / limb[3]! - trunk[2]! / trunk[3]!];
  const length = Math.hypot(direction[0], direction[1], direction[2]);
  if (length < 1e-6) return null;
  for (let k = 0; k < 3; k++) direction[k]! /= length;
  // Along the line: where the trunk's points end, where the limb's begin, and the far end.
  const along = new Float32Array(n);
  let far = -Infinity;
  let farPoint = 0;
  let meetSum = 0;
  let meetCount = 0;
  let trunkMost = -Infinity;
  let limbLeast = Infinity;
  for (let k = 0; k < n; k++) {
    const r = rest[k * 3]! * direction[0] + rest[k * 3 + 1]! * direction[1] + rest[k * 3 + 2]! * direction[2];
    along[k] = r;
    if (r > far) {
      far = r;
      farPoint = k;
    }
    const m = member[k]!;
    if (m > 0.05 && m < 0.95) {
      meetSum += r;
      meetCount++;
    }
    if (m < 0.5) trunkMost = Math.max(trunkMost, r);
    else limbLeast = Math.min(limbLeast, r);
  }
  const start = meetCount > 0 ? meetSum / meetCount : (Math.min(trunkMost, far) + limbLeast) / 2;
  if (far - start < 0.01) return null;
  const run = new Float32Array(n);
  const from = [0, 0, 0, 0];
  const to = [0, 0, 0, 0];
  const slice = Math.min(0.015, (far - start) / 4);
  for (let k = 0; k < n; k++) {
    const r = along[k]!;
    run[k] = Math.min(1, Math.max(0, (r - start) / (far - start)));
    const end = Math.abs(r - start) <= slice ? from : r >= far - slice ? to : null;
    if (!end) continue;
    end[0]! += rest[k * 3]!;
    end[1]! += rest[k * 3 + 1]!;
    end[2]! += rest[k * 3 + 2]!;
    end[3]! += 1;
  }
  if (from[3] === 0 || to[3] === 0) return null;
  return { run, from: [from[0]! / from[3]!, from[1]! / from[3]!, from[2]! / from[3]!], to: [to[0]! / to[3]!, to[1]! / to[3]!, to[2]! / to[3]!], far: farPoint };
}

/** One joint's turn, as the bending needs it. */
export interface Turn {
  joint: Joint;
  axis: Vec3;
  angle: number;
  shares: Shares;
  /**
   * Set where the part is a muscle between the trunk and what hangs on this
   * joint: it is then drawn as a band from where it leaves the trunk to its
   * far end, and `shares` is not used.
   */
  span?: Span;
  /**
   * The bands of the same part at joints nearer the trunk: this turn moves
   * their far ends, each by the share that the part's point there takes.
   */
  carriesEnds?: { span: Span; share: number }[];
  /**
   * Set where the joint's far end carries what hangs on it without turning
   * it: the place of that end at rest, and for each point how much of it is
   * carried so (1) and how much turns with the joint's own bone (0).
   */
  carried?: { end: Vec3; shares: Shares };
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
  // Where the far end of each band is now: the turns move it.
  const ends = new Map<Span, Float32Array>();
  const endOf = (span: Span) => {
    let end = ends.get(span);
    if (!end) ends.set(span, (end = new Float32Array(span.to)));
    return end;
  };
  const offset = new Float32Array(3);
  const lifted = new Float32Array(3);
  for (const { joint, axis, angle, shares, span, carriesEnds, carried } of turns) {
    if (angle === 0) continue;
    const origin = joint.pivot ?? joint.point;
    const carriedAt = (k: number) => (!carried ? 0 : typeof carried.shares === 'number' ? carried.shares : carried.shares[k]!);
    // Turns a point around the joint by an angle. With `along`, that share of it goes the way of the joint's far end instead and is not turned.
    const move = (points: Float32Array, i: number, by: number, along: number) => {
      if (!carried || along === 0) {
        turnInPlace(points, i, origin, axis, by);
        return;
      }
      lifted.set(carried.end);
      turnInPlace(lifted, 0, origin, axis, by);
      const x = points[i]!;
      const y = points[i + 1]!;
      const z = points[i + 2]!;
      if (along < 1) turnInPlace(points, i, origin, axis, by);
      points[i] = x + (1 - along) * (points[i]! - x) + along * (lifted[0]! - carried.end[0]);
      points[i + 1] = y + (1 - along) * (points[i + 1]! - y) + along * (lifted[1]! - carried.end[1]);
      points[i + 2] = z + (1 - along) * (points[i + 2]! - z) + along * (lifted[2]! - carried.end[2]);
    };
    if (span) {
      // A band between two ends: each point keeps its place along the line from the one end to the other, and its place beside the line turns by its share of the angle.
      const end = endOf(span);
      const ex = end[0]!;
      const ey = end[1]!;
      const ez = end[2]!;
      move(end, 0, angle, carriedAt(span.far));
      const [fx, fy, fz] = span.from;
      const banded = (points: Float32Array, i: number, f: number, along = 0) => {
        offset[0] = points[i]! - (fx + f * (ex - fx));
        offset[1] = points[i + 1]! - (fy + f * (ey - fy));
        offset[2] = points[i + 2]! - (fz + f * (ez - fz));
        turnInPlace(offset, 0, origin, axis, angle * f * (1 - along), true);
        points[i] = fx + f * (end[0]! - fx) + offset[0]!;
        points[i + 1] = fy + f * (end[1]! - fy) + offset[1]!;
        points[i + 2] = fz + f * (end[2]! - fz) + offset[2]!;
      };
      // The far ends of the part's other bands go as the points beside them go.
      for (const other of carriesEnds ?? []) if (other.share !== 0) banded(endOf(other.span), 0, other.share);
      for (let i = 0, k = 0; i < rest.length; i += 3, k++) {
        const f = span.run[k]!;
        if (f === 0) continue;
        const along = carriedAt(k);
        banded(out, i, f, along);
        if (restNormals && outNormals) turnInPlace(outNormals, i, origin, axis, angle * f * (1 - along), true);
      }
      continue;
    }
    for (const other of carriesEnds ?? []) if (other.share !== 0) move(endOf(other.span), 0, angle * other.share, carriedAt(other.span.far));
    if (shares === 0) continue;
    if (carried) {
      for (let i = 0, k = 0; i < rest.length; i += 3, k++) {
        const share = typeof shares === 'number' ? shares : shares[k]!;
        if (share === 0) continue;
        const along = carriedAt(k);
        move(out, i, angle * share, along);
        if (restNormals && outNormals && along < 1) turnInPlace(outNormals, i, origin, axis, angle * share * (1 - along), true);
      }
      continue;
    }
    for (let i = 0, k = 0; i < rest.length; i += 3, k++) {
      const share = typeof shares === 'number' ? shares : shares[k]!;
      if (share === 0) continue;
      turnInPlace(out, i, joint.pivot ?? joint.point, axis, angle * share);
      if (restNormals && outNormals) turnInPlace(outNormals, i, joint.pivot ?? joint.point, axis, angle * share, true);
    }
  }
}

/**
 * The direction in which a part is longest: the first principal axis of its
 * points, by power iteration. A muscle is measured along this, whichever
 * way it runs: the biceps down the arm, the pectoralis across the chest.
 */
export function longestDirection(points: Float32Array): Vec3 {
  const n = points.length / 3 || 1;
  let mx = 0;
  let my = 0;
  let mz = 0;
  for (let i = 0; i < points.length; i += 3) {
    mx += points[i]!;
    my += points[i + 1]!;
    mz += points[i + 2]!;
  }
  mx /= n;
  my /= n;
  mz /= n;
  let xx = 0;
  let xy = 0;
  let xz = 0;
  let yy = 0;
  let yz = 0;
  let zz = 0;
  for (let i = 0; i < points.length; i += 3) {
    const x = points[i]! - mx;
    const y = points[i + 1]! - my;
    const z = points[i + 2]! - mz;
    xx += x * x;
    xy += x * y;
    xz += x * z;
    yy += y * y;
    yz += y * z;
    zz += z * z;
  }
  let v: Vec3 = [0.6, 0.7, 0.4];
  for (let step = 0; step < 50; step++) {
    const x = xx * v[0] + xy * v[1] + xz * v[2];
    const y = xy * v[0] + yy * v[1] + yz * v[2];
    const z = xz * v[0] + yz * v[1] + zz * v[2];
    const length = Math.hypot(x, y, z) || 1;
    v = [x / length, y / length, z / length];
  }
  return v;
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
