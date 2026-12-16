import { describe, expect, it } from 'vitest';
import type { ProcessChange } from '../src/content/processes';
import { FOLLOWED, middleOf, NearPoints, normalsOf, PreparedChanges, smooth, TOUCHING, turnAbout, turnedOf, weldOf, type PartPoints } from '../src/model/changes';

/** A part from a list of points in millimetres. */
const part = (points: [number, number, number][]): PartPoints => {
  const rest = Float32Array.from(points.flatMap((p) => p.map((v) => v / 1000)));
  return { rest, positions: rest.slice() };
};
/** A flat sheet in the plane y = `y`: points every `step` millimetres over x from x0 to x1 and z from 0 to 20. */
const sheet = (x0: number, x1: number, y: number, step = 2): PartPoints => {
  const points: [number, number, number][] = [];
  for (let x = x0; x <= x1; x += step) for (let z = 0; z <= 20; z += step) points.push([x, y, z]);
  return part(points);
};
const xOf = (p: PartPoints, i: number) => Math.round(p.rest[i * 3]! * 1000);
/** How far point i has gone, in millimetres, by axis. */
const gone = (p: PartPoints, i: number): [number, number, number] => [0, 1, 2].map((a) => Math.round((p.positions[i * 3 + a]! - p.rest[i * 3 + a]!) * 1e6) / 1000) as [number, number, number];
const builder = 'builder: a test of the changes';
const prepare = (changes: ProcessChange[], parts: Record<string, PartPoints>) => new PreparedChanges(changes, (name) => parts[name] ?? null);

describe('finding the points near a place', () => {
  // Points scattered by a fixed rule, so that the test is the same at every run.
  let seed = 7;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const sets = [0, 1, 2].map(() => Float32Array.from({ length: 900 }, () => random() * 0.3 - 0.1));
  const near = new NearPoints(sets);
  const all: [number, number, number][] = [];
  sets.forEach((points, set) => {
    for (let o = 0; o < points.length; o += 3) all.push([set, o, 0]);
  });
  const byHand = (x: number, y: number, z: number, count: number, reach: number) =>
    all
      .map(([set, o]) => [set, o, Math.hypot(sets[set]![o]! - x, sets[set]![o + 1]! - y, sets[set]![o + 2]! - z)] as [number, number, number])
      .filter((hit) => hit[2] <= reach)
      .sort((a, b) => a[2] - b[2])
      .slice(0, count);

  it('gives the same points as a search through all of them, near and far', () => {
    for (let n = 0; n < 60; n++) {
      const [x, y, z] = [random() * 0.5 - 0.2, random() * 0.5 - 0.2, random() * 0.5 - 0.2];
      for (const [count, reach] of [
        [1, 0.01],
        [1, 0.5],
        [16, 0.03],
        [16, 0.15],
        [16, 0.5],
      ] as [number, number][]) {
        const found = near.nearest(x, y, z, count, reach);
        const wanted = byHand(x, y, z, count, reach);
        expect(found.length, `${count} within ${reach} of ${x}, ${y}, ${z}`).toBe(wanted.length * 3);
        // The distances are the same; two points at one distance may change places.
        wanted.forEach((hit, k) => expect(found[k * 3 + 2]).toBeCloseTo(hit[2], 9));
      }
    }
  });

  it('gives the same on a lattice, where many points share a number and many lie equally far', () => {
    const lattice: number[] = [];
    for (let x = 0; x < 9; x++) for (let y = 0; y < 9; y++) for (let z = 0; z < 9; z++) lattice.push(x * 0.01, y * 0.01, z * 0.01);
    const one = Float32Array.from(lattice);
    const tree = new NearPoints([one, one.slice(0, 300)]);
    const hand = (x: number, y: number, z: number, count: number, reach: number) => {
      const out: number[] = [];
      for (const points of [one, one.slice(0, 300)]) for (let o = 0; o < points.length; o += 3) out.push(Math.hypot(points[o]! - x, points[o + 1]! - y, points[o + 2]! - z));
      return out.filter((v) => v <= reach).sort((a, b) => a - b).slice(0, count);
    };
    for (const [x, y, z] of [
      [0.04, 0.04, 0.04],
      [0.045, 0.045, 0.045],
      [-0.02, 0.03, 0.1],
      [0, 0, 0],
      [0.081, 0.002, 0.04],
    ] as [number, number, number][]) {
      for (const [count, reach] of [
        [1, 0.5],
        [16, 0.5],
        [16, 0.012],
        [40, 0.03],
      ] as [number, number][]) {
        const found = tree.nearest(x, y, z, count, reach);
        const wanted = hand(x, y, z, count, reach);
        expect(found.length).toBe(wanted.length * 3);
        wanted.forEach((far, k) => expect(found[k * 3 + 2]).toBeCloseTo(far, 6));
        // Each found point is where the list says it is.
        for (let k = 0; k < found.length; k += 3) {
          const points = found[k] === 0 ? one : one.slice(0, 300);
          expect(Math.hypot(points[found[k + 1]!]! - x, points[found[k + 1]! + 1]! - y, points[found[k + 1]! + 2]! - z)).toBeCloseTo(found[k + 2]!, 9);
        }
      }
    }
  });

  it('finds nothing where there is nothing', () => {
    expect(new NearPoints([]).nearest(0, 0, 0, 3, 1)).toEqual([]);
    expect(near.nearest(5, 5, 5, 3, 0.2)).toEqual([]);
  });
});

