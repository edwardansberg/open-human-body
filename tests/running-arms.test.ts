import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { JointsFile } from '../src/model/movement';
import { ANGLES, armAtRest, asFile, directions, drawnDirections, landings, measureArm, nameOf, readArm, readMotion, turnsFor, twoTurns, turned } from '../tools/running/arms.mjs';
import arms from '../tools/running/arm-measures.json';

// The study's file is not in the repository, so these tests make their own small files in its form.
const joints = (JSON.parse(readFileSync(join(__dirname, '..', 'public', 'data', 'joints.json'), 'utf8')) as JointsFile).joints;
// The lower ends of the forearm's bones, near enough for a test.
const ends = { 'right radius': [-0.263, 0.892, 0.115], 'right ulna': [-0.239, 0.891, 0.1155], 'left radius': [0.263, 0.892, 0.115], 'left ulna': [0.239, 0.8915, 0.1155] };
const SIDES = [['r', 'right'], ['l', 'left']] as const;

/** A model in the study's form: a straight arm of 30 and 25 centimetres with square axes, mirrored on the left. */
function modelOf(): string {
  const one = (side: 'r' | 'l') => {
    const m = side === 'r' ? 1 : -1;
    const joint = (name: string, at: number[], axes: [string, number[]][]) => `<CustomJoint name="${name}_${side}"><location_in_parent>${at.join(' ')}</location_in_parent>${axes.map(([angle, axis], i) => `<TransformAxis name="r${i}"><coordinate> ${angle}_${side} </coordinate><is_rotation>true</is_rotation><axis>${axis.join(' ')}</axis></TransformAxis>`).join('')}<TransformAxis name="t"><coordinate></coordinate><is_rotation>false</is_rotation><axis>1 0 0</axis></TransformAxis></CustomJoint>`;
    const marker = (name: string, at: number[]) => `<Marker name="${side.toUpperCase()}${name}"><location>${at.join(' ')}</location></Marker>`;
    return [
      joint('acromial', [0, 0.4, 0.17 * m], [['arm_flex', [0, 0, 1]], ['arm_add', [m, 0, 0]], ['arm_rot', [0, m, 0]]]),
      joint('elbow', [0, -0.3, 0], [['elbow_flex', [0, 0, 1]]]),
      joint('radioulnar', [0, 0, 0], [['pro_sup', [0, m, 0]]]),
      marker('LEL', [0, -0.3, 0.04 * m]), marker('MEL', [0, -0.3, -0.04 * m]),
      marker('FAradius', [0, -0.25, 0.03 * m]), marker('FAulna', [0, -0.25, -0.03 * m]),
    ].join('\n');
  };
  return one('r') + one('l');
}
const table = (names: string[], rows: number[][]) => ['name x', 'endheader', '', names.join('\t'), ...rows.map((r) => r.join('\t'))].join('\r\n');
const close = (got: number[], want: number[], digits = 6) => got.forEach((v, i) => expect(v).toBeCloseTo(want[i]!, digits));

