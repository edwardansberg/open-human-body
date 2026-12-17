// A stride of a predefined movement: where each joint stands at a place in
// the stride, which named part of the stride each leg is in, and which rows
// of muscles work there. Pure functions over an animation file; nothing here
// knows the 3D view. docs/dev/add-an-animation.md describes the file.
import type { Animation, AnimationKey, AnimationMuscle, AnimationPhase, AnimationTrack } from '../content/animations';
import { isPelvisAxis, PELVIS, PELVIS_AT_REST, type PelvisAngles } from './pelvis';

/** The leg whose stride the file counts: it meets the ground at 0. The other leg runs half a stride later. */
export const LEADING_SIDE = 'right';
export const OTHER_SIDE = 'left';

/** A place in the stride, brought into 0 to 100 (100 itself is 0 again). */
export function wrap(at: number): number {
  const w = at % 100;
  return w < 0 ? w + 100 : w;
}

/** Where a side of the body stands in its own stride when the leading leg stands at `at`. */
export function atOfSide(at: number, side: string): number {
  return side === OTHER_SIDE ? wrap(at + 50) : wrap(at);
}

/**
 * The value of a track at a place in the stride, in the degrees of its keys.
 * Between two keys runs a smooth curve that never goes beyond them (a
 * monotone cubic, after Fritsch and Carlson), and the curve closes over the
 * end of the stride: the last key leads on to the first. The numbers at the
 * keys are the source's; the curve between them is this app's.
 */
export function curveAt(keys: readonly AnimationKey[], at: number): number {
  return curveThrough(keys, at, degreesOf);
}

const degreesOf = (key: AnimationKey): number => key.degrees;

/**
 * The same curve through keys of any kind: `value` reads a key's number. A movement's key has degrees, a process's
 * key the number of its curve; both go through here.
 */
export function curveThrough<K extends { at: number }>(keys: readonly K[], at: number, value: (key: K) => number): number {
  const n = keys.length;
  if (n === 0) return 0;
  if (n === 1) return value(keys[0]!);
  const x = wrap(at);
  // Keys counted on around the stride: key n is the first key again, a stride later; key -1 the last, a stride earlier.
  const key = (k: number) => keys[((k % n) + n) % n]!;
  const place = (k: number) => key(k).at + 100 * Math.floor(k / n);
  // The key at or before x; -1 when x lies before the first key of the file.
  let j = -1;
  for (let k = 0; k < n; k++) if (keys[k]!.at <= x) j = k;
  const x0 = place(j);
  const span = place(j + 1) - x0;
  const y0 = value(key(j));
  const y1 = value(key(j + 1));
  if (span <= 0) return y0;
  const slope = (k: number) => (value(key(k + 1)) - value(key(k))) / (place(k + 1) - place(k));
  // The steepness at a key: none where the curve turns round or lies flat, else the weighted harmonic middle of its two sides.
  const tangent = (k: number) => {
    const before = slope(k - 1);
    const after = slope(k);
    if (before * after <= 0) return 0;
    const w1 = 2 * (place(k + 1) - place(k)) + (place(k) - place(k - 1));
    const w2 = place(k + 1) - place(k) + 2 * (place(k) - place(k - 1));
    return (w1 + w2) / (w1 / before + w2 / after);
  };
  const t = (x - x0) / span;
  const m0 = tangent(j) * span;
  const m1 = tangent(j + 1) * span;
  const t2 = t * t;
  const t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * m1;
}

/**
 * A file counts its degrees from the body as it stands, straight and
 * upright. A joint of the model may stand bent at rest, and the model turns
 * it from there. The rule is the one of the joints' sliders (`fitted`): a
 * bend under three degrees is left alone and the rest position is taken for
 * straight; a larger one, as the elbow's, is taken off.
 */
export function fromRest(degrees: number, bentAtRest: Record<string, number> | undefined, axis: string): number {
  const bent = Math.round(bentAtRest?.[axis] ?? 0);
  return Math.abs(bent) < 3 ? degrees : degrees - bent;
}

/** One joint's turn in a pose: the joint's id with its side, the axis, and degrees as the file counts them. */
export interface PoseTurn {
  jointId: string;
  axis: string;
  degrees: number;
}

/** A track that the model cannot follow: it names a joint or an axis that the model does not have. */
export interface TrackNotShown {
  track: AnimationTrack;
  says: string;
}

/**
 * The tracks of an animation sorted by what the model can do. `has` says
 * whether the model has a joint with that id and axis. A track is tried with
 * its name alone ("trunk") and with a side before it ("right-hip").
 */
