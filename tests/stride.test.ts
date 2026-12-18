import { readFileSync } from 'node:fs';
import armMeasures from '../tools/running/arm-measures.json';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ANIMATIONS, type Animation, type AnimationKey, type AnimationMuscle, type AnimationTrack } from '../src/content/animations';
import { MOVEMENTS, fitted, plainName } from '../src/content/movements';
import type { JointsFile } from '../src/model/movement';
import { arcLift, atOfSide, beyondWords, curveAt, floatAt, floatsOf, fromRest, GRAVITY, groundWords, headingsOf, inStretch, legendShare, listedAt, onGround, pelvisAt, phaseAt, poseAt, sortTracks, workingAt, wrap } from '../src/model/stride';
import type { ModelIndex } from '../src/model/types';
import { decodeState, encodeState } from '../src/url-state';

const dataDir = join(__dirname, '..', 'public', 'data');
const index = JSON.parse(readFileSync(join(dataDir, 'index.json'), 'utf8')) as ModelIndex;
const joints = JSON.parse(readFileSync(join(dataDir, 'joints.json'), 'utf8')) as JointsFile;
const has = (jointId: string, axis: string) => joints.joints.find((j) => j.id === jointId)?.axes[axis] !== undefined;
const key = (at: number, degrees: number): AnimationKey => ({ at, degrees, source: 'builder: a test' });

/**
 * What is wrong with a track against the limits of the model's joint; nothing for a track that stays within them, or
 * that passes one of them and says so truly. `limits` are those of the axis as the Move mode counts them.
 */
function limitFaults(track: AnimationTrack, limits: { forth: number; back: number }, bentAtRest?: Record<string, number>): string[] {
  const faults: string[] = [];
  const beyond = track.beyond;
  // A file is cast to its type and not checked by the compiler: a number in quotes would compare as a word and hold nothing.
  if (beyond && !(typeof beyond.degrees === 'number' && Number.isFinite(beyond.degrees) && typeof beyond.says === 'string' && typeof beyond.source === 'string')) {
    return ['has a pass whose degrees are no number, or whose line or source is no text'];
  }
  const turned = (degrees: number) => fromRest(degrees, bentAtRest, track.axis);
  // The curve never goes beyond the two keys it runs between, so the keys and every whole per cent are all of it.
  const values = [...track.keys.map((k) => turned(k.degrees)), ...Array.from({ length: 100 }, (_, at) => turned(curveAt(track.keys, at)))];
  const over = { forth: Math.max(...values) - limits.forth, back: -limits.back - Math.min(...values) };
  for (const direction of ['forth', 'back'] as const) {
    const by = over[direction];
    if (beyond?.direction !== direction) {
      if (by > 1e-6) faults.push(`goes ${by.toFixed(1)} degrees beyond the joint's limit ${direction} and does not say so`);
    } else if (by <= 1e-6) faults.push(`says that it passes the joint's limit ${direction} and does not`);
    else if (by > beyond.degrees + 1e-6) faults.push(`passes the joint's limit ${direction} by ${by.toFixed(1)} degrees and says ${beyond.degrees}`);
    else if (by < beyond.degrees - 0.05 - 1e-6) faults.push(`says that it passes the joint's limit ${direction} by ${beyond.degrees} degrees and passes it by ${by.toFixed(1)}`);
  }
  if (!beyond) return faults;
  if (!(beyond.degrees > 0)) faults.push('says that it passes a limit by nothing');
  // The user's line: more than a few words, and the number of the pass in it as the field has it. Whether it gives
  // the reason truly no test can tell: that is read by a person.
  if (beyond.says.length <= 80) faults.push('says too little for the user: the joint, how far, and why');
  else if (!beyond.says.includes(String(beyond.degrees))) faults.push(`does not name its ${beyond.degrees} degrees in the line for the user`);
  // "Set by the builder alone" is read from the first word of a source: a source that names a text or a data set and
  // then a number of the builder's, as running's hip does, is let through here and judged by the owner.
  if (beyond.source.startsWith('builder: ')) faults.push('rests its pass on the builder alone');
  for (const k of track.keys) {
    const v = turned(k.degrees);
    const out = beyond.direction === 'forth' ? v > limits.forth + 1e-6 : v < -limits.back - 1e-6;
    if (out && k.source.startsWith('builder: ')) faults.push(`has a key at ${k.at} beyond the limit that is set by the builder alone`);
  }
  return faults;
}

describe('a track against the limits of the joint', () => {
  const limits = { forth: 13, back: 55 };
  const measured = (at: number, degrees: number): AnimationKey => ({ at, degrees, source: 'study: a made-up table of measures' });
  const pass = { direction: 'forth' as const, degrees: 10.5, says: 'Ankle: the runners draw it up by 23.5 degrees, measured, 10.5 more than the slider of this model goes; why is not known.', source: 'study: a made-up table of measures' };
  const track = (keys: AnimationKey[], beyond?: AnimationTrack['beyond']): AnimationTrack => ({ joint: 'ankle', axis: 'dorsiflexion', keys, ...(beyond ? { beyond } : {}) });

  it('has no fault within the limits, and none where it passes one and says so truly', () => {
    expect(limitFaults(track([key(0, 13), key(50, -55)]), limits)).toEqual([]);
    expect(limitFaults(track([measured(0, 4), measured(21, 23.5), measured(40, -20)], pass), limits)).toEqual([]);
    // The number is the furthest pass of the keys, to a tenth of a degree.
    expect(limitFaults(track([measured(0, 4), measured(21, 23.46), measured(40, -20)], pass), limits)).toEqual([]);
    expect(limitFaults(track([measured(0, 4), measured(21, 23.1), measured(40, -20)], pass), limits)).toEqual(["says that it passes the joint's limit forth by 10.5 degrees and passes it by 10.1"]);
  });

  it('fails a key beyond a limit in a track that does not say so', () => {
    expect(limitFaults(track([measured(0, 4), measured(21, 23.5)]), limits)).toEqual(["goes 10.5 degrees beyond the joint's limit forth and does not say so"]);
    expect(limitFaults(track([key(0, 0), key(50, -56)]), limits)).toEqual(["goes 1.0 degrees beyond the joint's limit back and does not say so"]);
    // A pass that is said for one direction does not cover the other.
    expect(limitFaults(track([measured(0, -60), measured(21, 23.5)], pass), limits)).toEqual(["goes 5.0 degrees beyond the joint's limit back and does not say so"]);
  });

  it('holds a track that says so to the limit plus its number, and the number to what the keys do', () => {
    expect(limitFaults(track([measured(0, 4), measured(21, 24)], pass), limits)).toEqual(["passes the joint's limit forth by 11.0 degrees and says 10.5"]);
    expect(limitFaults(track([measured(0, 4), measured(21, 20)], pass), limits)).toEqual(["says that it passes the joint's limit forth by 10.5 degrees and passes it by 7.0"]);
    expect(limitFaults(track([measured(0, 4), measured(21, 13)], pass), limits)).toEqual(["says that it passes the joint's limit forth and does not"]);
  });

  it('never lets a key that is set by the builder alone pass a limit', () => {
    expect(limitFaults(track([measured(0, 4), key(21, 23.5)], pass), limits)).toEqual(['has a key at 21 beyond the limit that is set by the builder alone']);
    expect(limitFaults(track([measured(0, 4), measured(21, 23.5)], { ...pass, source: 'builder: it looks better so' }), limits)).toEqual(['rests its pass on the builder alone']);
    // A key of the builder inside the limits is no fault of the pass.
    expect(limitFaults(track([key(0, 4), measured(21, 23.5)], pass), limits)).toEqual([]);
  });

  it('asks the pass for a number and for words that a user can read', () => {
    expect(limitFaults(track([measured(0, 4), measured(21, 23.5)], { ...pass, says: 'It goes further.' }), limits)).toEqual(['says too little for the user: the joint, how far, and why']);
    // The line names the number of the field, not another.
    expect(limitFaults(track([measured(0, 4), measured(21, 23.5)], { ...pass, says: pass.says.replace('10.5', '2') }), limits)).toEqual(['does not name its 10.5 degrees in the line for the user']);
    // A pass by nothing, and a number in quotes, which a file can hold though the type forbids it.
    expect(limitFaults(track([measured(0, 4), measured(21, 13)], { ...pass, degrees: 0, says: pass.says.replace('10.5', '0') }), limits)).toEqual(["says that it passes the joint's limit forth and does not", 'says that it passes a limit by nothing']);
    expect(limitFaults(track([measured(0, 4), measured(21, 43)], { ...pass, degrees: '10.5' as unknown as number }), limits)).toEqual(['has a pass whose degrees are no number, or whose line or source is no text']);
  });

  it('counts a joint that stands bent at rest as the Move mode does', () => {
    // Bent by 14 at rest: the file's 150 is a turn of 136 from rest.
    expect(limitFaults({ joint: 'elbow', axis: 'flexion', keys: [key(0, 150), key(50, 20)] }, { forth: 136, back: 14 }, { flexion: 14.4 })).toEqual([]);
    expect(limitFaults({ joint: 'elbow', axis: 'flexion', keys: [key(0, 151), key(50, 20)] }, { forth: 136, back: 14 }, { flexion: 14.4 })).toEqual(["goes 1.0 degrees beyond the joint's limit forth and does not say so"]);
  });
});

