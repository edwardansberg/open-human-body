// From where a movement of a joint is seen, and which movement a drag makes.
//
// A joint turns around an axis, and everything it moves travels at a right
// angle to that axis. Seen along the axis the whole movement lies across the
// screen; seen from the side of the axis it runs towards the viewer or away,
// and little of it is seen. The app shows a movement from the front or from
// the joint's own side, whichever shows more of it: views that a person can
// read. A drag in the view makes the movement whose axis points most nearly
// at the viewer.
//
// Plain geometry, without the camera: src/app.ts brings the camera in.
import { hasHandle, turnInPlace, type Joint } from './movement';
import type { Vec3 } from './types';

const dot = (a: readonly number[], b: readonly number[]) => a[0]! * b[0]! + a[1]! * b[1]! + a[2]! * b[2]!;
const unit = (v: readonly number[]): Vec3 => {
  const length = Math.hypot(v[0]!, v[1]!, v[2]!) || 1;
  return [v[0]! / length, v[1]! / length, v[2]! / length];
};
const apart = (a: readonly number[], b: readonly number[]) => Math.hypot(a[0]! - b[0]!, a[1]! - b[1]!, a[2]! - b[2]!);

/**
 * How far what a joint moves reaches from the joint, in metres: to the next
 * joint down the limb, for the collarbone to its far end, for the fingers to
 * the tips, for the trunk and the neck to the top of the body (`top`, the
 * height of the body). A joint with nothing below it, the jaw: a hand's
 * breadth.
 */
export function reachFrom(joint: Joint, joints: readonly Joint[], top: number): number {
  if (joint.pins) return Math.max(0.1, top - joint.point[1]);
  if (joint.slides) return apart(joint.point, joint.slides.end);
  if (joint.span) return joint.span;
  if (joint.leads) return Math.max(...joints.filter((j) => j.of === joint.id).map((pin) => apart(pin.point, joint.point))) + 0.03;
  // Not a pin of a finger, and not a joint in the same place: the forearm's turn sits at the elbow, the sole at the ankle.
  const below = joints.filter((j) => j.chain === joint.chain && j.order > joint.order && !j.of && apart(j.point, joint.point) > 0.03);
  if (below.length === 0) return 0.1;
  const next = Math.min(...below.map((j) => j.order));
  return Math.max(...below.filter((j) => j.order === next).map((j) => apart(j.point, joint.point)));
}

/**
 * The direction from a joint towards the camera from which a movement around
 * `axis` is shown: the front, or the joint's own side of the body, whichever
 * has the far end of what moves (`arm`, from the joint to that end) set off
 * more nearly across the screen. The left elbow's bending from the left, the
 * raising of a shoulder from the front, its drawing forwards from its side.
 * A view from straight above would show a movement around an upright axis
 * whole, and a standing body seen from above is a skull and two hands. The
 * jaw, the trunk and the neck have no side and are shown from the left.
 */
export function lookFrom(axis: Vec3, arm: Vec3, side: Joint['side']): Vec3 {
  const a = unit(axis);
  // The way the far end sets off when the joint begins to turn.
  const sets = unit([a[1] * arm[2] - a[2] * arm[1], a[2] * arm[0] - a[0] * arm[2], a[0] * arm[1] - a[1] * arm[0]]);
  const front: Vec3 = [0, 0, 1];
  const beside: Vec3 = [side === 'right' ? -1 : 1, 0, 0];
  return Math.abs(dot(sets, front)) <= Math.abs(dot(sets, beside)) ? front : beside;
}

/** The part of a way through space that lies across the screen of a viewer who looks along `sight`: 1 all of it, 0 none. */
export function across(way: readonly number[], sight: readonly number[]): number {
  const length = Math.hypot(way[0]!, way[1]!, way[2]!);
  if (length < 1e-9) return 0;
  const s = unit(sight);
  const towards = dot(way, s);
  return Math.hypot(way[0]! - towards * s[0], way[1]! - towards * s[1], way[2]! - towards * s[2]) / length;
}