export function sortTracks(animation: Animation, has: (jointId: string, axis: string) => boolean): { whole: AnimationTrack[]; sided: AnimationTrack[]; pelvis: AnimationTrack[]; notShown: TrackNotShown[] } {
  const whole: AnimationTrack[] = [];
  const sided: AnimationTrack[] = [];
  // The pelvis is no joint of the mover: it turns the whole body (./pelvis.ts).
  const pelvis: AnimationTrack[] = [];
  const notShown: TrackNotShown[] = [];
  for (const track of animation.tracks) {
    if (track.joint === PELVIS && isPelvisAxis(track.axis)) pelvis.push(track);
    else if (has(track.joint, track.axis)) whole.push(track);
    else if (has(`${LEADING_SIDE}-${track.joint}`, track.axis) && has(`${OTHER_SIDE}-${track.joint}`, track.axis)) sided.push(track);
    else notShown.push({ track, says: track.says ?? `The model has no joint "${track.joint}" that turns in "${track.axis}".` });
  }
  return { whole, sided, pelvis, notShown };
}

/** The pelvis's angles at a place in the stride, in degrees; 0 for an axis that no track moves. */
export function pelvisAt(tracks: { pelvis?: readonly AnimationTrack[] }, at: number): PelvisAngles {
  const angles = { ...PELVIS_AT_REST };
  for (const track of tracks.pelvis ?? []) if (isPelvisAxis(track.axis)) angles[track.axis] = curveAt(track.keys, at);
  return angles;
}

/** The tracks that are played and go further than the model's joint does, in the order of the file. */
export function beyondTracks(tracks: { whole: readonly AnimationTrack[]; sided: readonly AnimationTrack[] }, animation: Animation): AnimationTrack[] {
  const played = new Set([...tracks.whole, ...tracks.sided]);
  return animation.tracks.filter((track) => track.beyond !== undefined && played.has(track));
}

/** The lines of those tracks: what the panel says of them. */
export function beyondWords(tracks: { whole: readonly AnimationTrack[]; sided: readonly AnimationTrack[] }, animation: Animation): string[] {
  return beyondTracks(tracks, animation).map((track) => track.beyond!.says);
}

/** Every joint's turn at a place in the stride, for both sides of the body. */
export function poseAt(tracks: { whole: readonly AnimationTrack[]; sided: readonly AnimationTrack[] }, at: number): PoseTurn[] {
  const turns: PoseTurn[] = [];
  for (const track of tracks.whole) turns.push({ jointId: track.joint, axis: track.axis, degrees: curveAt(track.keys, at) });
  for (const track of tracks.sided) {
    for (const side of [LEADING_SIDE, OTHER_SIDE]) {
      turns.push({ jointId: `${side}-${track.joint}`, axis: track.axis, degrees: curveAt(track.keys, atOfSide(at, side)) });
    }
  }
  return turns;
}

/** Is a place inside a stretch of the stride? A stretch may run over the end: from 87 to 12. Its end does not belong to it. */
export function inStretch(at: number, from: number, to: number): boolean {
  const x = wrap(at);
  if (from === to) return false;
  return from < to ? x >= from && x < to : x >= from || x < to;
}

/** The named part of the stride that a side of the body is in. */
export function phaseAt(animation: Animation, at: number, side: string): AnimationPhase | undefined {
  const own = atOfSide(at, side);
  return animation.phases.find((phase) => inStretch(own, phase.from, phase.to));
}

/** The rows of muscles that work on a side of the body at a place in the stride, in the order of the file. */
export function workingAt(animation: Animation, at: number, side: string): AnimationMuscle[] {
  const own = atOfSide(at, side);
  return animation.muscles.filter((row) => row.active.some((stretch) => inStretch(own, stretch.from, stretch.to)));
}

/** A row of muscles at work at a place of the stride, as the panel and the state list it. */
export interface ListedRow {
  row: AnimationMuscle;
  /** The panel's heading: "Right leg", "Left arm", "Trunk", "Trunk, right side". */
  heading: string;
  /** As `state().stride.working` names it: a leg's row by its side, "right soleus", as it always was; any other by its heading, "Right arm: deltoid". */
  label: string;
  /** The sides whose parts it marks: one, or both for a row of the trunk that works on both sides at once. */
  sides: string[];
}

