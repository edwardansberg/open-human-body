import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { MOVEMENTS, marksFor, nearEndOf, plainName } from '../src/content/movements';
import { bend, membership, pathLength, shareAt, sharesOf, timesShares, turnInPlace, type Joint, type JointsFile } from '../src/model/movement';
import type { ModelIndex } from '../src/model/types';

const dataDir = join(__dirname, '..', 'public', 'data');
const index = JSON.parse(readFileSync(join(dataDir, 'index.json'), 'utf8')) as ModelIndex;
const joints = JSON.parse(readFileSync(join(dataDir, 'joints.json'), 'utf8')) as JointsFile;
const part = (name: string) => index.parts.find((p) => p.name === name);

/** A hinge at the origin: its axis is x, the limb hangs down along -y. */
const hinge: Joint = {
  id: 'test',
  name: 'test',
  side: 'left',
  chain: 'left-test',
  order: 1,
  point: [0, 0, 0],
  along: [0, -1, 0],
  zone: 0.05,
  axes: { flexion: [1, 0, 0] },
  carries: [],
  measured: '',
};

describe('the geometry of bending', () => {
  it('gives a point above the joint no share, a point below it the whole, and half at the joint', () => {
    expect(shareAt(hinge, 0, 0.2, 0)).toBe(0);
    expect(shareAt(hinge, 0, -0.2, 0)).toBe(1);
    expect(shareAt(hinge, 0, 0, 0)).toBeCloseTo(0.5);
    expect(shareAt(hinge, 0.3, -0.02, 0.1)).toBeGreaterThan(0.5);
  });

  it('turns a point around an axis and keeps its distance from it', () => {
    const p = new Float32Array([0, -1, 0]);
    turnInPlace(p, 0, [0, 0, 0], [1, 0, 0], Math.PI / 2);
    expect(p[0]).toBeCloseTo(0);
    expect(p[1]).toBeCloseTo(0);
    expect(p[2]).toBeCloseTo(-1);
  });

  it('turns a bone as a whole and leaves a bone above the joint where it is', () => {
    const below = new Float32Array([0, -0.01, 0, 0, -0.3, 0]);
    const above = new Float32Array([0, 0.3, 0, 0, 0.01, 0]);
    expect(sharesOf(hinge, below, true, false)).toBe(1);
    expect(sharesOf(hinge, above, true, false)).toBe(0);
    // The kneecap lies at the joint and goes with the shin.
    expect(sharesOf(hinge, above, true, true)).toBe(1);
    const out = new Float32Array(6);
    bend(below, out, [{ joint: hinge, axis: hinge.axes.flexion!, angle: Math.PI / 2, shares: 1 }]);
    // Both points stay at their distance from the joint: the bone did not bend.
    expect(Math.hypot(out[3]!, out[4]!, out[5]!)).toBeCloseTo(0.3);
    expect(Math.hypot(out[3]! - out[0]!, out[4]! - out[1]!, out[5]! - out[2]!)).toBeCloseTo(0.29);
  });

  it('bends a muscle that crosses the joint: shorter on the inside of the bend, longer on the outside', () => {
    const strip = (z: number) => {
      const points: number[] = [];
      for (let y = 0.2; y >= -0.2001; y -= 0.01) points.push(0, y, z);
      return new Float32Array(points);
    };
    // A positive angle around x carries the hanging limb towards -z: -z is the inside of the bend.
    const lengths = [-0.03, 0.03].map((z) => {
      const rest = strip(z);
      const out = new Float32Array(rest.length);
      const shares = sharesOf(hinge, rest, false, false);
      bend(rest, out, [{ joint: hinge, axis: hinge.axes.flexion!, angle: Math.PI / 2, shares }]);
      // The far end has turned a quarter circle.
      expect(out[out.length - 2]).toBeCloseTo(-z, 1);
      return pathLength(rest, out, hinge.along, 40) / pathLength(rest, rest, hinge.along, 40);
    });
    expect(lengths[0]).toBeLessThan(0.95);
    expect(lengths[1]).toBeGreaterThan(1.05);
  });

  it('puts everything back at an angle of zero', () => {
    const rest = new Float32Array([0, -0.1, 0.02, 0.01, -0.3, 0]);
    const out = new Float32Array(6).fill(9);
    bend(rest, out, [{ joint: hinge, axis: hinge.axes.flexion!, angle: 0, shares: 1 }]);
    expect([...out]).toEqual([...rest]);
  });
});

