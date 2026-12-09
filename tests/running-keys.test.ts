import { describe, expect, it } from 'vitest';
import running from '../src/content/animations/running.json';
import type { AnimationKey } from '../src/content/animations';
import { curveAt } from '../src/model/stride';
import { COUNT, curveAt as toolCurveAt, FIT, LEAVES, LIMITS, placesOf, toesBend, TOES_BACK, tracksOf, turns, worst } from '../tools/running/keys.mjs';
import measures from '../tools/running/measures.json';

const track = (joint: string) => running.tracks.find((t) => t.joint === joint)!;
const drawn = (joint: string) => Array.from({ length: 100 }, (_, at) => curveAt(track(joint).keys as AnimationKey[], at));

describe('the tool that writes the keys of running', () => {
  it('draws the same curve through keys as the app does', () => {
    const made: AnimationKey[] = [0, 12, 50, 62, 75, 87].map((at, n) => ({ at, degrees: [30, 30, -10, 0, 20, 30][n]!, source: 'builder: a test' }));
    for (const keys of [made, ...running.tracks.map((t) => t.keys as AnimationKey[])]) {
      for (let at = -5; at < 105; at += 0.25) expect(toolCurveAt(keys, at), `at ${at}`).toBeCloseTo(curveAt(keys, at), 12);
    }
    expect(toolCurveAt([], 3)).toBe(0);
    expect(toolCurveAt([{ at: 40, degrees: 7 }], 3)).toBe(7);
  });

  it('finds where a curve turns round, also over the end of the stride', () => {
    const wave = Array.from({ length: 100 }, (_, at) => Math.sin(((at - 10) / 100) * 2 * Math.PI));
    expect(turns(wave)).toEqual([35, 85]);
    const late = Array.from({ length: 100 }, (_, at) => Math.cos((at / 100) * 2 * Math.PI));
    expect(turns(late)).toEqual([0, 50]);
    expect(turns(Array.from({ length: 100 }, () => 3))).toEqual([]);
  });

  it('sets a key at every fifth per cent and every turn, and more until the curve fits', () => {
    const wave = Array.from({ length: 100 }, (_, at) => 40 * Math.sin((at / 100) * 2 * Math.PI) + (at > 20 && at < 24 ? 6 : 0));
    const places = placesOf(wave);
    for (let at = 0; at < 100; at += 5) expect(places).toContain(at);
    for (const at of turns(wave)) expect(places).toContain(at);
    expect(worst(wave, places).most).toBeLessThanOrEqual(FIT);
    expect(worst(wave, [0, 25, 50, 75]).most).toBeGreaterThan(FIT);
  });

  it('bends the toes by the foot\'s tilt while the foot is on the ground, never beyond their limit, and brings them back after', () => {
    const tilt = Array.from({ length: 100 }, (_, at) => (at < 10 ? 5 : at <= LEAVES ? -(at - 10) * 3 : -80));
    const bend = toesBend(tilt);
    expect(bend[5]).toBeCloseTo(0, 12);
    expect(bend[20]).toBe(-30);
    expect(bend[LEAVES]).toBe(-LIMITS.toesUp);
    expect(bend[LEAVES + TOES_BACK / 2]).toBeCloseTo(-LIMITS.toesUp / 2, 9);
    expect(bend[LEAVES + TOES_BACK]).toBe(0);
    expect(bend[80]).toBe(0);
  });
});

describe('the tracks of running against the measures', () => {
  it('are what the tool gives from tools/running/measures.json', () => {
    expect(JSON.parse(JSON.stringify(tracksOf(measures)))).toEqual(running.tracks);
  });

  it('lie within half a degree of the mean of the runners at every per cent, the hip less its count', () => {
    const means: Record<string, number[]> = { hip: measures.hip.mean.map((v) => v - COUNT), knee: measures.knee.mean, ankle: measures.ankle.mean };
    for (const [joint, mean] of Object.entries(means)) {
      const curve = drawn(joint);
      for (let at = 0; at < 100; at++) expect(Math.abs(curve[at]! - mean[at]!), `${joint} at ${at}`).toBeLessThanOrEqual(FIT + 1e-9);
    }
    expect(COUNT).toBe(14);
  });

  it('bend the toes by the drawn foot\'s tilt through stance, within half a degree, and both toes alike', () => {
    const hip = drawn('hip');
    const knee = drawn('knee');
    const ankle = drawn('ankle');
    const toes = drawn('toes');
    for (let at = 0; at <= LEAVES; at++) {
      const tilt = hip[at]! - knee[at]! + ankle[at]!;
      expect(Math.abs(toes[at]! + Math.max(0, -tilt)), `at ${at}`).toBeLessThanOrEqual(FIT + 0.06);
    }
    for (let at = LEAVES + TOES_BACK; at < 100; at++) expect(toes[at], `at ${at}`).toBeCloseTo(0, 9);
    expect(track('big-toe').keys).toEqual(track('toes').keys);
    expect(Math.min(...toes)).toBeGreaterThanOrEqual(-LIMITS.toesUp);
  });

  it('take the model\'s limits as the joints\' tables have them', async () => {
    const limit = async (joint: string, axis: string) => ((await import(`../src/content/movements/${joint}.json`)).default.pairs as { axis: string; forth: { limit: number }; back: { limit: number } }[]).find((p) => p.axis === axis)!;
    expect((await limit('hip', 'flexion')).back.limit).toBe(LIMITS.hipBack);
    expect((await limit('ankle', 'dorsiflexion')).forth.limit).toBe(LIMITS.ankleUp);
    expect((await limit('toes', 'flexion')).back.limit).toBe(LIMITS.toesUp);
  });
});