describe('the curve through the keys of a track', () => {
  const keys = [key(0, 30), key(12, 30), key(50, -10), key(62, 0), key(75, 20), key(87, 30)];

  it('passes through every key', () => {
    for (const k of keys) expect(curveAt(keys, k.at)).toBeCloseTo(k.degrees, 9);
  });

  it('closes over the end of the stride: the last key leads on to the first', () => {
    expect(curveAt(keys, 99.999)).toBeCloseTo(30, 2);
    expect(curveAt(keys, 100)).toBeCloseTo(curveAt(keys, 0), 9);
    expect(curveAt(keys, 112)).toBeCloseTo(curveAt(keys, 12), 9);
    // A track whose first key is not at 0: before it the curve comes from the last key of the stride before.
    const late = [key(35, 0), key(50, -20), key(62, -20), key(75, 0)];
    expect(curveAt(late, 10)).toBeCloseTo(0, 9);
    expect(curveAt(late, 56)).toBeCloseTo(-20, 9);
  });

  it('never goes beyond the two keys it runs between, and stays flat between two equal keys', () => {
    for (let at = 0; at < 100; at += 0.25) {
      const value = curveAt(keys, at);
      let before = keys[keys.length - 1]!;
      let after = keys[0]!;
      for (let k = 0; k < keys.length; k++) {
        if (keys[k]!.at <= at) {
          before = keys[k]!;
          after = keys[(k + 1) % keys.length]!;
        }
      }
      expect(value, `at ${at}`).toBeGreaterThanOrEqual(Math.min(before.degrees, after.degrees) - 1e-9);
      expect(value, `at ${at}`).toBeLessThanOrEqual(Math.max(before.degrees, after.degrees) + 1e-9);
    }
    expect(curveAt(keys, 6)).toBeCloseTo(30, 9);
    expect(curveAt(keys, 95)).toBeCloseTo(30, 9);
  });

  it('is smooth: a small step along the stride is a small step of the angle', () => {
    for (let at = 0; at < 100; at += 0.5) expect(Math.abs(curveAt(keys, at + 0.5) - curveAt(keys, at)), `at ${at}`).toBeLessThan(2.5);
  });

  it('takes one key as a fixed angle and none as zero', () => {
    expect(curveAt([key(40, 7)], 3)).toBe(7);
    expect(curveAt([], 3)).toBe(0);
  });
});

describe('places and stretches of a stride', () => {
  it('brings a place into 0 to 100 and sets the other leg half a stride later', () => {
    expect(wrap(100)).toBe(0);
    expect(wrap(-10)).toBe(90);
    expect(wrap(250.5)).toBe(50.5);
    expect(atOfSide(20, 'right')).toBe(20);
    expect(atOfSide(20, 'left')).toBe(70);
    expect(atOfSide(80, 'left')).toBe(30);
  });

  it('knows a stretch that runs over the end of the stride; the end of a stretch does not belong to it', () => {
    expect(inStretch(5, 0, 12)).toBe(true);
    expect(inStretch(12, 0, 12)).toBe(false);
    expect(inStretch(99.9, 87, 100)).toBe(true);
    expect(inStretch(95, 87, 12)).toBe(true);
    expect(inStretch(5, 87, 12)).toBe(true);
    expect(inStretch(50, 87, 12)).toBe(false);
  });
});

describe('a stride that leaves the ground', () => {
  // A made-up movement: the leading foot is on the ground for the first 30 per cent of the stride.
  const hop = { ground: { from: 0, to: 30, source: 'builder: a test' } } as unknown as Animation;
  const stroll = { ground: { from: 0, to: 62, source: 'builder: a test' } } as unknown as Animation;
  const silent = {} as unknown as Animation;

  it('has a foot on the ground where the file says so, the other foot half a stride later', () => {
    expect(onGround(hop, 0)).toEqual(['right']);
    expect(onGround(hop, 29.9)).toEqual(['right']);
    expect(onGround(hop, 30)).toEqual([]);
    expect(onGround(hop, 49.9)).toEqual([]);
    expect(onGround(hop, 50)).toEqual(['left']);
    expect(onGround(hop, 79.9)).toEqual(['left']);
    expect(onGround(hop, 80)).toEqual([]);
    expect(onGround(hop, 100)).toEqual(['right']);
    // In walking both feet are on the ground for a while.
    expect(onGround(stroll, 5)).toEqual(['right', 'left']);
    expect(onGround(stroll, 55)).toEqual(['right', 'left']);
    // A file that says nothing: a foot carries the body at every place.
    expect(onGround(silent, 37)).toEqual(['right', 'left']);
  });

  it('has two floats when a foot is on the ground for less than half of the stride, else none', () => {
    expect(floatsOf(hop)).toEqual([
      { from: 30, to: 50, length: 20 },
      { from: 80, to: 0, length: 20 },
    ]);
    expect(floatsOf(stroll)).toEqual([]);
    expect(floatsOf(silent)).toEqual([]);
    expect(floatsOf({ ground: { from: 0, to: 50, source: 'builder: a test' } } as unknown as Animation)).toEqual([]);
    // A stance that runs over the end of the stride.
    expect(floatsOf({ ground: { from: 90, to: 20, source: 'builder: a test' } } as unknown as Animation)).toEqual([
      { from: 20, to: 40, length: 20 },
      { from: 70, to: 90, length: 20 },
    ]);
  });

  it('knows the float a place lies in and how far through it', () => {
    expect(floatAt(hop, 29)).toBeNull();
    expect(floatAt(hop, 30)).toEqual({ float: { from: 30, to: 50, length: 20 }, share: 0 });
    expect(floatAt(hop, 40)!.share).toBeCloseTo(0.5, 9);
    expect(floatAt(hop, 50)).toBeNull();
    expect(floatAt(hop, 95)!.share).toBeCloseTo(0.75, 9);
    expect(floatAt(hop, 100)).toBeNull();
    expect(floatAt(silent, 40)).toBeNull();
  });

  it('carries the body along the arc of a free fall: it begins and ends where the feet leave and land', () => {
    expect(arcLift(0.02, 0.05, 0, 0.1)).toBeCloseTo(0.02, 12);
    expect(arcLift(0.02, 0.05, 1, 0.1)).toBeCloseTo(0.05, 12);
    // Between equal heights the top is in the middle, a height of g t squared over 8 above them.
    expect(arcLift(0, 0, 0.5, 0.2)).toBeCloseTo((GRAVITY * 0.2 * 0.2) / 8, 12);
    expect(arcLift(0, 0, 0.25, 0.2)).toBeCloseTo(arcLift(0, 0, 0.75, 0.2), 12);
    // The fall is the fall of a stone: over each small step the upward speed drops by g times the step.
    const seconds = 0.14;
    const height = (share: number) => arcLift(0.01, 0.03, share, seconds);
    const step = 0.001;
    for (const share of [0.1, 0.5, 0.9]) {
      const bend = (height(share + step) - 2 * height(share) + height(share - step)) / (step * seconds) ** 2;
      expect(bend).toBeCloseTo(-GRAVITY, 4);
    }
    // No time in the air, no arc.
    expect(arcLift(0.02, 0.02, 0.5, 0)).toBeCloseTo(0.02, 12);
  });

  it('says in words which foot is on the ground', () => {
    expect(groundWords(onGround(hop, 10))).toBe('Right foot on the ground');
    expect(groundWords(onGround(hop, 60))).toBe('Left foot on the ground');
    expect(groundWords(onGround(hop, 40))).toBe('No foot on the ground');
    expect(groundWords(onGround(stroll, 5))).toBe('Both feet on the ground');
  });
});

