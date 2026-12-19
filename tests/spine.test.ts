// The spine: the column of pins that the build measures, the geometry that
// bends along it, and the mover with the real joints over parts that are
// given as a few points each.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { MOVEMENTS, marksFor } from '../src/content/movements';
import { Catalog } from '../src/model/catalog';
import { alongColumn, columnTable, levelAt, type ColumnPin, type JointsFile } from '../src/model/movement';
import type { ModelIndex } from '../src/model/types';
import type { BodyModel, PoseBuffers } from '../src/viewer/body-model';
import { Mover } from '../src/viewer/mover';

const dataDir = join(__dirname, '..', 'public', 'data');
const index = JSON.parse(readFileSync(join(dataDir, 'index.json'), 'utf8')) as ModelIndex;
const joints = JSON.parse(readFileSync(join(dataDir, 'joints.json'), 'utf8')) as JointsFile;
const catalog = new Catalog(index);
const column = joints.column!;
const partIndex = (name: string) => {
  const found = index.parts.findIndex((p) => p.name === name);
  if (found < 0) throw new Error(`no part "${name}"`);
  return found;
};
const joint = (id: string) => joints.joints.find((j) => j.id === id)!;
type P = [number, number, number];
/** Three numbers, from a list or from a buffer. */
type V = ArrayLike<number>;
const far = (a: V, b: V) => Math.hypot(a[0]! - b[0]!, a[1]! - b[1]!, a[2]! - b[2]!);
const from = (a: V, b: V): P => [a[0]! - b[0]!, a[1]! - b[1]!, a[2]! - b[2]!];
const radians = (degrees: number) => (degrees * Math.PI) / 180;
/** The angle between two directions, in degrees. */
const between = (a: V, b: V) => (Math.acos((a[0]! * b[0]! + a[1]! * b[1]! + a[2]! * b[2]!) / (Math.hypot(a[0]!, a[1]!, a[2]!) * Math.hypot(b[0]!, b[1]!, b[2]!))) * 180) / Math.PI;

/** A mover over parts that are given as points. */
function moverWith(points: Record<string, number[][]>): { mover: Mover; now: (name: string) => number[][] } {
  const buffers = new Map<number, PoseBuffers>();
  for (const [name, list] of Object.entries(points)) {
    const rest = new Float32Array(list.flat());
    buffers.set(partIndex(name), { rest, restNormals: null, positions: rest.slice(), normals: null, changed: () => {} } as unknown as PoseBuffers);
  }
  const model = { poseBuffers: (i: number) => buffers.get(i) ?? null, posed: (i: number) => buffers.get(i) } as unknown as BodyModel;
  const now = (name: string) => {
    const p = buffers.get(partIndex(name))!.positions;
    return Array.from({ length: p.length / 3 }, (_, k) => [p[k * 3]!, p[k * 3 + 1]!, p[k * 3 + 2]!]);
  };
  return { mover: new Mover(catalog, model, joints), now };
}

/** The vertebrae from the sacrum upwards, by the level the build gave them. */
const vertebrae = Object.entries(column.levels)
  .sort((a, b) => a[1] - b[1])
  .map(([id]) => index.parts.find((p) => p.id === id)!.name);