describe('a part that goes along a line', () => {
  it('goes as far as its curve says, in the direction of the file', () => {
    const lump = sheet(0, 10, 0);
    const changes = prepare([{ kind: 'shift', curve: 'depth', parts: ['lump'], direction: 'down', millimetres: 12.5, says: '', source: builder }], { lump });
    changes.pose({ depth: 1 });
    for (let i = 0; i < lump.rest.length / 3; i++) expect(gone(lump, i)).toEqual([0, -12.5, 0]);
    changes.pose({ depth: 0.4 });
    expect(gone(lump, 3)).toEqual([0, -5, 0]);
    changes.pose({ depth: 0 });
    expect(gone(lump, 3)).toEqual([0, 0, 0]);
    expect(changes.farthest()).toEqual({ lump: 0 });
  });

  it('stays at its edge where it is held, goes all the way far from it, and more and more between', () => {
    // A sheet from x = 0 to 60; a wall stands at x = -1.
    const dome = sheet(0, 60, 0);
    const wall = part([0, 4, 8, 12, 16, 20].map((z) => [-1, 0, z] as [number, number, number]));
    const changes = prepare(
      [{ kind: 'shift', curve: 'depth', parts: ['dome'], direction: 'down', millimetres: 10, held: { by: ['wall'], from: 4, to: 30, source: builder }, says: '', source: builder }],
      { dome, wall },
    );
    changes.pose({ depth: 1 });
    let before = 0;
    for (let i = 0; i < dome.rest.length / 3; i++) {
      const x = xOf(dome, i);
      const down = Math.abs(gone(dome, i)[1]);
      if (x <= 2) expect(down, `at ${x} mm`).toBe(0);
      if (x >= 30) expect(down, `at ${x} mm`).toBe(10);
      expect(down).toBeGreaterThanOrEqual(0);
      expect(down).toBeLessThanOrEqual(10);
      // The points come column by column, x rising: no column goes less far than the one before, but for its own spread over z.
      if (x > 2 && x < 30) expect(down).toBeGreaterThan(before - 1.5);
      if (x > 2) before = Math.max(before, down);
    }
    expect(changes.farthest().dome).toBe(10);
    expect(changes.movedParts()).toEqual(['dome']);
  });

  it('is carried by what holds it, when that has been moved before', () => {
    const dome = sheet(0, 60, 0);
    const wall = part([0, 4, 8, 12, 16, 20].map((z) => [-1, 0, z] as [number, number, number]));
    const changes = prepare(
      [
        { kind: 'shift', curve: 'lift', parts: ['wall'], direction: 'up', millimetres: 6, says: '', source: builder },
        { kind: 'shift', curve: 'depth', parts: ['dome'], direction: 'down', millimetres: 10, held: { by: ['wall'], from: 4, to: 30, source: builder }, says: '', source: builder },
      ],
      { dome, wall },
    );
    changes.pose({ depth: 1, lift: 1 });
    // At the wall the sheet goes up with it; far from it, down.
    expect(gone(dome, 0)).toEqual([0, 6, 0]);
    expect(gone(dome, dome.rest.length / 3 - 1)).toEqual([0, -10, 0]);
  });
});