/** A unit vector at a right angle to `axis` that points towards `to` as nearly as it can. */
export function sideways(axis: Vec3, to: readonly number[]): Vec3 {
  const a = unit(axis);
  const along = dot(to, a);
  const across = [to[0]! - along * a[0], to[1]! - along * a[1], to[2]! - along * a[2]];
  if (Math.hypot(across[0]!, across[1]!, across[2]!) > 1e-6) return unit(across);
  // `to` lies on the axis: any direction across it.
  return unit(Math.abs(a[1]) < 0.9 ? [a[2], 0, -a[0]] : [0, a[2], -a[1]]);
}

/** Where a place that lies `arm` from a joint's point comes to lie when the joint is turned by `degrees` around `axis`. */
export function endAfter(point: Vec3, axis: Vec3, arm: Vec3, degrees: number): Vec3 {
  const end = new Float32Array([point[0] + arm[0], point[1] + arm[1], point[2] + arm[2]]);
  turnInPlace(end, 0, point, unit(axis), (degrees * Math.PI) / 180);
  return [end[0]!, end[1]!, end[2]!];
}

/**
 * The movement that a drag on a joint makes, of the axes that its table has:
 * the one whose axis points most nearly at the viewer (`towards`: the part
 * of the axis that points at the viewer, -1 to 1). The turning of a limb
 * around itself and an axis that is moved by slider alone are passed over
 * while the joint has another.
 */
export function draggedAxis(joint: Joint, axes: readonly string[], towards: (axis: string) => number): string | null {
  const withHandle = axes.filter((axis) => hasHandle(joint, axis));
  const candidates = withHandle.length > 0 ? withHandle : axes;
  if (candidates.length === 0) return null;
  return candidates.reduce((best, axis) => (Math.abs(towards(axis)) > Math.abs(towards(best)) ? axis : best));
}

/**
 * The box that holds a movement: the joint, and every place that the far
 * end of what it moves (`arm`, from the joint to that end) passes on its way
 * from the end of one movement of a pair to the end of the other, `back` and
 * `forth` degrees from rest. A limb that turns around itself sweeps nothing:
 * for it (`twist`) the box holds the limb down to that end, as wide as it
 * is thick. No side of the box is shorter than twice `least`, so that
 * a small movement keeps something around it to be seen against.
 */
export function sweptBox(point: Vec3, axis: Vec3, arm: Vec3, back: number, forth: number, twist: boolean, least: number): { min: Vec3; max: Vec3 } {
  const places: Vec3[] = [point];
  if (twist) {
    const out = Math.max(0.04, Math.hypot(arm[0], arm[1], arm[2]) / 4);
    const end: Vec3 = [point[0] + arm[0], point[1] + arm[1], point[2] + arm[2]];
    for (const p of [point, end]) {
      places.push([p[0] - out, p[1] - out, p[2] - out], [p[0] + out, p[1] + out, p[2] + out]);
    }
  } else {
    const steps = 8;
    for (let i = 0; i <= steps; i++) places.push(endAfter(point, axis, arm, -back + ((back + forth) * i) / steps));
    places.push(endAfter(point, axis, arm, 0));
  }
  const min: Vec3 = [Infinity, Infinity, Infinity];
  const max: Vec3 = [-Infinity, -Infinity, -Infinity];
  for (const p of places) {
    for (let i = 0; i < 3; i++) {
      min[i] = Math.min(min[i]!, p[i]!);
      max[i] = Math.max(max[i]!, p[i]!);
    }
  }
  for (let i = 0; i < 3; i++) {
    const middle = (min[i]! + max[i]!) / 2;
    const half = Math.max(least, (max[i]! - min[i]!) / 2);
    min[i] = middle - half;
    max[i] = middle + half;
  }
  return { min, max };
}

/**
 * Whether going to a movement's view would help a person: some direction of
 * the pair is not seen as the view stands (`now`) and would be seen in the
 * view that "Show" goes to (`there`). A direction that is seen nowhere, the
 * knee that straightens by one degree, is no reason to point at the button.
 */
export function showHelps(now: readonly boolean[], there: readonly boolean[]): boolean {
  return now.some((seen, i) => !seen && there[i] === true);
}
