// The Move mode's hands: holds the position of every joint and bends the
// parts of a limb when one changes. The geometry is in ../model/movement.ts;
// this file connects it to the meshes.
import type { Catalog } from '../model/catalog';
import { alongColumn, bend, columnTable, geared, hasHandle, inOrder, levelAt, longestDirection, membership, nearer, pathLength, shareAt, sharesOf, spanOf, tied, timesShares, turnInPlace, type BoneLine, type Column, type ColumnStep, type Joint, type JointsFile, type Pose, type Shares, type Span, type Turn } from '../model/movement';
import type { Vec3 } from '../model/types';
import { HARD_GROUPS, type BodyModel, type PoseBuffers } from './body-model';

/** What the graphics card is given to make the spine's bend: the bent column, or null at rest, and each carried part's levels. */
export interface ColumnCard {
  column(step: ColumnStep | null): void;
  levels(partIndex: number, levels: Shares): void;
}

/** Over how many metres the skin passes from what a joint of the shoulder girdle carries to what stays: wide, so that it is drawn out and not cut. Set by eye. */
const SKIN_BAND = 0.08;
/**
 * Over how many metres the skin and the fasciae pass from the trunk to a
 * limb at the limb's first joint, the shoulder and the hip: wide, so that
 * they are drawn out over a hand's breadth and not cut along a line. Set
 * by eye.
 */