describe('the spine as the build measured it', () => {
  it('is a column of pins from the sacrum to the skull, one under every vertebra and one under the skull', () => {
    expect(vertebrae.length).toBe(25);
    expect(vertebrae[0]).toBe('sacrum');
    expect(vertebrae.at(-1)).toBe('atlas');
    expect(column.pins.length).toBe(vertebrae.length);
    expect(column.pins.map((pin) => pin.under)).toEqual([...vertebrae.slice(1), 'skull']);
    column.pins.forEach((pin, i) => {
      // In the middle of the body, each above the last, and its bone-zone no wider than half the way to its neighbours.
      expect(Math.abs(pin.point[0]), pin.under).toBeLessThan(0.005);
      if (i > 0) {
        expect(pin.point[1], pin.under).toBeGreaterThan(column.pins[i - 1]!.point[1]);
        expect(pin.zone, pin.under).toBeLessThanOrEqual((pin.point[1] - column.pins[i - 1]!.point[1]) / 2 + 1e-4);
      }
      // A disc lies between the two vertebrae it joins: above the middle of the one, below the middle of the other.
      const below = index.parts.find((p) => p.name === vertebrae[i])!;
      expect(pin.point[1], pin.under).toBeGreaterThan(below.min[1]);
      if (i + 1 < vertebrae.length) expect(pin.point[1], pin.under).toBeLessThan(index.parts.find((p) => p.name === vertebrae[i + 1])!.max[1]);
    });
  });

  it('has two joints that share the pins between them, and every movement is shared out whole', () => {
    const trunk = joint('trunk');
    const neck = joint('neck');
    expect(trunk.pins!.first).toBe(0);
    expect(neck.pins!.first).toBe(trunk.pins!.shares.flexion!.length);
    expect(neck.pins!.first + neck.pins!.shares.flexion!.length).toBe(column.pins.length);
    // The neck begins under the seventh cervical vertebra.
    expect(column.pins[neck.pins!.first]!.under).toBe('seventh cervical vertebra');
    for (const j of [trunk, neck]) {
      expect(Object.keys(j.pins!.shares).sort()).toEqual(Object.keys(j.axes).sort());
      for (const [axis, shares] of Object.entries(j.pins!.shares)) expect(shares.reduce((a, b) => a + b, 0), `${j.id} ${axis}`).toBeCloseTo(1, 2);
    }
    // After Gray: bending forwards is freest in the loins, turning in the chest; the head turns on the axis.
    const loins = (axis: string) => trunk.pins!.shares[axis]!.slice(0, 5).reduce((a, b) => a + b, 0);
    expect(loins('flexion')).toBeGreaterThan(0.5);
    expect(loins('rotation')).toBeLessThan(0.15);
    expect(neck.pins!.shares.rotation![6]).toBeCloseTo(0.5, 2);
    expect(column.pins[neck.pins!.first + 6]!.under).toBe('atlas');
  });

  it('lists what goes with the head, and the bones that bend with the column', () => {
    const head = new Set([...joints.chains.head!.parts]);
    const id = (name: string) => index.parts[partIndex(name)]!.id;
    for (const name of ['frontal bone', 'occipital bone', 'mandible', 'left maxilla', 'left upper secondary canine tooth']) expect(head.has(id(name)), name).toBe(true);
    for (const name of ['atlas', 'axis', 'hyoid bone', 'left clavicle', 'thyroid cartilage']) expect(head.has(id(name)), name).toBe(false);
    expect(joints.chains.head!.mixed).toContain(id('skin'));
    const bends = new Set(column.bends);
    for (const name of ['left seventh rib', 'body of sternum', 'manubrium', 'left seventh costal cartilage', 'intervertebral disk of third lumbar vertebra']) expect(bends.has(id(name)), name).toBe(true);
    for (const name of ['third lumbar vertebra', 'left scapula', 'left hip bone']) expect(bends.has(id(name)), name).toBe(false);
  });
});

