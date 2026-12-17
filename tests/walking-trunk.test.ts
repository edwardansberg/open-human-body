// Goal 12: walking's trunk and neck tracks, as tools/walking/trunk.mjs writes them.
import { describe, expect, it } from 'vitest';
import walking from '../src/content/animations/walking.json';
import joints from '../public/data/joints.json';
import type { AnimationKey } from '../src/content/animations';
import { curveAt } from '../src/model/stride';
import { heading, neckTrack, ROCK, THORAX_PER_DEGREE, trunkTracks, TURN } from '../tools/walking/trunk.mjs';

const fileTrack = (joint: string, axis: string) => walking.tracks.find((t) => t.joint === joint && t.axis === axis)!.keys as AnimationKey[];

describe('walking\'s trunk and neck tracks', () => {
  it('are what the tool gives, from Prins\'s turn and Ceccato\'s rock', () => {
    const trunk = trunkTracks();
    for (const t of trunk) expect(fileTrack('trunk', t.axis), t.axis).toEqual(t.keys);
    expect(fileTrack('neck', 'rotation')).toEqual(neckTrack(joints, trunk).keys);
    expect(TURN).toBe(3);
    expect(ROCK).toBe(1.5);
    expect(Math.max(...fileTrack('trunk', 'flexion').map((k) => k.degrees))).toBeCloseTo(Math.round((ROCK / THORAX_PER_DEGREE) * 10) / 10, 9);
  });

  it('hold the head looking ahead, by the app\'s own column, within half a degree at every half per cent', () => {
    for (let at = 0; at < 100; at += 0.5) {
      const pose = {
        trunk: { flexion: curveAt(fileTrack('trunk', 'flexion'), at), rotation: curveAt(fileTrack('trunk', 'rotation'), at) },
        neck: { rotation: curveAt(fileTrack('neck', 'rotation'), at) },
      };
      expect(Math.abs(heading(joints, pose)), `at ${at}`).toBeLessThan(0.5);
    }
  });
});
