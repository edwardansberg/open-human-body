// The Move mode's hands, on the real joints and the real list of parts, with
// a model that holds a few points for each part instead of its meshes.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { Catalog } from '../src/model/catalog';
import { inOrder, shareAt, turnRank, type Joint, type JointsFile } from '../src/model/movement';
import type { ModelIndex } from '../src/model/types';
import type { BodyModel, PoseBuffers } from '../src/viewer/body-model';
import { Mover } from '../src/viewer/mover';

const dataDir = join(__dirname, '..', 'public', 'data');
const index = JSON.parse(readFileSync(join(dataDir, 'index.json'), 'utf8')) as ModelIndex;
const joints = JSON.parse(readFileSync(join(dataDir, 'joints.json'), 'utf8')) as JointsFile;
const catalog = new Catalog(index);
const partIndex = (name: string) => {
  const found = index.parts.findIndex((p) => p.name === name);
  if (found < 0) throw new Error(`no part "${name}"`);
  return found;
};
const joint = (id: string) => joints.joints.find((j) => j.id === id)!;
/** A point of a limb: so far below a joint, along the limb. */
const below = (j: Joint, metres: number): [number, number, number] => [j.point[0] + j.along[0] * metres, j.point[1] + j.along[1] * metres, j.point[2] + j.along[2] * metres];

/** A mover over parts that are given as points. */
function moverWith(points: Record<string, number[][]>): { mover: Mover; now: (name: string) => number[][]; posedOnly: (name: string) => void } {
  const buffers = new Map<number, PoseBuffers>();
  const hidden = new Set<number>();
  for (const [name, list] of Object.entries(points)) {
    const rest = new Float32Array(list.flat());
    buffers.set(partIndex(name), { rest, restNormals: null, positions: rest.slice(), normals: null, changed: () => {} } as unknown as PoseBuffers);
  }
  const model = {
    poseBuffers: (i: number) => buffers.get(i) ?? null,
    posed: (i: number) => (hidden.has(i) ? undefined : buffers.get(i)),
  } as unknown as BodyModel;
  const now = (name: string) => {
    const p = buffers.get(partIndex(name))!.positions;
    return Array.from({ length: p.length / 3 }, (_, k) => [p[k * 3]!, p[k * 3 + 1]!, p[k * 3 + 2]!]);
  };
  return { mover: new Mover(catalog, model, joints), now, posedOnly: (name) => hidden.add(partIndex(name)) };
}
const far = (a: readonly number[], b: readonly number[]) => Math.hypot(a[0]! - b[0]!, a[1]! - b[1]!, a[2]! - b[2]!);
const radians = (degrees: number) => (degrees * Math.PI) / 180;

describe('a part that lies in several limbs', () => {
  const forearm = below(joint('left-elbow'), 0.12);
  const shin = below(joint('right-knee'), 0.2);
  const chest: [number, number, number] = [0, 1.3, 0.1];

  it('keeps the bend of one limb when another limb moves: the skin', () => {
    const { mover, now } = moverWith({ skin: [forearm, shin, chest] });
    mover.setAngle('left-elbow', 'flexion', radians(90));
    const bentArm = now('skin')[0]!;
    expect(far(bentArm, forearm)).toBeGreaterThan(0.1);
    mover.setAngle('right-knee', 'flexion', radians(60));
    expect(far(now('skin')[0]!, bentArm)).toBeLessThan(1e-6);
    expect(far(now('skin')[1]!, shin)).toBeGreaterThan(0.1);
    expect(far(now('skin')[2]!, chest)).toBeLessThan(1e-6);
    // Putting the knee back leaves the arm bent; putting everything back leaves nothing.
    mover.rest('right-knee');
    expect(far(now('skin')[0]!, bentArm)).toBeLessThan(1e-6);
    expect(far(now('skin')[1]!, shin)).toBeLessThan(1e-6);
    mover.rest();
    expect(far(now('skin')[0]!, forearm)).toBeLessThan(1e-6);
    expect(mover.atRest()).toBe(true);
  });

  it('bends again what was bent, in every limb, when a layer arrives', () => {
    const { mover, now } = moverWith({ skin: [forearm, shin] });
    mover.setAngle('left-elbow', 'flexion', radians(90));
    mover.setAngle('right-knee', 'flexion', radians(60));
    const before = now('skin');
    mover.refresh();
    expect(far(now('skin')[0]!, before[0]!)).toBeLessThan(1e-6);
    expect(far(now('skin')[1]!, before[1]!)).toBeLessThan(1e-6);
  });
});