describe('the tool that works the arm\'s angles out of the measured runner', () => {
  it('reads the asked columns of a motion table, by name or by place, and stops at a missing one', () => {
    const text = table(['time', 'a', 'b', 'a'], [[0, 1, 2, 3], [0.01, 4, 5, 6]]);
    expect(readMotion(text, ['time', 'b'])).toEqual([[0, 0.01], [2, 5]]);
    expect(readMotion(text, [3])).toEqual([[3, 6]]);
    expect(() => readMotion(text, ['c'])).toThrow(/no column "c"/);
    expect(() => readMotion('a\tb\n1\t2', ['a'])).toThrow(/endheader/);
  });

  it('finds a landing where the force comes to stay, not where it flickers', () => {
    const force = Array.from({ length: 400 }, (_, i) => (i >= 100 && i < 130 ? 60 : (i >= 250 && i < 350) ? 900 : 0));
    expect(landings(force.map((_, i) => i / 1000), force)).toEqual([0.25]);
  });

  it('knows the study\'s arm: hanging at zero, forward, out to the side, turned in, the palm turned', () => {
    for (const [side] of SIDES) {
      const out = side === 'r' ? -1 : 1;
      const arm = readArm(modelOf(), side);
      const all = { arm_flex: 0, arm_add: 0, arm_rot: 0, elbow_flex: 0, pro_sup: 0 };
      const at = (angles: Record<string, number>) => directions(arm, Object.fromEntries(Object.entries({ ...all, ...angles }).map(([k, v]) => [`${k}_${side}`, v])));
      expect(() => directions(arm, { [`arm_flex_${side}`]: 0 })).toThrow(/no angle/);
      close(at({}).upper, [0, -1, 0]);
      // Across the wrist, from the little finger's side to the thumb's: outward, as the palm faces forward.
      close(at({}).across, [out, 0, 0]);
      close(at({ arm_flex: 90 }).upper, [0, 0, 1]);
      close(at({ arm_add: -90 }).upper, [out, 0, 0]);
      close(at({ elbow_flex: 90 }).forearm, [0, 0, 1]);
      // Turned in by a right angle with the elbow bent, the forearm points across the body.
      close(at({ elbow_flex: 90, arm_rot: 90 }).forearm, [-out, 0, 0]);
      // The elbow bent and the palm turned to the body: the thumb's side is up.
      close(at({ elbow_flex: 90, pro_sup: 90 }).across, [0, 1, 0]);
    }
  });

  it('finds two turns about two axes that bring one direction to another', () => {
    const first = [-0.98, 0.199, 0];
    const second = [0, 0.02, -0.9998];
    const from = [-0.19, -0.9818, 0];
    const size = Math.hypot(...from);
    const to = turned(turned(from.map((v) => v / size), second, 0.2), first.map((v) => v / Math.hypot(...first)), -0.6);
    const found = twoTurns(from.map((v) => v / size), to, first.map((v) => v / Math.hypot(...first)), second)!;
    expect(found.second).toBeCloseTo(0.2, 3);
    expect(found.first).toBeCloseTo(-0.6, 3);
  });

  it('finds the turns of this model\'s joints again from the directions they give, on both sides', () => {
    for (const [, side] of SIDES) {
      const rest = armAtRest(joints, ends, side);
      expect(rest.bent).toBe(side === 'right' ? 15 : 14);
      for (const want of [[0, 0, 0, 60, 90], [-45, 11, 5, 90, 105], [-16, 6, 12, 112, 120], [20, -5, -10, 40, 60]]) close(turnsFor(rest, drawnDirections(rest, want)), want, 2);
      // A forearm in line with the upper arm is out of this elbow's reach: the tool stops and does not write the nearest bend.
      const straight = drawnDirections(rest, [0, 0, 0, 40, 90]);
      expect(() => turnsFor(rest, { ...straight, forearm: straight.upper })).toThrow(/cannot be bent or stretched|not give/);
    }
  });

  it('gives a mirrored runner the same angles on both sides, stride by stride, and the spread between his strides', () => {
    const names = ['time', ...['r', 'l'].flatMap((s) => ['arm_flex', 'arm_add', 'arm_rot', 'elbow_flex', 'pro_sup'].map((n) => `${n}_${s}`))];
    const pose = (p: number) => [-30 + 15 * Math.sin(2 * Math.PI * p), -18, -8, 100 + 20 * Math.cos(2 * Math.PI * p), 110];
    // Strides of 0.7 seconds; the left arm half a stride later.
    const motion = table(names, Array.from({ length: 301 }, (_, i) => [i / 100, ...pose(i / 70), ...pose(i / 70 - 0.5)]));
    const on = (t: number) => ((t % 0.7) + 0.7) % 0.7 < 0.25 ? 900 : 0;
    const forces = table(['t', ...Array.from({ length: 18 }, (_, i) => `f${i}`)], Array.from({ length: 3001 }, (_, i) => {
      const row = new Array(19).fill(0);
      row[0] = i / 1000;
      row[2] = on(i / 1000);
      row[8] = on(i / 1000 - 0.35);
      return row;
    }));
    const [right, left] = SIDES.map(([side, name]) => measureArm({ motion, forces, model: modelOf(), rest: armAtRest(joints, ends, name), side }));
    expect(right!.strides).toBe(3);
    expect(left!.strides).toBe(3);
    ANGLES.forEach((angle, k) => {
      expect(right!.spread[k], nameOf(angle)).toBeLessThan(0.2);
      // The model's two arms are not quite each other's mirror, so the angles agree to within two degrees and not to the last digit.
      for (let at = 0; at < 100; at += 5) expect(Math.abs(right!.mean[k]![at]! - left!.mean[k]![at]!), `${nameOf(angle)} at ${at}`).toBeLessThan(2);
    });
    // And they are the pose that was put in, in its own order of time. This model at zero hangs otherwise than the study's,
    // so the two are compared by where they point: the upper arm's and the forearm's directions at places of the stride.
    const rest = armAtRest(joints, ends, 'right');
    const arm = readArm(modelOf(), 'r');
    for (const at of [10, 35, 60, 85]) {
      const [flex, add, rot, bend, turnOfHand] = pose(at / 100);
      const asked = directions(arm, { arm_flex_r: flex!, arm_add_r: add!, arm_rot_r: rot!, elbow_flex_r: bend!, pro_sup_r: turnOfHand! });
      const turns = ANGLES.map((_, k) => right!.mean[k]![at]! - (k === 3 ? rest.bent : 0));
      const drawn = drawnDirections(rest, turns);
      for (const name of ['upper', 'forearm', 'across'] as const) close(drawn[name], asked[name], 1);
    }
    // A stride that the motion table does not cover stops the tool.
    const late = motion.split('\r\n').filter((_, i) => i < 4 || i > 120).join('\r\n');
    expect(() => measureArm({ motion: late, forces, model: modelOf(), rest, side: 'r' })).toThrow(/outside the motion table/);
    const file = asFile([{ arm: 'right', speed: 3, ...right! }, { arm: 'left', speed: 3, ...left! }]);
    expect(file.mean['shoulder flexion']![25]).toBeCloseTo((right!.mean[0]![25]! + left!.mean[0]![25]!) / 2, 1);
  });

  it('kept the arms\' angles and nothing else of the study', () => {
    expect(Object.keys(arms)).toEqual(['about', 'credit', 'runners', 'degrees', 'positive', 'mean', 'arms']);
    expect(Object.keys(arms.mean)).toEqual(ANGLES.map(nameOf));
    for (const a of arms.arms) for (const kept of [a.mean, a.spreadBetweenStrides]) expect(Object.keys(kept)).toEqual(ANGLES.map(nameOf));
    expect(arms.arms.map((a) => [a.arm, a.speed, a.strides])).toEqual([['right', 3, 5], ['left', 3, 6], ['right', 4, 6], ['left', 4, 6]]);
    for (const a of arms.arms) expect(Object.keys(a)).toEqual(['arm', 'speed', 'strides', 'spreadBetweenStrides', 'mean']);
    for (const name of Object.keys(arms.mean)) {
      const own = (a: { mean: object }) => (a.mean as Record<string, number[]>)[name]!;
      for (let at = 0; at < 100; at++) expect(own(arms)[at]).toBeCloseTo(arms.arms.reduce((sum, a) => sum + own(a)[at]!, 0) / 4, 1);
    }
    expect(arms.runners).toBe(1);
  });
});
