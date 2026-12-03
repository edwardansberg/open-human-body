// The Move mode's hands: holds the position of every joint and bends the
// parts of a limb when one changes. The geometry is in ../model/movement.ts;
// this file connects it to the meshes.
import type { Catalog } from '../model/catalog';
import { NO_HANDLE, bend, inOrder, longestDirection, membership, pathLength, shareAt, sharesOf, spanOf, timesShares, turnInPlace, type BoneLine, type Joint, type JointsFile, type Pose, type Shares, type Span, type Turn } from '../model/movement';
import type { Vec3 } from '../model/types';
import { HARD_GROUPS, type BodyModel } from './body-model';

/** Over how many metres the skin passes from what a joint of the shoulder girdle carries to what stays: wide, so that it is drawn out and not cut. Set by eye. */
const SKIN_BAND = 0.08;

export class Mover {
  readonly joints: readonly Joint[];
  /** Angles in radians, by joint and axis. A joint that is not in here is at rest. */
  private readonly pose: Pose = {};
  /** Part indices of each limb: those that lie in it whole and those that lie in it in part. */
  private readonly chainParts = new Map<string, number[]>();
  /** The limbs of each part: one for most, four for the skin and for vessels drawn as one part for both hands and feet. */
  private readonly partChains = new Map<number, string[]>();
  /** Parts that lie in a limb whole, and those that lie in it in part: key "part limb". */
  private readonly whole = new Set<string>();
  private readonly mixed = new Set<string>();
  /** For a joint that carries all that hangs on it, the collarbone and the shoulder blade: the parts that hang on it whole and in part. */
  private readonly hanging = new Map<string, { whole: Set<number>; partly: Set<number> }>();
  /** How much each point of a part belongs to what hangs on a limb from a level on, computed once: key "part limb level band". */
  private readonly members = new Map<string, Shares>();
  private readonly bones: readonly BoneLine[];
  private readonly beyond: number;
  private readonly nearBones = new Map<string, readonly BoneLine[]>();
  private readonly directions = new Map<number, Vec3>();
  /** Shares of a part for a joint, computed once: key "part joint". */
  private readonly shares = new Map<string, Shares>();
  /** The run of a muscle between the trunk and what hangs on a joint, computed once: key "part joint"; null if the part has none. */
  private readonly spans = new Map<string, Span | null>();
  /** The first joint of each limb itself, counted from the trunk: shoulder, hip, jaw. */
  private readonly roots = new Map<string, Joint>();
  /** Limbs whose drawn points are not at rest. */
  private readonly bent = new Set<string>();

  constructor(
    private readonly catalog: Catalog,
    private readonly model: BodyModel,
    file: JointsFile,
  ) {
    this.joints = file.joints;
    this.bones = file.bones;
    this.beyond = file.beyond;
    for (const joint of file.joints) {
      if (joint.from !== undefined) continue;
      const root = this.roots.get(joint.chain);
      if (!root || joint.order < root.order) this.roots.set(joint.chain, joint);
    }
    const enter = (chain: string, id: string): number | null => {
      const found = catalog.find(id);
      if (found?.type !== 'part') return null;
      const indices = this.chainParts.get(chain) ?? [];
      if (!indices.includes(found.index)) {
        this.chainParts.set(chain, [...indices, found.index]);
        this.partChains.set(found.index, [...(this.partChains.get(found.index) ?? []), chain]);
      }
      return found.index;
    };
    for (const [chain, { parts, mixed }] of Object.entries(file.chains)) {
      this.chainParts.set(chain, []);
      const partly = new Set(mixed);
      for (const id of [...parts, ...mixed]) {
        const index = enter(chain, id);
        if (index !== null) (partly.has(id) ? this.mixed : this.whole).add(`${index} ${chain}`);
      }
    }
    for (const joint of file.joints) {
      if (joint.from === undefined) continue;
      const indices = (ids: readonly string[] = []) => new Set(ids.map((id) => enter(joint.chain, id)).filter((index): index is number => index !== null));
      this.hanging.set(joint.id, { whole: indices(joint.whole), partly: indices(joint.partly) });
    }
  }