describe('a joint that stands bent at rest', () => {
  it('is turned from where it stands, by the rule of the sliders: under three degrees the rest position counts as straight', () => {
    expect(fromRest(60, { flexion: 1.7 }, 'flexion')).toBe(60);
    expect(fromRest(60, { flexion: 14.4 }, 'flexion')).toBe(46);
    expect(fromRest(60, undefined, 'flexion')).toBe(60);
    expect(fromRest(60, { flexion: 14 }, 'abduction')).toBe(60);
  });
});

describe('a track that the model cannot follow', () => {
  const animation: Animation = {
    ...ANIMATIONS[0]!,
    tracks: [
      { joint: 'hip', axis: 'flexion', keys: [key(0, 10), key(50, -10)] },
      { joint: 'trunk', axis: 'rotation', keys: [key(0, 4), key(50, -4)] },
      { joint: 'pelvis', axis: 'tilt', keys: [key(0, 4), key(50, 0)] },
      { joint: 'pelvis', axis: 'shift', says: 'The pelvis shifts sideways.', keys: [key(0, 4), key(50, 0)] },
      { joint: 'hip', axis: 'gliding', keys: [key(0, 1), key(50, 0)] },
    ],
  };

  it('is no error: it is listed with what the file says, and the rest is played', () => {
    const tracks = sortTracks(animation, has);
    expect(tracks.sided.map((t) => t.joint)).toEqual(['hip']);
    expect(tracks.whole.map((t) => t.joint)).toEqual(['trunk']);
    // The pelvis is no joint of the mover: its three axes are sorted apart and turn the whole body.
    expect(tracks.pelvis.map((t) => `${t.joint} ${t.axis}`)).toEqual(['pelvis tilt']);
    expect(pelvisAt(tracks, 0)).toEqual({ tilt: 4, list: 0, rotation: 0 });
    expect(tracks.notShown.map((n) => n.says)).toEqual(['The pelvis shifts sideways.', 'The model has no joint "hip" that turns in "gliding".']);
    const pose = poseAt(tracks, 0);
    expect(pose).toEqual([
      { jointId: 'trunk', axis: 'rotation', degrees: 4 },
      { jointId: 'right-hip', axis: 'flexion', degrees: 10 },
      { jointId: 'left-hip', axis: 'flexion', degrees: -10 },
    ]);
  });
});