describe('the joints measured by the build', () => {
  it('are the elbows and the knees so far, each in its bone and on its side', () => {
    expect(joints.joints.map((j) => j.id).sort()).toEqual(['left-elbow', 'left-knee', 'right-elbow', 'right-knee']);
    for (const joint of joints.joints) {
      const bone = part(`${joint.side} ${joint.id.endsWith('elbow') ? 'humerus' : 'femur'}`)!;
      for (const k of [0, 1, 2]) {
        expect(joint.point[k]!, joint.id).toBeGreaterThan(bone.min[k]!);
        expect(joint.point[k]!, joint.id).toBeLessThan(bone.max[k]!);
      }
      // At the lower end of the bone, and on the joint's side of the body.
      expect(joint.point[1]).toBeLessThan(bone.min[1]! + (bone.max[1]! - bone.min[1]!) * 0.1);
      expect(Math.sign(joint.point[0])).toBe(joint.side === 'left' ? 1 : -1);
      // The axis runs across the body, the limb hangs down, and the two are at a right angle.
      const axis = joint.axes.flexion!;
      expect(Math.abs(axis[0])).toBeGreaterThan(0.9);
      expect(joint.along[1]).toBeLessThan(-0.9);
      expect(Math.abs(axis[0] * joint.along[0] + axis[1] * joint.along[1] + axis[2] * joint.along[2])).toBeLessThan(0.01);
    }
  });

  it('bend the elbow forwards and the knee backwards', () => {
    for (const joint of joints.joints) {
      const p = new Float32Array([joint.point[0] + joint.along[0] * 0.2, joint.point[1] + joint.along[1] * 0.2, joint.point[2] + joint.along[2] * 0.2]);
      const before = p[2]!;
      turnInPlace(p, 0, joint.point, joint.axes.flexion!, Math.PI / 4);
      if (joint.id.endsWith('elbow')) expect(p[2], joint.id).toBeGreaterThan(before + 0.05);
      else expect(p[2], joint.id).toBeLessThan(before - 0.05);
    }
  });

  it('are the file that the index names', () => {
    expect(index.movement.file).toBe('joints.json');
    expect(index.movement.bytes).toBe(readFileSync(join(dataDir, 'joints.json')).byteLength);
  });

  it('sort the parts of the limbs: an arm has its bones and muscles, and nothing of the trunk or the other side', () => {
    const ids = (chain: string) => new Set([...joints.chains[chain]!.parts, ...joints.chains[chain]!.mixed]);
    const arm = ids('left-arm');
    const leg = ids('left-leg');
    for (const name of ['left humerus', 'left ulna', 'left radius', 'left brachialis', 'long head of left biceps brachii', 'left median nerve']) {
      expect(arm.has(part(name)!.id), name).toBe(true);
    }
    for (const name of ['left femur', 'left tibia', 'left patella', 'left vastus lateralis', 'left semitendinosus', 'left patellar ligament', 'left anterior cruciate ligament']) {
      expect(leg.has(part(name)!.id), name).toBe(true);
    }
    // Bones are whole: in their limb, never in part.
    for (const name of ['left humerus', 'left femur']) expect(joints.chains[name.includes('humerus') ? 'left-arm' : 'left-leg']!.parts, name).toContain(part(name)!.id);
    for (const name of ['left scapula', 'left hip bone', 'left kidney', 'left twelfth rib', 'right humerus', 'right femur', 'manubrium']) {
      expect(arm.has(part(name)!.id) || leg.has(part(name)!.id), name).toBe(false);
    }
    // A part that spans both hands and both feet is in all four limbs, in part; so is the skin.
    for (const name of ['set of dorsal digital arteries', 'skin']) {
      for (const chain of Object.values(joints.chains)) expect(chain.mixed, name).toContain(part(name)!.id);
    }
    expect(joints.chains['left-leg']!.mixed).toContain(part('set of perforating veins')!.id);
    expect(joints.chains['left-arm']!.mixed).toContain(part('common palmar digital vein')!.id);
    for (const chain of Object.values(joints.chains)) {
      expect(new Set([...chain.parts, ...chain.mixed]).size).toBe(chain.parts.length + chain.mixed.length);
    }
    // The kneecap goes with the shin.
    expect(joints.joints.find((j) => j.id === 'left-knee')!.carries).toEqual([part('left patella')!.id]);
  });
});