  joint(id: string): Joint | undefined {
    return this.joints.find((j) => j.id === id);
  }

  /** The angle of a joint around one of its axes, in radians. */
  angle(jointId: string, axis: string): number {
    return this.pose[jointId]?.[axis] ?? 0;
  }

  /** Turns a joint to an angle, in radians, and bends its limb. */
  setAngle(jointId: string, axis: string, angle: number): void {
    const joint = this.joint(jointId);
    if (!joint || !joint.axes[axis]) throw new Error(`No joint "${jointId}" with the axis "${axis}".`);
    (this.pose[jointId] ??= {})[axis] = angle;
    this.apply(joint.chain);
  }

  /** The joints of a limb that a grabbed place can move, from the far end towards the trunk: those with a movement that follows the pointer. */
  private handles(chains: readonly string[]): Joint[] {
    return this.joints.filter((joint) => chains.includes(joint.chain) && !joint.span && Object.keys(joint.axes).some((axis) => !NO_HANDLE.test(axis))).sort((a, b) => b.order - a.order);
  }

  /**
   * The joint that a part hangs on: the farthest joint of its limb below
   * which most of the part lies. Grabbing the forearm gives the elbow, the
   * hand the wrist, the lower jaw the jaw. The forearm's turn and the
   * shoulder blade's have no handle of their own; they are made with their
   * sliders, and the grabbed shoulder blade raises the shoulder at the
   * collarbone. Null for a part of no limb.
   */
  jointOf(partIndex: number): Joint | null {
    const buffers = this.model.poseBuffers(partIndex);
    if (!buffers) return null;
    const part = this.catalog.parts[partIndex]!;
    const chains = this.partChains.get(partIndex) ?? [];
    for (const joint of this.handles(chains)) {
      const shares = this.sharesFor(partIndex, joint, buffers.rest, part.group, part.id);
      const mean = typeof shares === 'number' ? shares : shares.reduce((sum, v) => sum + v, 0) / shares.length;
      if (mean >= 0.5) return joint;
    }
    return null;
  }

  /**
   * The joint that the grabbed place hangs on. A bone, a tooth or a cartilage
   * goes as a whole, so the part decides. Of anything soft the place decides:
   * the limb whose bone is nearest to it, and in that limb the farthest joint
   * below which it lies. So a nerve that runs down the whole arm turns the
   * elbow when it is grabbed at the forearm, and the skin can be grabbed like
   * anything else. `vertex` is a point of the part near the place, `point`
   * the place as it is drawn; the rule is about the rest position.
   */
  jointAt(partIndex: number, vertex: number | null, point: Vec3): Joint | null {
    const part = this.catalog.parts[partIndex];
    const chains = this.partChains.get(partIndex) ?? [];
    if (!part || chains.length === 0) return null;
    if (HARD_GROUPS.has(part.group) || chains.includes('jaw')) return this.jointOf(partIndex);
    const posed = this.model.posed(partIndex);
    const at: Vec3 = posed && vertex !== null && vertex * 3 + 2 < posed.rest.length ? [posed.rest[vertex * 3]!, posed.rest[vertex * 3 + 1]!, posed.rest[vertex * 3 + 2]!] : point;
    const one = new Float32Array(at);
    const inside = new Map<number, boolean>();
    // Does the place lie in what hangs on the limb from a level on?
    const lies = (chain: string, level: number, partly: boolean) => {
      if (!partly) return true;
      let answer = inside.get(level);
      if (answer === undefined) {
        const member = membership(one, this.bonesNear(chain, level), chain, this.beyond, undefined, level);
        inside.set(level, (answer = (typeof member === 'number' ? member : member[0]!) >= 0.5));
      }
      return answer;
    };
    for (const chain of chains) {
      inside.clear();
      for (const joint of this.handles([chain])) {
        if (joint.stays.includes(part.id)) continue;
        const hangs = this.hanging.get(joint.id);
        if (hangs) {
          const partly = hangs.partly.has(partIndex);
          if ((partly || hangs.whole.has(partIndex)) && lies(chain, this.levelOf(joint, part.group), partly)) return joint;
          continue;
        }
        const partly = this.mixed.has(`${partIndex} ${chain}`);
        if (!partly && !this.whole.has(`${partIndex} ${chain}`)) continue;
        if (shareAt(joint, at[0], at[1], at[2]) >= 0.5 && lies(chain, 1, partly)) return joint;
      }
    }
    return null;
  }

