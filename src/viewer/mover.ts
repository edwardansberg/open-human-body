// The Move mode's hands: holds the position of every joint and bends the
// parts of a limb when one changes. The geometry is in ../model/movement.ts;
// this file connects it to the meshes.
import type { Catalog } from '../model/catalog';
import { bend, pathLength, sharesOf, type Joint, type JointsFile, type Pose, type Shares, type Turn } from '../model/movement';
import { HARD_GROUPS, type BodyModel } from './body-model';

export class Mover {
  readonly joints: readonly Joint[];
  /** Angles in radians, by joint and axis. A joint that is not in here is at rest. */
  private readonly pose: Pose = {};
  /** Part indices of each limb. */
  private readonly chainParts = new Map<string, number[]>();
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
    for (const [chain, { parts }] of Object.entries(file.chains)) {
      const indices: number[] = [];
      for (const id of parts) {
        const found = catalog.find(id);
        if (found?.type === 'part') indices.push(found.index);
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
  lengthChange(partIndex: number, joint: Joint): number | null {
    const buffers = this.model.poseBuffers(partIndex);
    if (!buffers) return null;
    const before = pathLength(buffers.rest, buffers.rest, joint.along);
    const after = pathLength(buffers.rest, buffers.positions, joint.along);
    return before > 0 ? after / before - 1 : null;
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
      const turns: Turn[] = turned.map(({ joint, axis, angle }) => {
        const key = `${index} ${joint.id}`;
        let shares = this.shares.get(key);
        if (shares === undefined) {
          shares = sharesOf(joint, buffers.rest, HARD_GROUPS.has(part.group), joint.carries.includes(part.id));
          this.shares.set(key, shares);
        }
        return { joint, axis: joint.axes[axis]!, angle, shares };
      });
      bend(buffers.rest, buffers.positions, turns, buffers.restNormals ?? undefined, buffers.normals ?? undefined);
      buffers.changed();
    }
    if (turned.length > 0) this.bent.add(chain);
    else this.bent.delete(chain);
  }
}