describe('a part that follows', () => {
  const leader = () => sheet(0, 60, 0);
  const sink = (held = true): ProcessChange => ({
    kind: 'shift',
    curve: 'depth',
    parts: ['leader'],
    direction: 'down',
    millimetres: 10,
    ...(held ? { held: { by: ['wall'], from: 4, to: 30, source: builder } } : {}),
    says: '',
    source: builder,
  });
  const wall = () => part([0, 4, 8, 12, 16, 20].map((z) => [-1, 0, z] as [number, number, number]));

  it('goes point by point with what lies next to it', () => {
    // A second sheet two millimetres above the first.
    const above = sheet(0, 60, 2);
    const parts = { leader: leader(), wall: wall(), above };
    const changes = prepare([sink(), { kind: 'follow', parts: ['above'], after: ['leader'], says: '', source: builder }], parts);
    changes.pose({ depth: 1 });
    for (let i = 0; i < above.rest.length / 3; i++) {
      const x = xOf(above, i);
      const down = -gone(above, i)[1];
      if (x <= 0) expect(down).toBeLessThan(0.5);
      if (x >= 36) expect(down).toBeCloseTo(10, 1);
    }
    // In the band it goes as the sheet under it goes, within a millimetre.
    const under = parts.leader;
    for (let i = 0; i < above.rest.length / 3; i++) expect(Math.abs(gone(above, i)[1] - gone(under, i)[1])).toBeLessThan(1);
  });

  it('follows less and less the farther it lies, where the file gives it a reach', () => {
    // A column of points that stands on the middle of the sheet and rises 200 millimetres.
    const column = part(Array.from({ length: 41 }, (_, k) => [50, 2 + k * 5, 10] as [number, number, number]));
    const changes = prepare(
      [sink(false), { kind: 'follow', parts: ['column'], after: ['leader'], reach: { from: 10, to: 150, source: builder }, says: '', source: builder }],
      { leader: leader(), column },
    );
    changes.pose({ depth: 1 });
    let before = 10.001;
    for (let k = 0; k < 41; k++) {
      const height = 2 + k * 5;
      const down = Math.abs(gone(column, k)[1]);
      if (height <= 10) expect(down).toBeCloseTo(10, 3);
      if (height >= 150) expect(down).toBe(0);
      expect(down).toBeLessThanOrEqual(before);
      before = down;
    }
    // Half way through the reach it goes half the way.
    expect(-gone(column, 15)[1]).toBeCloseTo(10 * (1 - smooth((77 - 10) / 140)), 2);
  });

  it('stays where a still part lies nearer than a moved one', () => {
    const lump = part([
      [50, 3, 10],
      [50, 40, 10],
    ]);
    const roof = sheet(0, 60, 42);
    const changes = prepare([sink(false), { kind: 'follow', parts: ['lump'], after: ['leader', 'roof'], says: '', source: builder }], { leader: leader(), lump, roof });
    changes.pose({ depth: 1 });
    expect(-gone(lump, 0)[1]).toBeGreaterThan(9);
    expect(-gone(lump, 1)[1]).toBeLessThan(1);
  });

  it('goes as one stiff piece by the largest way of what touches it', () => {
    // A block that lies on the sheet from its held edge to its middle: its points would go different ways alone.
    const block = part([
      [2, 1, 10],
      [20, 1, 10],
      [40, 1, 10],
      [40, 60, 10],
    ]);
    const changes = prepare([sink(), { kind: 'follow', parts: ['block'], after: ['leader'], whole: true, says: '', source: builder }], { leader: leader(), wall: wall(), block });
    changes.pose({ depth: 1 });
    for (let i = 0; i < 4; i++) expect(gone(block, i)).toEqual([0, -10, 0]);
    changes.pose({ depth: 0.5 });
    for (let i = 0; i < 4; i++) expect(gone(block, i)).toEqual([0, -5, 0]);
    expect(TOUCHING).toBe(0.01);
  });

  it('goes with the nearest leading point when it touches none', () => {
    const far = part([[30, 80, 10]]);
    const changes = prepare([sink(false), { kind: 'follow', parts: ['far'], after: ['leader'], whole: true, says: '', source: builder }], { leader: leader(), far });
    changes.pose({ depth: 1 });
    expect(gone(far, 0)).toEqual([0, -10, 0]);
  });

  it('is put back to rest, and a part that is not there is named and left out', () => {
    const above = sheet(0, 60, 2);
    const changes = prepare(
      [sink(false), { kind: 'follow', parts: ['above', 'missing'], after: ['leader'], says: '', source: builder }],
      { leader: leader(), above },
    );
    expect(changes.missing).toEqual(['missing']);
    changes.pose({ depth: 1 });
    expect(changes.farthest().above).toBeGreaterThan(9);
    changes.rest();
    expect(changes.farthest()).toEqual({ leader: 0, above: 0 });
    expect(FOLLOWED).toBe(16);
  });

  it('waits whole while a part that holds it or leads it is not there', () => {
    // Held by nothing, the sheet would go its whole way as a block; with one leader gone, a follower would go by the wrong neighbours.
    const above = sheet(0, 60, 2);
    const held: ProcessChange = { ...sink(false), held: { by: ['wall'], from: 4, to: 30, source: builder } } as ProcessChange;
    const waiting = prepare([held, { kind: 'follow', parts: ['above'], after: ['leader', 'gone'], says: '', source: builder }], { leader: leader(), above });
    expect(waiting.missing).toEqual(['wall', 'gone']);
    expect(waiting.movedParts()).toEqual([]);
    waiting.pose({ depth: 1 });
    expect(waiting.farthest()).toEqual({});
    expect(Math.max(...Array.from(above.positions, (v, i) => Math.abs(v - above.rest[i]!)))).toBe(0);
    // With the holder there the same change is held, and the follower goes.
    const wall = sheet(-60, 0, 2);
    const there = prepare([held, { kind: 'follow', parts: ['above'], after: ['leader'], says: '', source: builder }], { leader: leader(), above, wall });
    expect(there.missing).toEqual([]);
    expect(there.movedParts().sort()).toEqual(['above', 'leader']);
  });
});