const capital = (word: string) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`;

/** The headings of the panel that a movement's rows fill, in their order: the legs, the arms, the trunk on both sides, the trunk by side. */
export function headingsOf(animation: Animation): string[] {
  const sides = [LEADING_SIDE, OTHER_SIDE];
  const has = (test: (row: AnimationMuscle) => boolean) => animation.muscles.some(test);
  return [
    ...sides.map((side) => `${capital(side)} leg`),
    ...(has((row) => row.of === 'arm') ? sides.map((side) => `${capital(side)} arm`) : []),
    ...(has((row) => row.of === 'trunk' && !!row.bothSides) ? ['Trunk'] : []),
    ...(has((row) => row.of === 'trunk' && !row.bothSides) ? sides.map((side) => `Trunk, ${side} side`) : []),
  ];
}

/** Every row at work at a place of the stride, under its heading, in the order of `headingsOf`. */
export function listedAt(animation: Animation, at: number): ListedRow[] {
  const listed: ListedRow[] = [];
  const sides = [LEADING_SIDE, OTHER_SIDE];
  const of = (row: AnimationMuscle) => row.of ?? 'leg';
  for (const kind of ['leg', 'arm'] as const) {
    for (const side of sides) {
      for (const row of workingAt(animation, at, side)) {
        if (of(row) !== kind) continue;
        const heading = `${capital(side)} ${kind}`;
        listed.push({ row, heading, label: kind === 'leg' ? `${side} ${row.name}` : `${heading}: ${row.name}`, sides: [side] });
      }
    }
  }
  for (const row of workingAt(animation, at, LEADING_SIDE)) {
    if (of(row) === 'trunk' && row.bothSides) listed.push({ row, heading: 'Trunk', label: `Trunk: ${row.name}`, sides });
  }
  for (const side of sides) {
    for (const row of workingAt(animation, at, side)) {
      if (of(row) !== 'trunk' || row.bothSides) continue;
      const heading = `Trunk, ${side} side`;
      listed.push({ row, heading, label: `${heading}: ${row.name}`, sides: [side] });
    }
  }
  return listed;
}

/** Metres a second, each second: how fast a falling body gains speed. */
export const GRAVITY = 9.81;

/**
 * The sides of the body that have a foot on the ground at a place in the
 * stride, as the file says it. A file without `ground` says nothing, and a
 * foot carries the body at every place.
 */
export function onGround(animation: Animation, at: number): string[] {
  const ground = animation.ground;
  if (!ground) return [LEADING_SIDE, OTHER_SIDE];
  return [LEADING_SIDE, OTHER_SIDE].filter((side) => inStretch(atOfSide(at, side), ground.from, ground.to));
}

/** In words for the panel: which foot is on the ground. */
export function groundWords(sides: readonly string[]): string {
  if (sides.length === 0) return 'No foot on the ground';
  if (sides.length > 1) return 'Both feet on the ground';
  const side = sides[0]!;
  return `${side.charAt(0).toUpperCase()}${side.slice(1)} foot on the ground`;
}

/** A stretch of the stride in which no foot is on the ground: from the leaving of one foot to the landing of the other. */
export interface Float {
  from: number;
  to: number;
  /** Its length in per cent of the stride. */
  length: number;
}

/** The floats of a stride: two when a foot is on the ground for less than half of it, else none. */
export function floatsOf(animation: Animation): Float[] {
  const ground = animation.ground;
  if (!ground) return [];
  const stance = wrap(ground.to - ground.from);
  if (stance <= 0 || stance >= 50) return [];
  const length = 50 - stance;
  return [
    { from: wrap(ground.to), to: wrap(ground.from + 50), length },
    { from: wrap(ground.to + 50), to: wrap(ground.from), length },
  ];
}

/** The float that a place of the stride lies in, and how far through it the place is, from 0 to 1. */
export function floatAt(animation: Animation, at: number): { float: Float; share: number } | null {
  for (const float of floatsOf(animation)) {
    if (inStretch(at, float.from, float.to)) return { float, share: wrap(at - float.from) / float.length };
  }
  return null;
}

/**
 * How high the body is lifted at a place in a float, in metres. Between the
 * leaving of one foot and the landing of the other nothing carries the body,
 * and it follows the arc of a thing thrown: from the lift it had at the
 * leaving to the lift it has at the landing, in `seconds`, under gravity.
 * The arc is this app's reckoning, from the time of the float alone.
 */
export function arcLift(liftAtLeaving: number, liftAtLanding: number, share: number, seconds: number): number {
  return liftAtLeaving + (liftAtLanding - liftAtLeaving) * share + (GRAVITY / 2) * seconds * seconds * share * (1 - share);
}

/**
 * The share of the view's height that the Move mode's legend takes from below, for "From the side" and "From the
 * front": the floor is put above it. On a narrow window the legend is a strip across the whole lower edge, whichever
 * way the body is seen. On a wide one it is a box in the lower left corner: from the side that is where the rear foot
 * is at its leaving in most windows; from the front the feet stand clear of it unless the view is narrow.
 * Null is no legend on the screen. At most 0.4: on a low window the body is not made smaller than that leaves it.
 * @param feet on a wide window: how far from the view's left edge, in pixels, the feet come at the most when
 *   nothing is taken off. Where that is right of the box (`legend.right`, by the same count) by 8 pixels or more, the
 *   box hides no foot and nothing is taken off: the body is not made smaller for nothing. Where it is not given, the
 *   box counts as hiding a foot from the side and none from the front.
 */
export function legendShare(from: 'side' | 'front', legend: { width: number; height: number; right?: number } | null, view: { width: number; height: number }, feet?: number): number {
  if (!legend) return 0;
  const strip = legend.width > view.width * 0.6;
  if (!strip) {
    const known = feet !== undefined && legend.right !== undefined;
    if (known ? feet >= legend.right! + 8 : from !== 'side') return 0;
  }
  return Math.min(0.4, (legend.height + (strip ? 16 : 24)) / Math.max(1, view.height));
}