describe('the limb a point belongs to', () => {
  const bones = joints.bones;

  it('is the limb of the nearest bone, with a smooth step where two are equally near', () => {
    const elbow = joints.joints.find((j) => j.id === 'left-elbow')!;
    const hand = part('left capitate')!;
    const middleOfHand = [(hand.min[0] + hand.max[0]) / 2, (hand.min[1] + hand.max[1]) / 2, (hand.min[2] + hand.max[2]) / 2];
    const mirrored = [-middleOfHand[0]!, middleOfHand[1]!, middleOfHand[2]!];
    const points = new Float32Array([...middleOfHand, ...mirrored, 0, 1.2, 0.05, elbow.point[0], elbow.point[1] - 0.1, elbow.point[2]]);
    const shares = membership(points, bones, 'left-arm') as Float32Array;
    expect([...shares]).toEqual([1, 0, 0, 1]);
    expect(membership(points.slice(3, 9), bones, 'left-arm')).toBe(0);
    expect(membership(points.slice(0, 3), bones, 'left-arm')).toBe(1);
  });

  it('multiplies with the share at the joint', () => {
    expect(timesShares(1, 0.5)).toBe(0.5);
    expect([...(timesShares(new Float32Array([1, 0.5]), new Float32Array([0.5, 0.5])) as Float32Array)]).toEqual([0.5, 0.25]);
    expect(timesShares(0, new Float32Array([1, 1]))).toBe(0);
    expect([...(timesShares(new Float32Array([0.2, 1]), 1) as Float32Array)]).toEqual([expect.closeTo(0.2), 1]);
  });
});