describe('a part that shrinks', () => {
  // A closed box of 20 by 30 by 40 millimetres, one corner at 100, 0, 0: eight points, twelve triangles that look outward.
  const box = (): PartPoints => {
    const points: [number, number, number][] = [];
    for (const x of [100, 120]) for (const y of [0, 30]) for (const z of [0, 40]) points.push([x, y, z]);
    const made = part(points);
    made.triangles = [0, 1, 3, 0, 3, 2, 4, 6, 7, 4, 7, 5, 0, 4, 5, 0, 5, 1, 2, 3, 7, 2, 7, 6, 0, 2, 6, 0, 6, 4, 1, 5, 7, 1, 7, 3];
    return made;
  };
  /** What a closed surface encloses, in cubic millimetres. */
  const volumeOf = (p: PartPoints): number => {
    let sum = 0;
    const q = p.positions;
    const t = p.triangles!;
    for (let k = 0; k < t.length; k += 3) {
      const [a, b, c] = [t[k]! * 3, t[k + 1]! * 3, t[k + 2]! * 3];
      sum += q[a]! * (q[b + 1]! * q[c + 2]! - q[b + 2]! * q[c + 1]!) + q[a + 1]! * (q[b + 2]! * q[c]! - q[b]! * q[c + 2]!) + q[a + 2]! * (q[b]! * q[c + 1]! - q[b + 1]! * q[c]!);
    }
    return Math.abs(sum / 6) * 1e9;
  };
  const shrink: ProcessChange = { kind: 'shrink', curve: 'given', parts: ['box'], says: 'The box grows smaller about its middle and comes back, as a test.', source: builder };

  it('finds the middle of what a closed surface encloses, and the mean of points that enclose nothing', () => {
    const made = box();
    expect(middleOf(made.rest, made.triangles).map((v) => Math.round(v * 1e6) / 1000)).toEqual([110, 15, 20]);
    // The box's corners lie evenly, so their mean is the same place. With a ninth point on the face at x = 100 the mean
    // moves to 108.889 and the middle of what is enclosed stays.
    const uneven = part([...[100, 120].flatMap((x) => [0, 30].flatMap((y) => [0, 40].map((z) => [x, y, z] as [number, number, number]))), [100, 15, 20]]);
    // The face at x = 100, corners 0 to 3, as four triangles about the ninth point; the other faces as the box has them.
    uneven.triangles = [0, 1, 8, 1, 3, 8, 3, 2, 8, 2, 0, 8, ...Array.from(made.triangles!).slice(6)];
    expect(middleOf(uneven.rest).map((v) => Math.round(v * 1e6) / 1000)).toEqual([108.889, 15, 20]);
    expect(middleOf(uneven.rest, uneven.triangles).map((v) => Math.round(v * 1e6) / 1000)).toEqual([110, 15, 20]);
    // Inside out, every triangle turned over: the same middle.
    const box3 = Array.from(made.triangles!);
    const turned = box3.flatMap((_, i) => (i % 3 === 0 ? [box3[i]!, box3[i + 2]!, box3[i + 1]!] : []));
    expect(middleOf(made.rest, turned).map((v) => Math.round(v * 1e6) / 1000)).toEqual([110, 15, 20]);
    // Points alone: their mean. Here they lie unevenly, so the mean is not the middle of their box.
    const loose = part([[0, 0, 0], [10, 0, 0], [10, 0, 0], [10, 6, 0]]);
    expect(middleOf(loose.rest).map((v) => Math.round(v * 1e6) / 1000)).toEqual([7.5, 1.5, 0]);
    // A flat sheet with triangles encloses nothing: its points' mean.
    const flat = part([[0, 0, 0], [10, 0, 0], [0, 10, 0], [10, 10, 0]]);
    flat.triangles = [0, 1, 2, 1, 3, 2, 0, 2, 1, 1, 2, 3];
    expect(middleOf(flat.rest, flat.triangles).map((v) => Math.round(v * 1e6) / 1000)).toEqual([5, 5, 0]);
  });

  it('keeps the share of its volume that the curve leaves it, about its own middle, and comes back', () => {
    const made = box();
    const ready = prepare([shrink], { box: made });
    expect(Math.round(volumeOf(made))).toBe(24000);
    for (const given of [0, 0.36, 0.64]) {
      ready.pose({ given });
      expect(volumeOf(made) / 24000).toBeCloseTo(1 - given, 4);
      // The middle stays where it was.
      expect(middleOf(made.positions, made.triangles).map((v) => Math.round(v * 1e6) / 1000)).toEqual([110, 15, 20]);
    }
    // The corner at 100, 0, 0 lies 10, 15 and 20 millimetres from the middle and comes nearer by the same share of each.
    const less = 1 - Math.cbrt(0.36);
    expect(gone(made, 0)).toEqual([10 * less, 15 * less, 20 * less].map((v) => Math.round(v * 1000) / 1000));
    ready.rest();
    expect(Array.from(made.positions)).toEqual(Array.from(made.rest));
  });

  it('shrinks each part of one change about its own middle, and holds a value from outside to what a part can give up', () => {
    const near = box();
    const far = box();
    for (let o = 0; o < far.rest.length; o += 3) {
      far.rest[o]! += 0.2;
      far.positions[o]! += 0.2;
    }
    const ready = prepare([{ ...shrink, parts: ['near', 'far'] }], { near, far });
    ready.pose({ given: 0.64 });
    for (const [made, x] of [[near, 110], [far, 310]] as const) {
      expect(volumeOf(made) / 24000).toBeCloseTo(0.36, 4);
      expect(middleOf(made.positions, made.triangles).map((v) => Math.round(v * 1e5) / 100)).toEqual([x, 15, 20]);
    }
    // A value that no file may give: below 0 is 0, and 1 or more leaves a thousandth of the volume, never nothing.
    for (const [given, left] of [[-0.3, 1], [1, 0.001], [1.7, 0.001]] as const) {
      ready.pose({ given });
      expect(volumeOf(near) / 24000).toBeCloseTo(left, 4);
      expect(Array.from(near.positions).every(Number.isFinite)).toBe(true);
    }
  });

  it('is added to a change that moved the part before it, and leads a part that follows it', () => {
    const made = box();
    const skin = part([[100, 0, 0], [120, 30, 40], [300, 0, 0]]);
    const changes: ProcessChange[] = [
      { kind: 'shift', curve: 'depth', parts: ['box'], direction: 'down', millimetres: 5, says: 'The box goes down by 5 millimetres and comes back, as a test.', source: builder },
      shrink,
      { kind: 'follow', parts: ['skin'], after: ['box'], reach: { from: 0, to: 50, source: builder }, says: 'The skin follows the box where it lies at it, as a test of the changes.', source: builder },
    ];
    const ready = prepare(changes, { box: made, skin });
    ready.pose({ depth: 1, given: 0.64 });
    const less = 1 - Math.cbrt(0.36);
    const r = (v: number) => Math.round(v * 1000) / 1000;
    expect(gone(made, 0)).toEqual([r(10 * less), r(15 * less - 5), r(20 * less)]);
    // A point of the skin that lies on a corner goes with the points around that corner; one far away stays.
    expect(gone(skin, 0)[1]).toBeLessThan(0);
    expect(gone(skin, 0)[0]).toBeGreaterThan(0);
    expect(gone(skin, 2)).toEqual([0, 0, 0]);
    expect(ready.farthest().box).toBeGreaterThan(0);
  });
});