  /**
   * Where a joint's point and one of its axes are now: the joints nearer
   * the trunk carry the farther ones with them.
   */
  placeOf(joint: Joint, axis: string): { point: Vec3; axis: Vec3 } {
    const origin = joint.pivot ?? joint.point;
    const direction = joint.axes[axis]!;
    const two = new Float32Array([...origin, origin[0] + direction[0], origin[1] + direction[1], origin[2] + direction[2]]);
    for (const turn of this.turnsOf(joint.chain)) {
      if (turn.joint.order >= joint.order) continue;
      const about = turn.joint.axes[turn.axis]!;
      const slides = turn.joint.slides;
      if (slides?.axes.includes(turn.axis)) {
        // The joint hangs on the far end of that joint's bone: it goes where the end goes, and its axis keeps its direction.
        const end = new Float32Array(slides.end);
        turnInPlace(end, 0, turn.joint.pivot ?? turn.joint.point, about, turn.angle);
        for (let i = 0; i < 6; i++) two[i] = two[i]! + end[i % 3]! - slides.end[i % 3]!;
        continue;
      }
      turnInPlace(two, 0, turn.joint.pivot ?? turn.joint.point, about, turn.angle);
      turnInPlace(two, 3, turn.joint.pivot ?? turn.joint.point, about, turn.angle);
    }
    return { point: [two[0]!, two[1]!, two[2]!], axis: [two[3]! - two[0]!, two[4]! - two[1]!, two[5]! - two[2]!] };
  }

  /** The shares of a part for a joint, computed once. */
  private sharesFor(index: number, joint: Joint, rest: Float32Array, group: string, id: string): Shares {
    const key = `${index} ${joint.id}`;
    let shares = this.shares.get(key);
    if (shares === undefined) this.shares.set(key, (shares = this.sharesNew(index, joint, rest, group, id)));
    return shares;
  }

  private sharesNew(index: number, joint: Joint, rest: Float32Array, group: string, id: string): Shares {
    if (joint.stays.includes(id)) return 0;
    const hard = HARD_GROUPS.has(group);
    const hangs = this.hanging.get(joint.id);
    let shares: Shares = 1;
    if (hangs) {
      // The collarbone and the shoulder blade carry what hangs on them whole, wherever it lies.
      if (hangs.whole.has(index)) return 1;
      if (hard || !hangs.partly.has(index)) return 0;
    } else {
      const inLimb = `${index} ${joint.chain}`;
      const partly = this.mixed.has(inLimb);
      if (!partly && !this.whole.has(inLimb)) return 0;
      shares = sharesOf(joint, rest, hard, joint.carries.includes(id));
      // A bone does not bend: it goes by its middle alone.
      if (shares === 0 || hard || !partly) return shares;
    }
    // A part that hangs on the joint only in part: each point by the bone it is nearest to.
    const level = this.levelOf(joint, group);
    const member = this.member(index, joint.chain, level, hangs && group === 'skin' ? SKIN_BAND : undefined, rest);
    // A muscle between the trunk and what hangs on the joint follows it by its run, from where it leaves the trunk to its far end: at the limb's first joint, at the shoulder blade and at the collarbone.
    if (group === 'muscle' && (hangs || this.roots.get(joint.chain) === joint)) {
      const span = spanOf(rest, member);
      this.spans.set(`${index} ${joint.id}`, span);
      if (span) return span.run;
    }
    return timesShares(shares, member);
  }