describe('the table of movements', () => {
  const sides = ['left', 'right'] as const;

  it('has, for every joint of the build, its pairs of movements, and no other', () => {
    const built = new Set(joints.joints.map((j) => j.id.replace(/^(left|right)-/, '')));
    expect(new Set(MOVEMENTS.map((m) => m.joint))).toEqual(built);
    for (const movements of MOVEMENTS) {
      for (const pair of movements.pairs) {
        for (const side of sides) expect(joints.joints.find((j) => j.id === `${side}-${movements.joint}`)!.axes[pair.axis], pair.axis).toBeDefined();
      }
    }
  });

  it('names for every row the parts of the model, on both sides, and the passage it follows', () => {
    for (const movements of MOVEMENTS) {
      expect(movements.sources.roles).toMatch(/Gray.*1918/);
      for (const pair of movements.pairs) {
        for (const movement of [pair.forth, pair.back]) {
          expect(movement.name.length, movement.id).toBeGreaterThan(5);
          expect(movement.term.length, movement.id).toBeGreaterThan(5);
          expect(movement.limit, movement.id).toBeGreaterThan(0);
          expect(movement.limitSource, movement.id).toMatch(/CDC|set by eye/);
          for (const row of movement.roles) {
            expect(row.source, row.name).toMatch(/^Gray 1918, p\. \d+: /);
            expect(row.does.length, row.name).toBeGreaterThan(10);
            expect(['works', 'tight', 'slack'], row.name).toContain(row.role);
            for (const name of row.parts) {
              for (const side of sides) {
                const found = index.parts.filter((p) => p.side === side && plainName(p.name) === name);
                expect(found.length, `${side} ${name}`).toBe(1);
              }
            }
            if (row.today) {
              expect(row.today.says.length, row.name).toBeGreaterThan(20);
              expect(row.today.source.length, row.name).toBeGreaterThan(10);
            }
          }
        }
      }
    }
  });

  it('marks the parts of the moved side only', () => {
    const elbow = MOVEMENTS.find((m) => m.joint === 'elbow')!.pairs[0]!;
    const rows = marksFor(elbow, 'forth', 'left', index.parts);
    const marked = rows.flatMap((r) => r.parts.map((i) => index.parts[i]!));
    expect(marked.length).toBeGreaterThan(5);
    for (const p of marked) expect(p.side, p.name).toBe('left');
    expect(marked.map((p) => p.name)).toContain('left brachialis');
    expect(marked.map((p) => p.name)).not.toContain('right brachialis');
  });

  it('says works for the muscles of the movement and gives way for those of its opposite', () => {
    const elbow = MOVEMENTS.find((m) => m.joint === 'elbow')!.pairs[0]!;
    const byName = (direction: 'forth' | 'back') => Object.fromEntries(marksFor(elbow, direction, 'left', index.parts).map((r) => [r.row.name, r.mark]));
    expect(byName('forth')).toMatchObject({ 'biceps brachii': 'works', brachialis: 'works', 'triceps brachii': 'gives way' });
    expect(byName('back')).toMatchObject({ 'triceps brachii': 'works', 'biceps brachii': 'gives way' });
    // Where today's teaching differs from the reference, the part is marked as that, not as a fact.
    expect(byName('back')['extensors of the wrist']).toBe('differs');
    expect(byName('forth')['extensors of the wrist']).toBeUndefined();
    const knee = MOVEMENTS.find((m) => m.joint === 'knee')!.pairs[0]!;
    const kneeMarks = Object.fromEntries(marksFor(knee, 'forth', 'right', index.parts).map((r) => [r.row.name, r.mark]));
    expect(kneeMarks).toMatchObject({ 'patellar ligament': 'tight', 'collateral ligaments': 'slack', 'posterior cruciate ligament': 'differs', 'quadriceps femoris': 'gives way' });
  });

  it('calls a ligament tight or slack only near the end of the movement, and tightening or slackening before', () => {
    const knee = MOVEMENTS.find((m) => m.joint === 'knee')!.pairs[0]!;
    // Bending: 138 degrees is the end; straightening: the end is at rest.
    expect(nearEndOf(knee, 'forth', 60)).toBe(false);
    expect(nearEndOf(knee, 'forth', 130)).toBe(true);
    expect(nearEndOf(knee, 'back', 99)).toBe(false);
    expect(nearEndOf(knee, 'back', 8)).toBe(true);
    const onTheWay = Object.fromEntries(marksFor(knee, 'back', 'left', index.parts, false).map((r) => [r.row.name, r.mark]));
    expect(onTheWay).toMatchObject({ 'collateral ligaments': 'tightens', 'cruciate ligaments': 'tightens', 'quadriceps femoris': 'works' });
    const atTheEnd = Object.fromEntries(marksFor(knee, 'back', 'left', index.parts, true).map((r) => [r.row.name, r.mark]));
    expect(atTheEnd).toMatchObject({ 'collateral ligaments': 'tight', 'cruciate ligaments': 'tight' });
    const bending = Object.fromEntries(marksFor(knee, 'forth', 'left', index.parts, false).map((r) => [r.row.name, r.mark]));
    expect(bending).toMatchObject({ 'patellar ligament': 'tightens', 'collateral ligaments': 'slackens' });
  });
});