const WRAP_BAND = 0.06;
/** The same step between one limb and another, the hand beside the thigh and the two thighs: narrow, they are not grown together. */
const LIMB_BAND = 0.015;
/** Metres above and below a pin of the spine over which soft parts bend at it: more than the bones' own stretch, so that flesh and skin are bent and not creased. Set by eye. */
const SOFT_ZONE = 0.03;
/** Over how many metres a soft part passes from what goes with the head to what follows the neck by its height. Set by eye. */
const HEAD_BAND = 0.09;
/** How far below the lowest pin of the neck a point can lie and still be asked whether it belongs to the head, in metres. */
const HEAD_REACH = 0.12;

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
  /** The spine as the build measured it; null if it measured none. */
  private readonly column: Column | null;
  /** The bones and cartilages that bend with the spine by their height. */
  private readonly bending: ReadonlySet<string>;
  /** The level of each point of a part on the spine, computed once. */
  private readonly levels = new Map<number, Shares>();
  /** The level at which each limb hangs on the spine. */
  private readonly rootLevels = new Map<string, number>();
  /** The spine as it is bent now; null at rest. */
  private columnStep: ColumnStep | null = null;
  /** The lowest pin that is turned now: nothing under it is moved by the spine. Infinity at rest. */
  private columnFrom = Infinity;
  /** The lowest pin that was turned when the spine's parts were last drawn: under it they stand at rest on the screen. */
  private drawnFrom = Infinity;
  /** The highest level of each part's points, computed once. */
  private readonly topLevels = new Map<number, number>();
  /**
   * Where the spine's bend goes when the graphics card makes it (column-card.ts): the app's body model. Null: the
   * main processor bends every point by the column too, as the tests do. With it, a part that only the spine moves
   * is not bent here at all; a part that a limb also moves is bent here by the limb's turns alone.
   */
  private card: ColumnCard | null = null;
  /** The parts whose levels the card has been given. */
  private readonly cardLevels = new Set<number>();
  /** Set when the card is switched on or off: the next bend bends every part again, the spine's own too. */
  private cardFresh = false;
  /** The pins that a joint leads: the joints of the fingers under "fingers". */
  private readonly led = new Map<string, Joint[]>();
  /** The bones of one finger or toe, and the other bones of its limb: key "limb finger". */
  private readonly rayBones = new Map<string, { own: BoneLine[]; others: BoneLine[] }>();

  constructor(
    private readonly catalog: Catalog,
    private readonly model: BodyModel,
    file: JointsFile,
  ) {
    this.joints = file.joints;
    this.bones = file.bones;
    this.beyond = file.beyond;
    for (const joint of file.joints) {
      if (joint.of) this.led.set(joint.of, [...(this.led.get(joint.of) ?? []), joint]);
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
    this.column = file.column && file.joints.some((joint) => joint.pins) ? file.column : null;
    this.bending = new Set(this.column?.bends ?? []);
    if (this.column) {
      // The spine carries everything that reaches above its lowest pin, and the arms whole, however low the hands hang.
      const low = this.column.pins[0]!.point[1] - SOFT_ZONE;
      const carried = new Set<number>();
      catalog.parts.forEach((part, index) => {
        if (part.max[1] > low) carried.add(index);
      });
      for (const [chain, indices] of this.chainParts) if (chain.endsWith('-arm')) for (const index of indices) carried.add(index);
      this.chainParts.set('spine', [...carried]);
      for (const index of carried) this.partChains.set(index, [...(this.partChains.get(index) ?? []), 'spine']);
    }
  }

  /** Lets the graphics card make the spine's bend, or, with null, the main processor again. Bends everything again. */
  setCard(card: ColumnCard | null): void {
    this.card = card;
    this.cardLevels.clear();
    this.cardFresh = true;
    this.drawnFrom = Infinity;
    this.refresh();
  }

  /** Whether the graphics card makes the spine's bend. */
  onCard(): boolean {
    return this.card !== null;
  }

  joint(id: string): Joint | undefined {
    return this.joints.find((j) => j.id === id);
  }

  /** The angle of a joint around one of its axes, in radians. */
  angle(jointId: string, axis: string): number {
    return this.pose[jointId]?.[axis] ?? 0;
  }

  /** The joints that have been turned since the last layer arrived. */
  private readonly sorted = new Set<string>();

  /** Turns a joint to an angle, in radians, and bends its limb. */
  setAngle(jointId: string, axis: string, angle: number): void {
    const joint = this.joint(jointId);
    if (!joint || !joint.axes[axis]) throw new Error(`No joint "${jointId}" with the axis "${axis}".`);
    (this.pose[jointId] ??= {})[axis] = angle;
    this.apply([joint.chain]);
    this.sorted.add(jointId);
  }

  /**
   * Turns many joints at once, to angles in radians, and bends each limb
   * once: a pose of a stride. A joint that is not named keeps its angle.
   * Six calls of `setAngle` for the two legs would bend each leg three times.
   */
  setAngles(turns: readonly { jointId: string; axis: string; angle: number }[]): void {
    const chains = new Set<string>();
    for (const { jointId, axis, angle } of turns) {
      const joint = this.joint(jointId);
      if (!joint || !joint.axes[axis]) throw new Error(`No joint "${jointId}" with the axis "${axis}".`);
      const axes = (this.pose[jointId] ??= {});
      if ((axes[axis] ?? 0) === angle) continue;
      axes[axis] = angle;
      chains.add(joint.chain);
      this.sorted.add(jointId);
    }
    this.apply(chains);
  }

  /**
   * Is this the joint's first turn since a layer arrived? Then every point of
   * its parts is sorted to a bone before anything moves, which can hold the
   * page for seconds; the app says so on the screen first.
   */
  firstTurn(jointId: string): boolean {
    return !this.sorted.has(jointId);
  }

  /** A layer has loaded: its parts are sorted at the next turn of each joint. */
  partsArrived(): void {
    this.sorted.clear();
  }

  /** The joints of a limb that a grabbed place can move, from the far end towards the trunk: those with a movement that follows the pointer. */
  private handles(chains: readonly string[]): Joint[] {
    return this.joints.filter((joint) => chains.includes(joint.chain) && !joint.span && !joint.pins && !joint.of && Object.keys(joint.axes).some((axis) => hasHandle(joint, axis))).sort((a, b) => b.order - a.order);
  }

  /** Where a joint begins on the limb: itself, or for the fingers and toes the first pin of each of them. */
  private firstPins(joint: Joint): Joint[] {
    return joint.leads ? (this.led.get(joint.id) ?? []).filter((pin) => pin.order === joint.order) : [joint];
  }

  /** How much each of some points belongs to one finger or toe: by the bones of that finger among the bones of its limb. */
  private inRay(points: Float32Array, joint: Joint): Shares {
    const key = joint.ray ? `${joint.chain} ray ${joint.ray}` : `${joint.chain} block ${joint.block}`;
    let sets = this.rayBones.get(key);
    if (!sets) {
      // A pin of a finger has the bones of its finger; the sole has the bones of the foot under the talus.
      const mine = (bone: BoneLine) => (joint.ray ? bone.ray === joint.ray : bone.block === joint.block);
      const limb = this.bones.filter((bone) => bone.chain === joint.chain && bone.after === undefined);
      this.rayBones.set(key, (sets = { own: limb.filter(mine), others: limb.filter((bone) => !mine(bone)) }));
    }
    return nearer(points, sets.own, sets.others, this.beyond, joint.band ?? 0.004);
  }

  /**
   * The shares of a part for a pin of a finger or toe, held to that finger:
   * a bone by its middle, anything soft point by point. Only the points that
   * the pin would turn are asked.
   */
  private ofRay(joint: Joint, rest: Float32Array, shares: Shares): Shares {
    if ((!joint.ray && !joint.block) || shares === 0) return shares;
    if (typeof shares === 'number') {
      const middle = new Float32Array(3);
      for (let i = 0; i < rest.length; i++) middle[i % 3] = middle[i % 3]! + rest[i]! / (rest.length / 3);
      const member = this.inRay(middle, joint);
      return (typeof member === 'number' ? member : member[0]!) >= 0.5 ? shares : 0;
    }
    const asked: number[] = [];
    for (let k = 0; k < shares.length; k++) if (shares[k]! > 0) asked.push(k);
    if (asked.length === 0) return 0;
    const points = new Float32Array(asked.length * 3);
    for (let i = 0; i < asked.length; i++) points.set(rest.subarray(asked[i]! * 3, asked[i]! * 3 + 3), i * 3);
    const member = this.inRay(points, joint);
    if (typeof member === 'number') return member === 0 ? 0 : shares;
    const out = new Float32Array(shares.length);
    let any = false;
    for (let i = 0; i < asked.length; i++) {
      const share = shares[asked[i]!]! * member[i]!;
      out[asked[i]!] = share;
      if (share > 0) any = true;
    }
    return any ? out : 0;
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
      for (const first of this.firstPins(joint)) {
        const shares = this.sharesFor(partIndex, first, buffers.rest, part.group, part.id);
        const mean = typeof shares === 'number' ? shares : shares.reduce((sum, v) => sum + v, 0) / shares.length;
        if (mean >= 0.5) return joint;
      }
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
   * the place as it is drawn; the rule is about the rest position. What
   * hangs on no limb and lies in the head or on the neck is the neck's. The
   * trunk has no handle: a drag on the chest turns the view, as it did, and
   * the trunk is bent with its sliders.
   */
  jointAt(partIndex: number, vertex: number | null, point: Vec3): Joint | null {
    return this.limbJointAt(partIndex, vertex, point) ?? this.neckAt(partIndex, vertex);
  }

  /** The neck, if the grabbed place lies above its lowest pin: in the head or on the neck. */
  private neckAt(partIndex: number, vertex: number | null): Joint | null {
    const neck = this.joints.filter((joint) => joint.pins).sort((a, b) => b.pins!.first - a.pins!.first)[0];
    const buffers = this.column && neck ? this.model.poseBuffers(partIndex) : null;
    if (!neck || !buffers || !(this.partChains.get(partIndex) ?? []).includes('spine')) return null;
    return this.levelOfPlace(partIndex, buffers.rest, vertex) > neck.pins!.first + 1 ? neck : null;
  }

  /**
   * The level of one point of a part. Sorting every point of the skin to its
   * bones takes about a second, which a drag on the chest would have to wait
   * for: until the part has been bent once, the grabbed point alone is sorted.
   */
  private levelOfPlace(index: number, rest: Float32Array, vertex: number | null): number {
    const at = vertex !== null && vertex * 3 + 2 < rest.length ? vertex : null;
    const known = this.levels.get(index);
    if (known !== undefined || HARD_GROUPS.has(this.catalog.parts[index]!.group)) {
      const levels = known ?? this.levelsFor(index, rest);
      return typeof levels === 'number' ? levels : at !== null ? levels[at]! : 0;
    }
    const levels = this.levelsNew(index, at !== null ? rest.slice(at * 3, at * 3 + 3) : new Float32Array(0), false);
    return typeof levels === 'number' ? levels : (levels[0] ?? 0);
  }

  private limbJointAt(partIndex: number, vertex: number | null, point: Vec3): Joint | null {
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
        const below = this.firstPins(joint).some((first) => {
          if (shareAt(first, at[0], at[1], at[2]) < 0.5) return false;
          if (!first.ray) return true;
          const member = this.inRay(one, first);
          return (typeof member === 'number' ? member : member[0]!) >= 0.5;
        });
        if (below && lies(chain, 1, partly)) return joint;
      }
    }
    return null;
  }

  /**
   * Where a joint's point and one of its axes are now: the joints nearer
   * the trunk carry the farther ones with them, and the spine carries the
   * limbs. The neck stands on the bent trunk.
   */
  placeOf(joint: Joint, axis: string): { point: Vec3; axis: Vec3 } {
    return this.carried(joint, joint.axes[axis]!);
  }

  /** Where a joint's point is now, and which way its limb runs from it: `along`, carried like an axis. */
  alongOf(joint: Joint): { point: Vec3; along: Vec3 } {
    const now = this.carried(joint, joint.along);
    return { point: now.point, along: now.axis };
  }

  private carried(joint: Joint, direction: Vec3): { point: Vec3; axis: Vec3 } {
    const origin = joint.pivot ?? joint.point;
    const two = new Float32Array([...origin, origin[0] + direction[0], origin[1] + direction[1], origin[2] + direction[2]]);
    const carry = () => {
      const level = joint.pins ? joint.pins.first : this.rootLevel(joint.chain);
      if (this.columnStep && level > 0) alongColumn(two, undefined, this.columnStep, level);
      return { point: [two[0]!, two[1]!, two[2]!] as Vec3, axis: [two[3]! - two[0]!, two[4]! - two[1]!, two[5]! - two[2]!] as Vec3 };
    };
    if (joint.pins) return carry();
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
    return carry();
  }

  /** The level at which a limb hangs on the spine: an arm where its collarbone meets the breastbone, the lower jaw with the head above every pin, a leg under all of them. */
  private rootLevel(chain: string): number {
    let level = this.rootLevels.get(chain);
    if (level !== undefined) return level;
    const pins = this.column?.pins ?? [];
    const collarbone = this.joints.find((joint) => joint.chain === chain && joint.from === -1);
    level = chain === 'jaw' || chain === 'head' ? pins.length : chain.endsWith('-arm') && collarbone ? levelAt(pins, (collarbone.pivot ?? collarbone.point)[1]) : 0;
    this.rootLevels.set(chain, level);
    return level;
  }

  /**
   * The level of each point of a part on the spine: how many pins lie under
   * it and carry it. A vertebra has the level the build gave it. What goes
   * with the head lies above every pin, and what hangs on a collarbone has
   * the level of that collarbone's inner end, wherever it lies itself: the
   * hanging hand goes with the shoulder. Any other bone or cartilage goes
   * whole, by the height of its middle, except those that bend. Everything
   * else goes point by point by its height at rest; where a soft part passes
   * from the neck to the head or from the chest to an arm, its points pass
   * from the one level to the other.
   */
  private levelsFor(index: number, rest: Float32Array): Shares {
    let levels = this.levels.get(index);
    if (levels === undefined) this.levels.set(index, (levels = this.levelsNew(index, rest)));
    return levels;
  }

  /** `kept` is false when `rest` is not the whole part: then nothing of it is remembered. */
  private levelsNew(index: number, rest: Float32Array, kept = true): Shares {
    const column = this.column;
    const part = this.catalog.parts[index]!;
    if (!column) return 0;
    const pins = column.pins;
    const fixed = column.levels[part.id];
    if (fixed !== undefined) return fixed;
    if (this.whole.has(`${index} head`)) return pins.length;
    // Where the part hangs on something that has a level of its own, and how much of each point does.
    const hung: { level: number; member: Shares }[] = [];
    const hard = HARD_GROUPS.has(part.group);
    for (const joint of this.joints) {
      if (joint.from !== -1) continue;
      const hangs = this.hanging.get(joint.id);
      if (hangs?.whole.has(index)) return this.rootLevel(joint.chain);
      if (hangs?.partly.has(index) && !hard) {
        const band = part.group === 'skin' ? SKIN_BAND : undefined;
        const member = kept ? this.member(index, joint.chain, -1, band, rest) : membership(rest, this.bonesNear(joint.chain, -1), joint.chain, this.beyond, band, -1);
        hung.push({ level: this.rootLevel(joint.chain), member });
      }
    }
    const n = rest.length / 3;
    if (hard && !this.bending.has(part.id)) {
      let y = 0;
      for (let i = 1; i < rest.length; i += 3) y += rest[i]!;
      return levelAt(pins, y / (n || 1));
    }
    if (this.mixed.has(`${index} head`) && !hard) hung.push({ level: pins.length, member: this.headMember(rest, part.group === 'skin' ? SKIN_BAND : HEAD_BAND) });
    const least = hard ? 0 : SOFT_ZONE;
    const out = new Float32Array(n);
    let same = true;
    for (let k = 0; k < n; k++) {
      let level = 0;
      let left = 1;
      for (const { level: at, member } of hung) {
        const share = typeof member === 'number' ? member : member[k]!;
        level += share * at;
        left -= share;
      }
      if (left > 0) level += left * levelAt(pins, rest[k * 3 + 1]!, least);
      else if (left < 0) level /= 1 - left;
      out[k] = level;
      if (level !== out[0]) same = false;
    }
    return same ? (out[0] ?? 0) : out;
  }

  /** The highest level that a point of the part has. */
  private topLevel(index: number, rest: Float32Array): number {
    let top = this.topLevels.get(index);
    if (top === undefined) {
      const levels = this.levelsFor(index, rest);
      top = typeof levels === 'number' ? levels : levels.reduce((a, b) => Math.max(a, b), 0);
      this.topLevels.set(index, top);
    }
    return top;
  }

  /** How much each point belongs to the head: asked only of the points near it, the rest is far below. */
  private headMember(rest: Float32Array, band: number): Shares {
    const neck = this.joints.find((joint) => joint.pins && joint.pins.first > 0);
    const from = this.column!.pins[neck?.pins?.first ?? 0]!.point[1] - HEAD_REACH;
    const near: number[] = [];
    for (let k = 0; k < rest.length / 3; k++) if (rest[k * 3 + 1]! > from) near.push(k);
    if (near.length === 0) return 0;
    const points = new Float32Array(near.length * 3);
    near.forEach((k, i) => points.set(rest.subarray(k * 3, k * 3 + 3), i * 3));
    const member = membership(points, this.bonesNear('head', 1, HEAD_REACH), 'head', this.beyond, band);
    if (member === 0) return 0;
    const out = new Float32Array(rest.length / 3);
    near.forEach((k, i) => (out[k] = typeof member === 'number' ? member : member[i]!));
    return out;
  }

  /** The spine as its joints stand now: every pin with the turns that its joint gives it, each by the pin's share. Null at rest. */
  private columnNow(): ColumnStep | null {
    if (!this.column) return null;
    const turns: [Vec3, number][][] = this.column.pins.map(() => []);
    let any = false;
    this.columnFrom = Infinity;
    for (const { joint, axis, angle } of this.turnsOf('spine')) {
      if (!joint.pins) continue;
      (joint.pins.shares[axis] ?? []).forEach((share, n) => {
        if (share === 0) return;
        turns[joint.pins!.first + n]?.push([joint.axes[axis]!, angle * share]);
        this.columnFrom = Math.min(this.columnFrom, joint.pins!.first + n);
        any = true;
      });
    }
    return any ? columnTable(this.column.pins, turns) : null;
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
    // A muscle that is tied at both ends, from the jaw to the hyoid bone: each point by how near it lies to which end.
    const tie = joint.ties?.find((t) => t.part === id);
    if (tie) return tied(rest, tie.turns, tie.stays);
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
      if (shares === 0 || hard || !partly) return this.ofRay(joint, rest, shares);
    }
    // A part that hangs on the joint only in part: each point by the bone it is nearest to.
    const level = this.levelOf(joint, group);
    const wraps = group === 'skin' || group === 'fascia';
    const member =
      wraps && !hangs && this.roots.get(joint.chain) === joint
        ? this.wrapped(index, joint.chain, rest)
        : this.member(index, joint.chain, level, hangs && wraps ? SKIN_BAND : undefined, rest);
    // A muscle between the trunk and what hangs on the joint follows it by its run, from where it leaves the trunk to its far end: at the limb's first joint, at the shoulder blade and at the collarbone.
    if (group === 'muscle' && (hangs || this.roots.get(joint.chain) === joint)) {
      const span = spanOf(rest, member);
      this.spans.set(`${index} ${joint.id}`, span);
      if (span) return span.run;
    }
    return this.ofRay(joint, rest, timesShares(shares, member));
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
    return this.member(index, joint.chain, next.from!, group === 'skin' || group === 'fascia' ? SKIN_BAND : undefined, rest);
  }

  /**
   * How much each point of the skin or of a fascia belongs to a limb at the
   * limb's first joint. Towards the trunk the step is wide (WRAP_BAND): the
   * skin is one sheet from the chest onto the arm and is drawn out there.
   * Towards another limb it is narrow: the hand lies beside the thigh and is
   * not grown to it. Computed once.
   */
  private wrapped(index: number, chain: string, rest: Float32Array): Shares {
    const key = `${index} ${chain} wrapped`;
    let member = this.members.get(key);
    if (member !== undefined) return member;
    const bones = this.bonesNear(chain);
    const own = bones.filter((bone) => bone.chain === chain && bone.after === undefined);
    const otherLimb = (bone: BoneLine) => bone.chain !== null && bone.chain !== chain && bone.chain !== 'head' && bone.after === undefined;
    const limbs = bones.filter(otherLimb);
    const trunk = bones.filter((bone) => !own.includes(bone) && !otherLimb(bone));
    const wide = nearer(rest, own, trunk, this.beyond, WRAP_BAND);
    member = wide === 0 || limbs.length === 0 ? wide : timesShares(wide, nearer(rest, own, limbs, this.beyond, LIMB_BAND));
    this.members.set(key, member);
    return member;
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
    this.apply(chains);
  }

  atRest(): boolean {
    return Object.values(this.pose).every((axes) => Object.values(axes).every((angle) => angle === 0));
  }

  /** Bends again what is bent: after a layer has loaded, its parts are still at rest. */
  refresh(): void {
    this.apply(this.chainParts.keys());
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
    const after = pathLength(buffers.rest, this.drawn(partIndex, buffers), along);
    return before > 0 ? after / before - 1 : null;
  }

  /** The drawn length of a part as it is now, in metres; null if the part is not loaded. */
  lengthNow(partIndex: number): number | null {
    const buffers = this.model.poseBuffers(partIndex);
    return buffers ? pathLength(buffers.rest, this.drawn(partIndex, buffers), this.directionOf(partIndex, buffers.rest)) : null;
  }

  /** A part's points as they are drawn: with the spine's bend, also when the graphics card makes it. */
  private drawn(partIndex: number, buffers: PoseBuffers): Float32Array {
    return this.card ? this.model.drawnPoints(partIndex) : buffers.positions;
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
      const buffers = this.model.poseBuffers(index);
      if (!buffers) continue;
      const points = this.drawn(index, buffers);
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
  private bonesNear(chain: string, level = 1, reach = 0.25): readonly BoneLine[] {
    const key = `${chain} ${level} ${reach}`;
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
      // A joint that leads pins turns nothing itself; a pin takes its part of the leading joint's angle.
      if (joint.chain !== chain || joint.leads) continue;
      for (const [axis, value] of Object.entries(this.pose[joint.of ?? joint.id] ?? {})) {
        const angle = joint.of ? geared(joint, axis, value) : value;
        if (angle !== 0 && joint.axes[axis]) turns.push({ joint, axis, angle });
      }
    }
    return inOrder(turns);
  }

  /**
   * Bends the parts of limbs whose joints have changed, each part once
   * however many of those limbs it lies in: the skin lies in all of them.
   */
  private apply(changed: Iterable<string>): void {
    const turnedIn = new Map<string, { joint: Joint; axis: string; angle: number }[]>();
    const turnsIn = (chain: string) => {
      let turns = turnedIn.get(chain);
      if (!turns) turnedIn.set(chain, (turns = this.turnsOf(chain)));
      return turns;
    };
    const chains = [...new Set(changed)].filter((chain) => turnsIn(chain).length > 0 || this.bent.has(chain));
    if (chains.length === 0) return;
    // The spine carries every limb: it is bent anew from its joints, and made after all the limbs' own turns.
    const column = (this.columnStep = this.columnNow());
    // When the spine alone has changed, what lies under its lowest turned pin, now and before, is as it was: the trunk and the arms when the neck moves.
    // "Before" is what was last drawn, not what was last worked out: when everything is put to rest, a limb's turn
    // works the column out at rest before the spine's own parts are drawn.
    const spine = chains.includes('spine');
    const card = this.card;
    const fresh = this.cardFresh;
    this.cardFresh = false;
    if (card && spine) {
      // The card needs each carried part's levels once, before it bends it.
      if (column) {
        for (const index of this.chainParts.get('spine') ?? []) {
          if (this.cardLevels.has(index)) continue;
          const buffers = this.model.poseBuffers(index);
          if (!buffers) continue;
          card.levels(index, this.levelsFor(index, buffers.rest));
          this.cardLevels.add(index);
        }
      }
      card.column(column);
    }
    const untouched = spine && !card ? Math.min(this.drawnFrom, this.columnFrom) : 0;
    if (spine) this.drawnFrom = card ? Infinity : this.columnFrom;
    // The spine's own joints turn the column, not a part: as a limb's turns they are none.
    const limbTurns = (chain: string) => (chain === 'spine' ? [] : turnsIn(chain));
    const done = new Set<number>();
    for (const chain of chains) {
      for (const index of this.chainParts.get(chain) ?? []) {
        if (done.has(index)) continue;
        // On the card the spine bends nothing here; a limb that has changed bends its parts in its own turn.
        if (card && chain === 'spine' && !fresh) continue;
        const buffers = this.model.poseBuffers(index);
        if (!buffers) continue;
        const part = this.catalog.parts[index]!;
        // A part that only the spine moves and that lies under its lowest turned pin is skipped here; if a changed limb has it too, it is bent there.
        if (chain === 'spine' && untouched > 0 && this.topLevel(index, buffers.rest) <= untouched) continue;
        done.add(index);
        // A part is bent from rest each time, so it needs the turns of every limb it lies in: the skin's arm stays bent when a leg moves.
        const turned = (this.partChains.get(index) ?? [chain]).flatMap(limbTurns);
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
        const carried = !card && column && (this.partChains.get(index) ?? []).includes('spine');
        bend(buffers.rest, buffers.positions, turns, buffers.restNormals ?? undefined, buffers.normals ?? undefined, carried ? column : undefined, carried ? this.levelsFor(index, buffers.rest) : 0);
        buffers.changed();
      }
    }
    for (const chain of chains) {
      if (turnsIn(chain).length > 0) this.bent.add(chain);
      else this.bent.delete(chain);
    }
  }
}
