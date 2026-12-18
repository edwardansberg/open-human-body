import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import running from '../src/content/animations/running.json';
import type { AnimationKey } from '../src/content/animations';
import { curveAt } from '../src/model/stride';
import { armTracksOf, armValues, countOf, headTurn, legValues, NECK_HOLDS, neckTracksOf, pelvisTracksOf, pelvisValues, trunkTracksOf, trunkValues, curveAt as toolCurveAt, FIT, isOwn, LEAVES, LIMITS, mergedTracks, placesOf, stretches, toesBend, TOES_BACK, tracksOf, turns, worst } from '../tools/running/keys.mjs';
import arms from '../tools/running/arm-measures.json';
import legs from '../tools/running/leg-measures.json';
import trunk from '../tools/running/trunk-measures.json';
import joints from '../public/data/joints.json';

const track = (joint: string, axis?: string) => running.tracks.find((t) => t.joint === joint && (!axis || t.axis === axis))!;
const drawn = (joint: string, axis?: string) => Array.from({ length: 100 }, (_, at) => curveAt(track(joint, axis).keys as AnimationKey[], at));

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

  it('bends the toes by the foot\'s tilt while the foot is on the ground and brings them back after; where they would pass their limit they are held at it, and the key says so', () => {
    const tilt = Array.from({ length: 100 }, (_, at) => (at < 10 ? 5 : at <= LEAVES ? -(at - 10) * 1.5 : -80));
    const bend = toesBend(tilt);
    expect(bend[5]).toBeCloseTo(0, 12);
    expect(bend[20]).toBe(-15);
    expect(bend[LEAVES]).toBe(-(LEAVES - 10) * 1.5);
    expect(bend[LEAVES + TOES_BACK / 2]).toBeCloseTo((-(LEAVES - 10) * 1.5) / 2, 9);
    expect(bend[LEAVES + TOES_BACK]).toBe(0);
    expect(bend[80]).toBe(0);
    // A knee that is bent 40 degrees more from 20 per cent tilts the foot beyond what the toes can follow: they are
    // held at their limit, and each such key says that the foot stands on the tips of its toes. His own model's toes
    // do not bend at all.
    const knee = legs.angles['knee angle'];
    const more = { ...legs, angles: { ...legs.angles, 'knee angle': { ...knee, mean: knee.mean.map((v: number, at: number) => (at >= 20 && at <= LEAVES ? v - 40 : v)) } } };
    const toes = tracksOf(more, trunk).find((t: { joint: string }) => t.joint === 'toes')!;
    const held = toes.keys.filter((k: AnimationKey) => k.degrees === -LIMITS.toesUp);
    expect(held.length).toBeGreaterThan(1);
    for (const k of held) expect(k.source).toMatch(/held at the model's limit of 50 degrees .* the foot stands on the tips of its toes/);
    expect(Math.min(...toes.keys.map((k: AnimationKey) => k.degrees))).toBe(-LIMITS.toesUp);
  });

  it('takes the foot from the ground where the file says that it leaves', () => {
    expect(LEAVES).toBe(running.ground!.to);
    expect(running.ground!.from).toBe(0);
  });

  it('names a stretch by half per cents, the steps of the stride\'s slider', () => {
    expect(stretches((at: number) => at >= 33.5 && at <= 47.5)).toBe('33.5 to 47.5');
    expect(stretches((at: number) => at >= 95 || at <= 3)).toBe('95 to 3');
    expect(stretches((at: number) => at === 10 || (at >= 20 && at < 21))).toBe('10 to 10 and 20 to 20.5');
    expect(stretches(() => false)).toBe('');
  });
});

describe('the example of the guide', () => {
  it('is the ankle\'s line as the file has it, word for word', () => {
    const guide = readFileSync(join(__dirname, '..', 'docs', 'dev', 'add-an-animation.md'), 'utf8');
    const ankle = running.tracks.find((track) => track.joint === 'ankle')!.beyond!;
    expect(guide).toContain(JSON.stringify(ankle.says));
    expect(guide).toContain(JSON.stringify(ankle.source));
  });
});

