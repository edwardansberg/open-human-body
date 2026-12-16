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
function moverWith(points: Record<string, number[][]>): { mover: Mover; now: (name: string) => number[][]; posedOnly: (name: string) => void; bends: (name: string) => number } {
  const buffers = new Map<number, PoseBuffers>();
  const hidden = new Set<number>();
  const bent = new Map<number, number>();
  for (const [name, list] of Object.entries(points)) {
    const rest = new Float32Array(list.flat());
    const index = partIndex(name);
    buffers.set(index, { rest, restNormals: null, positions: rest.slice(), normals: null, changed: () => bent.set(index, (bent.get(index) ?? 0) + 1) } as unknown as PoseBuffers);
  }
  const model = {
    poseBuffers: (i: number) => buffers.get(i) ?? null,
    posed: (i: number) => (hidden.has(i) ? undefined : buffers.get(i)),
  } as unknown as BodyModel;
  const now = (name: string) => {
    const p = buffers.get(partIndex(name))!.positions;
    return Array.from({ length: p.length / 3 }, (_, k) => [p[k * 3]!, p[k * 3 + 1]!, p[k * 3 + 2]!]);
  };
  return { mover: new Mover(catalog, model, joints), now, posedOnly: (name) => hidden.add(partIndex(name)), bends: (name) => bent.get(partIndex(name)) ?? 0 };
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

  it('is bent once in a pose of many limbs and the spine, and lands where turning one joint at a time puts it', () => {
    const pose = [
      { jointId: 'left-elbow', axis: 'flexion', angle: radians(70) },
      { jointId: 'left-shoulder', axis: 'flexion', angle: radians(20) },
      { jointId: 'right-knee', axis: 'flexion', angle: radians(40) },
      { jointId: 'trunk', axis: 'flexion', angle: radians(8) },
    ];
    const together = moverWith({ skin: [forearm, shin, chest] });
    together.mover.setAngles(pose);
    expect(together.bends('skin')).toBe(1);
    const apart = moverWith({ skin: [forearm, shin, chest] });
    for (const { jointId, axis, angle } of pose) apart.mover.setAngle(jointId, axis, angle);
    expect(together.now('skin')).toEqual(apart.now('skin'));
    for (const k of [0, 1, 2]) expect(far(together.now('skin')[k]!, [forearm, shin, chest][k]!)).toBeGreaterThan(0.005);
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

  it('knows a joint\'s first turn, which the app announces: once for each joint, and again after a layer has arrived', () => {
    const { mover } = moverWith({ skin: [forearm, shin] });
    expect(mover.firstTurn('left-elbow')).toBe(true);
    mover.setAngle('left-elbow', 'flexion', radians(30));
    expect(mover.firstTurn('left-elbow')).toBe(false);
    // Another joint has not had its turn yet, not even one of the same limb.
    expect(mover.firstTurn('left-wrist')).toBe(true);
    expect(mover.firstTurn('trunk')).toBe(true);
    mover.partsArrived();
    expect(mover.firstTurn('left-elbow')).toBe(true);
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

describe('the turn of the bent knee', () => {
  it('turns the shin, the foot and the kneecap around the shin as it then lies, and leaves the thigh', () => {
    for (const side of ['left', 'right']) {
      const out = side === 'left' ? 1 : -1;
      const knee = joint(`${side}-knee`);
      const ankle = joint(`${side}-ankle`).point;
      const thigh = below(knee, -0.2);
      const toes: [number, number, number] = [ankle[0], ankle[1] - 0.03, ankle[2] + 0.1];
      const front = index.parts.find((p) => p.name === `${side} patella`)!;
      const kneecap = [(front.min[0] + front.max[0]) / 2, (front.min[1] + front.max[1]) / 2, (front.min[2] + front.max[2]) / 2];
      const points = { [`${side} femur`]: [thigh], [`${side} tibia`]: [below(knee, 0.1), [...ankle]], [`${side} second metatarsal bone`]: [toes], [`${side} patella`]: [kneecap] };
      const bent = moverWith(points);
      bent.mover.setAngle(`${side}-knee`, 'flexion', radians(90));
      const turned = moverWith(points);
      turned.mover.setAngle(`${side}-knee`, 'flexion', radians(90));
      turned.mover.setAngle(`${side}-knee`, 'medial rotation', radians(-20));
      // The thigh stays. The ankle lies on the line of the turn and stays where the bend put it, within millimetres.
      expect(far(turned.now(`${side} femur`)[0]!, thigh), side).toBeLessThan(1e-6);
      expect(far(turned.now(`${side} tibia`)[1]!, bent.now(`${side} tibia`)[1]!), side).toBeLessThan(0.004);
      // The toes go outwards, away from the other leg, and keep their distance from the ankle: the foot is turned, not bent.
      const toesBent = bent.now(`${side} second metatarsal bone`)[0]!;
      const toesTurned = turned.now(`${side} second metatarsal bone`)[0]!;
      expect(toesTurned[0]! * out, side).toBeGreaterThan(toesBent[0]! * out + 0.02);
      expect(far(toesTurned, turned.now(`${side} tibia`)[1]!), side).toBeCloseTo(far(toes, ankle), 4);
      // The kneecap goes with the shin, as in bending.
      expect(far(turned.now(`${side} patella`)[0]!, bent.now(`${side} patella`)[0]!), side).toBeGreaterThan(0.01);
      // The same pose whichever slider was moved first.
      const other = moverWith(points);
      other.mover.setAngle(`${side}-knee`, 'medial rotation', radians(-20));
      other.mover.setAngle(`${side}-knee`, 'flexion', radians(90));
      expect(far(other.now(`${side} second metatarsal bone`)[0]!, toesTurned), side).toBeLessThan(1e-6);
      // Back to rest.
      turned.mover.rest();
      expect(far(turned.now(`${side} second metatarsal bone`)[0]!, toes), side).toBeLessThan(1e-6);
    }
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

describe('the collarbone and the shoulder blade', () => {
  const collar = joint('left-clavicle');
  const blade = joint('left-scapula');
  const shoulder = joint('left-shoulder');
  const upperArm = below(shoulder, 0.15);
  const elbow = below(shoulder, 0.28);
  const onCollar: [number, number, number] = [(collar.point[0] + blade.point[0]) / 2, (collar.point[1] + blade.point[1]) / 2, (collar.point[2] + blade.point[2]) / 2];
  const onBlade: [number, number, number] = [blade.point[0] - 0.04, blade.point[1] - 0.1, blade.point[2] - 0.04];
  const bones = () => moverWith({ 'left clavicle': [onCollar], 'left scapula': [onBlade], 'left humerus': [upperArm, elbow], 'body of sternum': [[0, 1.3, 0.13]] });
  const from = (a: readonly number[], b: readonly number[]) => [a[0]! - b[0]!, a[1]! - b[1]!, a[2]! - b[2]!];

  it('are measured where the collarbone ends: at the breastbone and at the top of the shoulder', () => {
    expect(Math.abs(collar.point[0])).toBeLessThan(0.04);
    expect(blade.point[0]).toBeGreaterThan(0.1);
    expect(far(collar.point, blade.point)).toBeGreaterThan(0.1);
    expect(far(blade.point, shoulder.point)).toBeLessThan(0.06);
    expect(collar.slides?.end).toEqual(blade.point);
    // The right side is the left in a mirror, within what two halves of a body differ.
    const right = joint('right-scapula');
    expect(far([-right.point[0], right.point[1], right.point[2]], blade.point)).toBeLessThan(0.01);
    expect(far([-right.axes['upward rotation']![0], right.axes['upward rotation']![1], right.axes['upward rotation']![2]], blade.axes['upward rotation']!.map((v) => -v))).toBeLessThan(0.1);
  });

  it('lift the arm without turning it when the collarbone is raised', () => {
    const { mover, now } = bones();
    mover.setAngle('left-clavicle', 'elevation', radians(30));
    const [high, low] = now('left humerus') as [number[], number[]];
    const lift = from(high, upperArm);
    // Both points of the humerus and the point of the blade go the same way: up, by what the collarbone's outer end rises.
    expect(far(from(low, elbow), lift)).toBeLessThan(1e-6);
    expect(far(from(now('left scapula')[0]!, onBlade), lift)).toBeLessThan(1e-6);
    expect(lift[1]!).toBeGreaterThan(0.04);
    expect(lift[1]!).toBeLessThan(0.09);
    // The collarbone itself turns at the breastbone, and the breastbone stays.
    expect(far(now('left clavicle')[0]!, collar.point)).toBeCloseTo(far(onCollar, collar.point), 5);
    expect(now('left clavicle')[0]![1]! - onCollar[1]).toBeGreaterThan(0.02);
    expect(far(now('body of sternum')[0]!, [0, 1.3, 0.13])).toBeLessThan(1e-6);
    // The shoulder's own joint has gone up with them, and its axes point as before.
    const placed = mover.placeOf(shoulder, 'abduction');
    expect(far(from(placed.point, shoulder.point), lift)).toBeLessThan(1e-6);
    expect(far(placed.axis, shoulder.axes.abduction!)).toBeLessThan(1e-6);
  });

  it('swing the arm around the chest when the collarbone is drawn forwards', () => {
    const { mover, now } = bones();
    mover.setAngle('left-clavicle', 'protraction', radians(20));
    const [high, low] = now('left humerus') as [number[], number[]];
    expect(high[2]! - upperArm[2]).toBeGreaterThan(0.02);
    // A turn around the upright axis at the breastbone: every point keeps its height and its distance from that axis.
    for (const [after, before] of [[high, upperArm], [low, elbow], [now('left scapula')[0]!, onBlade]] as const) {
      expect(after[1]!).toBeCloseTo(before[1]!, 5);
      expect(Math.hypot(after[0]! - collar.point[0], after[2]! - collar.point[2])).toBeCloseTo(Math.hypot(before[0]! - collar.point[0], before[2]! - collar.point[2]), 5);
    }
  });

  it('carry the arm above the shoulder when the blade turns, and leave the collarbone', () => {
    const { mover, now } = bones();
    mover.setAngle('left-shoulder', 'abduction', radians(90));
    const level = now('left humerus')[1]![1]!;
    mover.setAngle('left-scapula', 'upward rotation', radians(60));
    expect(now('left humerus')[1]![1]! - level).toBeGreaterThan(0.12);
    expect(far(now('left clavicle')[0]!, onCollar)).toBeLessThan(1e-6);
    expect(far(now('left scapula')[0]!, blade.point)).toBeCloseTo(far(onBlade, blade.point), 5);
    mover.rest();
    expect(far(now('left humerus')[1]!, elbow)).toBeLessThan(1e-6);
  });

  it('are grabbed at the collarbone, the blade as well: its own turn has a slider and no handle', () => {
    const { mover } = bones();
    expect(mover.jointOf(partIndex('left scapula'))?.id).toBe('left-clavicle');
    expect(mover.jointOf(partIndex('left clavicle'))?.id).toBe('left-clavicle');
    expect(mover.jointOf(partIndex('left humerus'))?.id).toBe('left-shoulder');
    expect(mover.jointOf(partIndex('body of sternum'))).toBeNull();
  });

  it('carry what lies on the blade whole, and leave what lies on the ribs under it', () => {
    const names = (id: string, list: 'whole' | 'partly') => (joint(id)[list] ?? []).map((part) => index.parts.find((p) => p.id === part)!.name);
    for (const name of ['left scapula', 'left humerus', 'left supraspinatus', 'left subscapularis', 'left infraspinatus muscle', 'left teres major', 'short head of left biceps brachii']) {
      expect(names('left-scapula', 'whole'), name).toContain(name);
    }
    expect(names('left-scapula', 'whole')).not.toContain('left clavicle');
    expect(names('left-clavicle', 'whole')).toContain('left clavicle');
    for (const name of ['left iliocostalis thoracis', 'left serratus posterior superior', 'external intercostal muscle', 'left first rib']) {
      for (const list of ['whole', 'partly'] as const) expect(names('left-scapula', list), name).not.toContain(name);
    }
    // The shoulder's own joint is as it was: the muscle from the ribs to the blade is no part of the arm.
    const arm = joints.chains['left-arm']!;
    const serratus = index.parts.find((p) => p.name === 'left serratus anterior')!.id;
    expect([...arm.parts, ...arm.mixed]).not.toContain(index.parts.find((p) => p.name === 'left scapula')!.id);
    expect(arm.parts).not.toContain(serratus);
  });
});
