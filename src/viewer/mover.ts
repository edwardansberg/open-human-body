// The Move mode's hands: holds the position of every joint and bends the
// parts of a limb when one changes. The geometry is in ../model/movement.ts;
// this file connects it to the meshes.
import type { Catalog } from '../model/catalog';
import { bend, longestDirection, membership, pathLength, sharesOf, timesShares, turnInPlace, type BoneLine, type Joint, type JointsFile, type Pose, type Shares, type Turn } from '../model/movement';
import type { Vec3 } from '../model/types';
import { HARD_GROUPS, type BodyModel } from './body-model';

export class Mover {
  readonly joints: readonly Joint[];
  /** Angles in radians, by joint and axis. A joint that is not in here is at rest. */
  private readonly pose: Pose = {};
  /** Part indices of each limb: those that lie in it whole and those that lie in it in part. */
  private readonly chainParts = new Map<string, number[]>();
  private readonly mixed = new Set<string>();
  private readonly bones: readonly BoneLine[];
  private readonly beyond: number;
  private readonly nearBones = new Map<string, readonly BoneLine[]>();
  private readonly directions = new Map<number, Vec3>();
  /** Shares of a part for a joint, computed once: key "part joint". */
  private readonly shares = new Map<string, Shares>();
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
    for (const [chain, { parts, mixed }] of Object.entries(file.chains)) {
      const indices: number[] = [];
      for (const id of [...parts, ...mixed]) {
        const found = catalog.find(id);
        if (found?.type !== 'part') continue;
        indices.push(found.index);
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
    const chains = [...this.chainParts].filter(([, parts]) => parts.includes(partIndex)).map(([chain]) => chain);
    const candidates = this.joints.filter((joint) => chains.includes(joint.chain) && !joint.span).sort((a, b) => b.order - a.order);
    for (const joint of candidates) {
      const shares = this.sharesFor(partIndex, joint, buffers.rest, part.group, part.id);
      const mean = typeof shares === 'number' ? shares : shares.reduce((sum, v) => sum + v, 0) / shares.length;
      if (mean >= 0.5) return joint;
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
        shares = timesShares(shares, membership(rest, this.bonesNear(joint.chain), joint.chain, this.beyond));
      }
      this.shares.set(key, shares);
    }
    return shares;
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

  /** The joints of a limb that are turned, from the far end towards the trunk. */
  private turnsOf(chain: string): { joint: Joint; axis: string; angle: number }[] {
    const turns: { joint: Joint; axis: string; angle: number }[] = [];
    for (const joint of this.joints) {
      if (joint.chain !== chain) continue;
      for (const [axis, angle] of Object.entries(this.pose[joint.id] ?? {})) {
        if (angle !== 0) turns.push({ joint, axis, angle });
      }
    }
    return turns.sort((a, b) => b.joint.order - a.joint.order);
  }

  private apply(chain: string): void {
    const turned = this.turnsOf(chain);
    if (turned.length === 0 && !this.bent.has(chain)) return;
    for (const index of this.chainParts.get(chain) ?? []) {
      const buffers = this.model.poseBuffers(index);
      if (!buffers) continue;
      const part = this.catalog.parts[index]!;
      const turns: Turn[] = turned.map(({ joint, axis, angle }) => ({
        joint,
        axis: joint.axes[axis]!,
        angle,
        shares: this.sharesFor(index, joint, buffers.rest, part.group, part.id),
      }));
      bend(buffers.rest, buffers.positions, turns, buffers.restNormals ?? undefined, buffers.normals ?? undefined);
      buffers.changed();
    }
    if (turned.length > 0) this.bent.add(chain);
    else this.bent.delete(chain);
  }
}