describe('the tracks of running against the measures', () => {
  it('begin with what the tool gives from the three files of measures for the legs, the arms and the pelvis; the trunk\'s and the neck\'s follow, tested below', () => {
    const own = JSON.parse(JSON.stringify([...tracksOf(legs, trunk), ...armTracksOf(arms), ...pelvisTracksOf(trunk)]));
    expect(running.tracks.slice(0, own.length)).toEqual(own);
    expect(running.tracks.filter((t) => isOwn(t, own))).toEqual(own);
  });

  it('keeps, when it writes, every track of the file that it does not write, after its own and in the file\'s order', () => {
    const own = tracksOf(legs, trunk);
    const byHand = [
      { joint: 'shoulder', axis: 'flexion', keys: [{ at: 0, degrees: 1, source: 'builder: a test' }, { at: 50, degrees: -1, source: 'builder: a test' }] },
      { joint: 'trunk', axis: 'flexion', keys: [{ at: 0, degrees: 2, source: 'builder: a test' }, { at: 50, degrees: 2, source: 'builder: a test' }] },
    ];
    // The file's own tracks may stand anywhere; a changed key of the tool's is written back as the tool gives it.
    const stale = { ...own[1]!, keys: own[1]!.keys.map((k: AnimationKey) => ({ ...k, degrees: k.degrees + 1 })) };
    const merged = mergedTracks(own, [byHand[0], stale, ...own.filter((_: unknown, i: number) => i !== 1), byHand[1]]);
    expect(merged).toEqual([...own, ...byHand]);
    expect(mergedTracks(own, own)).toEqual(own);
  });

  it('lie within half a degree of the one runner\'s mean at every per cent, the hip less its count, each axis turned to this model\'s sign', () => {
    const values = legValues(legs, trunk) as Record<string, number[]>;
    const a = (name: string) => (legs.angles as Record<string, { mean: number[] }>)[name]!.mean;
    // The study's hip counts the thigh drawn in and turned in as positive; this model's hip counts it out and turned in.
    expect(values['hip abduction']![15]).toBeCloseTo(-a('hip adduction')[15]!, 9);
    expect(values['hip medial rotation']![35]).toBeCloseTo(a('hip rotation')[35]!, 9);
    expect(values['knee flexion']![66]).toBeCloseTo(-a('knee angle')[66]!, 9);
    expect(values['ankle dorsiflexion']![18]).toBeCloseTo(a('ankle angle')[18]!, 9);
    expect(values['hip flexion']![79]).toBeCloseTo(a('hip flexion')[79]! - 7.01, 9);
    for (const [name, mean] of Object.entries(values)) {
      const [joint, ...rest] = name.split(' ');
      const curve = drawn(joint!, rest.join(' '));
      for (let at = 0; at < 100; at++) expect(Math.abs(curve[at]! - mean[at]!), `${name} at ${at}`).toBeLessThanOrEqual(FIT + 1e-9);
    }
    // The count: his pelvis's lean as his study counts it, less the lean that is drawn, by his markers.
    expect(countOf(trunk)).toBe(7.01);
    expect(-trunk.angles['pelvis tilt'].shape.mean - trunk.lines.pelvis.change).toBeCloseTo(7.01, 2);
  });

  it('take the stride\'s time and the foot\'s leaving from the same runner\'s plates', () => {
    expect(running.strideSeconds.value).toBe(legs.events.mean.seconds);
    expect(running.ground!.to).toBe(Math.round(legs.events.mean.leaves));
    expect(running.strideSeconds.value).toBe(0.702);
    expect(LEAVES).toBe(35);
  });

  it('of the pelvis tilt, drop and turn it, within half a degree of one runner\'s symmetric means, with keys at the same places in both halves', () => {
    const own = pelvisTracksOf(trunk);
    // Since goal 13 the legs are his too, and the list and the rotation are drawn under them.
    expect(own.map((t) => `${t.joint} ${t.axis}`)).toEqual(['pelvis tilt', 'pelvis list', 'pelvis rotation']);
    expect(running.tracks.filter((t) => t.joint === 'pelvis').map((t) => t.axis)).toEqual(['tilt', 'list', 'rotation']);
    const tilt = trunk.angles['pelvis tilt'];
    const means = pelvisValues(trunk) as Record<string, number[]>;
    expect(means.tilt![37]).toBeCloseTo(trunk.lines.pelvis.change - (tilt.mean[37]! - tilt.shape.mean), 9);
    // The list and the rotation as his study counts them, the right side down and the right side forward.
    expect(means.list![17]).toBeCloseTo(trunk.angles['pelvis list'].mean[17]!, 9);
    expect(means.rotation![10]).toBeCloseTo(trunk.angles['pelvis rotation'].mean[10]!, 9);
    for (const { axis } of own) {
      const keys = running.tracks.find((t) => t.joint === 'pelvis' && t.axis === axis)!.keys as AnimationKey[];
      expect(keys, axis).toEqual(own.find((t) => t.axis === axis)!.keys);
      for (let at = 0; at < 100; at++) expect(Math.abs(curveAt(keys, at) - means[axis]![at]!), `${axis} at ${at}`).toBeLessThanOrEqual(FIT + 1e-9);
      // The halves: the tilt alike, the list and the rotation alike but to the other side.
      const sign = axis === 'tilt' ? 1 : -1;
      for (const k of keys) {
        const other = keys.find((o) => o.at === (k.at + 50) % 100);
        expect(other, `${axis} at ${k.at}`).toBeDefined();
        expect(other!.degrees, `${axis} at ${k.at}`).toBeCloseTo(sign * k.degrees, 9);
      }
      for (const k of keys) expect(k.source, `${axis} at ${k.at}`).toMatch(/^hamner: one runner, subject 01/);
    }
    // The lean of the pelvis: 6.5 degrees from his standing, the tilt's mean in the stride.
    expect(trunk.lines.pelvis.change).toBe(6.5);
  });

  it('of the trunk lie within half a degree of one runner\'s lumbar joint, each half the other\'s mirror', () => {
    const own = trunkTracksOf(trunk);
    expect(own.map((t) => `${t.joint} ${t.axis}`)).toEqual(['trunk flexion', 'trunk lateral flexion', 'trunk rotation']);
    const means = trunkValues(trunk) as Record<string, number[]>;
    // The study counts the trunk bent back and to the right; the app forward and to the left. Both turn to the left.
    expect(means.flexion![38]).toBeCloseTo(trunk.lines.thoraxOnPelvis.change - (trunk.angles['lumbar extension'].mean[38]! - trunk.angles['lumbar extension'].shape.mean), 9);
    expect(means['lateral flexion']![16]).toBeCloseTo(-trunk.angles['lumbar bending'].mean[16]!, 9);
    expect(means.rotation![26]).toBeCloseTo(trunk.angles['lumbar rotation'].mean[26]!, 9);
    for (const { axis } of own) {
      const keys = running.tracks.find((t) => t.joint === 'trunk' && t.axis === axis)!.keys as AnimationKey[];
      expect(keys, axis).toEqual(own.find((t) => t.axis === axis)!.keys);
      for (let at = 0; at < 100; at++) expect(Math.abs(curveAt(keys, at) - means[axis]![at]!), `${axis} at ${at}`).toBeLessThanOrEqual(FIT + 1e-9);
      const sign = axis === 'flexion' ? 1 : -1;
      for (const k of keys) {
        const other = keys.find((o) => o.at === (k.at + 50) % 100);
        expect(other, `${axis} at ${k.at}`).toBeDefined();
        expect(other!.degrees, `${axis} at ${k.at}`).toBeCloseTo(sign * k.degrees, 9);
        expect(k.source, `${axis} at ${k.at}`).toMatch(/^hamner: one runner, subject 01/);
      }
    }
  });

  it('of the neck hold the head as it stands at rest, by the app\'s own column and pelvis, at every key and between them', () => {
    const pelvis = pelvisTracksOf(trunk);
    const own = trunkTracksOf(trunk);
    const neck = neckTracksOf(joints, pelvis, own);
    expect(neck.map((t: { joint: string; axis: string }) => `${t.joint} ${t.axis}`)).toEqual(['neck flexion', 'neck lateral flexion', 'neck rotation']);
    const fileTrack = (joint: string, axis: string) => running.tracks.find((t) => t.joint === joint && t.axis === axis)!.keys as AnimationKey[];
    for (const t of neck) expect(fileTrack('neck', t.axis), t.axis).toEqual(t.keys);
    const pelvisAt = (at: number) => ({ tilt: curveAt(fileTrack('pelvis', 'tilt'), at), list: curveAt(fileTrack('pelvis', 'list'), at), rotation: curveAt(fileTrack('pelvis', 'rotation'), at) });
    // The head's turn from rest in the room, in degrees, with the file's rounded keys through the app's own curve.
    const off = (at: number) => {
      const pose = {
        trunk: Object.fromEntries(['flexion', 'lateral flexion', 'rotation'].map((axis) => [axis, curveAt(fileTrack('trunk', axis), at)])),
        neck: Object.fromEntries(['flexion', 'lateral flexion', 'rotation'].map((axis) => [axis, curveAt(fileTrack('neck', axis), at)])),
      };
      const m = headTurn(joints, pose, pelvisAt(at));
      return (Math.acos(Math.min(1, (m[0]! + m[4]! + m[8]! - 1) / 2)) * 180) / Math.PI;
    };
    // Unrounded, the tool brings the head within NECK_HOLDS; rounded to a tenth, within a quarter of a degree at a key.
    expect(NECK_HOLDS).toBeLessThanOrEqual(0.01);
    for (const k of neck[0]!.keys) expect(off(k.at), `at ${k.at}`).toBeLessThan(0.25);
    // Between the keys W5's two degrees hold, and far less.
    for (let at = 0; at < 100; at += 0.5) expect(off(at), `at ${at}`).toBeLessThan(0.5);
    // Without the neck the head would turn with the trunk and the pelvis: by over 9 degrees somewhere.
    const still = (at: number) => {
      const pose = { trunk: Object.fromEntries(['flexion', 'lateral flexion', 'rotation'].map((axis) => [axis, curveAt(fileTrack('trunk', axis), at)])) };
      const m = headTurn(joints, pose, pelvisAt(at));
      return (Math.acos(Math.min(1, (m[0]! + m[4]! + m[8]! - 1) / 2)) * 180) / Math.PI;
    };
    expect(Math.max(...Array.from({ length: 100 }, (_, at) => still(at)))).toBeGreaterThan(9);
  });

  it('of the arm lie within half a degree of the measure at every per cent, and go no further back than the shoulder does', () => {
    const own = armTracksOf(arms);
    expect(own.map((t) => `${t.joint} ${t.axis}`)).toEqual(Object.keys(arms.mean));
    for (const { joint, axis } of own) {
      const keys = running.tracks.find((t) => t.joint === joint && t.axis === axis)!.keys as AnimationKey[];
      const measured = (arms.mean as Record<string, number[]>)[`${joint} ${axis}`]!;
      for (let at = 0; at < 100; at++) expect(Math.abs(curveAt(keys, at) - measured[at]!), `${joint} ${axis} at ${at}`).toBeLessThanOrEqual(FIT + 0.06);
    }
    const back = armValues(arms, 'shoulder', 'flexion');
    expect(Math.min(...back)).toBe(-LIMITS.armBack);
    // Held only where a rounding does it: a measure further beyond stops the tool.
    expect(() => armValues({ mean: { 'shoulder flexion': [-45.2] } }, 'shoulder', 'flexion')).toThrow(/beyond the model's 45/);
  });

  it('bend the toes by the drawn foot\'s tilt through stance, within half a degree, up to their limit, and both toes alike', () => {
    const hip = drawn('hip', 'flexion');
    const knee = drawn('knee');
    const ankle = drawn('ankle');
    const toes = drawn('toes');
    // The hip counts against the pelvis; the pelvis's tilt takes the thigh back in the room.
    const pelvis = running.tracks.find((t) => t.joint === 'pelvis' && t.axis === 'tilt')!.keys as AnimationKey[];
    for (let at = 0; at <= LEAVES; at++) {
      const tilt = hip[at]! - curveAt(pelvis, at) - knee[at]! + ankle[at]!;
      expect(Math.abs(toes[at]! + Math.min(LIMITS.toesUp, Math.max(0, -tilt))), `at ${at}`).toBeLessThanOrEqual(FIT + 0.06);
    }
    for (let at = LEAVES + TOES_BACK; at < 100; at++) expect(toes[at], `at ${at}`).toBeCloseTo(0, 9);
    expect(track('big-toe').keys).toEqual(track('toes').keys);
    expect(Math.min(...toes)).toBeGreaterThanOrEqual(-LIMITS.toesUp);
  });

  it('take the model\'s limits as the joints\' tables have them', async () => {
    const limit = async (joint: string, axis: string) => ((await import(`../src/content/movements/${joint}.json`)).default.pairs as { axis: string; forth: { limit: number }; back: { limit: number } }[]).find((p) => p.axis === axis)!;
    expect((await limit('hip', 'flexion')).forth.limit).toBe(LIMITS.hipForward);
    expect((await limit('hip', 'flexion')).back.limit).toBe(LIMITS.hipBack);
    expect((await limit('hip', 'abduction')).forth.limit).toBe(LIMITS.hipOut);
    expect((await limit('hip', 'abduction')).back.limit).toBe(LIMITS.hipIn);
    expect((await limit('hip', 'medial rotation')).forth.limit).toBe(LIMITS.hipTurnIn);
    expect((await limit('hip', 'medial rotation')).back.limit).toBe(LIMITS.hipTurnOut);
    expect((await limit('knee', 'flexion')).forth.limit).toBe(LIMITS.kneeBent);
    expect((await limit('knee', 'flexion')).back.limit).toBe(LIMITS.kneeStraight);
    expect((await limit('ankle', 'dorsiflexion')).back.limit).toBe(LIMITS.ankleDown);
    expect((await limit('ankle', 'dorsiflexion')).forth.limit).toBe(LIMITS.ankleUp);
    expect((await limit('toes', 'flexion')).back.limit).toBe(LIMITS.toesUp);
    expect((await limit('shoulder', 'flexion')).back.limit).toBe(LIMITS.armBack);
  });
});