  /**
   * How much of each point of a part is carried along by the far end of a
   * joint's bone without being turned: what hangs on the next joint outwards.
   * Under the raised collarbone that is the shoulder blade, the arm and what
   * lies on them; the collarbone itself turns.
   */
  private carriedBy(index: number, joint: Joint, rest: Float32Array, group: string): Shares {
    const next = this.joints.find((other) => other.chain === joint.chain && other.from === (joint.from ?? 0) + 1);
    const hangs = next && this.hanging.get(next.id);
    if (!next || !hangs) return 0;
    if (hangs.whole.has(index)) return 1;
    if (HARD_GROUPS.has(group) || !hangs.partly.has(index)) return 0;
    return this.member(index, joint.chain, next.from!, group === 'skin' ? SKIN_BAND : undefined, rest);
  }

  private member(index: number, chain: string, level: number, band: number | undefined, rest: Float32Array): Shares {
    const key = `${index} ${chain} ${level} ${band ?? ''}`;
    let member = this.members.get(key);
    if (member === undefined) this.members.set(key, (member = membership(rest, this.bonesNear(chain, level), chain, this.beyond, band, level)));
    return member;
  }

  /**
   * From which level on the bones of a joint's limb count as hanging on it.
   * The skin lies over the shoulder blade and does not go with it: there it
   * follows the arm alone.
   */
  private levelOf(joint: Joint, group: string): number {
    if (joint.from === undefined) return 1;
    return group === 'skin' && joint.from === 0 ? 1 : joint.from;
  }

  /** Puts one joint, or every joint, back to rest. */
  rest(jointId?: string): void {
    const chains = new Set<string>();
    for (const joint of this.joints) {
      if (jointId && joint.id !== jointId) continue;
      if (this.pose[joint.id]) {
        delete this.pose[joint.id];
        chains.add(joint.chain);
      }
    }
    for (const chain of chains) this.apply(chain);
  }

  atRest(): boolean {
    return Object.values(this.pose).every((axes) => Object.values(axes).every((angle) => angle === 0));
  }

  /** Bends again what is bent: after a layer has loaded, its parts are still at rest. */
  refresh(): void {
    for (const chain of this.chainParts.keys()) {
      if (this.bent.has(chain) || this.turnsOf(chain).length > 0) this.apply(chain);
    }
  }

  /**
   * By how much a part is longer or shorter than at rest, as a share of its
   * rest length: 0.1 is ten per cent longer. Measured along the part's own
   * middle line in this drawing. Null if the part is not loaded.
   */
  lengthChange(partIndex: number): number | null {
    const buffers = this.model.poseBuffers(partIndex);
    if (!buffers) return null;
    const along = this.directionOf(partIndex, buffers.rest);
    const before = pathLength(buffers.rest, buffers.rest, along);
    const after = pathLength(buffers.rest, buffers.positions, along);
    return before > 0 ? after / before - 1 : null;
  }

  /** The drawn length of a part as it is now, in metres; null if the part is not loaded. */
  lengthNow(partIndex: number): number | null {
    const buffers = this.model.poseBuffers(partIndex);
    return buffers ? pathLength(buffers.rest, buffers.positions, this.directionOf(partIndex, buffers.rest)) : null;
  }

  /** The direction in which a part is longest at rest: its length is measured along its own middle line that way. */
  private directionOf(partIndex: number, rest: Float32Array): Vec3 {
    let direction = this.directions.get(partIndex);
    if (!direction) {
      direction = longestDirection(rest);
      this.directions.set(partIndex, direction);
    }
    return direction;
  }

  /** The box around parts as they are drawn now; null if none of them is loaded. */
  boundsNow(parts: readonly number[]): { min: [number, number, number]; max: [number, number, number] } | null {
    const min: [number, number, number] = [Infinity, Infinity, Infinity];
    const max: [number, number, number] = [-Infinity, -Infinity, -Infinity];
    for (const index of parts) {
      const points = this.model.poseBuffers(index)?.positions;
      if (!points) continue;
      for (let i = 0; i < points.length; i += 3) {
        for (let k = 0; k < 3; k++) {
          const v = points[i + k]!;
          if (v < min[k]!) min[k] = v;
          if (v > max[k]!) max[k] = v;
        }
      }
    }
    return Number.isFinite(min[0]) ? { min, max } : null;
  }