describe('the files of the predefined movements', () => {
  it('have ids of their own, and walking is among them', () => {
    const ids = ANIMATIONS.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toContain('walking');
    expect(ids).toContain('running');
    for (const id of ids) expect(id).toMatch(/^[a-z]+(-[a-z]+)*$/);
  });

  // The guide's example is held to the same rules as the files of the list: read from the page, it is a whole file.
  const guide = readFileSync(join(__dirname, '..', 'docs', 'dev', 'add-an-animation.md'), 'utf8');
  const example = JSON.parse(/## The file[\s\S]*?```json\r?\n([\s\S]*?)```/.exec(guide)![1]!) as Animation;

  it('are not the guide\'s example, whose id no file of the app has', () => {
    expect(example.id).toBe('made-up-step');
    expect(ANIMATIONS.map((a) => a.id)).not.toContain(example.id);
  });

  for (const animation of [...ANIMATIONS, example]) {
    describe(animation.id, () => {
      const known = new Set([...Object.keys(animation.sources), 'builder']);
      /** A source names a key of the file's sources, or "builder", and then says where or why. */
      const cited = (source: string, where: string) => {
        const match = /^([a-z]+): (.+)$/.exec(source);
        expect(match, `${where}: "${source}"`).not.toBeNull();
        expect(known.has(match![1]!), `${where}: the source "${match![1]}" is not in the file's list`).toBe(true);
        expect(match![2]!.length, `${where}: after the key, the source says where in the text or why, in more than ten letters`).toBeGreaterThan(10);
      };

      it('names its sources in full and says how long a stride takes', () => {
        expect(animation.name.length).toBeGreaterThan(3);
        expect(animation.about.length).toBeGreaterThan(40);
        expect(Object.keys(animation.sources)).not.toContain('builder');
        for (const [name, text] of Object.entries(animation.sources)) {
          expect(name).toMatch(/^[a-z]+$/);
          expect(text.length, name).toBeGreaterThan(60);
        }
        expect(animation.strideSeconds.value).toBeGreaterThan(0.2);
        expect(animation.strideSeconds.value).toBeLessThan(5);
        cited(animation.strideSeconds.source, 'strideSeconds');
      });

      it('says, if the body leaves the ground, when the leading foot is on it, with its source', () => {
        const ground = animation.ground;
        if (!ground) return;
        expect(ground.from, 'ground.from').toBeGreaterThanOrEqual(0);
        expect(ground.from, 'ground.from').toBeLessThan(100);
        expect(ground.to, 'ground.to').toBeGreaterThanOrEqual(0);
        expect(ground.to, 'ground.to').toBeLessThan(100);
        expect(ground.to, 'ground: a foot that is never on the ground, or always').not.toBe(ground.from);
        cited(ground.source, 'ground');
        // A file that names the ground and has no float does not need the field: leave it out.
        expect(floatsOf(animation).length, 'ground: the foot is on the ground for half the stride or more, so nothing floats; leave "ground" out').toBe(2);
      });

      it('cuts the whole stride into named parts, each with its source', () => {
        const ids = animation.phases.map((p) => p.id);
        expect(new Set(ids).size).toBe(ids.length);
        for (const phase of animation.phases) {
          expect(phase.name.length, phase.id).toBeGreaterThan(5);
          expect(phase.from, phase.id).toBeGreaterThanOrEqual(0);
          expect(phase.to, phase.id).toBeLessThanOrEqual(100);
          cited(phase.source, phase.id);
        }
        // Every place of the stride lies in exactly one part.
        for (let at = 0; at < 100; at += 0.5) expect(animation.phases.filter((p) => inStretch(at, p.from, p.to)).length, `at ${at}`).toBe(1);
      });

      it('has tracks with keys in rising order, each with its source, and within the limits of the model\'s joints, or beyond one only where the track says so', () => {
        expect(animation.tracks.length).toBeGreaterThan(0);
        const tracks = sortTracks(animation, has);
        for (const track of animation.tracks) {
          const where = `${track.joint} ${track.axis}`;
          expect(track.keys.length, where).toBeGreaterThanOrEqual(2);
          track.keys.forEach((k, n) => {
            expect(k.at, where).toBeGreaterThanOrEqual(0);
            expect(k.at, where).toBeLessThan(100);
            if (n > 0) expect(k.at, where).toBeGreaterThan(track.keys[n - 1]!.at);
            expect(Number.isFinite(k.degrees), where).toBe(true);
            cited(k.source, `${where} at ${k.at}`);
          });
          if (track.beyond) {
            expect(['forth', 'back'], where).toContain(track.beyond.direction);
            cited(track.beyond.source, `${where}, beyond`);
          }
        }
        // A track of a joint that the model lacks must say what the app shows instead; it is not drawn, so it passes no limit.
        for (const { track } of tracks.notShown) {
          expect(track.says, `${track.joint} ${track.axis}: the model cannot move it, so the track needs "says"`).toBeTruthy();
          expect(track.beyond, `${track.joint} ${track.axis}: the model does not move it, so it passes no limit of the model`).toBeUndefined();
        }
        // The others stay within the joint's range, as the Move mode counts it: from the model's rest position.
        // A track may pass one limit only if it says so: by how much, in words for the user, and on what measure.
        for (const track of [...tracks.whole, ...tracks.sided]) {
          for (const side of tracks.sided.includes(track) ? ['right-', 'left-'] : ['']) {
            const joint = joints.joints.find((j) => j.id === `${side}${track.joint}`)!;
            const table = MOVEMENTS.find((m) => m.joint === track.joint);
            expect(table, `${track.joint}: no table of movements`).toBeDefined();
            const pair = fitted(table!, joint.bentAtRest).pairs.find((p) => p.axis === track.axis);
            expect(pair, `${track.joint} ${track.axis}: no pair of movements`).toBeDefined();
            expect(limitFaults(track, { forth: pair!.forth.limit, back: pair!.back.limit }, joint.bentAtRest), `${joint.id} ${track.axis}`).toEqual([]);
          }
        }
      });

      it('marks a muscle at every step of the slider, so that the look of the body does not switch while it plays', () => {
        // Where nothing is marked the model draws the whole body solid, and see-through where something is
        // (BodyModel.setMarks). A place without a row on either leg would switch the look within the stride.
        // The play stands at any place, not only on the slider's steps: so also at, just before and just after every
        // place where a row begins or ends, on either leg.
        const ends = animation.muscles.flatMap((row) => row.active.flatMap((a) => [a.from, a.to, a.from + 50, a.to + 50]));
        const places = [...Array.from({ length: 200 }, (_, i) => i / 2), ...ends.flatMap((end) => [end - 0.001, end, end + 0.001])].map((at) => ((at % 100) + 100) % 100);
        for (const at of places) {
          // What the app lists is what it marks: a row of the trunk on both sides holds once, in the right leg's stride.
          expect(listedAt(animation, at).length, `at ${at}`).toBeGreaterThan(0);
        }
      });

      it('names for every row of muscles parts of the model on both sides, when it works, what it does and its source', () => {
        expect(animation.muscles.length).toBeGreaterThan(0);
        const names = animation.muscles.map((row) => row.name);
        expect(new Set(names).size, 'two rows with one name').toBe(names.length);
        for (const row of animation.muscles) {
          expect(row.parts.length, row.name).toBeGreaterThan(0);
          for (const name of row.parts) {
            for (const side of ['left', 'right']) {
              const found = index.parts.filter((p) => p.side === side && plainName(p.name) === name);
              expect(found.length, `${row.name}: ${side} ${name}`).toBe(1);
              expect(found[0]!.group, `${row.name}: ${side} ${name}`).toBe('muscle');
            }
          }
          expect(row.active.length, row.name).toBeGreaterThan(0);
          for (const stretch of row.active) {
            expect(stretch.from, row.name).toBeGreaterThanOrEqual(0);
            expect(stretch.from, row.name).toBeLessThan(100);
            expect(stretch.to, row.name).toBeGreaterThan(0);
            expect(stretch.to, row.name).toBeLessThanOrEqual(100);
            expect(stretch.to, row.name).not.toBe(stretch.from);
          }
          expect(row.does.length, row.name).toBeGreaterThan(20);
          if (row.how) expect(['lengthening', 'shortening', 'holding'], row.name).toContain(row.how);
          if (row.of !== undefined) expect(['leg', 'arm', 'trunk'], row.name).toContain(row.of);
          // Both sides at once is said of the trunk only: a leg or an arm has a stride of its own on each side.
          if (row.bothSides !== undefined) expect([row.bothSides, row.of], row.name).toEqual([true, 'trunk']);
          cited(row.source, row.name);
          // A row that no listed text carries would be the builder's invention.
          expect(row.source.startsWith('builder: '), `${row.name}: a row of muscles needs a text; "builder" cannot carry one, so leave the row out`).toBe(false);
        }
      });

      it('says what it does not show, each with its source', () => {
        for (const item of animation.notShown) {
          expect(item.says.length).toBeGreaterThan(20);
          cited(item.source, item.says);
        }
      });
    });
  }
});

describe('walking, as the file has it', () => {
  const walking = ANIMATIONS.find((a) => a.id === 'walking')!;
  const tracks = sortTracks(walking, has);
  const turn = (at: number, jointId: string, axis: string) => poseAt(tracks, at).find((t) => t.jointId === jointId && t.axis === axis)!.degrees;

  it('moves the legs, the arms and the trunk, and nothing that the model lacks', () => {
    expect(tracks.notShown).toEqual([]);
    expect(tracks.whole.map((t) => `${t.joint} ${t.axis}`)).toEqual(['trunk flexion', 'trunk rotation', 'neck rotation']);
    expect(tracks.pelvis).toEqual([]);
    expect(tracks.sided.map((t) => `${t.joint} ${t.axis}`)).toEqual(['hip flexion', 'knee flexion', 'ankle dorsiflexion', 'toes flexion', 'big-toe flexion', 'shoulder flexion', 'shoulder abduction', 'elbow flexion']);
  });

  it('swings each arm against the leg of the other side, by the measured extremes', () => {
    // Kahn's Table 2: 7.7 degrees back at the heel's landing, 16.7 forward as the other heel lands.
    expect(turn(0, 'right-shoulder', 'flexion')).toBeCloseTo(-7.7, 6);
    expect(turn(50, 'right-shoulder', 'flexion')).toBeCloseTo(16.7, 6);
    expect(turn(0, 'left-shoulder', 'flexion')).toBeCloseTo(16.7, 6);
    for (let at = 0; at < 100; at += 0.5) {
      expect(turn(at, 'right-shoulder', 'flexion')).toBeGreaterThanOrEqual(-7.7 - 1e-9);
      expect(turn(at, 'right-shoulder', 'flexion')).toBeLessThanOrEqual(16.7 + 1e-9);
      // Kahn's 6.4 degrees out, counted from this model's upper arm, which stands 11.0 degrees out at rest.
      expect(turn(at, 'right-shoulder', 'abduction')).toBeCloseTo(-4.6, 6);
    }
    // The elbow is bent most in the push-off and nearly straight as the arm is back.
    expect(turn(55, 'right-elbow', 'flexion')).toBeCloseTo(27.4, 6);
    expect(turn(5, 'right-elbow', 'flexion')).toBeCloseTo(0, 6);
  });

  it('turns the trunk 3 degrees each way and rocks it about the upright, by Prins and Ceccato, and holds the head\'s turn with the neck', () => {
    const at = Array.from({ length: 100 }, (_, i) => i);
    const most = (axis: string, sign: 1 | -1) => at.reduce((best, i) => (sign * turn(i, 'trunk', axis) > sign * turn(best, 'trunk', axis) ? i : best), 0);
    // The right shoulder forward at 42, while the left leg swings; the left at 97.
    expect(most('rotation', 1)).toBe(42);
    expect(most('rotation', -1)).toBe(97);
    expect(turn(42, 'trunk', 'rotation')).toBeCloseTo(3, 6);
    // Leaning most just before each heel lands, least a quarter of a stride later; upright on the mean.
    for (const place of [46, 97]) expect(turn(place, 'trunk', 'flexion')).toBeCloseTo(1.6, 6);
    for (const place of [24, 73]) expect(turn(place, 'trunk', 'flexion')).toBeCloseTo(-1.6, 6);
    expect(Math.abs(at.reduce((sum, i) => sum + turn(i, 'trunk', 'flexion'), 0) / 100)).toBeLessThan(0.2);
    // The neck turns against the trunk, about as much the other way.
    for (const place of [42, 97]) expect(turn(place, 'neck', 'rotation')).toBeCloseTo(-turn(place, 'trunk', 'rotation'), 0);
    expect(walking.tracks.find((t) => t.joint === 'trunk' && t.axis === 'rotation')!.keys.every((k) => /^prins: /.test(k.source) && /ceccato: /.test(k.source))).toBe(true);
    expect(walking.tracks.find((t) => t.joint === 'trunk' && t.axis === 'flexion')!.keys.every((k) => k.source.startsWith('ceccato: '))).toBe(true);
    expect(walking.notShown.some((item) => item.says.startsWith('The head rocks forward and back with the trunk') && item.source.startsWith('deblasiis: '))).toBe(true);
    expect(walking.notShown.some((item) => item.says.startsWith('The trunk is held upright') || item.says.startsWith('The trunk turns against the pelvis'))).toBe(false);
  });

  it('lands on the right heel at 0 with the hip bent and the knee nearly straight, and on the left half a stride later', () => {
    expect(turn(0, 'right-hip', 'flexion')).toBeCloseTo(20, 6);
    expect(turn(0, 'right-knee', 'flexion')).toBeCloseTo(3, 6);
    expect(turn(0, 'right-ankle', 'dorsiflexion')).toBeCloseTo(0, 6);
    expect(turn(50, 'left-hip', 'flexion')).toBeCloseTo(20, 6);
    expect(turn(0, 'left-hip', 'flexion')).toBeCloseTo(-17, 6);
    // The knee bends most in initial swing, the ankle points down most at toe-off.
    expect(turn(75, 'right-knee', 'flexion')).toBeCloseTo(60, 6);
    expect(turn(62, 'right-ankle', 'dorsiflexion')).toBeCloseTo(-20, 6);
    expect(turn(50, 'right-toes', 'flexion')).toBeCloseTo(-20, 6);
    expect(turn(20, 'right-toes', 'flexion')).toBeCloseTo(0, 6);
  });

  it('has each leg in its own part of the stride', () => {
    expect(phaseAt(walking, 5, 'right')?.id).toBe('loading-response');
    expect(phaseAt(walking, 5, 'left')?.id).toBe('preswing');
    expect(phaseAt(walking, 70, 'right')?.id).toBe('initial-swing');
    expect(phaseAt(walking, 70, 'left')?.id).toBe('midstance');
  });

  it('marks the muscles of each leg by its own place in the stride', () => {
    const names = (at: number, side: string) => workingAt(walking, at, side).map((row) => row.name);
    // As the weight comes on: the shin's front, the quadriceps and the hip's extensors brake; the calf does not work.
    expect(names(5, 'right')).toEqual(expect.arrayContaining(['muscles in front of the shin, as the foot comes down', 'quadriceps, as the weight comes on', 'gluteus maximus and adductor magnus', 'muscles at the side of the hip']));
    expect(names(5, 'right')).not.toContain('soleus and gastrocnemius');
    // The calf through single support, and no longer after the other foot has landed.
    expect(names(40, 'right')).toContain('soleus and gastrocnemius');
    expect(names(55, 'right')).not.toContain('soleus and gastrocnemius');
    expect(names(55, 'right')).toEqual(expect.arrayContaining(['flexor hallucis longus', 'rectus femoris, about toe-off', 'iliacus, swinging the leg']));
    // The hamstrings brake the leg before it lands.
    expect(names(95, 'right')).toContain('hamstrings, before the landing');
    expect(names(45, 'left')).toContain('hamstrings, before the landing');
    // In midswing the chapter has the iliacus and the shin's front; nothing else of the leg.
    const legs = (at: number, side: string) => workingAt(walking, at, side).filter((row) => row.of === undefined).map((row) => row.name);
    expect(legs(80, 'right').sort()).toEqual(['iliacus, swinging the leg', 'muscles in front of the shin, in swing']);
  });

  it('marks the back, the belly and the deltoid as the papers time them', () => {
    const listed = (at: number) => listedAt(walking, at).map((row) => row.label);
    // The back's long muscles on the side of the standing leg, from the neck down, until the foot leaves the floor.
    expect(listed(40)).toContain('Trunk, right side: erector spinae, neck part');
    expect(listed(40)).not.toContain('Trunk, right side: erector spinae, chest part');
    expect(listed(58)).toEqual(expect.arrayContaining(['Trunk, right side: erector spinae, neck part', 'Trunk, right side: erector spinae, chest part', 'Trunk, right side: erector spinae, lower back part']));
    expect(listed(64)).not.toContain('Trunk, right side: erector spinae, neck part');
    expect(listed(90)).toContain('Trunk, left side: erector spinae, neck part');
    // The belly through the whole stride, listed once.
    for (const at of [0, 33, 66, 99]) expect(listed(at).filter((label) => label === 'Trunk: rectus abdominis and external oblique')).toHaveLength(1);
    // The front of one deltoid with the back of the other, as the leg of the front's side leaves the floor.
    expect(listed(62)).toEqual(expect.arrayContaining(['Right arm: front of the deltoid', 'Left arm: back of the deltoid']));
    expect(listed(12)).toEqual(expect.arrayContaining(['Left arm: front of the deltoid', 'Right arm: back of the deltoid']));
    expect(listed(40)).not.toContain('Right arm: front of the deltoid');
    // The multifidus as the heel takes the weight, at the push-off and at the end of the swing; not in midstance.
    for (const at of [5, 55, 95]) expect(listed(at)).toContain('Trunk, right side: multifidus, lower back');
    for (const at of [20, 40, 70]) expect(listed(at)).not.toContain('Trunk, right side: multifidus, lower back');
    // Thompson's row of the back stands under the trunk, not under a leg.
    expect(listed(5)).toContain('Trunk, right side: muscles along the spine');
  });

  it('says where a muscle works while it is drawn out', () => {
    const braking = walking.muscles.filter((row) => row.how === 'lengthening').map((row) => row.name);
    expect(braking).toEqual(expect.arrayContaining(['muscles in front of the shin, as the foot comes down', 'quadriceps, as the weight comes on', 'soleus and gastrocnemius', 'hamstrings, before the landing']));
  });
});

describe('running, as the file has it', () => {
  const running = ANIMATIONS.find((a) => a.id === 'running')!;
  const tracks = sortTracks(running, has);
  const turn = (at: number, jointId: string, axis: string) => poseAt(tracks, at).find((t) => t.jointId === jointId && t.axis === axis)!.degrees;
  const track = (joint: string) => running.tracks.find((t) => t.joint === joint)!;

  it('moves the legs, the arms and the trunk, and nothing that the model lacks', () => {
    expect(tracks.notShown).toEqual([]);
    expect(tracks.whole.map((t) => `${t.joint} ${t.axis}`)).toEqual(['trunk flexion', 'trunk lateral flexion', 'trunk rotation', 'neck flexion', 'neck lateral flexion', 'neck rotation']);
    expect(tracks.pelvis.map((t) => `${t.joint} ${t.axis}`)).toEqual(['pelvis tilt', 'pelvis list', 'pelvis rotation']);
    expect(tracks.sided.map((t) => `${t.joint} ${t.axis}`)).toEqual(['hip flexion', 'hip abduction', 'hip medial rotation', 'knee flexion', 'ankle dorsiflexion', 'toes flexion', 'big-toe flexion', 'shoulder flexion', 'shoulder abduction', 'shoulder medial rotation', 'elbow flexion', 'forearm pronation']);
  });

  it('swings each arm against the leg of the other side, as the one runner did', () => {
    const at = Array.from({ length: 100 }, (_, i) => i);
    const most = (jointId: string, axis: string, sign: 1 | -1) => at.reduce((best, i) => (sign * turn(i, jointId, axis) > sign * turn(best, jointId, axis) ? i : best), 0);
    // Furthest back together with the thigh of the other side; furthest forward 4 per cent before it. Since goal 13
    // both the arm and the leg are his.
    expect(Math.abs(most('right-shoulder', 'flexion', -1) - most('left-hip', 'flexion', -1))).toBeLessThanOrEqual(2);
    expect(most('left-hip', 'flexion', 1) - most('right-shoulder', 'flexion', 1)).toBe(4);
    for (const i of at) {
      // The upper arm stays behind its place at rest and within the shoulder's reach; the elbow opens and closes.
      expect(turn(i, 'right-shoulder', 'flexion')).toBeGreaterThanOrEqual(-45);
      expect(turn(i, 'right-shoulder', 'flexion')).toBeLessThan(-15);
      expect(turn(i, 'right-elbow', 'flexion')).toBeGreaterThan(84);
      expect(turn(i, 'right-elbow', 'flexion')).toBeLessThan(126.5);
      expect(turn(i, 'left-elbow', 'flexion')).toBeCloseTo(turn((i + 50) % 100, 'right-elbow', 'flexion'), 6);
    }
    expect(running.notShown.some((item) => item.says.startsWith('The arms are one runner\'s') && /uncertain by about 5 degrees/.test(item.says) && item.source.startsWith('hamner: '))).toBe(true);
  });

  it('moves the trunk against the pelvis as the one runner\'s lumbar joint, the halves alike, and holds the head with the neck', () => {
    const at = Array.from({ length: 100 }, (_, i) => i);
    const most = (axis: string, sign: 1 | -1) => at.reduce((best, i) => (sign * turn(i, 'trunk', axis) > sign * turn(best, 'trunk', axis) ? i : best), 0);
    // The right shoulder furthest forward against the pelvis at 26, by a turn to the left; the left at 76.
    expect(most('rotation', 1)).toBe(26);
    expect(most('rotation', -1)).toBe(76);
    expect(turn(26, 'trunk', 'rotation')).toBeCloseTo(9.2, 1);
    // Bent to the right, toward the standing leg, at 16; to the left at 66.
    expect(most('lateral flexion', -1)).toBe(16);
    expect(most('lateral flexion', 1)).toBe(66);
    // Bent forward by his change from standing on the mean, 0.77, rounded in the keys.
    const mean = at.reduce((sum, i) => sum + turn(i, 'trunk', 'flexion'), 0) / 100;
    expect(Math.abs(mean - 0.77)).toBeLessThan(0.1);
    for (const i of at) {
      expect(turn(i, 'trunk', 'flexion')).toBeCloseTo(turn((i + 50) % 100, 'trunk', 'flexion'), 6);
      expect(turn(i, 'trunk', 'rotation')).toBeCloseTo(-turn((i + 50) % 100, 'trunk', 'rotation'), 6);
      expect(turn(i, 'trunk', 'lateral flexion')).toBeCloseTo(-turn((i + 50) % 100, 'trunk', 'lateral flexion'), 6);
    }
    for (const axis of ['flexion', 'lateral flexion', 'rotation']) {
      expect(track('trunk').keys.every((k) => k.source.startsWith('hamner: '))).toBe(true);
      const neck = running.tracks.find((t) => t.joint === 'neck' && t.axis === axis)!;
      expect(neck.keys.every((k) => k.source.startsWith('builder: the neck holds the head'))).toBe(true);
    }
    expect(running.notShown.some((item) => item.says.startsWith('The trunk leans forward with the pelvis') && /hamner: /.test(item.source) && /carson: /.test(item.source) && /preece: /.test(item.source))).toBe(true);
    expect(running.notShown.some((item) => item.says.startsWith('The trunk turns against the pelvis') && /pontzer: /.test(item.source) && /lang: /.test(item.source))).toBe(true);
    expect(running.notShown.some((item) => item.says.startsWith('The head is held level') && /pontzer: /.test(item.source))).toBe(true);
  });

  it('marks the lower back twice a stride and the belly while a foot is on the ground', () => {
    const listed = (at: number) => listedAt(running, at).map((row) => row.label);
    for (const at of [5, 60, 80]) expect(listed(at)).toContain('Trunk, right side: erector spinae, lower back');
    for (const at of [25, 45, 90]) expect(listed(at)).not.toContain('Trunk, right side: erector spinae, lower back');
    expect(listed(55)).toContain('Trunk, left side: erector spinae, lower back');
    for (const at of [10, 30, 55, 80]) expect(listed(at).filter((label) => label === 'Trunk: rectus abdominis and external oblique')).toHaveLength(1);
    for (const at of [40, 45, 90, 95]) expect(listed(at)).not.toContain('Trunk: rectus abdominis and external oblique');
  });

  it('marks the arm by the turns of its own swing and bend, 10 per cent either side, as the thesis has them in words', () => {
    const rows = running.muscles.filter((row) => row.of === 'arm');
    expect(rows.map((row) => row.source.split(':')[0])).toEqual(['hinrichs', 'hinrichs', 'hinrichs', 'hinrichs']);
    // Accepted on 2026-12-17: no row calls itself proposed any more, and each still says what is the builder's.
    for (const row of rows) {
      expect(row.note).not.toMatch(/proposed|accepted/i);
      expect(row.note).toMatch(/the builder's (width|reading)/);
    }
    // The arm was measured furthest back at 91 and furthest forward at 25; the elbow is bent most at 40 and stops opening at 16 and 67.
    const swing = armMeasures.mean['shoulder flexion'];
    expect(swing.indexOf(Math.min(...swing))).toBe(91);
    expect(swing.indexOf(Math.max(...swing))).toBe(25);
    const elbow = (at: number) => turn((at + 100) % 100, 'right-elbow', 'flexion');
    for (const [at, sign] of [[40, 1], [16, -1], [67, -1]] as const) for (const d of [-3, 3]) expect(sign * (elbow(at) - elbow(at + d)), `the elbow at ${at}`).toBeGreaterThan(0);
    expect(rows.map((row) => row.active.map(({ from, to }) => [from, to]))).toEqual([[[91 - 10, 1]], [[1, 41]], [[40 - 10, 40 + 10]], [[16 - 10, 16 + 10], [67 - 10, 67 + 10]]]);
    const listed = (at: number) => listedAt(running, at).map((row) => row.label).filter((label) => label.startsWith('Right arm'));
    expect(listed(45)).toEqual(['Right arm: triceps brachii, long head']);
    expect(listed(90)).toEqual(['Right arm: front of the deltoid and upper part of pectoralis major']);
  });

  it('cites its texts for the trunk rows and names the rest of the arm and the head under "Not shown"', () => {
    const trunk = running.muscles.filter((row) => row.of === 'trunk');
    expect(trunk.map((row) => row.source.split(':')[0])).toEqual(['bach', 'engeler']);
    for (const row of trunk) expect(row.note?.length ?? 0).toBeGreaterThan(40);
    expect(running.notShown.some((item) => /hands come a little across/.test(item.says) && /arellano: /.test(item.source))).toBe(true);
    expect(running.notShown.some((item) => item.says.startsWith('The muscles of the arm are marked from one text') && /hinrichs: /.test(item.source) && /bach: /.test(item.source))).toBe(true);
    expect(running.notShown.some((item) => item.says.startsWith('The head is held level') && /6\.1/.test(item.source))).toBe(true);
  });

  it('drops the pelvis on the swinging leg\'s side and turns it, as the one runner\'s, the halves each other\'s mirror', () => {
    const at = Array.from({ length: 100 }, (_, i) => i);
    const angle = (i: number, axis: 'list' | 'rotation') => pelvisAt(tracks, i)[axis];
    const most = (axis: 'list' | 'rotation', sign: 1 | -1) => at.reduce((best, i) => (sign * angle(i, axis) > sign * angle(best, axis) ? i : best), 0);
    // The right side lowest at 67, while the left foot stands and the right leg swings; the left side at 17.
    expect([most('list', 1), most('list', -1)]).toEqual([67, 17]);
    expect(angle(67, 'list')).toBeCloseTo(3.7, 6);
    // The right side furthest forward at 60, as the right leg swings forward; the left at 10.
    expect([most('rotation', 1), most('rotation', -1)]).toEqual([60, 10]);
    expect(angle(60, 'rotation')).toBeCloseTo(5.8, 6);
    for (const i of at) for (const axis of ['list', 'rotation'] as const) expect(angle(i, axis)).toBeCloseTo(-angle((i + 50) % 100, axis), 6);
    for (const track of running.tracks.filter((t) => t.joint === 'pelvis')) for (const k of track.keys) expect(k.source).toMatch(/^hamner: one runner, subject 01/);
  });

  it('lands on the right foot at 0 and on the left half a stride later, with the knee bent most in swing', () => {
    expect(turn(0, 'right-hip', 'flexion')).toBeCloseTo(26.7, 6);
    expect(turn(0, 'right-hip', 'abduction')).toBeCloseTo(-7.5, 6);
    expect(turn(0, 'right-hip', 'medial rotation')).toBeCloseTo(3.3, 6);
    expect(turn(0, 'right-knee', 'flexion')).toBeCloseTo(10.8, 6);
    expect(turn(0, 'right-ankle', 'dorsiflexion')).toBeCloseTo(2.7, 6);
    expect(turn(50, 'left-hip', 'flexion')).toBeCloseTo(26.7, 6);
    expect(turn(50, 'left-hip', 'abduction')).toBeCloseTo(-7.5, 6);
    expect(turn(66, 'right-knee', 'flexion')).toBeCloseTo(104.9, 6);
    expect(turn(16, 'left-knee', 'flexion')).toBeCloseTo(104.9, 6);
  });

  it('leaves the ground twice in a stride: a foot is on it for 35 per cent, and a stride takes 0.702 seconds, as the one runner\'s', () => {
    expect(running.strideSeconds.value).toBe(0.702);
    expect(running.strideSeconds.source).toMatch(/^hamner: /);
    expect(running.ground!.source).toMatch(/^hamner: /);
    expect(onGround(running, 10)).toEqual(['right']);
    expect(onGround(running, 34.5)).toEqual(['right']);
    expect(onGround(running, 35)).toEqual([]);
    expect(onGround(running, 49.5)).toEqual([]);
    expect(onGround(running, 60)).toEqual(['left']);
    expect(onGround(running, 90)).toEqual([]);
    expect(floatsOf(running).map((f) => f.length)).toEqual([15, 15]);
  });

  it('takes the ankle 11.2 degrees past the model\'s limit and says so; the hip stays within its slider since the pelvis leans; no other track passes a limit', () => {
    expect(Math.min(...track('hip').keys.map((k) => k.degrees))).toBe(-15.5);
    for (let at = 0; at < 100; at += 0.5) expect(curveAt(track('hip').keys, at), `hip at ${at}`).toBeGreaterThanOrEqual(-17);
    expect(track('hip').beyond).toBeUndefined();
    expect(Math.max(...track('ankle').keys.map((k) => k.degrees))).toBe(24.2);
    expect(track('ankle').beyond).toMatchObject({ direction: 'forth', degrees: 11.2 });
    expect(running.tracks.filter((t) => t.beyond).map((t) => t.joint)).toEqual(['ankle']);
    const lines = beyondWords(tracks, running);
    expect(lines.length).toBe(1);
    expect(lines[0]).toMatch(/^Ankle: .*24\.2 degrees, 11\.2 more than .*\(13\), from 10 to 25\.5 per cent.*one measured runner's.*not established/);
    // The stretch that the line names is all of it, at every step of the stride's slider.
    for (let at = 0; at < 100; at += 0.5) expect(curveAt(track('ankle').keys, at) > 13, `ankle at ${at}`).toBe(at >= 10 && at <= 25.5);
    // Walking passes no limit and says nothing of the kind.
    const walking = ANIMATIONS.find((a) => a.id === 'walking')!;
    expect(walking.tracks.some((t) => t.beyond)).toBe(false);
    expect(beyondWords(sortTracks(walking, has), walking)).toEqual([]);
  });

  it('cites the one runner for every key of hip, knee and ankle, the hip\'s bend with the count taken off; the toes are the builder\'s and stay within their limit', () => {
    const legTracks = running.tracks.filter((t) => ['hip', 'knee', 'ankle'].includes(t.joint));
    expect(legTracks.map((t) => `${t.joint} ${t.axis}`)).toEqual(['hip flexion', 'hip abduction', 'hip medial rotation', 'knee flexion', 'ankle dorsiflexion']);
    for (const t of legTracks) for (const k of t.keys) expect(k.source, `${t.joint} ${t.axis} at ${k.at}`).toMatch(/^hamner: one runner, subject 01, the mean of both legs' strides at 3 and 4 m\/s/);
    for (const k of track('hip').keys) expect(k.source, `hip at ${k.at}`).toContain('less the count of 7.01 degrees: his pelvis\'s lean less the drawn lean');
    for (const joint of ['toes', 'big-toe']) {
      for (const k of track(joint).keys) {
        expect(k.source, `${joint} at ${k.at}`).toMatch(/^builder: the study's model holds the toes still, so there is no angle of them/);
        expect(k.degrees, `${joint} at ${k.at}`).toBeGreaterThanOrEqual(-50);
        expect(k.degrees, `${joint} at ${k.at}`).toBeLessThanOrEqual(0);
      }
    }
    // The toes lie straight while the foot swings.
    expect(turn(60, 'right-toes', 'flexion')).toBeCloseTo(0, 6);
    expect(turn(36, 'right-toes', 'flexion')).toBeLessThan(-45);
  });

  it('has each leg in its own half of stance or of swing', () => {
    expect(phaseAt(running, 10, 'right')?.id).toBe('stance-first-half');
    expect(phaseAt(running, 10, 'left')?.id).toBe('swing-first-half');
    expect(phaseAt(running, 30, 'right')?.id).toBe('stance-second-half');
    expect(phaseAt(running, 30, 'left')?.id).toBe('swing-second-half');
  });

  it('marks the quadriceps from before the landing to the middle of stance, on each leg by its own place', () => {
    const names = (at: number, side: string) => workingAt(running, at, side).map((row) => row.name);
    const row = 'quadriceps, from before the landing to the middle of stance';
    expect(names(95, 'right')).toContain(row);
    expect(names(5, 'right')).toContain(row);
    expect(names(25, 'right')).not.toContain(row);
    expect(names(55, 'left')).toContain(row);
    expect(names(5, 'left')).not.toContain(row);
  });

  it('marks nine rows from the paper, each at its own time; the rows of the calf and of the quadriceps end in the middle of stance', () => {
    const names = (at: number, side: string) => workingAt(running, at, side).filter((row) => row.of === undefined).map((row) => row.name).sort();
    expect(running.muscles.filter((row) => row.of === undefined).map((row) => row.name)).toEqual([
      'quadriceps, from before the landing to the middle of stance',
      'rectus femoris alone, in the middle of the swing',
      'hamstrings, from the second half of swing to the middle of stance',
      'gluteus maximus, with the hamstrings',
      'gastrocnemius and soleus, around the landing',
      'tibialis anterior, in the swing',
      'tibialis anterior, as the forefoot comes down',
      'psoas major and iliacus, from the push into the swing',
      'gluteus medius, while the foot is on the ground',
    ]);
    // Just after the landing: everything that takes the weight, and the shin's muscle that lowers the forefoot.
    expect(names(3, 'right')).toEqual([
      'gastrocnemius and soleus, around the landing',
      'gluteus maximus, with the hamstrings',
      'gluteus medius, while the foot is on the ground',
      'hamstrings, from the second half of swing to the middle of stance',
      'quadriceps, from before the landing to the middle of stance',
      'tibialis anterior, as the forefoot comes down',
    ]);
    // The push: the measured activity of calf and quadriceps has ended, and "Not shown" says that this is no rest.
    expect(names(25, 'right')).toEqual(['gluteus medius, while the foot is on the ground', 'psoas major and iliacus, from the push into the swing']);
    expect(running.notShown.some((n) => /quadriceps and the calf are not marked in the second half/.test(n.says) && n.source.startsWith('novacheck: section 3 '))).toBe(true);
    // Early swing, the middle of the swing, late swing.
    expect(names(45, 'right')).toEqual(['psoas major and iliacus, from the push into the swing', 'tibialis anterior, in the swing']);
    expect(names(60, 'right')).toEqual(['psoas major and iliacus, from the push into the swing', 'rectus femoris alone, in the middle of the swing', 'tibialis anterior, in the swing']);
    expect(names(90, 'right')).toContain('hamstrings, from the second half of swing to the middle of stance');
    expect(names(90, 'right')).toContain('gastrocnemius and soleus, around the landing');
    expect(names(90, 'right')).not.toContain('rectus femoris alone, in the middle of the swing');
    // The left leg half a stride later.
    expect(names(75, 'left')).toEqual(names(25, 'right'));
    // The two rows that are reckoned from moments say so; no part stands in two rows that hold at one place.
    for (const name of ['psoas major and iliacus, from the push into the swing', 'gluteus medius, while the foot is on the ground']) {
      expect(running.muscles.find((row) => row.name === name)!.note).toMatch(/joints' moments, not from measured activity/);
    }
    for (let at = 0; at < 100; at += 0.5) {
      const parts = workingAt(running, at, 'right').filter((row) => row.of === undefined).flatMap((row) => row.parts);
      expect(new Set(parts).size, `at ${at}`).toBe(parts.length);
    }
  });

  it('has a row at work on each leg at every step of the slider', () => {
    for (let at = 0; at < 100; at += 0.5) {
      for (const side of ['right', 'left']) expect(workingAt(running, at, side).length, `${side} at ${at}`).toBeGreaterThan(0);
    }
  });

  it('holds every row to its stretch, to its word for how the muscle works, to a section of the paper and to a note', () => {
    // 87 is the paper's one per cent for the measured activity. 0, 17.5, 35 and 67.5 are the one runner's landing and
    // leaving and the halves of his time on and off the ground; 57 and 78 bound the middle third of the time off the
    // ground, and 4 is where the drawn forefoot reaches the floor: places that the builder chose.
    const legs = running.muscles.filter((row) => row.of === undefined);
    expect(legs.map((row) => [row.name.split(',')[0], row.active.map((a) => `${a.from} to ${a.to}`).join('; '), row.how ?? 'not said'])).toEqual([
      ['quadriceps', '87 to 17.5', 'not said'],
      ['rectus femoris alone', '57 to 78', 'not said'],
      ['hamstrings', '67.5 to 17.5', 'not said'],
      ['gluteus maximus', '67.5 to 17.5', 'not said'],
      ['gastrocnemius and soleus', '87 to 17.5', 'not said'],
      ['tibialis anterior', '35 to 100', 'not said'],
      ['tibialis anterior', '0 to 4', 'lengthening'],
      ['psoas major and iliacus', '17.5 to 67.5', 'not said'],
      ['gluteus medius', '0 to 35', 'not said'],
    ]);
    // The phases are the halves of his time on and off the ground.
    expect(running.phases.map((phase) => [phase.from, phase.to])).toEqual([[0, 17.5], [17.5, 35], [35, 67.5], [67.5, 100]]);
    const trunkRows = running.muscles.filter((row) => row.of === 'trunk');
    expect(trunkRows.map((row) => row.active.map((a) => `${a.from} to ${a.to}`).join('; '))).toEqual(['0 to 17.5; 51 to 84', '0 to 35; 50 to 85']);
    for (const row of legs) {
      expect(row.source, row.name).toMatch(/^novacheck: section \d/);
      expect((row.note ?? '').length, row.name).toBeGreaterThan(60);
    }
    // Only the two rows from the moments say that they are not from measured activity.
    expect(legs.filter((row) => /not from measured activity/.test(row.note ?? '')).map((row) => row.name.split(',')[0])).toEqual(['psoas major and iliacus', 'gluteus medius']);
  });
});

describe('the legend at the foot of the view, for "From the side" and "From the front"', () => {
  it('takes what it took on a narrow window, where it is a strip, from either side', () => {
    // A window 380 by 719, as measured on 2026-12-10: a view 380 by 253 and a strip 368 by 39.
    expect(legendShare('side', { width: 368, height: 39 }, { width: 380, height: 253 })).toBeCloseTo(55 / 253, 10);
    expect(legendShare('front', { width: 368, height: 39 }, { width: 380, height: 253 })).toBeCloseTo(55 / 253, 10);
  });

  it('counts, where nobody says how far the feet come, as hiding a foot from the side and none from the front', () => {
    // A window 1280 by 800, as measured on 2026-12-10: a view 720 by 725 and a box 250 by 175.
    expect(legendShare('side', { width: 250, height: 175 }, { width: 720, height: 725 })).toBeCloseTo(199 / 725, 10);
    expect(legendShare('front', { width: 250, height: 175 }, { width: 720, height: 725 })).toBe(0);
  });

  it('is taken off from the front too where the view is so narrow that a foot would stand under the box', () => {
    const box = { width: 250, height: 175, right: 260 };
    // 1024 by 768, as measured on 2026-12-10: a view 464 by 693, where the right foot comes to 168 pixels from the left.
    expect(legendShare('front', box, { width: 464, height: 693 }, 168)).toBeCloseTo(199 / 693, 10);
    // 1280 by 800: a view 720 by 725, where it comes to 293 pixels, clear of the box.
    expect(legendShare('front', box, { width: 720, height: 725 }, 293)).toBe(0);
  });

  it('is not taken off on a wide window where the feet do not come as far to the left as the box', () => {
    // A window 820 by 760, as measured on 2026-12-10: a view 820 by 351, the box 250 by 175 ending 260 pixels from the
    // left, and the feet coming to 299 pixels from the left at the most, the swing's reach and 5 cm more counted in.
    const box = { width: 250, height: 175, right: 260 };
    expect(legendShare('side', box, { width: 820, height: 351 }, 299)).toBe(0);
    expect(legendShare('side', box, { width: 820, height: 351 }, 268)).toBe(0);
    expect(legendShare('side', box, { width: 820, height: 351 }, 267)).toBe(0.4);
    // 1280 by 800: a view 720 by 725, where the feet come to 130 pixels, under the box.
    expect(legendShare('side', box, { width: 720, height: 725 }, 130)).toBeCloseTo(199 / 725, 10);
    // The strip of a narrow window lies under the feet wherever they are.
    expect(legendShare('side', { width: 368, height: 39, right: 374 }, { width: 380, height: 253 }, 500)).toBeCloseTo(55 / 253, 10);
  });

  it('is nothing without a legend, and never more than four tenths of the view', () => {
    expect(legendShare('side', null, { width: 720, height: 725 })).toBe(0);
    expect(legendShare('side', { width: 250, height: 175 }, { width: 720, height: 300 })).toBe(0.4);
    expect(legendShare('side', { width: 250, height: 175 }, { width: 720, height: 0 })).toBe(0.4);
    // A strip too: 39 pixels and 16 more are over four tenths of a view 120 pixels high.
    expect(legendShare('front', { width: 368, height: 39 }, { width: 380, height: 120 })).toBe(0.4);
  });

  it('takes a legend for a strip where it is wider than six tenths of the view, and for a box where it is not', () => {
    // 250 pixels are more than six tenths of 416 and less than six tenths of 417.
    expect(legendShare('front', { width: 250, height: 175 }, { width: 416, height: 725 })).toBeCloseTo(191 / 725, 10);
    expect(legendShare('front', { width: 250, height: 175 }, { width: 417, height: 725 })).toBe(0);
  });
});

describe('a paused stride in a link', () => {
  it('is written and read', () => {
    expect(encodeState({ move: {}, stride: { id: 'walking', at: 34.96 } })).toBe('move=rest&stride=walking:35');
    expect(decodeState('#move=rest&stride=walking:35')).toEqual({ move: {}, stride: { id: 'walking', at: 35 } });
    expect(decodeState('#stride=walking:12.5').stride).toEqual({ id: 'walking', at: 12.5 });
  });

  it('is passed over when it is broken', () => {
    expect(decodeState('#stride=walking').stride).toBeUndefined();
    expect(decodeState('#stride=<x>:3').stride).toBeUndefined();
    expect(decodeState('#stride=walking:101').stride).toBeUndefined();
    expect(decodeState('#stride=walking:-3').stride).toBeUndefined();
  });
});

describe('the rows of the arms and of the trunk', () => {
  const walking = ANIMATIONS.find((a) => a.id === 'walking')!;
  const row = (name: string, from: number, to: number, more: Partial<AnimationMuscle> = {}): AnimationMuscle => ({ name, parts: ['deltoid'], active: [{ from, to }], does: 'a row of a trial, for this test', source: 'nobody: a trial', ...more });
  const trial: Animation = {
    ...walking,
    muscles: [
      row('calf', 10, 40),
      row('deltoid, forward', 10, 40, { of: 'arm' }),
      row('erector spinae', 0, 20, { of: 'trunk', bothSides: true }),
      row('external oblique', 10, 40, { of: 'trunk' }),
    ],
  };

  it('are headed by the legs, the arms, the trunk on both sides and the trunk by side, in that order', () => {
    expect(headingsOf(trial)).toEqual(['Right leg', 'Left leg', 'Right arm', 'Left arm', 'Trunk', 'Trunk, right side', 'Trunk, left side']);
    // A file without them has the legs alone, as before.
    for (const animation of ANIMATIONS) if (animation.muscles.every((r) => !r.of)) expect(headingsOf(animation)).toEqual(['Right leg', 'Left leg']);
  });

  it('hold on each side in that side\'s stride, except a row of the trunk on both sides, which holds once in the right leg\'s', () => {
    expect(listedAt(trial, 15).map((r) => [r.heading, r.label, r.sides])).toEqual([
      ['Right leg', 'right calf', ['right']],
      ['Right arm', 'Right arm: deltoid, forward', ['right']],
      ['Trunk', 'Trunk: erector spinae', ['right', 'left']],
      ['Trunk, right side', 'Trunk, right side: external oblique', ['right']],
    ]);
    expect(listedAt(trial, 65).map((r) => r.label)).toEqual(['left calf', 'Left arm: deltoid, forward', 'Trunk, left side: external oblique']);
    expect(listedAt(trial, 50)).toEqual([]);
    // Half a stride after its stretch, the left side's copy of a row on both sides is neither listed nor marked.
    expect(workingAt(trial, 60, 'left').map((r) => r.name)).toContain('erector spinae');
    expect(listedAt(trial, 60).map((r) => r.label)).toEqual(['left calf', 'Left arm: deltoid, forward', 'Trunk, left side: external oblique']);
  });

  it('leave the rows of a leg named as they were, at every place of every movement', () => {
    for (const animation of ANIMATIONS) {
      if (animation.muscles.some((r) => r.of && r.of !== 'leg')) continue;
      for (let at = 0; at < 100; at += 0.5) {
        const before = ['right', 'left'].flatMap((side) => workingAt(animation, at, side).map((r) => `${side} ${r.name}`));
        expect(listedAt(animation, at).map((r) => r.label), `${animation.id} at ${at}`).toEqual(before);
      }
    }
  });
});