describe('a column of pins', () => {
  const pins: ColumnPin[] = [
    { point: [0, 1, 0], zone: 0.01, under: 'one' },
    { point: [0, 1.1, 0], zone: 0.01, under: 'two' },
  ];
  const x: P = [1, 0, 0];

  it('counts the pins under a height, with a smooth step at each', () => {
    expect(levelAt(pins, 0.9)).toBe(0);
    expect(levelAt(pins, 1)).toBeCloseTo(0.5, 6);
    expect(levelAt(pins, 1.05)).toBe(1);
    expect(levelAt(pins, 1.2)).toBe(2);
    // Soft parts bend over a longer stretch.
    expect(levelAt(pins, 1.02)).toBe(1);
    expect(levelAt(pins, 1.02, 0.04)).toBeGreaterThan(0.5);
    expect(levelAt(pins, 1.02, 0.04)).toBeLessThan(1);
  });

  it('turns what stands on a pin around it, and leaves what lies under it', () => {
    const step = columnTable(pins, [[[x, radians(90)]], []]);
    const points = new Float32Array([0, 0.9, 0, 0, 1.05, 0, 0, 1.3, 0]);
    alongColumn(points, undefined, step, new Float32Array([0, 1, 2]));
    expect([...points.slice(0, 3)]).toEqual([0, new Float32Array([0.9])[0], 0]);
    // A right angle around the left-right axis carries what was above the pin to the front of it.
    expect(far(points.slice(3, 6), [0, 1, 0.05])).toBeLessThan(1e-6);
    expect(far(points.slice(6, 9), [0, 1, 0.3])).toBeLessThan(1e-6);
  });

  it('carries the upper pin with the lower one, and a point between two levels takes a part of the turn', () => {
    const step = columnTable(pins, [[[x, radians(90)]], [[x, radians(90)]]]);
    const points = new Float32Array([0, 1.3, 0, 0, 1.3, 0, 0, 1.3, 0]);
    alongColumn(points, undefined, step, new Float32Array([2, 1, 1.5]));
    // Two right angles: the upper pin has gone to the front of the lower one, and the point hangs down from it.
    expect(far(points.slice(0, 3), [0, 0.8, 0.1])).toBeLessThan(1e-6);
    expect(far(points.slice(3, 6), [0, 1, 0.3])).toBeLessThan(1e-6);
    // Half of the upper pin's turn: 45 degrees on, and still 0.2 from that pin.
    expect(far(points.slice(6, 9), [0, 1, 0.1])).toBeCloseTo(0.2, 3);
    expect(between(from(points.slice(6, 9), [0, 1, 0.1]), [0, -1, 1])).toBeLessThan(1);
    // Directions are turned and not shifted.
    const normal = new Float32Array([0, 1, 0]);
    alongColumn(new Float32Array(3), normal, step, 2);
    expect(far(normal, [0, -1, 0])).toBeLessThan(1e-6);
  });
});

