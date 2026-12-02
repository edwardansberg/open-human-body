// The Move mode's hands: holds the position of every joint and bends the
// parts of a limb when one changes. The geometry is in ../model/movement.ts;
// this file connects it to the meshes.
import type { Catalog } from '../model/catalog';
import { bend, inOrder, longestDirection, membership, pathLength, shareAt, sharesOf, spanOf, timesShares, turnInPlace, type BoneLine, type Joint, type JointsFile, type Pose, type Shares, type Span, type Turn } from '../model/movement';
import type { Vec3 } from '../model/types';
import { HARD_GROUPS, type BodyModel } from './body-model';

export class Mover {
  readonly joints: readonly Joint[];
  /** Angles in radians, by joint and axis. A joint that is not in here is at rest. */
  private readonly pose: Pose = {};
  /** Part indices of each limb: those that lie in it whole and those that lie in it in part. */
  private readonly chainParts = new Map<string, number[]>();
  /** The limbs of each part: one for most, four for the skin and for vessels drawn as one part for both hands and feet. */
  private readonly partChains = new Map<number, string[]>();
  private readonly mixed = new Set<string>();
  /** How much each point of a mixed part belongs to a limb, computed once: key "part limb". */
  private readonly members = new Map<string, Shares>();
  private readonly bones: readonly BoneLine[];
  private readonly beyond: number;
  private readonly nearBones = new Map<string, readonly BoneLine[]>();
  private readonly directions = new Map<number, Vec3>();
  /** Shares of a part for a joint, computed once: key "part joint". */
  private readonly shares = new Map<string, Shares>();
  /** The run of a muscle between the trunk and a limb, computed once: key "part limb"; null if the part has none. */
  private readonly spans = new Map<string, Span | null>();
  /** The first joint of each limb, counted from the trunk. */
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
      const root = this.roots.get(joint.chain);
      if (!root || joint.order < root.order) this.roots.set(joint.chain, joint);
    }
    for (const [chain, { parts, mixed }] of Object.entries(file.chains)) {
      const indices: number[] = [];
      for (const id of [...parts, ...mixed]) {
        const found = catalog.find(id);
        if (found?.type !== 'part') continue;
        indices.push(found.index);
        this.partChains.set(found.index, [...(this.partChains.get(found.index) ?? []), chain]);
        if (mixed.includes(id)) this.mixed.add(`${found.index} ${chain}`);
      }
      this.chainParts.set(chain, indices);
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

  /**
   * The joint that a part hangs on: the farthest joint of its limb below
   * which most of the part lies. Grabbing the forearm gives the elbow, the
   * hand the wrist, the lower jaw the jaw. The forearm's turn has no handle
   * of its own; it is made with its slider. Null for a part of no limb.
   */
  jointOf(partIndex: number): Joint | null {
    const buffers = this.model.poseBuffers(partIndex);
    if (!buffers) return null;
    const part = this.catalog.parts[partIndex]!;
    const chains = this.partChains.get(partIndex) ?? [];
    const candidates = this.joints.filter((joint) => chains.includes(joint.chain) && !joint.span).sort((a, b) => b.order - a.order);
    for (const joint of candidates) {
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
    for (const chain of chains) {
      if (this.mixed.has(`${partIndex} ${chain}`)) {
        const inLimb = membership(one, this.bonesNear(chain), chain, this.beyond);
        if ((typeof inLimb === 'number' ? inLimb : inLimb[0]!) < 0.5) continue;
      }
      const candidates = this.joints.filter((joint) => joint.chain === chain && !joint.span).sort((a, b) => b.order - a.order);
      return candidates.find((joint) => shareAt(joint, at[0], at[1], at[2]) >= 0.5) ?? null;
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
      turnInPlace(two, 0, turn.joint.pivot ?? turn.joint.point, about, turn.angle);
      turnInPlace(two, 3, turn.joint.pivot ?? turn.joint.point, about, turn.angle);
    }
    return { point: [two[0]!, two[1]!, two[2]!], axis: [two[3]! - two[0]!, two[4]! - two[1]!, two[5]! - two[2]!] };
  }

  /** The shares of a part for a joint, computed once. */
  private sharesFor(index: number, joint: Joint, rest: Float32Array, group: string, id: string): Shares {
    const key = `${index} ${joint.id}`;
    let shares = this.shares.get(key);
    if (shares === undefined) {
      shares = sharesOf(joint, rest, HARD_GROUPS.has(group), joint.carries.includes(id), joint.stays.includes(id));
      // A part that lies in the limb only in part: each point by the bone it is nearest to. A bone does not bend: it goes by its middle alone.
      if (shares !== 0 && !HARD_GROUPS.has(group) && this.mixed.has(`${index} ${joint.chain}`)) {
        const memberKey = `${index} ${joint.chain}`;
        let member = this.members.get(memberKey);
        if (member === undefined) {
          member = membership(rest, this.bonesNear(joint.chain), joint.chain, this.beyond);
          this.members.set(memberKey, member);
        }
        const span = this.roots.get(joint.chain) === joint ? this.spanFor(index, joint.chain, rest, group, member) : null;
        // A muscle between trunk and limb follows the limb's first joint by its run, from where it leaves the trunk to its far end.
        shares = span ? span.run : timesShares(shares, member);
      }
      this.shares.set(key, shares);
    }
    return shares;
  }

  /** The run of a muscle that lies in a limb only in part; null for any other part. */
  private spanFor(index: number, chain: string, rest: Float32Array, group: string, member: Shares): Span | null {
    if (group !== 'muscle') return null;
    const key = `${index} ${chain}`;
    let span = this.spans.get(key);
    if (span === undefined) this.spans.set(key, (span = spanOf(rest, member)));
    return span;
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
  private bonesNear(chain: string): readonly BoneLine[] {
    let near = this.nearBones.get(chain);
    if (near) return near;
    const own = this.bones.filter((bone) => bone.chain === chain);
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
    this.nearBones.set(chain, near);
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
        const span = this.spans.get(`${index} ${joint.chain}`) ?? undefined;
        const turn: Turn = { joint, axis: joint.axes[axis]!, angle, shares };
        if (span && this.roots.get(joint.chain) === joint) turn.span = span;
        else if (span) turn.carriesEnd = { span, share: shareAt(joint, span.to[0], span.to[1], span.to[2]) };
        return turn;
      });
      bend(buffers.rest, buffers.positions, turns, buffers.restNormals ?? undefined, buffers.normals ?? undefined);
      buffers.changed();
    }
    if (turnedHere.length > 0) this.bent.add(chain);
    else this.bent.delete(chain);
  }
}