describe('the order of turns', () => {
  const elbow = below(joint('left-shoulder'), 0.28);

  it('does not depend on which slider was moved first', () => {
    const one = moverWith({ 'left brachialis': [elbow] });
    one.mover.setAngle('left-shoulder', 'flexion', radians(60));
    one.mover.setAngle('left-shoulder', 'abduction', radians(60));
    one.mover.setAngle('left-shoulder', 'medial rotation', radians(30));
    const other = moverWith({ 'left brachialis': [elbow] });
    other.mover.setAngle('left-shoulder', 'medial rotation', radians(30));
    other.mover.setAngle('left-shoulder', 'abduction', radians(60));
    other.mover.setAngle('left-shoulder', 'flexion', radians(60));
    expect(far(one.now('left brachialis')[0]!, other.now('left brachialis')[0]!)).toBeLessThan(1e-6);
    // Back to nothing and on again: still the same pose.
    one.mover.setAngle('left-shoulder', 'abduction', 0);
    one.mover.setAngle('left-shoulder', 'abduction', radians(60));
    expect(far(one.now('left brachialis')[0]!, other.now('left brachialis')[0]!)).toBeLessThan(1e-6);
  });

  it('turns the raised arm around its own length, not across the body', () => {
    const { mover, now } = moverWith({ 'left brachialis': [elbow] });
    mover.setAngle('left-shoulder', 'flexion', radians(90));
    const raised = now('left brachialis')[0]!;
    mover.setAngle('left-shoulder', 'medial rotation', radians(60));
    // The elbow lies on the arm's own line, so turning the arm around itself leaves it where it is.
    expect(far(now('left brachialis')[0]!, raised)).toBeLessThan(0.01);
  });

  it('is: around the limb itself, then sideways, then the rest; far joints first', () => {
    const shoulder = joint('left-shoulder');
    expect(['medial rotation', 'abduction', 'flexion'].map((axis) => turnRank(shoulder, axis))).toEqual([0, 1, 2]);
    expect(turnRank(joint('left-forearm'), 'pronation')).toBe(0);
    const made = inOrder([
      { joint: shoulder, axis: 'flexion' },
      { joint: joint('left-wrist'), axis: 'flexion' },
      { joint: shoulder, axis: 'medial rotation' },
      { joint: joint('left-wrist'), axis: 'abduction' },
      { joint: joint('left-elbow'), axis: 'flexion' },
    ]);
    expect(made.map((t) => `${t.joint.id} ${t.axis}`)).toEqual(['left-wrist abduction', 'left-wrist flexion', 'left-elbow flexion', 'left-shoulder medial rotation', 'left-shoulder flexion']);
  });
});

describe('the joint that a grabbed place hangs on', () => {
  const forearm = below(joint('left-elbow'), 0.12);
  const upperArm = below(joint('left-shoulder'), 0.15);
  const thigh = below(joint('left-hip'), 0.2);
  const chest: [number, number, number] = [0, 1.3, 0.1];

  it('goes by the place for anything soft: a nerve of the whole arm, the skin', () => {
    const { mover } = moverWith({ 'left median nerve': [upperArm, forearm], skin: [upperArm, forearm, thigh, chest] });
    expect(mover.jointAt(partIndex('left median nerve'), 0, upperArm)?.id).toBe('left-shoulder');
    expect(mover.jointAt(partIndex('left median nerve'), 1, forearm)?.id).toBe('left-elbow');
    expect(mover.jointAt(partIndex('skin'), 1, forearm)?.id).toBe('left-elbow');
    expect(mover.jointAt(partIndex('skin'), 2, thigh)?.id).toBe('left-hip');
    expect(mover.jointAt(partIndex('skin'), 3, chest)).toBeNull();
  });

  it('goes by the rest position of a part that is bent, and by the drawn place of one that never was', () => {
    const { mover, now, posedOnly } = moverWith({ 'left median nerve': [upperArm, forearm], 'left brachialis': [upperArm] });
    mover.setAngle('left-elbow', 'flexion', radians(90));
    const drawn = now('left median nerve')[1]! as [number, number, number];
    expect(mover.jointAt(partIndex('left median nerve'), 1, drawn)?.id).toBe('left-elbow');
    posedOnly('left brachialis');
    expect(mover.jointAt(partIndex('left brachialis'), null, upperArm)?.id).toBe('left-shoulder');
  });

  it('goes by the part for a bone, and gives nothing for the trunk', () => {
    const { mover } = moverWith({ 'left humerus': [upperArm, below(joint('left-elbow'), 0.01)], 'left kidney': [chest] });
    expect(mover.jointAt(partIndex('left humerus'), 1, below(joint('left-elbow'), 0.01))?.id).toBe('left-shoulder');
    expect(mover.jointAt(partIndex('left kidney'), 0, chest)).toBeNull();
  });
});

describe('the jaw', () => {
  const jaw = joint('jaw');
  const mandible = index.parts[partIndex('mandible')]!;

  it('carries only what lies at the lower jaw: no band of the colon, no node of the neck', () => {
    for (const id of jaw.carries) {
      const part = index.parts.find((p) => p.id === id)!;
      for (let k = 0; k < 3; k++) {
        expect(part.min[k]!, part.name).toBeGreaterThan(mandible.min[k]! - 0.03);
        expect(part.max[k]!, part.name).toBeLessThan(mandible.max[k]! + 0.03);
      }
    }
    const names = joints.chains.jaw!.parts.map((id) => index.parts.find((p) => p.id === id)!.name);
    expect(names).toContain('left mentalis muscle');
    expect(names).toContain('left digastric');
    expect(names).not.toContain('taenia omentalis');
    expect(names.filter((name) => /node/.test(name) && /jugulo/.test(name))).toEqual([]);
    // Everything in the jaw's list reaches up to the head: nothing of the trunk.
    for (const name of names) expect(index.parts[partIndex(name)]!.max[1]!, name).toBeGreaterThan(mandible.min[1]! - 0.03);
  });

  it('lets go below the chin: the platysma on the chest stays where it is', () => {
    const chin = mandible.min[1]!;
    const x = jaw.point[0];
    const z = jaw.point[2];
    expect(shareAt(jaw, x, chin + 0.01, z)).toBe(1);
    expect(shareAt(jaw, x, chin - 0.05, z)).toBe(0);
    expect(shareAt(jaw, x, chin - 0.2, z)).toBe(0);
    const between = shareAt(jaw, x, chin - 0.02, z);
    expect(between).toBeGreaterThan(0);
    expect(between).toBeLessThan(1);
    expect(shareAt(jaw, x, jaw.pivot![1] + 0.02, z)).toBe(0);
  });
});