describe('the trunk and the neck', () => {
  const skull = index.parts[partIndex('frontal bone')]!;
  const brow: P = [0, (skull.min[1] + skull.max[1]) / 2, skull.max[2]];
  const crown: P = [0, skull.max[1], (skull.min[2] + skull.max[2]) / 2];
  const shoulder = joint('left-shoulder');
  const elbow = joint('left-elbow');
  const upperArm: P = [...shoulder.point];
  const atElbow: P = [...elbow.point];
  const wrist: P = [elbow.point[0] + elbow.along[0] * 0.2, elbow.point[1] + elbow.along[1] * 0.2, elbow.point[2] + elbow.along[2] * 0.2];
  const thigh: P = [0.09, 0.7, 0.05];
  /** Every vertebra as two points: the pin it stands on and the pin that stands on it. */
  const spine = Object.fromEntries(vertebrae.map((name, level) => [name, [column.pins[Math.max(0, level - 1)]!.point, column.pins[level]!.point]]));
  const body = () =>
    moverWith({ ...spine, 'frontal bone': [brow, crown], 'left humerus': [upperArm, atElbow], 'left ulna': [atElbow, wrist], 'left femur': [thigh], 'left hip bone': [[0.1, 0.93, 0.05]], 'body of sternum': [[0, 1.3, 0.14]] });
  const all: [string, string, number][] = [
    ['trunk', 'flexion', 90],
    ['trunk', 'lateral flexion', -30],
    ['trunk', 'rotation', 30],
    ['neck', 'flexion', -45],
    ['neck', 'lateral flexion', 45],
    ['neck', 'rotation', -80],
  ];

  it('keep the vertebrae on one another: each turns on the pin it shares with the one below', () => {
    const { mover, now } = body();
    for (const [id, axis, degrees] of all) mover.setAngle(id, axis, radians(degrees));
    vertebrae.forEach((name, level) => {
      const [under, over] = now(name) as [number[], number[]];
      // A vertebra goes whole: its two pins stay as far apart as they were.
      if (level > 0) expect(far(under, over), name).toBeCloseTo(far(column.pins[level - 1]!.point, column.pins[level]!.point), 5);
      // And the pin on top of it is where the next vertebra has its lower pin.
      const next = vertebrae[level + 1];
      if (next) expect(far(over, now(next)[0]!), `${name} and ${next}`).toBeLessThan(1e-5);
    });
    // The sacrum, the pelvis and the legs stay.
    expect(far(now('sacrum')[1]!, column.pins[0]!.point)).toBeLessThan(1e-6);
    expect(far(now('left hip bone')[0]!, [0.1, 0.93, 0.05])).toBeLessThan(1e-6);
    expect(far(now('left femur')[0]!, thigh)).toBeLessThan(1e-6);
    mover.rest();
    for (const name of [...vertebrae, 'frontal bone', 'left humerus']) expect(far(now(name)[1]!, body().now(name)[1]!), name).toBeLessThan(1e-6);
    expect(mover.atRest()).toBe(true);
  });

  it('bend the trunk by the whole angle, and the head and the arms go with it', () => {
    const { mover, now } = body();
    const first = vertebrae.indexOf('first thoracic vertebra');
    const upright = from(column.pins[first]!.point, column.pins[first - 1]!.point);
    mover.setAngle('trunk', 'flexion', radians(90));
    // The first thoracic vertebra stands on the last pin of the trunk and has turned a right angle forwards; so has the head.
    const [under, over] = now('first thoracic vertebra') as [number[], number[]];
    expect(between(from(over, under), upright)).toBeCloseTo(90, 0);
    expect(from(over, under)[2]).toBeGreaterThan(0);
    const [browNow, crownNow] = now('frontal bone') as [number[], number[]];
    expect(between(from(crownNow, browNow), from(crown, brow))).toBeCloseTo(90, 0);
    expect(far(browNow, crownNow)).toBeCloseTo(far(brow, crown), 5);
    expect(browNow[2]! - brow[2]).toBeGreaterThan(0.3);
    expect(browNow[1]!).toBeLessThan(brow[1] - 0.3);
    // The arm goes whole, with the level at which its collarbone meets the breastbone: nothing of it is bent.
    const [high, low] = now('left humerus') as [number[], number[]];
    expect(far(high, low)).toBeCloseTo(far(upperArm, atElbow), 5);
    expect(high[2]! - upperArm[2]).toBeGreaterThan(0.2);
    expect(between(from(low, high), from(atElbow, upperArm))).toBeGreaterThan(60);
    // The joint of the shoulder is where the arm is, and its axis has turned with it.
    const placed = mover.placeOf(shoulder, 'abduction');
    expect(far(placed.point, high)).toBeLessThan(1e-5);
    expect(between(placed.axis, shoulder.axes.abduction!)).toBeGreaterThan(60);
    // The breastbone bends with the column by its height.
    expect(now('body of sternum')[0]![2]! - 0.14).toBeGreaterThan(0.1);
  });

  it('turn the head by the whole angle on a trunk that stays', () => {
    const { mover, now } = body();
    mover.setAngle('neck', 'rotation', radians(80));
    const [browNow, crownNow] = now('frontal bone') as [number[], number[]];
    // Around upright axes: every point keeps its height, and the brow goes to the left.
    expect(browNow[1]!).toBeCloseTo(brow[1], 5);
    expect(crownNow[1]!).toBeCloseTo(crown[1], 5);
    expect(between(from(browNow, crownNow), from(brow, crown))).toBeGreaterThan(40);
    expect(browNow[0]!).toBeGreaterThan(0.05);
    for (const name of ['first thoracic vertebra', 'left humerus', 'body of sternum', 'third lumbar vertebra']) expect(far(now(name)[0]!, body().now(name)[0]!), name).toBeLessThan(1e-6);
    // The neck's own place does not move when the neck turns, and stands on the trunk when the trunk bends.
    expect(far(mover.placeOf(joint('neck'), 'rotation').point, joint('neck').point)).toBeLessThan(1e-6);
    mover.setAngle('trunk', 'flexion', radians(60));
    expect(mover.placeOf(joint('neck'), 'rotation').point[2] - joint('neck').point[2]).toBeGreaterThan(0.2);
    // The jaw hangs on the head.
    expect(far(mover.placeOf(joint('jaw'), 'opening').point, joint('jaw').pivot ?? joint('jaw').point)).toBeGreaterThan(0.2);
  });

  it('bend and turn the way their sliders say, and by the angle asked', () => {
    // Forwards is +z and the body's left is +x. A positive angle bends forwards, bends to the left, turns to the left.
    // The brow lies in front of the crown and below it, both in the middle: where the brow goes says which way the head went.
    const ways: [string, 0 | 2][] = [
      ['flexion', 2],
      ['lateral flexion', 0],
      ['rotation', 0],
    ];
    // The plane in which each turn is seen whole: across its axis.
    const flat: Record<string, (v: number[]) => number[]> = {
      flexion: (v) => [0, v[1]!, v[2]!],
      'lateral flexion': (v) => [v[0]!, v[1]!, 0],
      rotation: (v) => [v[0]!, 0, v[2]!],
    };
    for (const id of ['trunk', 'neck']) {
      for (const [axis, along] of ways) {
        for (const sign of [1, -1]) {
          const { mover, now } = body();
          mover.setAngle(id, axis, radians(sign * 40));
          const [browNow, crownNow] = now('frontal bone') as [number[], number[]];
          const moved = browNow[along]! - brow[along];
          expect(moved * sign, `${id} ${axis} ${sign * 40}`).toBeGreaterThan(0.02);
          // All pins of a joint turn around the same direction, so the head has turned by their sum.
          const turned = between(flat[axis]!(from(browNow, crownNow)), flat[axis]!(from(brow, crown)));
          expect(Math.abs(turned - 40), `${id} ${axis} ${sign * 40}: ${turned}`).toBeLessThan(0.5);
        }
      }
    }
  });

  it('come back to rest when a limb was turned as well', () => {
    // Found by the review of 2026-12-03: with the spine and any other joint turned, "Rest" left the trunk and the head bent.
    const poses: [string, string, number][][] = [
      [['trunk', 'flexion', 60], ['left-elbow', 'flexion', 40]],
      [['left-elbow', 'flexion', 40], ['trunk', 'flexion', 60]],
      [['neck', 'rotation', 60], ['jaw', 'opening', 10]],
      [['trunk', 'lateral flexion', 20], ['neck', 'flexion', 30], ['left-shoulder', 'abduction', 50], ['left-hip', 'flexion', 30]],
    ];
    const names = [...vertebrae, 'frontal bone', 'left humerus', 'left ulna', 'left femur', 'body of sternum'];
    for (const pose of poses) {
      const { mover, now } = body();
      const rest = Object.fromEntries(names.map((name) => [name, now(name)]));
      for (const [id, axis, degrees] of pose) mover.setAngle(id, axis, radians(degrees));
      expect(far(now('frontal bone')[0]!, rest['frontal bone']![0]!)).toBeGreaterThan(0.01);
      mover.rest();
      expect(mover.atRest()).toBe(true);
      for (const name of names) now(name).forEach((point, k) => expect(far(point, rest[name]![k]!), `${name} after ${pose.map((p) => p.join(' ')).join(', ')}`).toBeLessThan(1e-6));
      // One joint put back while the others stay: the others keep their bend, and the rest of them brings everything back.
      for (const [id, axis, degrees] of pose) mover.setAngle(id, axis, radians(degrees));
      mover.rest(pose[0]![0]);
      mover.rest();
      for (const name of names) now(name).forEach((point, k) => expect(far(point, rest[name]![k]!), `${name}, one by one`).toBeLessThan(1e-6));
    }
  });

  it('leave an arm bent as it was', () => {
    const alone = body();
    alone.mover.setAngle('left-elbow', 'flexion', radians(90));
    const bent = far(alone.now('left ulna')[1]!, alone.now('left humerus')[0]!);
    const { mover, now } = body();
    mover.setAngle('left-elbow', 'flexion', radians(90));
    mover.setAngle('trunk', 'rotation', radians(30));
    mover.setAngle('trunk', 'flexion', radians(60));
    expect(far(now('left ulna')[1]!, now('left humerus')[0]!)).toBeCloseTo(bent, 5);
    expect(far(now('left ulna')[1]!, alone.now('left ulna')[1]!)).toBeGreaterThan(0.1);
    // The trunk back at rest: the arm is bent as before, where it was before.
    mover.rest('trunk');
    expect(far(now('left ulna')[1]!, alone.now('left ulna')[1]!)).toBeLessThan(1e-6);
  });

  it('carry soft parts by their height, and by the head and the arm where they belong to them', () => {
    const belly: P = [0, 1.05, 0.2];
    const shin: P = [0.09, 0.3, 0.02];
    const hand: P = [wrist[0], wrist[1] - 0.05, wrist[2]];
    const { mover, now } = moverWith({ skin: [brow, belly, shin, hand], 'frontal bone': [brow], 'left ulna': [hand] });
    mover.setAngle('trunk', 'flexion', radians(60));
    mover.setAngle('neck', 'rotation', radians(40));
    const [onBrow, onBelly, onShin, onHand] = now('skin') as [number[], number[], number[], number[]];
    // The skin of the forehead lies on the skull and goes with it; the skin of the hand goes with the arm, although the hand hangs at the height of the hips.
    expect(far(onBrow, now('frontal bone')[0]!)).toBeLessThan(1e-5);
    expect(far(onHand, now('left ulna')[0]!)).toBeLessThan(1e-5);
    expect(far(onHand, hand)).toBeGreaterThan(0.2);
    // The belly lies between the pins of the loins: it has moved, and less than the chest.
    expect(far(onBelly, belly)).toBeGreaterThan(0.01);
    expect(far(onBelly, belly)).toBeLessThan(0.15);
    expect(far(onShin, shin)).toBeLessThan(1e-6);
  });

  it('are grabbed at the head and the neck; the trunk has its sliders and no handle', () => {
    const { mover } = body();
    expect(mover.jointAt(partIndex('frontal bone'), 0, brow)?.id).toBe('neck');
    expect(mover.jointAt(partIndex('fourth cervical vertebra'), 0, [0, 1.5, 0.08])?.id).toBe('neck');
    expect(mover.jointAt(partIndex('body of sternum'), 0, [0, 1.3, 0.14])).toBeNull();
    expect(mover.jointAt(partIndex('third lumbar vertebra'), 0, [0, 1.07, 0.09])).toBeNull();
    expect(mover.jointAt(partIndex('left humerus'), 0, upperArm)?.id).toBe('left-shoulder');
    expect(mover.jointAt(partIndex('left femur'), 0, thigh)?.id).toBe('left-hip');
  });

  it('are found for a grabbed place of the skin by that place alone, with the same answer as after the skin was bent', () => {
    // The first drag on the chest must not wait until every point of the skin is sorted to its bones.
    const forehead: P = [0, brow[1], brow[2] + 0.01];
    const nape: P = [0, column.pins[21]!.point[1], column.pins[21]!.point[2] - 0.06];
    const chest: P = [0, 1.3, 0.16];
    const belly: P = [0, 1.1, 0.13];
    const skin = [forehead, nape, chest, belly];
    const grabbed = (mover: Mover) => skin.map((place, k) => mover.jointAt(partIndex('skin'), k, place)?.id ?? null);
    const fresh = moverWith({ ...spine, skin });
    const first = grabbed(fresh.mover);
    expect(first).toEqual(['neck', 'neck', null, null]);
    // Asked for one place, the mover has kept nothing of the whole part: bending it afterwards sorts all of it, and gives the same.
    fresh.mover.setAngle('trunk', 'flexion', radians(20));
    fresh.mover.rest();
    expect(grabbed(fresh.mover)).toEqual(first);
  });
});