describe('a part that turns about its own hinge', () => {
  // A rod along z, from the spine at z = 0 to its front end at z = 100, at the height y = 50; a second one on the other side.
  const rod = (x: number): PartPoints => part(Array.from({ length: 11 }, (_, k) => [x, 50, k * 10] as [number, number, number]));
  const spine = part([[40, 50, -1], [-40, 50, -1]]);
  const turn = (extra: Partial<Extract<ProcessChange, { kind: 'turn' }>> = {}): ProcessChange => ({
    kind: 'turn',
    curve: 'depth',
    parts: ['rod', 'other'],
    hinge: { by: ['spine'], within: 3, source: builder },
    about: 'left',
    far: 'up',
    each: [{ parts: ['rod', 'other'], degrees: 30 }],
    says: 'a test',
    source: builder,
    ...extra,
  });
  /** Where point i stands, in millimetres. */
  const at = (p: PartPoints, i: number) => [0, 1, 2].map((a) => Math.round(p.positions[i * 3 + a]! * 1e5) / 100);

  it('turns as one stiff piece about the line through its hinge, the far end setting out the way the file names', () => {
    const parts = { rod: rod(40), other: rod(-40), spine };
    const ready = prepare([turn()], parts);
    ready.pose({ depth: 1 });
    // The hinge is the one point within 3 mm of the spine, and it stays; the front end rises by 100 times the sine of 30 degrees.
    expect(at(parts.rod, 0)).toEqual([40, 50, 0]);
    expect(at(parts.rod, 10)).toEqual([40, 100, 86.6]);
    expect(at(parts.other, 10)).toEqual([-40, 100, 86.6]);
    // Stiff: every distance within the piece is kept.
    expect(Math.hypot(...at(parts.rod, 10).map((v, k) => v - at(parts.rod, 3)[k]!))).toBeCloseTo(70, 1);
    // Half the curve, half the angle; and back to rest.
    ready.pose({ depth: 0.5 });
    expect(at(parts.rod, 10)[1]).toBeCloseTo(50 + 100 * Math.sin(Math.PI / 12), 1);
    ready.pose({ depth: 0 });
    expect(at(parts.rod, 10)).toEqual([40, 50, 100]);
    expect(ready.movedParts()).toEqual(['rod', 'other']);
  });

  it('takes its sense from where the far end is to go, whichever way the line is named, and each part its own angle', () => {
    for (const about of ['left', 'right'] as const) {
      const parts = { rod: rod(40), other: rod(-40), spine };
      const ready = prepare([turn({ about, far: 'down', each: [{ parts: ['rod'], degrees: 30 }, { parts: ['other'], degrees: 90 }] })], parts);
      ready.pose({ depth: 1 });
      expect(at(parts.rod, 10)).toEqual([40, 0, 86.6]);
      expect(at(parts.other, 10)).toEqual([-40, -50, 0]);
    }
    // Two pieces that mirror each other turn against each other about the line that runs forward: both ends go up.
    const arm = (side: number): PartPoints => part(Array.from({ length: 11 }, (_, k) => [side * (100 - k * 10), 50, 0] as [number, number, number]));
    const parts = { rod: arm(1), other: arm(-1), spine: part([[100, 50, -1], [-100, 50, -1]]) };
    const ready = prepare([turn({ about: 'forward' })], parts);
    ready.pose({ depth: 1 });
    expect(at(parts.rod, 10)).toEqual([13.4, 100, 0]);
    expect(at(parts.other, 10)).toEqual([-13.4, 100, 0]);
  });

  it('is hinged at its nearest point where none lies within the file\'s reach, and a second turn goes about the same hinge', () => {
    const parts = { rod: rod(40), other: rod(-40), spine: part([[40, 50, -20], [-40, 50, -20]]) };
    const ready = prepare([turn(), turn({ about: 'up', far: 'left', each: [{ parts: ['rod', 'other'], degrees: 90 }] })], parts);
    ready.pose({ depth: 1 });
    expect(at(parts.rod, 0)).toEqual([40, 50, 0]);
    // Up by 30 degrees, then about the upright line by a quarter turn: what lay 86.6 forward lies 86.6 to the left.
    expect(at(parts.rod, 10)).toEqual([126.6, 100, 0]);
    expect(at(parts.other, 10)).toEqual([46.6, 100, 0]);
  });

  it('turns about its hinge where a change before it has carried the part, and leads a part that follows it', () => {
    const skin = part([[40, 50, 102]]);
    const parts = { rod: rod(40), other: rod(-40), spine, skin };
    const ready = prepare(
      [
        // Carried across the line that it then turns about: a turn about the hinge's place at rest would end elsewhere.
        { kind: 'shift', curve: 'depth', parts: ['rod'], direction: 'up', millimetres: 5, says: 'a test', source: builder },
        turn(),
        { kind: 'follow', parts: ['skin'], after: ['rod'], says: 'a test', source: builder },
      ],
      parts,
    );
    ready.pose({ depth: 1 });
    expect(at(parts.rod, 0)).toEqual([40, 55, 0]);
    expect(at(parts.rod, 10)).toEqual([40, 105, 86.6]);
    expect(gone(skin, 0)[1]).toBeGreaterThan(40);
    expect(ready.farthest().rod).toBeGreaterThan(50);
  });

  it('is hinged at the middle of all its points within the file\'s reach', () => {
    const parts = { rod: rod(40), spine };
    // Within 12 mm of the spine lie the points at 0 and at 10 mm: the hinge is their middle, 5 mm along the rod.
    const ready = prepare([turn({ parts: ['rod'], hinge: { by: ['spine'], within: 12, source: builder }, each: [{ parts: ['rod'], degrees: 30 }] })], parts);
    ready.pose({ depth: 1 });
    expect(at(parts.rod, 0)).toEqual([40, 47.5, 0.67]);
    expect(at(parts.rod, 10)).toEqual([40, 97.5, 87.27]);
  });

  it('leaves a part still and names it where it has no hinge, or where its far end cannot set out the way named', () => {
    // The rod runs forward from its hinge: about the line from side to side its end sets out up or down, never forward.
    const parts = { rod: rod(40), spine };
    const stuck = prepare([turn({ parts: ['rod'], far: 'forward', each: [{ parts: ['rod'], degrees: 30 }] })], parts);
    stuck.pose({ depth: 1 });
    expect(at(parts.rod, 10)).toEqual([40, 50, 100]);
    expect(stuck.missing).toEqual(['rod']);
    // And about the line that runs forward its end lies on the line itself.
    const onTheLine = prepare([turn({ parts: ['rod'], about: 'forward', far: 'left', each: [{ parts: ['rod'], degrees: 30 }] })], parts);
    onTheLine.pose({ depth: 1 });
    expect(at(parts.rod, 10)).toEqual([40, 50, 100]);
    expect(onTheLine.missing).toEqual(['rod']);
    // Farther than half a metre from what it is to be hinged at: no hinge.
    const far = { rod: rod(40), spine: part([[40, 50, -600]]) };
    const unhinged = prepare([turn({ parts: ['rod'], each: [{ parts: ['rod'], degrees: 30 }] })], far);
    unhinged.pose({ depth: 1 });
    expect(at(far.rod, 10)).toEqual([40, 50, 100]);
    expect(unhinged.missing).toEqual(['rod']);
  });

  it('leaves the light of a turned part alone where it cannot be put back or is reckoned otherwise', () => {
    const forward = () => Float32Array.from({ length: 33 }, (_, k) => (k % 3 === 2 ? 1 : 0));
    // Normals and no normals at rest: nothing could put them back, so they are not turned.
    const bare = rod(40);
    bare.normals = forward();
    const one = prepare([turn({ parts: ['rod'], each: [{ parts: ['rod'], degrees: 30 }] })], { rod: bare, spine });
    one.pose({ depth: 1 });
    one.pose({ depth: 1 });
    expect(Array.from(bare.normals.slice(0, 3))).toEqual([0, 0, 1]);
    // A turned part that a change also shapes: its light is the shaping's to reckon; turned here, it would turn on with every pose.
    const shapedToo = rod(40);
    shapedToo.restNormals = forward();
    shapedToo.normals = forward();
    const held: ProcessChange = { kind: 'shift', curve: 'depth', parts: ['rod'], direction: 'up', millimetres: 5, held: { by: ['spine'], from: 2, to: 40, source: builder }, says: 'a test', source: builder };
    const two = prepare([turn({ parts: ['rod'], each: [{ parts: ['rod'], degrees: 30 }] }), held], { rod: shapedToo, spine });
    two.pose({ depth: 1 });
    const once = Array.from(shapedToo.normals);
    two.pose({ depth: 1 });
    expect(Array.from(shapedToo.normals)).toEqual(once);
  });

  it('turns the light with the piece, and waits whole while what it is hinged at is not there', () => {
    const lit = rod(40);
    lit.restNormals = Float32Array.from({ length: 33 }, (_, k) => (k % 3 === 2 ? 1 : 0));
    lit.normals = lit.restNormals.slice();
    const ready = prepare([turn({ parts: ['rod'], each: [{ parts: ['rod'], degrees: 30 }] })], { rod: lit, spine });
    ready.pose({ depth: 1 });
    // A normal that looked forward now looks forward and up, by the same 30 degrees.
    expect(lit.normals[1]).toBeCloseTo(0.5, 5);
    expect(lit.normals[2]).toBeCloseTo(Math.sqrt(3) / 2, 5);
    ready.pose({ depth: 0 });
    expect(Array.from(lit.normals.slice(0, 3))).toEqual([0, 0, 1]);
    ready.pose({ depth: 1 });
    ready.rest();
    expect(Array.from(lit.normals.slice(0, 3))).toEqual([0, 0, 1]);
    const alone = { rod: rod(40) };
    const waiting = prepare([turn({ parts: ['rod'], each: [{ parts: ['rod'], degrees: 30 }] })], alone);
    waiting.pose({ depth: 1 });
    expect(waiting.missing).toEqual(['spine']);
    expect(at(alone.rod, 10)).toEqual([40, 50, 100]);
    expect(waiting.movedParts()).toEqual([]);
  });

  it('turns a point by the rule of the right hand', () => {
    const out: [number, number, number] = [0, 0, 0];
    turnAbout([0, 0, 0], 0, 0, 1, Math.PI / 2, 1, 0, 0, out);
    expect(out.map((v) => Math.round(v * 1e6) / 1e6)).toEqual([0, 1, 0]);
    turnAbout([1, 1, 1], 1, 0, 0, Math.PI, 1, 2, 1, out);
    expect(out.map((v) => Math.round(v * 1e6) / 1e6)).toEqual([1, 0, 1]);
  });
});

