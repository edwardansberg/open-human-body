import { describe, expect, it } from 'vitest';
import { asFile, COLUMNS, legsAt, stancesOf } from '../tools/running/legs.mjs';
import legs from '../tools/running/leg-measures.json';

// The study's file is not in the repository, so these tests make their own small files in its form: strides of 0.7
// seconds, the right foot landing at 0.1 seconds and on the ground for 35 per cent, the left half a stride later.
const table = (names: string[], rows: number[][]) => ['name x', 'endheader', '', names.join('\t'), ...rows.map((r) => r.join('\t'))].join('\r\n');
const STRIDE = 0.7;
const phase = (t: number) => ((((t - 0.1) / STRIDE) % 1) + 1) % 1;
const forces = table(['t', ...Array.from({ length: 18 }, (_, i) => `f${i}`)], Array.from({ length: 3501 }, (_, i) => {
  const t = i / 1000;
  const row = new Array(19).fill(0);
  row[0] = t;
  row[2] = phase(t) < 0.35 ? 1000 : 0;
  row[8] = phase(t - STRIDE / 2) < 0.35 ? 1000 : 0;
  return row;
}));
// Each leg's hip bent most as its foot lands, the knee bent most half a stride later; the rest still.
const pose = (p: number) => [30 * Math.cos(2 * Math.PI * p), 2, -3, -40 + 30 * Math.cos(2 * Math.PI * p), 5];
const names = ['time', ...['r', 'l'].flatMap((s) => COLUMNS.map((c: { column: string }) => `${c.column}_${s}`))];
const motion = table(names, Array.from({ length: 351 }, (_, i) => [i / 100, ...pose(phase(i / 100)), ...pose(phase(i / 100 - STRIDE / 2))]));

describe('the tool that works the legs out of the measured runner', () => {
  it('finds each foot\'s landings, its leaving and its strides by the force on its plate', () => {
    const right = stancesOf(forces, 'r');
    const left = stancesOf(forces, 'l');
    // Within a sample of a millisecond, where the stride's own arithmetic rounds.
    [0.1, 0.8, 1.5, 2.2].forEach((at, k) => expect(Math.abs(right[k]!.start - at)).toBeLessThanOrEqual(0.0011));
    [0.45, 1.15, 1.85, 2.55].forEach((at, k) => expect(Math.abs(left[k]!.start - at)).toBeLessThanOrEqual(0.0011));
    expect([right.length, left.length]).toEqual([4, 4]);
    for (const s of [...right, ...left]) {
      expect(Math.abs(s.end - s.start - STRIDE)).toBeLessThanOrEqual(0.0011);
      expect(((s.off - s.start) / (s.end - s.start)) * 100).toBeCloseTo(35, 0);
    }
  });

  it('takes each leg from its own landing, both legs as one curve, and the events of each speed', () => {
    const one = legsAt({ motion, forces });
    type Shape = { mostAt: number };
    type Angle = { mean: number[]; right: Shape; left: Shape; shape: Shape };
    type Events = Record<string, { strides?: object; seconds: number; leaves: number | object }>;
    const file = asFile([one, one]) as unknown as { angles: Record<string, Angle>; events: Events & { mean: { seconds: number; leaves: number } }; rise: { millimetres: number[] } };
    expect(Object.keys(file.angles)).toEqual(COLUMNS.map((c: { name: string }) => c.name));
    const hip = file.angles['hip flexion']!;
    expect(hip.mean[0]).toBeCloseTo(30, 0);
    expect(hip.mean[50]).toBeCloseTo(-30, 0);
    expect(hip.right.mostAt).toBe(hip.left.mostAt);
    expect(file.angles['knee angle']!.shape.mostAt).toBe(0);
    expect(file.angles['hip adduction']!.mean.every((v: number) => v === 2)).toBe(true);
    expect(file.events['3 m/s']).toMatchObject({ strides: { right: 4, left: 4 }, seconds: 0.7 });
    expect(file.events.mean.seconds).toBe(0.7);
    expect(file.events.mean.leaves).toBeCloseTo(35, 0);
    // Weight on a foot alone for 35 per cent of each half: the body is lowest in the middle of stance and highest in
    // the middle of the time in the air.
    const rise = file.rise.millimetres;
    expect(Math.abs(rise.indexOf(Math.min(...rise)) - 17.5)).toBeLessThanOrEqual(1.5);
    expect(Math.abs(rise.indexOf(Math.max(...rise)) - 42.5)).toBeLessThanOrEqual(1.5);
  });

  it('kept the legs\' angles, the events and the rise, and nothing else of the study', () => {
    expect(Object.keys(legs)).toEqual(['about', 'credit', 'runners', 'file', 'speed', 'events', 'rise', 'degrees', 'angles']);
    expect(Object.keys(legs.angles)).toEqual(COLUMNS.map((c: { name: string }) => c.name));
    for (const a of Object.values(legs.angles)) {
      expect(Object.keys(a)).toEqual(['positive', 'right', 'left', 'shape', 'mean']);
      expect(a.mean.length).toBe(100);
    }
    expect(legs.runners).toBe(1);
    expect(legs.speed).toBe(3.5);
    expect(legs.events.mean).toEqual({ seconds: 0.702, leaves: 34.97 });
    expect(legs.credit).toMatch(/Copyright \(c\) 2013, Stanford University, MIT licence/);
  });
});