describe('the tables of the trunk and the neck', () => {
  const pairOf = (jointId: string, axis: string) => MOVEMENTS.find((m) => m.joint === jointId)!.pairs.find((p) => p.axis === axis)!;
  const marked = (jointId: string, axis: string, direction: 'forth' | 'back') =>
    marksFor(pairOf(jointId, axis), direction, 'both', index.parts).map((r) => ({ name: r.row.name, mark: r.mark, sides: [...new Set(r.parts.map((i) => index.parts[i]!.side))], count: r.parts.length }));

  it('mark the muscles of one side where a row names a side, and of both where it names none', () => {
    const bent = marked('trunk', 'lateral flexion', 'forth');
    expect(bent.find((r) => r.name === 'left quadratus lumborum')).toMatchObject({ mark: 'works', sides: ['left'], count: 1 });
    expect(bent.find((r) => r.name === 'right quadratus lumborum')).toMatchObject({ mark: 'gives way', sides: ['right'], count: 1 });
    const forwards = marked('trunk', 'flexion', 'forth');
    expect(forwards.find((r) => r.name === 'rectus abdominis')).toMatchObject({ mark: 'works', count: 2 });
    expect(forwards.find((r) => r.name === 'rectus abdominis')!.sides.sort()).toEqual(['left', 'right']);
    // A ligament in the middle of the body has no side.
    expect(forwards.find((r) => r.name === 'anterior longitudinal ligament')).toMatchObject({ mark: 'slack', sides: [undefined] });
    for (const m of MOVEMENTS.filter((t) => t.joint === 'trunk' || t.joint === 'neck')) {
      for (const pair of m.pairs) {
        for (const direction of ['forth', 'back'] as const) {
          for (const row of marksFor(pair, direction, 'both', index.parts)) expect(row.parts.length, `${m.joint} ${pair.axis} ${direction}: ${row.row.name}`).toBeGreaterThan(0);
        }
      }
    }
  });

  it('turn the head to the left with the right sternocleidomastoid and the left splenius, as Gray has it', () => {
    const turned = marked('neck', 'rotation', 'forth');
    expect(turned.find((r) => r.name === 'right sternocleidomastoid')).toMatchObject({ mark: 'works', sides: ['right'] });
    expect(turned.find((r) => r.name === 'left splenius')).toMatchObject({ mark: 'works', sides: ['left'] });
    expect(turned.find((r) => r.name === 'left sternocleidomastoid')).toMatchObject({ mark: 'gives way', sides: ['left'] });
    // Gray and StatPearls agree: one semispinalis capitis turns the head to the other side.
    expect(turned.find((r) => r.name === 'right semispinalis capitis')).toMatchObject({ mark: 'works', sides: ['right'] });
    expect(turned.find((r) => r.name === 'left semispinalis capitis')).toMatchObject({ mark: 'gives way', sides: ['left'] });
    // The opposite movement is the mirror.
    const back = marked('neck', 'rotation', 'back');
    expect(back.find((r) => r.name === 'left sternocleidomastoid')).toMatchObject({ mark: 'works', sides: ['left'] });
    expect(back.find((r) => r.name === 'right splenius')).toMatchObject({ mark: 'works', sides: ['right'] });
    expect(back.find((r) => r.name === 'left semispinalis capitis')).toMatchObject({ mark: 'works', sides: ['left'] });
    expect(back.find((r) => r.name === 'right semispinalis capitis')).toMatchObject({ mark: 'gives way', sides: ['right'] });
  });

  it('take their ranges from the regulation that the owner named, by its note', () => {
    const limits = (jointId: string) => MOVEMENTS.find((m) => m.joint === jointId)!.pairs.map((p) => [p.forth.limit, p.back.limit]);
    expect(limits('trunk')).toEqual([[90, 30], [30, 30], [30, 30]]);
    expect(limits('neck')).toEqual([[45, 45], [45, 45], [80, 80]]);
    for (const m of MOVEMENTS.filter((t) => t.joint === 'trunk' || t.joint === 'neck')) {
      for (const pair of m.pairs) for (const mv of [pair.forth, pair.back]) expect(mv.limitSource).toMatch(/^38 CFR 4\.71a, .*Note \(2\): /);
    }
  });
});