  /**
   * The bones that can decide whether a point belongs to a limb: the limb's
   * own, and every other within a hand's breadth of them. The rest of the
   * skeleton is too far to be the nearest bone of a point of this limb.
   */
  private bonesNear(chain: string, level = 1): readonly BoneLine[] {
    const key = `${chain} ${level}`;
    let near = this.nearBones.get(key);
    if (near) return near;
    const own = this.bones.filter((bone) => bone.chain === chain && (bone.after ?? 1) >= level);
    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];
    for (const bone of own) {
      for (const end of [bone.a, bone.b]) {
        for (let k = 0; k < 3; k++) {
          min[k] = Math.min(min[k]!, end[k]!);
          max[k] = Math.max(max[k]!, end[k]!);
        }
      }
    }
    const reach = 0.25;
    const inside = (p: readonly number[]) => [0, 1, 2].every((k) => p[k]! >= min[k]! - reach && p[k]! <= max[k]! + reach);
    near = this.bones.filter((bone) => bone.chain === chain || inside(bone.a) || inside(bone.b));
    this.nearBones.set(key, near);
    return near;
  }

  /**
   * The joints of a limb that are turned, from the far end towards the
   * trunk; the turns of one joint in a fixed order, whichever was made first.
   */
  private turnsOf(chain: string): { joint: Joint; axis: string; angle: number }[] {
    const turns: { joint: Joint; axis: string; angle: number }[] = [];
    for (const joint of this.joints) {
      if (joint.chain !== chain) continue;
      for (const [axis, angle] of Object.entries(this.pose[joint.id] ?? {})) {
        if (angle !== 0) turns.push({ joint, axis, angle });
      }
    }
    return inOrder(turns);
  }

  private apply(chain: string): void {
    const turnedHere = this.turnsOf(chain);
    if (turnedHere.length === 0 && !this.bent.has(chain)) return;
    const turnedIn = new Map<string, { joint: Joint; axis: string; angle: number }[]>([[chain, turnedHere]]);
    for (const index of this.chainParts.get(chain) ?? []) {
      const buffers = this.model.poseBuffers(index);
      if (!buffers) continue;
      const part = this.catalog.parts[index]!;
      // A part is bent from rest each time, so it needs the turns of every limb it lies in: the skin's arm stays bent when a leg moves.
      const turned = (this.partChains.get(index) ?? [chain]).flatMap((other) => {
        let turns = turnedIn.get(other);
        if (!turns) turnedIn.set(other, (turns = this.turnsOf(other)));
        return turns;
      });
      const turns: Turn[] = turned.map(({ joint, axis, angle }) => {
        const shares = this.sharesFor(index, joint, buffers.rest, part.group, part.id);
        const turn: Turn = { joint, axis: joint.axes[axis]!, angle, shares, span: this.spans.get(`${index} ${joint.id}`) ?? undefined };
        if (shares !== 0 && joint.slides?.axes.includes(axis)) {
          const carried = this.carriedBy(index, joint, buffers.rest, part.group);
          if (carried !== 0) turn.carried = { end: joint.slides.end, shares: carried };
        }
        return turn;
      });
      // A turn moves the far ends of the part's bands at the joints nearer the trunk, which are made after it.
      const bands = new Map<Joint, Span>();
      for (const turn of turns) if (turn.span) bands.set(turn.joint, turn.span);
      if (bands.size > 0) {
        for (const turn of turns) {
          const ends = [...bands].filter(([joint]) => joint.chain === turn.joint.chain && joint.order < turn.joint.order);
          if (ends.length > 0) turn.carriesEnds = ends.map(([, span]) => ({ span, share: typeof turn.shares === 'number' ? turn.shares : turn.shares[span.far]! }));
        }
      }
      bend(buffers.rest, buffers.positions, turns, buffers.restNormals ?? undefined, buffers.normals ?? undefined);
      buffers.changed();
    }
    if (turnedHere.length > 0) this.bent.add(chain);
    else this.bent.delete(chain);
  }
}
