import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { MOVEMENTS, fitted, marksFor, marksOfAll, nearEndOf, plainName, reachOf } from '../src/content/movements';
import { bend, hasHandle, inOrder, membership, pathLength, shareAt, sharesOf, timesShares, turnByCosSin, turnInPlace, turnRank, type Joint, type JointsFile } from '../src/model/movement';
import type { ModelIndex } from '../src/model/types';

const dataDir = join(__dirname, '..', 'public', 'data');
const index = JSON.parse(readFileSync(join(dataDir, 'index.json'), 'utf8')) as ModelIndex;
const joints = JSON.parse(readFileSync(join(dataDir, 'joints.json'), 'utf8')) as JointsFile;
const part = (name: string) => index.parts.find((p) => p.name === name);
const joint = (id: string) => joints.joints.find((j) => j.id === id)!;
const middle = (name: string): [number, number, number] => {
  const p = part(name)!;
  return [(p.min[0] + p.max[0]) / 2, (p.min[1] + p.max[1]) / 2, (p.min[2] + p.max[2]) / 2];
};
/** Where a point is after a joint has turned by an angle around one of its axes, as a rigid part below the joint. */
const turned = (j: Joint, axis: string, degrees: number, p: readonly number[]) => {
  const out = new Float32Array(p);
  turnInPlace(out, 0, j.pivot ?? j.point, j.axes[axis]!, (degrees * Math.PI) / 180);
  return [...out];
};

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
  stays: [],
  measured: '',
};