describe('the light on a part that changed its shape', () => {
  it('keeps the side that the file gave a face, where the file holds the face turned over', () => {
    // One triangle whose corners run so that it looks up, and whose normals in the file look down.
    const rest = Float32Array.from([0, 0, 0, 0, 0, 1, 1, 0, 0].map((v) => v / 100));
    const down = Float32Array.from([0, -1, 0, 0, -1, 0, 0, -1, 0]);
    const weld = weldOf(rest, down);
    expect(turnedOf(rest, [0, 1, 2], weld, down)).toEqual(Uint8Array.from([1, 1, 1]));
    expect(turnedOf(rest, [0, 2, 1], weld, down)).toBeNull();
    expect(turnedOf(rest, [0, 1, 2], weld, null)).toBeNull();
    // Posed without any way gone, the part keeps the file's light.
    const part: PartPoints = { rest, positions: rest.slice(), triangles: [0, 1, 2], restNormals: down, normals: down.slice() };
    const changes = new PreparedChanges(
      [{ kind: 'shift', curve: 'depth', parts: ['face'], direction: 'down', millimetres: 10, held: { by: ['wall'], from: 4, to: 30, source: 'builder: set for the test' }, says: '', source: 'builder: set for the test' }],
      (name) => (name === 'face' ? part : name === 'wall' ? { rest: Float32Array.from([5, 5, 5]), positions: Float32Array.from([5, 5, 5]) } : null),
    );
    changes.pose({ depth: 0 });
    expect([...part.normals!].map((v) => Math.round(v) + 0)).toEqual([...down]);
  });
  it('keeps the two faces of a thin sheet apart, and leaves a point without a direction as it was', () => {
    // One triangle and its copy turned over at the same three places, and a seventh point in no triangle.
    const rest = Float32Array.from([0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 5, 5, 5].map((v) => v / 100));
    const triangles = [0, 1, 2, 3, 4, 5];
    const up = [0, 1, 0];
    const down = [0, -1, 0];
    const restNormals = Float32Array.from([...up, ...up, ...up, ...down, ...down, ...down, 1, 0, 0]);
    // By the places alone the two faces are joined: both get one direction, so one of them is lit from behind.
    const joined = new Float32Array(21);
    normalsOf(rest, triangles, weldOf(rest), joined);
    expect([...joined.slice(9, 12)]).toEqual([...joined.slice(0, 3)]);
    // With the normals at rest they stay apart, each face keeps its side, and the lone point keeps its own.
    const weld = weldOf(rest, restNormals);
    expect([...weld]).toEqual([0, 1, 2, 3, 4, 5, 6]);
    const apart = new Float32Array(21);
    normalsOf(rest, triangles, weld, apart, restNormals);
    expect([...apart].map((v) => Math.round(v) + 0)).toEqual([...up, ...up, ...up, ...down, ...down, ...down, 1, 0, 0]);
  });

  it('falls on its new shape, and does not show a seam where the file holds a place twice', () => {
    // Two triangles side by side in the plane y = 0; the corner they share is held twice, as at a seam.
    const rest = Float32Array.from([0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 0, 0, 0, 0, 1, 1, 0, 1].map((v) => v / 100));
    const triangles = [0, 1, 2, 3, 4, 5];
    const weld = weldOf(rest);
    expect([...weld]).toEqual([0, 1, 2, 2, 1, 5]);
    const normals = new Float32Array(18);
    normalsOf(rest, triangles, weld, normals);
    for (let i = 0; i < 6; i++) expect([normals[i * 3], normals[i * 3 + 1], normals[i * 3 + 2]].map((v) => Math.round(v! * 1000) / 1000)).toEqual([0, 1, 0]);
    // The far corner of the second triangle is lifted: the shared corners lean, both copies alike.
    const lifted = rest.slice();
    lifted[16] = 0.005;
    normalsOf(lifted, triangles, weld, normals);
    expect(normals[6]).toBe(normals[9]);
    expect(normals[7]).toBe(normals[10]);
    expect(normals[7]).toBeLessThan(1);
    expect(Math.hypot(normals[6]!, normals[7]!, normals[8]!)).toBeCloseTo(1, 6);
    expect([normals[0], normals[1], normals[2]].map((v) => Math.round(v! * 1000) / 1000)).toEqual([0, 1, 0]);
  });

  it('is worked out anew for a part that a change bends, and left as at rest for a part that goes as a whole', () => {
    const flat = (): PartPoints => {
      const rest = Float32Array.from([0, 0, 0, 0, 0, 20, 60, 0, 0, 60, 0, 20].map((v) => v / 1000));
      const up = Float32Array.from([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0]);
      return { rest, positions: rest.slice(), triangles: [0, 1, 2, 2, 1, 3], restNormals: up, normals: up.slice() };
    };
    const bent = flat();
    const stiff = flat();
    const wall = part([[-1, 0, 10]]);
    const changes = prepare(
      [
        { kind: 'shift', curve: 'depth', parts: ['bent'], direction: 'down', millimetres: 10, held: { by: ['wall'], from: 4, to: 30, source: builder }, says: '', source: builder },
        { kind: 'shift', curve: 'depth', parts: ['stiff'], direction: 'down', millimetres: 10, says: '', source: builder },
      ],
      { bent, stiff, wall },
    );
    changes.pose({ depth: 1 });
    expect(bent.normals![0]).not.toBe(0);
    expect(Math.hypot(bent.normals![0]!, bent.normals![1]!, bent.normals![2]!)).toBeCloseTo(1, 6);
    expect([...stiff.normals!]).toEqual([...stiff.restNormals!]);
    changes.rest();
    expect([...bent.normals!]).toEqual([...bent.restNormals!]);
  });
});