describe('the geometry of bending', () => {
  it('gives a point above the joint no share, a point below it the whole, and half at the joint', () => {
    expect(shareAt(hinge, 0, 0.2, 0)).toBe(0);
    expect(shareAt(hinge, 0, -0.2, 0)).toBe(1);
    expect(shareAt(hinge, 0, 0, 0)).toBeCloseTo(0.5);
    expect(shareAt(hinge, 0.3, -0.02, 0.1)).toBeGreaterThan(0.5);
  });

  it('wrings a part where the joint has a span: the share rises evenly along it', () => {
    const wring: Joint = { ...hinge, zone: 0, span: 0.2 };
    expect(shareAt(wring, 0, 0.1, 0)).toBe(0);
    expect(shareAt(wring, 0, -0.05, 0)).toBeCloseTo(0.25);
    expect(shareAt(wring, 0, -0.1, 0)).toBeCloseTo(0.5);
    expect(shareAt(wring, 0, -0.3, 0)).toBe(1);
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
    // The kneecap lies at the joint and goes with the shin; the ulna lies below the elbow and stays when the forearm turns.
    expect(sharesOf(hinge, above, true, true)).toBe(1);
    expect(sharesOf(hinge, below, true, false, true)).toBe(0);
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

  it('turns around the pivot where a joint has one, and carries what a farther joint has turned', () => {
    const lower: Joint = { ...hinge, id: 'lower', point: [0, -0.3, 0], order: 2 };
    const rest = new Float32Array([0, -0.5, 0]);
    const out = new Float32Array(3);
    // The far joint first, then the near one: both a quarter turn, so the point ends above the near joint's level.
    bend(rest, out, [
      { joint: lower, axis: lower.axes.flexion!, angle: Math.PI / 2, shares: 1 },
      { joint: hinge, axis: hinge.axes.flexion!, angle: Math.PI / 2, shares: 1 },
    ]);
    expect(out[1]).toBeCloseTo(0.2);
    expect(out[2]).toBeCloseTo(-0.3);
    const jawLike: Joint = { ...hinge, point: [0, -0.02, 0], pivot: [0, 0, 0] };
    bend(rest, out, [{ joint: jawLike, axis: [1, 0, 0], angle: Math.PI / 2, shares: 1 }]);
    expect(out[2]).toBeCloseTo(-0.5);
  });

  it('puts everything back at an angle of zero', () => {
    const rest = new Float32Array([0, -0.1, 0.02, 0.01, -0.3, 0]);
    const out = new Float32Array(6).fill(9);
    bend(rest, out, [{ joint: hinge, axis: hinge.axes.flexion!, angle: 0, shares: 1 }]);
    expect([...out]).toEqual([...rest]);
  });
});

describe('the joints measured by the build', () => {
  const kinds = ['clavicle', 'scapula', 'shoulder', 'elbow', 'forearm', 'wrist', 'fingers', 'thumb', 'hip', 'knee', 'ankle', 'sole', 'toes', 'big-toe'];

  it('are fourteen on each side, the trunk, the neck and the jaw, and the pins of fingers and toes that four of them lead', () => {
    expect(joints.joints.filter((j) => !j.of).map((j) => j.id).sort()).toEqual([...kinds.flatMap((k) => [`left-${k}`, `right-${k}`]), 'jaw', 'neck', 'trunk'].sort());
    // Twelve pins for the fingers, three for the thumb, twelve for the small toes, two for the big toe, on each side.
    expect(joints.joints.filter((j) => j.of).length).toBe(2 * (12 + 3 + 12 + 2));
    for (const j of joints.joints) {
      for (const axis of Object.values(j.axes)) expect(Math.hypot(...axis), j.id).toBeCloseTo(1, 3);
      expect(Math.hypot(...j.along), j.id).toBeCloseTo(1, 3);
      if (j.side !== 'both') expect(Math.sign(j.point[0]), j.id).toBe(j.side === 'left' ? 1 : -1);
      expect(j.measured.length, j.id).toBeGreaterThan(30);
    }
  });

  it('lie in or at the bones they belong to', () => {
    const within = (id: string, bone: string, slack: number) => {
      const j = joint(id);
      const b = part(bone)!;
      for (const k of [0, 1, 2]) {
        expect(j.point[k]!, `${id} in ${bone}`).toBeGreaterThan(b.min[k]! - slack);
        expect(j.point[k]!, `${id} in ${bone}`).toBeLessThan(b.max[k]! + slack);
      }
    };
    for (const side of ['left', 'right']) {
      within(`${side}-shoulder`, `${side} humerus`, 0);
      within(`${side}-elbow`, `${side} humerus`, 0);
      within(`${side}-forearm`, `${side} radius`, 0.002);
      within(`${side}-wrist`, `${side} radius`, 0.012);
      within(`${side}-hip`, `${side} femur`, 0);
      within(`${side}-knee`, `${side} femur`, 0);
      within(`${side}-ankle`, `${side} tibia`, 0.012);
      // The sole's pin lies under the talus, where it meets the heel bone.
      const pin = joint(`${side}-sole`).pivot!;
      const talus = part(`${side} talus`)!;
      const heel = part(`${side} calcaneus`)!;
      for (const k of [0, 1, 2]) {
        expect(pin[k]!, `${side}-sole`).toBeGreaterThan(Math.min(talus.min[k]!, heel.min[k]!));
        expect(pin[k]!, `${side}-sole`).toBeLessThan(Math.max(talus.max[k]!, heel.max[k]!));
      }
      expect(pin[1]!, `${side}-sole`).toBeLessThan(talus.max[1]!);
      expect(pin[1]!, `${side}-sole`).toBeGreaterThan(heel.min[1]!);
      // The balls of shoulder and hip are at the upper ends of their bones, the hinges at the lower ends.
      const humerus = part(`${side} humerus`)!;
      expect(joint(`${side}-shoulder`).point[1]).toBeGreaterThan(humerus.max[1] - 0.04);
      expect(joint(`${side}-elbow`).point[1]).toBeLessThan(humerus.min[1] + 0.03);
      const femur = part(`${side} femur`)!;
      expect(joint(`${side}-hip`).point[1]).toBeGreaterThan(femur.max[1] - 0.04);
      // The forearm's turn runs from the elbow to the wrist.
      const forearm = joint(`${side}-forearm`);
      expect(forearm.span).toBeGreaterThan(0.18);
      expect(forearm.span).toBeLessThan(0.3);
      expect(forearm.carries).toEqual([part(`${side} radius`)!.id]);
      expect(forearm.stays).toEqual([part(`${side} ulna`)!.id]);
      expect(joint(`${side}-knee`).carries).toEqual([part(`${side} patella`)!.id]);
    }
    const jaw = joint('jaw');
    const mandible = part('mandible')!;
    expect(jaw.pivot![1]).toBeGreaterThan(mandible.max[1] - 0.012);
    expect(Math.abs(jaw.pivot![0])).toBeLessThan(0.004);
    expect(Math.abs(jaw.axes.opening![0])).toBeGreaterThan(0.99);
    expect(jaw.carries).toContain(mandible.id);
    expect(jaw.carries).toContain(part('left lower secondary canine tooth')!.id);
    expect(jaw.carries).not.toContain(part('left upper secondary canine tooth')!.id);
  });

  it('turn each limb the way the movement is named', () => {
    for (const side of ['left', 'right']) {
      const out = side === 'left' ? 1 : -1;
      const hand = middle(`${side} capitate`);
      const foot = middle(`${side} second metatarsal bone`);
      const shin = middle(`${side} tibia`);
      const elbowPoint = joint(`${side}-elbow`).point;
      const kneePoint = joint(`${side}-knee`).point;
      // Shoulder: forwards, away from the body, and the bent forearm inwards.
      expect(turned(joint(`${side}-shoulder`), 'flexion', 45, hand)[2], side).toBeGreaterThan(hand[2] + 0.1);
      expect(turned(joint(`${side}-shoulder`), 'abduction', 45, hand)[0]! * out, side).toBeGreaterThan(hand[0] * out + 0.1);
      const inFront = [elbowPoint[0], elbowPoint[1], elbowPoint[2] + 0.2];
      expect(turned(joint(`${side}-shoulder`), 'medial rotation', 45, inFront)[0]! * out, side).toBeLessThan(inFront[0]! * out - 0.05);
      // Elbow and wrist: forwards.
      expect(turned(joint(`${side}-elbow`), 'flexion', 45, hand)[2], side).toBeGreaterThan(hand[2] + 0.05);
      const finger = middle(`${side} third metacarpal bone`);
      expect(turned(joint(`${side}-wrist`), 'flexion', 45, finger)[2], side).toBeGreaterThan(finger[2] + 0.01);
      // Wrist, sideways: the hand goes towards the thumb's side, which lies outwards at rest, and back towards the little finger's.
      expect(turned(joint(`${side}-wrist`), 'abduction', 15, finger)[0]! * out, side).toBeGreaterThan(finger[0] * out + 0.01);
      expect(turned(joint(`${side}-wrist`), 'abduction', -15, finger)[0]! * out, side).toBeLessThan(finger[0] * out - 0.01);
      // Forearm: the thumb's side of the wrist comes forwards.
      const wrist = joint(`${side}-wrist`).point;
      const thumbSide = [wrist[0] + out * 0.03, wrist[1], wrist[2]];
      expect(turned(joint(`${side}-forearm`), 'pronation', 90, thumbSide)[2], side).toBeGreaterThan(thumbSide[2]! + 0.01);
      // Hip: forwards, away from the body, and the front of the knee inwards.
      expect(turned(joint(`${side}-hip`), 'flexion', 45, shin)[2], side).toBeGreaterThan(shin[2] + 0.15);
      expect(turned(joint(`${side}-hip`), 'abduction', 30, shin)[0]! * out, side).toBeGreaterThan(shin[0] * out + 0.1);
      const kneeFront = [kneePoint[0], kneePoint[1], kneePoint[2] + 0.2];
      expect(turned(joint(`${side}-hip`), 'medial rotation', 45, kneeFront)[0]! * out, side).toBeLessThan(kneeFront[0]! * out - 0.05);
      // Knee: the shin backwards. Ankle: the front of the foot up.
      expect(turned(joint(`${side}-knee`), 'flexion', 45, shin)[2], side).toBeLessThan(shin[2] - 0.05);
      // Knee, turning: the toes, which lie in front of the shin, go towards the middle of the body, and back outwards.
      expect(turned(joint(`${side}-knee`), 'medial rotation', 10, foot)[0]! * out, side).toBeLessThan(foot[0] * out - 0.005);
      expect(turned(joint(`${side}-knee`), 'medial rotation', -20, foot)[0]! * out, side).toBeGreaterThan(foot[0] * out + 0.01);
      expect(turned(joint(`${side}-ankle`), 'dorsiflexion', 10, foot)[1], side).toBeGreaterThan(foot[1] + 0.005);
      // The sole inwards: the inner border of the foot rises and the outer border sinks.
      const pin = joint(`${side}-sole`).pivot!;
      const inner = [pin[0]! - out * 0.04, pin[1]! - 0.03, pin[2]! + 0.08];
      const outer = [pin[0]! + out * 0.04, pin[1]! - 0.03, pin[2]! + 0.08];
      expect(turned(joint(`${side}-sole`), 'inversion', 20, inner)[1], side).toBeGreaterThan(inner[1]! + 0.005);
      expect(turned(joint(`${side}-sole`), 'inversion', 20, outer)[1], side).toBeLessThan(outer[1]! - 0.002);
    }
    // The jaw: the chin goes down.
    const chin = [0, part('mandible')!.min[1], part('mandible')!.max[2]];
    expect(turned(joint('jaw'), 'opening', 20, chin)[1]).toBeLessThan(chin[1]! - 0.01);
  });

  it('are the file that the index names', () => {
    expect(index.movement.file).toBe('joints.json');
    expect(index.movement.bytes).toBe(readFileSync(join(dataDir, 'joints.json')).byteLength);
  });

  it('sort the parts into limbs: an arm has its bones and muscles, and nothing of the trunk or the other side', () => {
    const ids = (chain: string) => new Set([...joints.chains[chain]!.parts, ...joints.chains[chain]!.mixed]);
    const arm = ids('left-arm');
    const leg = ids('left-leg');
    for (const name of ['left humerus', 'left ulna', 'left radius', 'left brachialis', 'long head of left biceps brachii', 'left median nerve', 'clavicular part of left deltoid']) {
      expect(arm.has(part(name)!.id), name).toBe(true);
    }
    for (const name of ['left femur', 'left tibia', 'left patella', 'left vastus lateralis', 'left semitendinosus', 'left patellar ligament', 'left anterior cruciate ligament', 'left gluteus maximus']) {
      expect(leg.has(part(name)!.id), name).toBe(true);
    }
    // Bones are whole: in their limb, never in part.
    expect(joints.chains['left-arm']!.parts).toContain(part('left humerus')!.id);
    expect(joints.chains['left-leg']!.parts).toContain(part('left femur')!.id);
    for (const name of ['left scapula', 'left hip bone', 'left kidney', 'left twelfth rib', 'right humerus', 'right femur', 'manubrium']) {
      expect(arm.has(part(name)!.id) || leg.has(part(name)!.id), name).toBe(false);
    }
    // A part that spans both hands and both feet is in all four limbs, in part; so is the skin.
    for (const name of ['set of dorsal digital arteries', 'skin']) {
      for (const chain of ['left-arm', 'right-arm', 'left-leg', 'right-leg']) expect(joints.chains[chain]!.mixed, `${name} in ${chain}`).toContain(part(name)!.id);
    }
    expect(joints.chains['left-leg']!.mixed).toContain(part('set of perforating veins')!.id);
    expect(joints.chains['left-arm']!.mixed).toContain(part('common palmar digital vein')!.id);
    for (const chain of Object.values(joints.chains)) {
      expect(new Set([...chain.parts, ...chain.mixed]).size).toBe(chain.parts.length + chain.mixed.length);
    }
    // The jaw: the lower jaw with its teeth and the muscles that close and open it; nothing of the upper jaw.
    const jaw = ids('jaw');
    for (const name of ['mandible', 'left lower secondary canine tooth', 'left superficial part of masseter', 'left temporalis muscle', 'left digastric']) {
      expect(jaw.has(part(name)!.id), name).toBe(true);
    }
    for (const name of ['left maxilla', 'left upper secondary canine tooth', 'left zygomatic bone', 'skin']) expect(jaw.has(part(name)!.id), name).toBe(false);
  });
});

describe('how the joints stand at rest', () => {
  it('has the two knees turn around lines that mirror each other', () => {
    const left = joint('left-knee').axes.flexion!;
    const right = joint('right-knee').axes.flexion!;
    // The mirror image of a turning axis keeps its part across the body and turns the other two around.
    const angle = (Math.acos(Math.min(1, left[0] * right[0] - left[1] * right[1] - left[2] * right[2])) * 180) / Math.PI;
    expect(angle).toBeLessThan(4);
    // And both run across the body, not slanted forwards or back.
    for (const axis of [left, right]) expect(Math.abs((Math.atan2(axis[2], Math.abs(axis[0])) * 180) / Math.PI)).toBeLessThan(5);
  });

  it('turns the knee around the line of the shin, before it bends it', () => {
    const off = (j: Joint, axis: readonly number[], p: readonly number[]) => {
      const v = [p[0]! - j.point[0], p[1]! - j.point[1], p[2]! - j.point[2]];
      const t = v[0]! * axis[0]! + v[1]! * axis[1]! + v[2]! * axis[2]!;
      return Math.hypot(v[0]! - axis[0]! * t, v[1]! - axis[1]! * t, v[2]! - axis[2]! * t);
    };
    for (const side of ['left', 'right']) {
      const knee = joint(`${side}-knee`);
      const axis = knee.axes['medial rotation']!;
      // Down the limb, and through the ankle: neither end of the shin leaves its place.
      expect(Math.abs(axis[0] * knee.along[0] + axis[1] * knee.along[1] + axis[2] * knee.along[2]), side).toBeGreaterThan(0.98);
      expect(off(knee, axis, joint(`${side}-ankle`).point), side).toBeLessThan(0.006);
      // The turn of a limb around itself is made first, so that the bent shin turns around its own length.
      expect(turnRank(knee, 'medial rotation')).toBe(0);
      expect(turnRank(knee, 'flexion')).toBe(2);
      expect(hasHandle(knee, 'medial rotation')).toBe(false);
      // A limb is not bent around its own length: only the bend is measured at rest.
      expect(Object.keys(knee.bentAtRest!)).toEqual(['flexion']);
      // Bent to a right angle and turned 20 degrees outwards: the ankle is where the bend alone puts it, within
      // millimetres, and the toes have gone sideways, away from the other leg.
      const out = side === 'left' ? 1 : -1;
      const pose = (turnDegrees: number, p: readonly number[]) => {
        const rest = new Float32Array(p);
        const bent = new Float32Array(3);
        const turns = inOrder([
          { joint: knee, axis: 'flexion', angle: Math.PI / 2 },
          { joint: knee, axis: 'medial rotation', angle: (turnDegrees * Math.PI) / 180 },
        ]).map((t) => ({ joint: t.joint, axis: t.joint.axes[t.axis]!, angle: t.angle, shares: 1 }));
        bend(rest, bent, turns);
        return [...bent];
      };
      const ankle = joint(`${side}-ankle`).point;
      const toes = middle(`${side} second metatarsal bone`);
      const ankleMoved = pose(-20, ankle).map((v, k) => v - pose(0, ankle)[k]!);
      expect(Math.hypot(...ankleMoved), side).toBeLessThan(0.004);
      expect(pose(-20, toes)[0]! * out, side).toBeGreaterThan(pose(0, toes)[0]! * out + 0.01);
      expect(pose(10, toes)[0]! * out, side).toBeLessThan(pose(0, toes)[0]! * out - 0.005);
      // The kneecap goes with the shin whole: how far its middle is carried sideways at the two ends of the turn,
      // as the table's notes say it. In a body it stays in its groove.
      const kneecap = middle(`${side} patella`);
      const carried = (degrees: number) => Math.hypot(...turned(knee, 'medial rotation', degrees, kneecap).map((v, k) => v - kneecap[k]!));
      expect(carried(10), side).toBeGreaterThan(0.005);
      expect(carried(10), side).toBeLessThan(0.008);
      expect(carried(-20), side).toBeGreaterThan(0.011);
      expect(carried(-20), side).toBeLessThan(0.015);
    }
    // The two axes mirror each other.
    const left = joint('left-knee').axes['medial rotation']!;
    const right = joint('right-knee').axes['medial rotation']!;
    expect((Math.acos(Math.min(1, left[0] * right[0] - left[1] * right[1] - left[2] * right[2])) * 180) / Math.PI).toBeLessThan(4);
  });

  it('lets the knee turn only as far as it is bent', () => {
    const pair = MOVEMENTS.find((m) => m.joint === 'knee')!.pairs.find((p) => p.axis === 'medial rotation')!;
    const bentBy = (degrees: number) => (axis: string) => (axis === 'flexion' ? degrees : 0);
    // Gray, p. 347: "when the joint is partially flexed", and "freest when the leg is bent at right angles with the thigh".
    expect(pair.needs).toMatchObject({ axis: 'flexion', full: 90 });
    expect(pair.needs!.says).toMatch(/^while .*90 degrees/);
    expect(reachOf(pair, bentBy(0))).toEqual({ forth: 0, back: 0 });
    expect(reachOf(pair, bentBy(-1))).toEqual({ forth: 0, back: 0 });
    expect(reachOf(pair, bentBy(45))).toEqual({ forth: 5, back: 10 });
    expect(reachOf(pair, bentBy(90))).toEqual({ forth: pair.forth.limit, back: pair.back.limit });
    expect(reachOf(pair, bentBy(138))).toEqual({ forth: 10, back: 20 });
    // Without word on how the joint stands the limits count, and a pair without a condition always goes to its limits.
    expect(reachOf(pair)).toEqual({ forth: 10, back: 20 });
    const bending = MOVEMENTS.find((m) => m.joint === 'knee')!.pairs.find((p) => p.axis === 'flexion')!;
    expect(reachOf(bending, bentBy(0))).toEqual({ forth: 138, back: 1 });
    // Every such condition names another axis of the same joint, and that axis has no condition of its own.
    let conditions = 0;
    for (const movements of MOVEMENTS) {
      for (const p of movements.pairs) {
        if (!p.needs) continue;
        conditions++;
        const needed = movements.pairs.find((other) => other.axis === p.needs!.axis);
        expect(needed, movements.joint).toBeDefined();
        expect(needed!.needs, movements.joint).toBeUndefined();
        expect(p.needs.axis).not.toBe(p.axis);
        expect(p.needs.full).toBeGreaterThan(0);
      }
    }
    expect(conditions).toBe(1);
  });

  it('knows how far the elbow is bent as the model stands, and counts the ranges from there', () => {
    for (const side of ['left', 'right']) {
      const bent = joint(`${side}-elbow`).bentAtRest!.flexion!;
      expect(bent).toBeGreaterThan(10);
      expect(bent).toBeLessThan(18);
      expect(Math.abs(joint(`${side}-knee`).bentAtRest!.flexion!)).toBeLessThan(3);
    }
    const table = MOVEMENTS.find((m) => m.joint === 'elbow')!;
    const pair = fitted(table, { flexion: 14.2 }).pairs[0]!;
    // 145 degrees of bending from straight are 131 from here; straightening has 14 more to go.
    expect(pair.forth.limit).toBe(table.pairs[0]!.forth.limit - 14);
    expect(pair.back.limit).toBe(table.pairs[0]!.back.limit + 14);
    expect(pair.forth.limitSource).toMatch(/14 degrees into "bend the elbow" at rest/);
    // A knee that is bent a degree or two is left as it is, and the table itself is never changed.
    expect(fitted(table, { flexion: 1.7 })).toEqual(table);
    expect(fitted(table, undefined)).toBe(table);
    expect(table.pairs[0]!.forth.limit).toBe(145);
  });
});

describe('the limb a point belongs to', () => {
  const bones = joints.bones;

  it('is the limb of the nearest bone, with a smooth step where two are equally near', () => {
    const elbow = joint('left-elbow');
    const hand = middle('left capitate');
    const mirrored = [-hand[0], hand[1], hand[2]];
    const points = new Float32Array([...hand, ...mirrored, 0, 1.2, 0.05, elbow.point[0], elbow.point[1] - 0.1, elbow.point[2]]);
    const shares = membership(points, bones, 'left-arm', joints.beyond) as Float32Array;
    expect([...shares]).toEqual([1, 0, 0, 1]);
    expect(membership(points.slice(3, 9), bones, 'left-arm', joints.beyond)).toBe(0);
    expect(membership(points.slice(0, 3), bones, 'left-arm', joints.beyond)).toBe(1);
  });

  it('leaves the thigh to the leg although the hand hangs nearer: a bone has no claim beyond its reach', () => {
    // A point of the skin on the front of the left thigh, behind the hanging fingers, read from the skin's mesh:
    // 8 cm from the nearest bone of the hand and 10 cm from the thigh bone. And its mirror image on the right.
    for (const [side, x] of [['left', 0.153], ['right', -0.153]] as const) {
      const thigh = new Float32Array([x, 0.719, 0.153]);
      expect(membership(thigh, bones, `${side}-arm`, joints.beyond), side).toBe(0);
      expect(membership(thigh, bones, `${side}-leg`, joints.beyond), side).toBe(1);
      // Without the rule the point would be the hand's.
      const without = membership(thigh, bones, `${side}-arm`, 0);
      expect(typeof without === 'number' ? without : without[0], side).toBeGreaterThan(0.9);
    }
    // The hand's own flesh, a centimetre from its bone to either side, stays the hand's.
    const hand = middle('left fifth metacarpal bone');
    expect(membership(new Float32Array([hand[0] - 0.01, hand[1], hand[2], hand[0] + 0.01, hand[1], hand[2]]), bones, 'left-arm', joints.beyond)).toBe(1);
    // The nerve of the thigh's skin runs past the hand and is not the arm's on either side.
    for (const side of ['left', 'right']) {
      const nerve = part(`${side} lateral femoral cutaneous nerve`)!.id;
      expect([...joints.chains[`${side}-arm`]!.parts, ...joints.chains[`${side}-arm`]!.mixed]).not.toContain(nerve);
    }
    // Every bone has a reach.
    for (const bone of bones) expect(bone.reach).toBeGreaterThan(0);
    expect(joints.beyond).toBeGreaterThan(0);
  });

  it('keeps the trunk out of a limb: a point on the hip bone or the shoulder blade is not of the leg or the arm', () => {
    const points = new Float32Array([...middle('left hip bone'), ...middle('left scapula'), ...middle('sacrum')]);
    expect(membership(points, bones, 'left-leg', joints.beyond)).toBe(0);
    expect(membership(points, bones, 'left-arm', joints.beyond)).toBe(0);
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
  const pairOf = (jointName: string, axis: string) => MOVEMENTS.find((m) => m.joint === jointName)!.pairs.find((p) => p.axis === axis)!;

  it('has, for every joint of the build, a pair of movements for each of its axes, and no other', () => {
    // A pin of a finger or toe has no slider and no table: the joint that leads it has.
    const built = new Set(joints.joints.filter((j) => !j.of).map((j) => j.id.replace(/^(left|right)-/, '')));
    expect(new Set(MOVEMENTS.map((m) => m.joint))).toEqual(built);
    let pairs = 0;
    for (const movements of MOVEMENTS) {
      const sample = joints.joints.find((j) => j.id === movements.joint || j.id === `left-${movements.joint}`)!;
      expect(movements.pairs.map((p) => p.axis).sort(), movements.joint).toEqual(Object.keys(sample.axes).sort());
      pairs += movements.pairs.length;
    }
    // The twelve pairs of the plan, and whatever was added since: the sideways movements of the wrist were the first.
    expect(pairs).toBeGreaterThanOrEqual(13);
  });

  it('names OpenStax as today\'s text in the 24 rows that named it before the human\'s word on it, and in no other (TD-006)', () => {
    // The project does not read OpenStax. These rows stay as released until the human decides; a new row that marks
    // "1918 and today differ" names another text, StatPearls as the handbook allows.
    const named = [
      'elbow extension: extensors of the wrist',
      'elbow extension: extensor digitorum and extensor digiti minimi',
      'fingers flexion: abductor digiti minimi',
      'fingers abduction: flexor digiti minimi brevis',
      'forearm supination: extensors of the thumb',
      'hip flexion: tensor fasciae latae',
      'hip extension: pubofemoral ligament',
      'hip extension: ischiofemoral ligament',
      'hip abduction: tensor fasciae latae',
      'hip abduction: sartorius',
      'hip medial rotation: iliacus and psoas major',
      'jaw opening: lateral pterygoid',
      'knee flexion: posterior cruciate ligament',
      'neck left rotation: right semispinalis capitis',
      'neck right rotation: left semispinalis capitis',
      'shoulder adduction: subscapularis',
      'shoulder lateral rotation: deltoid, hinder fibres',
      'sole inversion: ligaments on the outer side of the ankle',
      'sole eversion: deltoid ligament',
      'thumb flexion: adductor pollicis',
      'thumb adduction: flexor pollicis brevis',
      'toes adduction: flexor digitorum brevis',
      'toes adduction: adductor hallucis, transverse head',
      'wrist abduction: extensors of the thumb',
    ];
    const found: string[] = [];
    for (const movements of MOVEMENTS) {
      for (const pair of movements.pairs) {
        for (const movement of [pair.forth, pair.back]) {
          for (const row of movement.roles) if (row.today?.source.startsWith('OpenStax')) found.push(`${movements.joint} ${movement.id}: ${row.name}`);
        }
      }
    }
    expect(found.sort()).toEqual([...named].sort());
  });

  it('names for every row the parts of the model, on both sides, and the passage it follows', () => {
    for (const movements of MOVEMENTS) {
      expect(movements.sources.roles).toMatch(/Gray.*1918.*p+\. \d+/);
      for (const pair of movements.pairs) {
        expect(pair.forth.limit, pair.forth.id).toBeGreaterThan(0);
        expect(pair.back.limit, pair.back.id).toBeGreaterThanOrEqual(0);
        for (const movement of [pair.forth, pair.back]) {
          expect(movement.name.length, movement.id).toBeGreaterThan(5);
          expect(movement.term.length, movement.id).toBeGreaterThan(5);
          // A range is the CDC's, or Gray's, or said to be set by eye, or the rest position itself.
          expect(movement.limitSource, movement.id).toMatch(/CDC|Gray 1918, p\. \d+|38 CFR 4\.71a?, .*Note \(\d\)|set by eye|rest position/);
          expect(movement.roles.length, movement.id).toBeGreaterThan(0);
          for (const row of movement.roles) {
            expect(row.source, row.name).toMatch(/^Gray 1918, p\. \d+: /);
            expect(row.does.length, row.name).toBeGreaterThan(10);
            expect(['works', 'tight', 'slack'], row.name).toContain(row.role);
            if (row.role === 'works') expect(['main', 'assists'], row.name).toContain(row.share);
            for (const name of row.parts) {
              // A ligament of the spine lies in the middle of the body: one part, with no side.
              if (index.parts.filter((p) => !p.side && p.name === name).length === 1) continue;
              // A row that means one side of the body needs its parts on that side only: the longus colli has other parts on the left than on the right.
              for (const side of row.side ? [row.side] : sides) {
                const found = index.parts.filter((p) => p.side === side && plainName(p.name) === name);
                expect(found.length, `${side} ${name}`).toBe(1);
              }
            }
            if (row.today) {
              expect(row.today.says.length, row.name).toBeGreaterThan(20);
              expect(row.today.source, row.name).toMatch(/^(OpenStax|StatPearls), /);
            }
          }
        }
      }
    }
  });

  it('finds every part that a row names in the half of the body that its name says', () => {
    // x points to the body's left. The source had the meshes of the left and the right flexor pollicis brevis in
    // each other's place, so bending the left thumb marked a muscle in the right hand; the build corrects it.
    let seen = 0;
    for (const m of MOVEMENTS) {
      for (const p of m.pairs) {
        for (const row of [...p.forth.roles, ...p.back.roles]) {
          for (const q of index.parts) {
            if (!q.side || !row.parts.includes(plainName(q.name))) continue;
            seen++;
            const centre = (q.min[0]! + q.max[0]!) / 2;
            expect(q.side === 'left' ? centre > 0 : centre < 0, `${q.name} lies at x ${centre.toFixed(3)}`).toBe(true);
          }
        }
      }
    }
    expect(seen).toBeGreaterThan(500);
  });

  it('marks the parts of the moved side only, and both sides for the jaw', () => {
    const rows = marksFor(pairOf('elbow', 'flexion'), 'forth', 'left', index.parts);
    const marked = rows.flatMap((r) => r.parts.map((i) => index.parts[i]!));
    expect(marked.length).toBeGreaterThan(5);
    for (const p of marked) expect(p.side, p.name).toBe('left');
    expect(marked.map((p) => p.name)).toContain('left brachialis');
    expect(marked.map((p) => p.name)).not.toContain('right brachialis');
    const jaw = marksFor(pairOf('jaw', 'opening'), 'back', 'both', index.parts).flatMap((r) => r.parts.map((i) => index.parts[i]!.name));
    expect(jaw).toEqual(expect.arrayContaining(['left superficial part of masseter', 'right superficial part of masseter', 'left temporalis muscle', 'right medial pterygoid muscle']));
  });

  /** The marks of one movement by the names of its rows; a row of the movement itself counts before one of its opposite. */
  const named = (jointName: string, axis: string, direction: 'forth' | 'back', side = 'left') =>
    Object.fromEntries(
      marksFor(pairOf(jointName, axis), direction, side, index.parts)
        .reverse()
        .map((r) => [r.row.name, r.mark]),
    );

  it('marks every joint that is away from rest, and a part with two roles for the movement that counts first', () => {
    const indexOf = (name: string) => index.parts.findIndex((p) => p.name === name);
    const elbowBack = { pair: pairOf('elbow', 'flexion'), direction: 'back' as const, side: 'left', degrees: -5 };
    const kneeBent = { pair: pairOf('knee', 'flexion'), direction: 'forth' as const, side: 'right', degrees: 60 };
    const forearm = { pair: pairOf('forearm', 'pronation'), direction: 'back' as const, side: 'left', degrees: -40 };
    const { marks, owner } = marksOfAll([elbowBack, kneeBent, forearm], index.parts);
    // The elbow is being straightened: its muscles first.
    expect(marks.get(indexOf('long head of left triceps brachii'))).toBe('works');
    expect(owner.get(indexOf('long head of left triceps brachii'))).toBe(0);
    // The right knee is held bent: marked as well, and as its own.
    expect(marks.get(indexOf('long head of right biceps femoris'))).toBe('works');
    expect(owner.get(indexOf('long head of right biceps femoris'))).toBe(1);
    // The biceps gives way at the elbow and turns the palm up at the forearm: it is drawn for the elbow, which counts first.
    const biceps = indexOf('long head of left biceps brachii');
    expect(marksFor(forearm.pair, 'back', 'left', index.parts).some((r) => r.mark === 'works' && r.parts.includes(biceps))).toBe(true);
    expect(marks.get(biceps)).toBe('gives way');
    expect(owner.get(biceps)).toBe(0);
    // In the other order it is drawn as working.
    expect(marksOfAll([forearm, elbowBack], index.parts).marks.get(biceps)).toBe('works');
    // Nothing of a joint at rest, and nothing at all at rest.
    expect(marks.get(indexOf('long head of right triceps brachii'))).toBeUndefined();
    expect(marksOfAll([], index.parts).marks.size).toBe(0);
  });

  it('marks a row with a condition only while the condition holds', () => {
    const indexOf = (name: string) => index.parts.findIndex((p) => p.name === name);
    const wrist = pairOf('wrist', 'flexion');
    const fingersAt = (degrees: number) => (joint: string, axis: string) => (joint === 'fingers' && axis === 'flexion' ? degrees : 0);
    const row = (direction: 'forth' | 'back', name: string, degrees: number) => marksFor(wrist, direction, 'left', index.parts, true, fingersAt(degrees)).find((r) => r.row.name === name && r.mark !== 'gives way');
    // Gray: the flexors of the fingers aid in bending the wrist "when the fingers are flexed".
    expect(row('forth', 'flexors of the fingers', 0)?.unmet).toBe(true);
    expect(row('forth', 'flexors of the fingers', 40)?.unmet).toBeUndefined();
    // And the extensor of the fingers in bending it back when they are extended.
    expect(row('back', 'extensor digitorum', 0)?.unmet).toBeUndefined();
    expect(row('back', 'extensor digitorum', 40)?.unmet).toBe(true);
    const marked = (direction: 'forth' | 'back', degrees: number) => marksOfAll([{ pair: wrist, direction, side: 'left', degrees: direction === 'forth' ? 30 : -30, standing: fingersAt(degrees) }], index.parts).marks;
    const deep = indexOf('left flexor digitorum profundus');
    const opener = indexOf('left extensor digitorum');
    expect(marked('forth', 40).get(deep)).toBe('helps');
    expect(marked('forth', 0).get(deep)).toBeUndefined();
    // As a muscle of the opposite movement it gives way only while it would work there.
    expect(marked('forth', 0).get(opener)).toBe('gives way');
    expect(marked('forth', 40).get(opener)).toBeUndefined();
    expect(marked('back', 40).get(deep)).toBe('gives way');
    expect(marked('back', 0).get(deep)).toBeUndefined();
    // Without word on how the body stands every row counts, as before.
    expect(marksFor(wrist, 'forth', 'left', index.parts).some((r) => r.unmet)).toBe(false);
    // Every condition names a joint and an axis that the tables have, on a joint with a side, and a bound.
    let conditions = 0;
    for (const m of MOVEMENTS) {
      for (const p of m.pairs) {
        for (const r of [...p.forth.roles, ...p.back.roles]) {
          if (!r.when) continue;
          conditions++;
          expect(pairOf(r.when.joint, r.when.axis), r.name).toBeDefined();
          expect(['trunk', 'neck', 'jaw'], r.name).not.toContain(m.joint);
          expect(r.when.from !== undefined || r.when.below !== undefined, r.name).toBe(true);
          expect(r.when.says, r.name).toMatch(/^when /);
          expect(r.role, r.name).toBe('works');
        }
      }
    }
    expect(conditions).toBe(4);
  });

  it('says works for the muscles of the movement and gives way for those of its opposite', () => {
    expect(named('elbow', 'flexion', 'forth')).toMatchObject({ 'biceps brachii': 'works', brachialis: 'works', 'triceps brachii': 'gives way' });
    expect(named('elbow', 'flexion', 'back')).toMatchObject({ 'triceps brachii': 'works', 'biceps brachii': 'gives way' });
    // Where today's teaching differs from the reference, the part is marked as that, not as a fact.
    expect(named('elbow', 'flexion', 'back')['extensors of the wrist']).toBe('differs');
    expect(named('elbow', 'flexion', 'forth')['extensors of the wrist']).toBeUndefined();
    expect(named('knee', 'flexion', 'forth', 'right')).toMatchObject({ 'patellar ligament': 'tight', 'collateral ligaments': 'slack', 'posterior cruciate ligament': 'differs', 'quadriceps femoris': 'gives way' });
    // Turning the bent knee: Gray's muscles, his helpers "to a slight extent", and the ligaments that check the turn.
    expect(named('knee', 'medial rotation', 'forth', 'right')).toMatchObject({ popliteus: 'works', semitendinosus: 'works', semimembranosus: 'helps', 'sartorius and gracilis': 'helps', 'anterior cruciate ligament': 'tight', 'posterior cruciate ligament': 'differs', 'biceps femoris': 'gives way' });
    expect(named('knee', 'medial rotation', 'back', 'right')).toMatchObject({ 'biceps femoris': 'works', 'tibial collateral ligament': 'tight', 'anterior cruciate ligament': 'differs', 'posterior cruciate ligament': 'differs', popliteus: 'gives way', semimembranosus: 'gives way' });
    expect(named('ankle', 'dorsiflexion', 'forth')).toMatchObject({ 'tibialis anterior': 'works', gastrocnemius: 'gives way', 'posterior tibiotalar ligament': 'tight' });
    expect(named('ankle', 'dorsiflexion', 'back')).toMatchObject({ gastrocnemius: 'works', 'tibialis anterior': 'gives way', 'anterior talofibular ligament': 'tight' });
    expect(named('wrist', 'flexion', 'forth')).toMatchObject({ 'flexor carpi radialis': 'works', 'extensor carpi ulnaris': 'gives way' });
    expect(named('forearm', 'pronation', 'forth')).toMatchObject({ 'pronator teres': 'works', supinator: 'gives way', 'biceps brachii': 'gives way' });
    expect(named('hip', 'flexion', 'back')).toMatchObject({ 'gluteus maximus': 'works', 'iliofemoral ligament': 'tight', 'psoas major and iliacus': 'gives way' });
    expect(named('hip', 'abduction', 'forth')).toMatchObject({ 'gluteus medius and minimus': 'works', 'pubofemoral ligament': 'tight' });
    expect(named('shoulder', 'abduction', 'forth')).toMatchObject({ deltoid: 'works', supraspinatus: 'works', 'pectoralis major': 'gives way' });
    expect(named('shoulder', 'medial rotation', 'back')).toMatchObject({ infraspinatus: 'works', 'teres minor': 'works', subscapularis: 'gives way' });
  });

  it('does not say gives way of a muscle that the textbook has work in the same movement', () => {
    // Gray: the lumbricals and the interossei bend the knuckles and straighten the outer joints of the fingers.
    const givesWay = (jointName: string, axis: string, direction: 'forth' | 'back') =>
      marksFor(pairOf(jointName, axis), direction, 'left', index.parts)
        .filter((r) => r.mark === 'gives way')
        .map((r) => r.row.name);
    for (const direction of ['forth', 'back'] as const) {
      expect(named('fingers', 'flexion', direction)).toMatchObject({ lumbricals: 'works', interossei: 'works' });
      expect(givesWay('fingers', 'flexion', direction)).not.toContain('lumbricals');
      expect(givesWay('fingers', 'flexion', direction)).not.toContain('interossei');
    }
    expect(givesWay('fingers', 'flexion', 'forth')).toContain('extensor digitorum');
    // The gluteus maximus is one part in the model: its upper fibres draw the leg out, its lower fibres draw it in.
    expect(givesWay('hip', 'abduction', 'forth').join()).not.toMatch(/gluteus maximus/);
    // No part is listed as working and as giving way in one movement.
    for (const m of MOVEMENTS) {
      for (const p of m.pairs) {
        for (const direction of ['forth', 'back'] as const) {
          const rows = marksFor(p, direction, m.joint === 'trunk' || m.joint === 'neck' || m.joint === 'jaw' ? 'both' : 'left', index.parts);
          const working = new Set(rows.filter((r) => r.mark === 'works' || r.mark === 'helps').flatMap((r) => r.parts));
          for (const r of rows) if (r.mark === 'gives way') for (const i of r.parts) expect(working.has(i), `${m.joint} ${p.axis} ${direction}: ${index.parts[i]!.name}`).toBe(false);
        }
      }
    }
  });

  it('lists the rows where the textbook of 1918 and textbooks of today differ', () => {
    const differing = MOVEMENTS.flatMap((m) => m.pairs.flatMap((p) => [p.forth, p.back].flatMap((mv) => mv.roles.filter((r) => r.today?.differs).map((r) => `${m.joint} ${mv.id}: ${r.name}`))));
    // For the handover: every one of them is shown as "1918 and today differ", not as a fact.
    expect(differing.sort()).toEqual([
      'ankle plantar flexion: flexor digitorum longus and flexor hallucis longus',
      'ankle plantar flexion: tibialis posterior',
      'elbow extension: extensor digitorum and extensor digiti minimi',
      'elbow extension: extensors of the wrist',
      'elbow flexion: pronator teres',
      'fingers abduction: flexor digiti minimi brevis',
      'fingers flexion: abductor digiti minimi',
      'forearm supination: extensors of the thumb',
      'hip abduction: sartorius',
      'hip abduction: tensor fasciae latae',
      'hip extension: ischiofemoral ligament',
      'hip extension: pubofemoral ligament',
      'hip flexion: tensor fasciae latae',
      'hip lateral rotation: adductor longus, brevis and magnus',
      'hip medial rotation: iliacus and psoas major',
      'jaw opening: lateral pterygoid',
      'knee extension: posterior cruciate ligament',
      'knee flexion: posterior cruciate ligament',
      'knee lateral rotation: anterior cruciate ligament',
      'knee lateral rotation: posterior cruciate ligament',
      'knee medial rotation: posterior cruciate ligament',
      'neck left rotation: right semispinalis capitis',
      'neck right rotation: left semispinalis capitis',
      'scapula upward rotation: trapezius, middle fibres',
      'scapula upward rotation: trapezius, upper fibres',
      'shoulder adduction: subscapularis',
      'shoulder flexion: pectoralis major, sternocostal and abdominal parts',
      'shoulder lateral rotation: deltoid, hinder fibres',
      'sole eversion: deltoid ligament',
      'sole inversion: ligaments on the outer side of the ankle',
      'thumb abduction: extensors of the thumb',
      'thumb adduction: flexor pollicis brevis',
      'thumb flexion: adductor pollicis',
      'toes adduction: adductor hallucis, transverse head',
      'toes adduction: flexor digitorum brevis',
      'wrist abduction: extensors of the thumb',
    ]);
    // A row that today's books have and Gray has not says so where the passage stands, and gives no muscle to the opposite movement.
    const added = MOVEMENTS.flatMap((m) => m.pairs.flatMap((p) => [p.forth, p.back].flatMap((mv) => mv.roles.filter((r) => /does not name it for this movement/.test(r.source)))));
    expect(added.length).toBe(11);
    for (const row of added) expect(row.today?.differs, row.name).toBe(true);
    expect(named('hip', 'flexion', 'back')).toMatchObject({ 'iliofemoral ligament': 'tight', 'pubofemoral ligament': 'differs', 'ischiofemoral ligament': 'differs' });
    expect(named('hip', 'flexion', 'back')['tensor fasciae latae']).toBeUndefined();
    // Where a second textbook of today parts a row of Gray's, the part they agree on stays a fact.
    expect(named('shoulder', 'flexion', 'forth')).toMatchObject({ 'pectoralis major, clavicular part': 'works', 'pectoralis major, sternocostal and abdominal parts': 'differs' });
    expect(named('shoulder', 'flexion', 'back')['pectoralis major, sternocostal and abdominal parts']).toBeUndefined();
    expect(named('shoulder', 'flexion', 'back')['pectoralis major, clavicular part']).toBe('gives way');
    expect(named('hip', 'medial rotation', 'back')).toMatchObject({ 'pectineus and sartorius': 'works', 'adductor longus, brevis and magnus': 'differs' });
    expect(named('ankle', 'dorsiflexion', 'back')).toMatchObject({ gastrocnemius: 'works', 'fibularis longus and brevis': 'works', 'tibialis posterior': 'differs' });
    expect(named('elbow', 'flexion', 'forth')['pronator teres']).toBe('differs');
    expect(named('elbow', 'flexion', 'back')['pronator teres']).toBeUndefined();
  });

  it('marks a muscle that the textbook names as a helper more faintly than one that works', () => {
    expect(named('hip', 'flexion', 'back')).toMatchObject({ 'gluteus maximus': 'works', 'hamstring muscles': 'helps', 'adductor magnus': 'helps' });
    expect(named('jaw', 'opening', 'forth').platysma).toBe('helps');
    expect(named('shoulder', 'flexion', 'forth')).toMatchObject({ coracobrachialis: 'works', 'biceps brachii': 'helps' });
    // Giving way is one kind: the app's rule does not tell helpers from the others there.
    expect(named('hip', 'flexion', 'forth')).toMatchObject({ 'gluteus maximus': 'gives way', 'hamstring muscles': 'gives way' });
  });

  it('calls a ligament tight or slack only near the end of the movement, and tightening or slackening before', () => {
    const knee = pairOf('knee', 'flexion');
    // Bending: 138 degrees is the end; straightening: the end is at rest.
    expect(nearEndOf(knee, 'forth', 60)).toBe(false);
    expect(nearEndOf(knee, 'forth', 130)).toBe(true);
    expect(nearEndOf(knee, 'back', 99)).toBe(false);
    expect(nearEndOf(knee, 'back', 8)).toBe(true);
    // A pair with a condition ends where the joint lets it as it stands: the turn of a knee bent 45 degrees ends at half its range.
    const turn = pairOf('knee', 'medial rotation');
    const half = reachOf(turn, () => 45);
    expect(nearEndOf(turn, 'back', -half.back)).toBe(false);
    expect(nearEndOf(turn, 'back', -half.back, half)).toBe(true);
    expect(nearEndOf(turn, 'back', -half.back / 2, half)).toBe(false);
    expect(nearEndOf(turn, 'forth', half.forth, half)).toBe(true);
    const onTheWay = Object.fromEntries(marksFor(knee, 'back', 'left', index.parts, false).map((r) => [r.row.name, r.mark]));
    expect(onTheWay).toMatchObject({ 'collateral ligaments': 'tightens', 'anterior cruciate ligament': 'tightens', 'posterior cruciate ligament': 'differs', 'quadriceps femoris': 'works' });
    const atTheEnd = Object.fromEntries(marksFor(knee, 'back', 'left', index.parts, true).map((r) => [r.row.name, r.mark]));
    expect(atTheEnd).toMatchObject({ 'collateral ligaments': 'tight', 'anterior cruciate ligament': 'tight', 'posterior cruciate ligament': 'differs' });
    const bending = Object.fromEntries(marksFor(knee, 'forth', 'left', index.parts, false).map((r) => [r.row.name, r.mark]));
    expect(bending).toMatchObject({ 'patellar ligament': 'tightens', 'collateral ligaments': 'slackens' });
  });
});

describe('the colours of the marks', () => {
  it('differ in brightness among those that are shown together, so that none is told from another by its hue alone', async () => {
    const { MARK_COLORS } = await import('../src/viewer/body-model');
    const linear = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    const lightness = (hex: string) => {
      const [r, g, b] = [1, 3, 5].map((i) => linear(parseInt(hex.slice(i, i + 2), 16) / 255));
      return 116 * Math.cbrt(0.2126 * r! + 0.7152 * g! + 0.0722 * b!) - 16;
    };
    // A process's two marks of its own are never shown with a movement's: they are held to the marks that a process shows.
    const ofAProcess = ['takes up', 'gives out'];
    const all = Object.entries(MARK_COLORS).map(([mark, look]) => ({ mark, at: lightness(look.color) }));
    const steps = all.filter((step) => !ofAProcess.includes(step.mark));
    expect(steps.length).toBe(8);
    for (const a of steps) for (const b of steps) if (a.mark < b.mark) expect(Math.abs(a.at - b.at), `${a.mark} and ${b.mark}`).toBeGreaterThan(8);
    const shown = all.filter((step) => ['works', 'differs', ...ofAProcess].includes(step.mark));
    expect(shown.length).toBe(4);
    for (const a of shown) for (const b of shown) if (a.mark < b.mark) expect(Math.abs(a.at - b.at), `${a.mark} and ${b.mark}`).toBeGreaterThan(8);
  });
});

describe('a turn with its cosine and sine given', () => {
  it('puts a point and a direction exactly where the turn by its angle puts them', () => {
    const origin: [number, number, number] = [0.1, 1.2, -0.05];
    const axis: [number, number, number] = [0.6, 0, 0.8];
    for (const angle of [0.3, -1.1, 2.9]) {
      for (const direction of [false, true]) {
        const a = new Float32Array([0.31, -0.2, 0.77, 0.05, 1.4, 0.2]);
        const b = a.slice();
        turnInPlace(a, 3, origin, axis, angle, direction);
        turnByCosSin(b, 3, origin, axis, Math.cos(angle), Math.sin(angle), direction);
        expect(Array.from(b)).toEqual(Array.from(a));
      }
    }
  });
});

describe('a joint turned about several axes at once', () => {
  it('puts every point and direction where the turns one after the other put them', () => {
    const hip = { ...hinge, point: [0.09, 0.95, 0.01] as [number, number, number], axes: { flexion: [1, 0, 0] as [number, number, number], abduction: [0, 0, 1] as [number, number, number], rotation: [0, 1, 0] as [number, number, number] } };
    const rest = new Float32Array([0.1, 0.5, 0.05, 0.12, 0.2, -0.02, 0.08, 0.9, 0.0, 0.3, 0.1, 0.1]);
    const normals = new Float32Array([0, 0, 1, 1, 0, 0, 0, 1, 0, 0.6, 0.8, 0]);
    const shares = new Float32Array([1, 1, 0.4, 0]);
    const turns = [
      { joint: hip, axis: hip.axes.rotation, angle: 0.3, shares },
      { joint: hip, axis: hip.axes.abduction, angle: -0.2, shares },
      { joint: hip, axis: hip.axes.flexion, angle: 1.1, shares },
    ];
    const out = new Float32Array(rest.length);
    const outNormals = new Float32Array(rest.length);
    bend(rest, out, turns, normals, outNormals);
    const points = rest.slice();
    const directions = normals.slice();
    for (const turn of turns) {
      for (let k = 0; k < 4; k++) {
        turnInPlace(points, k * 3, hip.point, turn.axis, turn.angle * shares[k]!);
        turnInPlace(directions, k * 3, hip.point, turn.axis, turn.angle * shares[k]!, true);
      }
    }
    for (let i = 0; i < rest.length; i++) {
      expect(out[i]).toBeCloseTo(points[i]!, 6);
      expect(outNormals[i]).toBeCloseTo(directions[i]!, 6);
    }
    expect(Array.from(out.slice(9))).toEqual(Array.from(rest.slice(9)));
  });
});

describe('a joint turned about several axes at once, carrying the far ends of bands', () => {
  it('moves those ends, for each turn after the first too, as the turns one by one move them', () => {
    const hip = { ...hinge, id: 'hip', point: [0.09, 0.95, 0.01] as [number, number, number], axes: { flexion: [1, 0, 0] as [number, number, number], abduction: [0, 0, 1] as [number, number, number], rotation: [0, 1, 0] as [number, number, number] } };
    const knee = { ...hinge, id: 'knee' };
    const rest = new Float32Array([0.1, 1.05, 0.05, 0.12, 0.8, -0.02, 0.08, 0.6, 0.0, 0.11, 0.95, 0.03]);
    const normals = new Float32Array([0, 0, 1, 1, 0, 0, 0, 1, 0, 0.6, 0.8, 0]);
    const shares = new Float32Array([1, 0.6, 1, 0]);
    // A band whose far end the plain turns carry, and then a turn of that band, which reads the moved end.
    const other = { run: new Float32Array([0, 0, 0.3, 0.6]), from: [0.1, 1.05, 0.03] as [number, number, number], to: [0.1, 0.7, 0.02] as [number, number, number], far: 2 };
    const turns = [
      { joint: hip, axis: hip.axes.rotation, angle: 0.3, shares, carriesEnds: [{ span: other, share: 0.5 }] },
      { joint: hip, axis: hip.axes.abduction, angle: -0.2, shares, carriesEnds: [{ span: other, share: 0.7 }] },
      { joint: hip, axis: hip.axes.flexion, angle: 1.1, shares, carriesEnds: [{ span: other, share: 1 }] },
      { joint: knee, axis: knee.axes.flexion!, angle: 0.4, shares: 0, span: other },
    ];
    // A turn of another joint by nought between them keeps them apart: each is then made alone.
    const zero = { joint: knee, axis: knee.axes.flexion!, angle: 0, shares: 0 };
    const apart = [turns[0]!, zero, turns[1]!, zero, turns[2]!, turns[3]!];
    const together = new Float32Array(rest.length);
    const togetherNormals = new Float32Array(rest.length);
    bend(rest, together, turns, normals, togetherNormals);
    const one = new Float32Array(rest.length);
    const oneNormals = new Float32Array(rest.length);
    bend(rest, one, apart, normals, oneNormals);
    for (let i = 0; i < rest.length; i++) {
      expect(together[i]).toBeCloseTo(one[i]!, 6);
      expect(togetherNormals[i]).toBeCloseTo(oneNormals[i]!, 6);
    }
    expect(Math.abs(together[7]! - rest[7]!)).toBeGreaterThan(0.01);
  });
});

describe('a band turned about several axes of one joint at once', () => {
  it('puts every point, its normal and the far ends of the part\'s other bands where the turns one by one put them', () => {
    const hip = { ...hinge, id: 'hip', point: [0.09, 0.95, 0.01] as [number, number, number], axes: { flexion: [1, 0, 0] as [number, number, number], abduction: [0, 0, 1] as [number, number, number], rotation: [0, 1, 0] as [number, number, number] } };
    const knee = { ...hinge, id: 'knee' };
    const rest = new Float32Array([0.1, 1.05, 0.05, 0.12, 0.8, -0.02, 0.08, 0.6, 0.0, 0.11, 0.95, 0.03]);
    const normals = new Float32Array([0, 0, 1, 1, 0, 0, 0, 1, 0, 0.6, 0.8, 0]);
    const span = { run: new Float32Array([0, 0.4, 1, 0.1]), from: [0.1, 1.05, 0.03] as [number, number, number], to: [0.08, 0.6, 0.0] as [number, number, number], far: 2 };
    const other = { run: new Float32Array([0, 0, 0.3, 0.6]), from: [0.1, 1.05, 0.03] as [number, number, number], to: [0.1, 0.7, 0.02] as [number, number, number], far: 2 };
    const turns = [
      { joint: hip, axis: hip.axes.rotation, angle: 0.3, shares: 0, span, carriesEnds: [{ span: other, share: 0.5 }] },
      { joint: hip, axis: hip.axes.abduction, angle: -0.2, shares: 0, span, carriesEnds: [{ span: other, share: 0.5 }] },
      { joint: hip, axis: hip.axes.flexion, angle: 1.1, shares: 0, span, carriesEnds: [{ span: other, share: 0.5 }] },
      { joint: hip, axis: hip.axes.flexion, angle: 0.4, shares: 0, span: other },
    ];
    // A turn of another joint by nought between them keeps them apart: each is then made alone.
    const apart = [turns[0]!, { joint: knee, axis: knee.axes.flexion!, angle: 0, shares: 0 }, turns[1]!, { joint: knee, axis: knee.axes.flexion!, angle: 0, shares: 0 }, turns[2]!, turns[3]!];
    const together = new Float32Array(rest.length);
    const togetherNormals = new Float32Array(rest.length);
    bend(rest, together, turns, normals, togetherNormals);
    const one = new Float32Array(rest.length);
    const oneNormals = new Float32Array(rest.length);
    bend(rest, one, apart, normals, oneNormals);
    for (let i = 0; i < rest.length; i++) {
      expect(together[i]).toBeCloseTo(one[i]!, 6);
      expect(togetherNormals[i]).toBeCloseTo(oneNormals[i]!, 6);
    }
    // The points moved: the test is not of nothing.
    expect(Math.abs(together[7]! - rest[7]!)).toBeGreaterThan(0.01);
  });
});
