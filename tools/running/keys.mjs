// Writes the tracks of running, src/content/animations/running.json, out of the mean curves in
// tools/running/leg-measures.json, tools/running/arm-measures.json and tools/running/trunk-measures.json: the keys of
// the hip in its three ways, the knee and the ankle, the toes' bend, the arm's (the shoulder in its three ways, the
// elbow and the forearm), the pelvis's three ways, the trunk's three ways against the pelvis, and the neck's, which
// holds the head as it stands at rest. All of one runner, subject 01 of Hamner and Delp (2013); the 39 runners of
// tools/running/measures.json are kept beside them as a comparison and are not drawn since goal 13.
//
//   node tools/running/keys.mjs            prints the keys' places and how well the curve through them fits
//   node tools/running/keys.mjs --write    also writes its tracks into running.json; the rest of that file is by hand
//   node tools/running/keys.mjs --check    fails if the tracks in running.json are not what this tool gives
//
// The tool writes the tracks of the joints and axes it measures, first in the list, and keeps every other track of
// the file where it stands after them.
// The whole list is written out in the tool's own layout, so a track by hand is laid out as the tool lays out its own.
//
// What is a measure and what is not:
// - The legs: his hip, knee and ankle (tools/running/legs.mjs), both legs as one curve, rounded to a tenth, turned
//   into this model's count: the hip's flexion as the study counts it less the count of the hip (countOf); its
//   abduction the study's adduction with the sign changed; its medial rotation the study's rotation; the knee's
//   flexion the study's knee angle with the sign changed; the ankle's dorsiflexion as the study counts it. The signs
//   were checked by the direction in which each moves this model's legs (goal 13's trial/floor13.mjs).
// - The count of the hip: his pelvis's lean less the drawn lean. The study's model leans his pelvis forward by the
//   mean of its tilt column, 13.51 degrees; the app leans this model's by his markers' change from standing, 6.5,
//   with the same shape through the stride. The two pelvises turn in the same order, so his leans further forward
//   by the difference at every per cent, and that much is taken off the hip's flexion: his thigh then stands in the
//   room as his did, within 0.8 degrees, for his list and rotation turn between the tilt and the hip (goal 13's
//   slice 5). Goal 13's plan, approved by the owner session on 2026-12-18. Not a number of the builder's.
// - Pelvis: the same runner (tools/running/trunk.mjs). Its tilt: his change from standing to running by his markers,
//   and the change through the stride by the study's model. Its list and its rotation: the study's columns as they
//   are, which the app counts as the study does. Made symmetric by the builder, rounded to a tenth. Its keys stand at
//   the same places in both halves of the stride, so that the curve keeps the symmetry.
// - Trunk: the same runner's lumbar joint, which carries his whole torso against his pelvis. Its bend forward is his
//   thorax's change against his pelvis from standing to running by his markers, 0.77 degrees, and the study's
//   extension through the stride about its mean, the sign changed; its side bend is the study's bending, the sign
//   changed; its turn is the study's rotation. Made symmetric by the builder, rounded to a tenth, the keys at the
//   same places in both halves.
// - Neck: no measure; the study has no column for it. At each place where a key of the pelvis or the trunk stands,
//   the neck's three angles that bring the head back to how it stands at rest, level and looking ahead in the room,
//   found with the app's own column and pelvis functions (src/model/movement.ts, src/model/pelvis.ts) by small
//   corrections until the head is within NECK_HOLDS degrees. The builder's rule.
// - Toes: no measure; the study's model holds its toes still. They are bent up by as much as the foot is tilted on
//   its ball while it is on the ground, so that they lie on the floor, and brought back after the foot has left. Set
//   by the builder.
// - The arm: one runner of another study, the mean of both his arms at 3 and 4 m/s, as tools/running/arms.mjs turned
//   it into this model's angles, rounded to a tenth. Where it passes the shoulder's limit by less than that rounding
//   it is held at the limit.
// - A key stands at every fifth per cent and at every turning point of the curve; further keys are added where
//   the app's curve through the keys would differ from the mean by more than FIT degrees.

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { columnTable, inOrder } from '../../src/model/movement.ts';
import { pelvisTurn } from '../../src/model/pelvis.ts';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const LEGS = join(ROOT, 'tools', 'running', 'leg-measures.json');
const ARMS = join(ROOT, 'tools', 'running', 'arm-measures.json');
const TRUNK = join(ROOT, 'tools', 'running', 'trunk-measures.json');
const FILE = join(ROOT, 'src', 'content', 'animations', 'running.json');
const JOINTS = join(ROOT, 'public', 'data', 'joints.json');
/** How near, in degrees, the neck's keys bring the head to how it stands at rest. */
export const NECK_HOLDS = 0.01;

/**
 * The count of the hip, in degrees taken off the study's hip flexion: his pelvis's lean less the drawn lean. The
 * study's model leans his pelvis forward by its tilt column's mean (the study counts the front up, so the mean is
 * below zero); the app leans this model's by his markers' change from standing.
 */
export function countOf(trunk) {
  return Math.round((-trunk.angles['pelvis tilt'].shape.mean - trunk.lines.pelvis.change) * 100) / 100;
}
/** The per cent at which the foot has left the ground, as the file has it: leg-measures.json gives 34.97, his mean of both speeds. */
export const LEAVES = 35;
/** Over so many per cent after the leaving the toes come back to straight. */
export const TOES_BACK = 10;
/** The curve through the keys stays within so many degrees of the mean at every whole per cent. */
export const FIT = 0.5;
/** The model's limits that the tracks meet, src/content/movements/<joint>.json: degrees. */
export const LIMITS = { hipForward: 130, hipBack: 17, hipOut: 40, hipIn: 25, hipTurnIn: 35, hipTurnOut: 40, kneeBent: 138, kneeStraight: 1, ankleUp: 13, ankleDown: 55, toesUp: 50, armBack: 45 };

const round1 = (value) => Math.round(value * 10) / 10;
const wrap = (at) => ((at % 100) + 100) % 100;

/** The app's curve through keys, src/model/stride.ts `curveAt`, written again here because a tool does not load the app's TypeScript. tests/running-keys.test.ts holds the two together. */
export function curveAt(keys, at) {
  const n = keys.length;
  if (n === 0) return 0;
  if (n === 1) return keys[0].degrees;
  const x = wrap(at);
  const key = (k) => keys[((k % n) + n) % n];
  const place = (k) => key(k).at + 100 * Math.floor(k / n);
  let j = -1;
  for (let k = 0; k < n; k++) if (keys[k].at <= x) j = k;
  const x0 = place(j);
  const span = place(j + 1) - x0;
  const y0 = key(j).degrees;
  const y1 = key(j + 1).degrees;
  if (span <= 0) return y0;
  const slope = (k) => (key(k + 1).degrees - key(k).degrees) / (place(k + 1) - place(k));
  const tangent = (k) => {
    const before = slope(k - 1);
    const after = slope(k);
    if (before * after <= 0) return 0;
    const w1 = 2 * (place(k + 1) - place(k)) + (place(k) - place(k - 1));
    const w2 = place(k + 1) - place(k) + 2 * (place(k) - place(k - 1));
    return (w1 + w2) / (w1 / before + w2 / after);
  };
  const t = (x - x0) / span;
  const m0 = tangent(j) * span;
  const m1 = tangent(j + 1) * span;
  const t2 = t * t;
  const t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * m1;
}

/** The whole per cents at which a curve of 100 values turns round: higher, or lower, than both its neighbours. */
export function turns(values) {
  const found = [];
  for (let at = 0; at < 100; at++) {
    const before = values[wrap(at - 1)];
    const after = values[wrap(at + 1)];
    if ((values[at] > before && values[at] >= after) || (values[at] < before && values[at] <= after)) found.push(at);
  }
  return found;
}

/** How far the curve through keys at `places` lies from the values, at its worst whole per cent. */
export function worst(values, places) {
  const keys = places.map((at) => ({ at, degrees: round1(values[at]) }));
  let most = 0;
  let where = 0;
  for (let at = 0; at < 100; at++) {
    const off = Math.abs(curveAt(keys, at) - values[at]);
    if (off > most) { most = off; where = at; }
  }
  return { most, where };
}

/** The places of a curve's keys: every fifth per cent, every turning point, and then the worst place again and again until the curve fits. */
export function placesOf(values, fit = FIT) {
  const places = new Set(turns(values));
  for (let at = 0; at < 100; at += 5) places.add(at);
  const sorted = () => [...places].sort((a, b) => a - b);
  for (let round = 0; round < 100; round++) {
    const { most, where } = worst(values, sorted());
    if (most <= fit) break;
    places.add(where);
  }
  return sorted();
}

/**
 * The toes' bend at every whole per cent, in the file's count: below zero is bent up. `tilt` is the foot's own angle
 * against the floor, toes up positive. Nothing is cut off here: `tracksOf` stops where the toes would have to bend
 * further than the model's toes go. After the leaving only the two ends count, the leaving and the per cent at which
 * the toes are straight again: the app draws its own curve between those two keys, not this straight line.
 */
export function toesBend(tilt) {
  const up = (at) => Math.max(0, -tilt[at]);
  return tilt.map((_, at) => {
    if (at <= LEAVES) return -up(at);
    if (at < LEAVES + TOES_BACK) return (-up(LEAVES) * (LEAVES + TOES_BACK - at)) / TOES_BACK;
    return 0;
  });
}

/**
 * The stretches of the stride, as "33.5 to 47.5", in which a test holds: by half per cents, the steps of the stride's
 * slider, so that a person finds the track beyond its limit at no place that the line does not name. A stretch may
 * run over the end of the stride.
 */
export function stretches(test) {
  const found = [];
  const half = (n) => ((n % 200) + 200) % 200;
  for (let n = 0; n < 200; n++) {
    if (!test(n / 2) || test(half(n - 1) / 2)) continue;
    let end = n;
    while (test(half(end + 1) / 2) && end - n < 200) end++;
    found.push(`${n / 2} to ${half(end) / 2}`);
  }
  return found.join(' and ');
}

/** The legs' five curves in this model's count, at each per cent: his means turned as the header says. */
export function legValues(legs, trunk) {
  const count = countOf(trunk);
  const a = (name) => legs.angles[name].mean;
  return {
    'hip flexion': a('hip flexion').map((v) => v - count),
    'hip abduction': a('hip adduction').map((v) => -v),
    'hip medial rotation': a('hip rotation'),
    'knee flexion': a('knee angle').map((v) => -v),
    'ankle dorsiflexion': a('ankle angle'),
  };
}

/** The tracks of running's legs, as running.json holds them: the hip in three ways, the knee, the ankle and the toes. */
export function tracksOf(legs, trunk) {
  const count = countOf(trunk);
  const values = legValues(legs, trunk);
  const who = `hamner: one runner, subject 01, the mean of both legs' strides at 3 and 4 m/s`;
  const keysOf = (name, source) => placesOf(values[name]).map((at) => ({ at, degrees: round1(values[name][at]) || 0, source: source(at) }));
  const study = (name, at) => legs.angles[name].mean[at].toFixed(2);

  const hipKeys = keysOf('hip flexion', (at) => `${who}, the hip at ${at} per cent of the stride: ${study('hip flexion', at)} degrees forward against his pelvis by the study's hip flexion, less the count of ${count} degrees: his pelvis's lean less the drawn lean, the study's tilt of his pelvis, ${(-trunk.angles['pelvis tilt'].shape.mean).toFixed(2)} forward on the mean, less the drawn ${trunk.lines.pelvis.change.toFixed(2)} by his markers, so that his thigh stands in the room as his did, within a degree`);
  const outKeys = keysOf('hip abduction', (at) => `${who}, the thigh drawn ${values['hip abduction'][at] < 0 ? 'in' : 'out'} at the hip by ${Math.abs(values['hip abduction'][at]).toFixed(2)} degrees at ${at} per cent of the stride, by the study's hip adduction, its sign changed`);
  const turnKeys = keysOf('hip medial rotation', (at) => `${who}, the thigh turned ${values['hip medial rotation'][at] < 0 ? 'out' : 'in'} at the hip by ${Math.abs(values['hip medial rotation'][at]).toFixed(2)} degrees at ${at} per cent of the stride, by the study's hip rotation`);
  const kneeKeys = keysOf('knee flexion', (at) => `${who}, the knee bent by ${values['knee flexion'][at].toFixed(2)} degrees at ${at} per cent of the stride, by the study's knee angle, its sign changed`);
  const ankleKeys = keysOf('ankle dorsiflexion', (at) => `${who}, the ankle at ${at} per cent of the stride: ${values['ankle dorsiflexion'][at].toFixed(2)} degrees, the foot drawn up above zero, by the study's ankle angle`);

  // The foot's tilt as the app will draw it: from the curves through the keys, not from the means. The hip counts
  // against the pelvis, and the pelvis's tilt takes the thigh back in the room by as much.
  const pelvisTilt = pelvisTracksOf(trunk)[0].keys;
  const tilt = Array.from({ length: 100 }, (_, at) => curveAt(hipKeys, at) - curveAt(pelvisTilt, at) - curveAt(kneeKeys, at) + curveAt(ankleKeys, at));
  // Where the foot is tilted further than the toes can bend, they are held at their limit, and the foot stands on
  // the tips of its toes until it leaves: his own model's toes do not bend at all.
  const asked = toesBend(tilt);
  const bend = asked.map((v) => Math.max(v, -LIMITS.toesUp));
  // Keys of the toes: the last straight per cent before the heel rises, then every per cent in which the curve would
  // differ from the bend by more than FIT, the leaving, and the per cent at which they are straight again.
  const rises = bend.findIndex((v) => v < 0);
  const toePlaces = new Set([Math.max(0, rises - 1), LEAVES, LEAVES + TOES_BACK]);
  const sortedToes = () => [...toePlaces].sort((a, b) => a - b);
  for (let round = 0; round < 100; round++) {
    const keys = sortedToes().map((at) => ({ at, degrees: round1(bend[at]) || 0 }));
    let most = 0;
    let where = 0;
    for (let at = 0; at <= LEAVES; at++) {
      const off = Math.abs(curveAt(keys, at) - bend[at]);
      if (off > most) { most = off; where = at; }
    }
    if (most <= FIT) break;
    toePlaces.add(where);
  }
  const toeKeys = sortedToes().map((at) => {
    const degrees = round1(bend[at]) || 0;
    let source;
    if (at < rises) source = `builder: the study's model holds the toes still, so there is no angle of them; straight until the heel rises, which the drawn foot does after ${at} per cent of the stride`;
    else if (at <= LEAVES && asked[at] < -LIMITS.toesUp) source = `builder: the study's model holds the toes still, so there is no angle of them; held at the model's limit of ${LIMITS.toesUp} degrees at ${at} per cent of the stride, where the drawn foot is tilted on its ball by ${(-asked[at]).toFixed(1)}: there the foot stands on the tips of its toes`;
    else if (at <= LEAVES) source = `builder: the study's model holds the toes still, so there is no angle of them; bent up by as much as the drawn foot is tilted on its ball at ${at} per cent of the stride, ${Math.abs(degrees).toFixed(1)} degrees, so that they lie on the floor`;
    else source = `builder: the study's model holds the toes still, so there is no angle of them; straight again ${TOES_BACK} per cent of the stride after the foot has left, a time that is set by the builder`;
    return { at, degrees, source };
  });

  // Where the tracks pass the model's limits, from the curve as it is drawn. Only the ankle's lift may: the owner
  // session allowed it on 2026-12-09 and kept it in its approval of goal 13's plan; any other stops the tool.
  const drawnOf = (keys) => Array.from({ length: 200 }, (_, n) => curveAt(keys, n / 2));
  const within = [
    ['the hip forward', drawnOf(hipKeys), (v) => v <= LIMITS.hipForward], ['the hip back', drawnOf(hipKeys), (v) => v >= -LIMITS.hipBack],
    ['the thigh out', drawnOf(outKeys), (v) => v <= LIMITS.hipOut], ['the thigh in', drawnOf(outKeys), (v) => v >= -LIMITS.hipIn],
    ['the thigh turned in', drawnOf(turnKeys), (v) => v <= LIMITS.hipTurnIn], ['the thigh turned out', drawnOf(turnKeys), (v) => v >= -LIMITS.hipTurnOut],
    ['the knee bent', drawnOf(kneeKeys), (v) => v <= LIMITS.kneeBent], ['the knee stretched', drawnOf(kneeKeys), (v) => v >= -LIMITS.kneeStraight],
    ['the ankle pointed down', drawnOf(ankleKeys), (v) => v >= -LIMITS.ankleDown],
  ];
  for (const [name, curve, holds] of within) if (!curve.every(holds)) throw new Error(`${name} passes this model's limit; only the ankle's lift may, on the owner session's word`);
  const ankleMost = Math.max(...ankleKeys.map((k) => k.degrees));
  const ankleMostAt = ankleKeys.find((k) => k.degrees === ankleMost).at;
  const ankleBy = round1(ankleMost - LIMITS.ankleUp);
  if (!(ankleBy > 0)) throw new Error('a track that is said to pass its limit does not pass it');
  const ankle = legs.angles['ankle angle'];

  return [
    { joint: 'hip', axis: 'flexion', keys: hipKeys },
    { joint: 'hip', axis: 'abduction', keys: outKeys },
    { joint: 'hip', axis: 'medial rotation', keys: turnKeys },
    { joint: 'knee', axis: 'flexion', keys: kneeKeys },
    {
      joint: 'ankle',
      axis: 'dorsiflexion',
      beyond: {
        direction: 'forth',
        degrees: ankleBy,
        says: `Ankle: while the weight is on the foot the ankle is drawn up by up to ${ankleMost.toFixed(1)} degrees, ${ankleBy.toFixed(1)} more than this model's ankle goes by its slider (${LIMITS.ankleUp}), from ${stretches((at) => curveAt(ankleKeys, at) > LIMITS.ankleUp)} per cent of each leg's stride. The ${ankleMost.toFixed(1)} are one measured runner's, the mean of his strides at two speeds; the slider's ${LIMITS.ankleUp} are a reference value for how far the joint goes. Why the runner's ankle goes further than the reference value is not established here.`,
        source: `${who}; the ankle's most is ${Math.max(...ankle.mean).toFixed(2)} degrees at ${ankle.shape.mostAt} per cent, as the study counts it; the pass is allowed on the owner session's word of 2026-12-09, kept in its approval of goal 13's plan on 2026-12-18`,
      },
      keys: ankleKeys,
    },
    { joint: 'toes', axis: 'flexion', says: 'The toes bend up at the ball of the foot while the heel is off the ground and the foot still on it.', keys: toeKeys },
    { joint: 'big-toe', axis: 'flexion', says: 'The big toe bends up at the ball of the foot while the heel is off the ground and the foot still on it.', keys: toeKeys.map((k) => ({ ...k })) },
  ];
}

/** The arm's five angles: the joint and axis, and how a key's source calls the joint and the count. */
const ARM = [
  ['shoulder', 'flexion', 'the shoulder forward and back', 'from this model\'s rest, below zero is back'],
  ['shoulder', 'abduction', 'the shoulder sideways', 'further out than at this model\'s rest'],
  ['shoulder', 'medial rotation', 'the arm\'s turn', 'turned in from this model\'s rest'],
  ['elbow', 'flexion', 'the elbow', 'from a straight arm'],
  ['forearm', 'pronation', 'the forearm\'s turn', 'from this model\'s rest, the palm forward'],
];

/** The values of the arm's angle as they are drawn: the measure, held at the shoulder's limit where it passes it by less than a tenth. */
export function armValues(arms, joint, axis) {
  return arms.mean[`${joint} ${axis}`].map((v) => {
    if (joint !== 'shoulder' || axis !== 'flexion' || v >= -LIMITS.armBack) return v;
    if (v < -LIMITS.armBack - 0.1) throw new Error(`the arm goes back by ${-v} degrees, beyond the model's ${LIMITS.armBack} by more than a rounding`);
    return -LIMITS.armBack;
  });
}

/** The five tracks of running's arms, as running.json holds them. */
export function armTracksOf(arms) {
  const who = 'one runner, subject 01, the mean of both arms at 3 and 4 m/s';
  return ARM.map(([joint, axis, name, count]) => {
    const measured = arms.mean[`${joint} ${axis}`];
    const values = armValues(arms, joint, axis);
    return {
      joint,
      axis,
      keys: placesOf(values).map((at) => ({
        at,
        degrees: round1(values[at]),
        source: `hamner: ${who}, ${name} at ${at} per cent of the stride: ${measured[at].toFixed(2)} degrees ${count}${values[at] === measured[at] ? '' : `, held at the model's limit of ${LIMITS.armBack}`}`,
      })),
    };
  });
}

/** The places of a curve's keys, the same in both halves of the stride: those of `placesOf` and each half a stride on. */
export function symmetricPlaces(values, fit = FIT) {
  const places = new Set(placesOf(values, fit));
  for (const at of [...places]) places.add(wrap(at + 50));
  return [...places].sort((a, b) => a - b);
}

/** The pelvis's three curves in the app's count (src/model/pelvis.ts), at each per cent. */
export function pelvisValues(trunk) {
  const tilt = trunk.angles['pelvis tilt'];
  const lean = trunk.lines.pelvis.change;
  return {
    // The study counts the front of the pelvis up; the app counts it down.
    tilt: tilt.mean.map((v) => lean - (v - tilt.shape.mean)),
    // Both count the list with the right side down, and the rotation with the right side forward.
    list: trunk.angles['pelvis list'].mean,
    rotation: trunk.angles['pelvis rotation'].mean,
  };
}

/** The pelvis's tracks, its tilt, its list and its rotation, as running.json holds them, in the app's count (src/model/pelvis.ts). */
export function pelvisTracksOf(trunk) {
  const who = 'one runner, subject 01, the mean of both feet\'s strides at 3 and 4 m/s, made symmetric by the builder';
  const lean = trunk.lines.pelvis.change;
  const values = pelvisValues(trunk);
  // Rounded half away from nought, so that a key of the list or the rotation and its mirror half a stride later stay
  // each other's opposite.
  const away = (v) => Math.sign(v) * round1(Math.abs(v));
  const keysOf = (axis, source) => symmetricPlaces(values[axis]).map((at) => ({ at, degrees: (axis === 'tilt' ? round1(values[axis][at]) : away(values[axis][at])) || 0, source: source(at) }));
  return [
    {
      joint: 'pelvis',
      axis: 'tilt',
      keys: keysOf('tilt', (at) => `hamner: ${who}, the front of the pelvis down by ${values.tilt[at].toFixed(2)} degrees at ${at} per cent of the stride: ${lean.toFixed(2)} from his standing to his running by the line of his hip bones' markers (standing ${trunk.lines.pelvis.standing.toFixed(2)}, running ${trunk.lines.pelvis.running.map((v) => v.toFixed(2)).join(' and ')}), and ${(values.tilt[at] - lean).toFixed(2)} from the mean of the stride by the study's model`),
    },
    {
      joint: 'pelvis',
      axis: 'list',
      keys: keysOf('list', (at) => `hamner: ${who}, the ${values.list[at] >= 0 ? 'right' : 'left'} side of the pelvis down by ${Math.abs(values.list[at]).toFixed(2)} degrees at ${at} per cent of the stride, by the study's pelvis list`),
    },
    {
      joint: 'pelvis',
      axis: 'rotation',
      keys: keysOf('rotation', (at) => `hamner: ${who}, the ${values.rotation[at] >= 0 ? 'right' : 'left'} side of the pelvis forward by ${Math.abs(values.rotation[at]).toFixed(2)} degrees at ${at} per cent of the stride, by the study's pelvis rotation`),
    },
  ];
}

/** The trunk's three tracks against the pelvis, in the app's count: forward, to the left, turned to the left. */
export function trunkTracksOf(trunk) {
  const who = 'one runner, subject 01, the mean of both feet\'s strides at 3 and 4 m/s, made symmetric by the builder';
  const extension = trunk.angles['lumbar extension'];
  const lean = trunk.lines.thoraxOnPelvis.change;
  const values = trunkValues(trunk);
  // Rounded half away from nought, so that a key and its mirror half a stride later stay each other's opposite.
  const away = (v) => Math.sign(v) * round1(Math.abs(v));
  const keysOf = (axis, source) => symmetricPlaces(values[axis]).map((at) => ({ at, degrees: away(values[axis][at]) || 0, source: source(at) }));
  return [
    {
      joint: 'trunk',
      axis: 'flexion',
      keys: keysOf('flexion', (at) => `hamner: ${who}, the trunk bent forward against the pelvis by ${values.flexion[at].toFixed(2)} degrees at ${at} per cent of the stride: ${lean.toFixed(2)} from his standing to his running by the line from the base of his neck to the top of his breastbone against the line of his hip bones' markers, and ${(values.flexion[at] - lean).toFixed(2)} from the mean of the stride by the study's lumbar extension, its sign changed`),
    },
    {
      joint: 'trunk',
      axis: 'lateral flexion',
      keys: keysOf('lateral flexion', (at) => `hamner: ${who}, the trunk bent to the ${values['lateral flexion'][at] >= 0 ? 'left' : 'right'} against the pelvis by ${Math.abs(values['lateral flexion'][at]).toFixed(2)} degrees at ${at} per cent of the stride, by the study's lumbar bending, its sign changed`),
    },
    {
      joint: 'trunk',
      axis: 'rotation',
      keys: keysOf('rotation', (at) => `hamner: ${who}, the trunk turned to the ${values.rotation[at] >= 0 ? 'left' : 'right'} against the pelvis by ${Math.abs(values.rotation[at]).toFixed(2)} degrees at ${at} per cent of the stride, by the study's lumbar rotation`),
    },
  ];
  // The study's mean extension, counted from its model's neutral and not from his standing, is set aside.
  void extension;
}

/** The trunk's three curves in the app's count, at each per cent. */
export function trunkValues(trunk) {
  const extension = trunk.angles['lumbar extension'];
  const lean = trunk.lines.thoraxOnPelvis.change;
  return {
    // The study counts the trunk bent back; the app counts it bent forward.
    flexion: extension.mean.map((v) => lean - (v - extension.shape.mean)),
    // The study counts the side bend to the right; the app counts it to the left.
    'lateral flexion': trunk.angles['lumbar bending'].mean.map((v) => -v),
    // Both count the turn to the left.
    rotation: trunk.angles['lumbar rotation'].mean,
  };
}

/** A 3 by 3 turn, row-major, times another. */
const times = (a, b) => Array.from({ length: 9 }, (_, k) => a[Math.floor(k / 3) * 3] * b[k % 3] + a[Math.floor(k / 3) * 3 + 1] * b[3 + (k % 3)] + a[Math.floor(k / 3) * 3 + 2] * b[6 + (k % 3)]);

/** The turn of a 3 by 3 matrix as a vector: its axis times its angle in degrees. */
function turnVector(m) {
  const angle = Math.acos(Math.max(-1, Math.min(1, (m[0] + m[4] + m[8] - 1) / 2)));
  const s = Math.sin(angle);
  const k = angle < 1e-9 ? 0.5 : angle / (2 * s);
  return [(m[7] - m[5]) * k, (m[2] - m[6]) * k, (m[3] - m[1]) * k].map((v) => (v * 180) / Math.PI);
}

/**
 * The head's turn in the room, as the app draws it, for a pose of the spine's joints in degrees and the pelvis's
 * angles: the pelvis's turn of the whole body, then the column's at its top, where the skull hangs.
 */
export function headTurn(joints, pose, pelvis) {
  const spine = joints.joints.filter((joint) => joint.pins);
  const turns = [];
  for (const joint of spine) for (const [axis, degrees] of Object.entries(pose[joint.id] ?? {})) if (degrees !== 0 && joint.axes[axis]) turns.push({ joint, axis, angle: (degrees * Math.PI) / 180 });
  const pins = joints.column.pins.map(() => []);
  for (const { joint, axis, angle } of inOrder(turns)) (joint.pins.shares[axis] ?? []).forEach((share, n) => { if (share !== 0) pins[joint.pins.first + n].push([joint.axes[axis], angle * share]); });
  const { table, steps } = columnTable(joints.column.pins, pins);
  const top = joints.column.pins.length * steps * 12;
  const column = [0, 1, 2, 4, 5, 6, 8, 9, 10].map((k) => table[top + k]);
  const p = pelvisTurn(pelvis, [0, 0, 0]);
  return times([p[0], p[1], p[2], p[4], p[5], p[6], p[8], p[9], p[10]], column);
}

/**
 * The neck's angles that bring the head back to how it stands at rest, for the trunk's angles and the pelvis's: small
 * corrections, each by how a small change of each of the neck's three angles turns the head, until the head is within
 * NECK_HOLDS degrees of rest.
 */
export function neckHolding(joints, trunkAngles, pelvis) {
  const axes = ['flexion', 'lateral flexion', 'rotation'];
  const neck = [0, 0, 0];
  const off = (n) => turnVector(headTurn(joints, { trunk: trunkAngles, neck: Object.fromEntries(axes.map((axis, i) => [axis, n[i]])) }, pelvis));
  for (let round = 0; round < 50; round++) {
    const now = off(neck);
    if (Math.hypot(...now) < NECK_HOLDS) return { neck, off: Math.hypot(...now), rounds: round };
    const d = 0.01;
    const columns = axes.map((_, i) => off(neck.map((v, j) => v + (j === i ? d : 0))).map((v, k) => (v - now[k]) / d));
    // Solve columns * step = -now, three by three, by Cramer's rule.
    const m = [0, 1, 2].map((r) => [columns[0][r], columns[1][r], columns[2][r]]);
    const det = (a) => a[0][0] * (a[1][1] * a[2][2] - a[1][2] * a[2][1]) - a[0][1] * (a[1][0] * a[2][2] - a[1][2] * a[2][0]) + a[0][2] * (a[1][0] * a[2][1] - a[1][1] * a[2][0]);
    const whole = det(m);
    for (let i = 0; i < 3; i++) neck[i] += det(m.map((row, r) => row.map((v, c) => (c === i ? -now[r] : v)))) / whole;
  }
  throw new Error('the neck did not bring the head back within 50 rounds');
}

/** The neck's three tracks: at each place where a key of the pelvis or the trunk stands, the angles that hold the head as at rest. */
export function neckTracksOf(joints, pelvisTracks, trunkTracks) {
  const places = [...new Set([...pelvisTracks, ...trunkTracks].flatMap((track) => track.keys.map((k) => k.at)))].sort((a, b) => a - b);
  const at = (track, place) => curveAt(track.keys, place);
  const solved = places.map((place) => {
    const trunk = Object.fromEntries(trunkTracks.map((track) => [track.axis, at(track, place)]));
    const pelvis = { tilt: 0, list: 0, rotation: 0 };
    for (const track of pelvisTracks) pelvis[track.axis] = at(track, place);
    return { place, ...neckHolding(joints, trunk, pelvis) };
  });
  const axes = ['flexion', 'lateral flexion', 'rotation'];
  return axes.map((axis, i) => ({
    joint: 'neck',
    axis,
    keys: solved.map(({ place, neck }) => ({ at: place, degrees: Math.sign(neck[i]) * round1(Math.abs(neck[i])) || 0, source: `builder: the neck holds the head as it stands at rest, level and looking ahead in the room: ${neck[i].toFixed(2)} degrees at ${place} per cent of the stride undo the pelvis's lean and the trunk's bend, side bend and turn there, worked out with the app's own column and pelvis; no measure, as the study has no column for the neck` })),
  }));
}

/** A track as the file holds it: the keys one to a line. Walking's tool lays its file out the same way. */
export function textOf(tracks) {
  const lines = tracks.map((track) => {
    const head = Object.entries(track).filter(([name]) => name !== 'keys').map(([name, value]) => `      ${JSON.stringify(name)}: ${JSON.stringify(value)},`);
    const keys = track.keys.map((k) => `        { "at": ${k.at}, "degrees": ${k.degrees}, "source": ${JSON.stringify(k.source)} }`);
    return ['    {', ...head, '      "keys": [', keys.join(',\n'), '      ]', '    }'].join('\n');
  });
  return `  "tracks": [\n${lines.join(',\n')}\n  ],`;
}

/** Whether the tool writes this track: a joint and axis that its own tracks have. */
export function isOwn(track, own) {
  return own.some((mine) => mine.joint === track.joint && mine.axis === track.axis);
}

/** The file's list of tracks with the tool's own in front, in its order, and every other track of the file after them, as it stands. */
export function mergedTracks(own, there) {
  return [...own, ...there.filter((track) => !isOwn(track, own))];
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const legs = JSON.parse(readFileSync(LEGS, 'utf8'));
  const arms = JSON.parse(readFileSync(ARMS, 'utf8'));
  const trunk = JSON.parse(readFileSync(TRUNK, 'utf8'));
  const joints = JSON.parse(readFileSync(JOINTS, 'utf8'));
  const pelvisTracks = pelvisTracksOf(trunk);
  const trunkTracks = trunkTracksOf(trunk);
  const tracks = [...tracksOf(legs, trunk), ...armTracksOf(arms), ...pelvisTracks, ...trunkTracks, ...neckTracksOf(joints, pelvisTracks, trunkTracks)];
  const means = { ...legValues(legs, trunk) };
  for (const [joint, axis] of ARM) means[`${joint} ${axis}`] = armValues(arms, joint, axis);
  for (const [axis, values] of Object.entries(pelvisValues(trunk))) means[`pelvis ${axis}`] = values;
  for (const [axis, values] of Object.entries(trunkValues(trunk))) means[`trunk ${axis}`] = values;
  for (const track of tracks) {
    const values = means[`${track.joint} ${track.axis}`];
    const fit = values ? worst(values, track.keys.map((k) => k.at)) : null;
    console.log(`${track.joint} ${track.axis}: ${track.keys.length} keys at ${track.keys.map((k) => k.at).join(' ')}${fit ? `; the curve lies within ${fit.most.toFixed(2)} degrees of the mean, worst at ${fit.where} per cent` : `; from ${Math.min(...track.keys.map((k) => k.degrees))} to ${Math.max(...track.keys.map((k) => k.degrees))} degrees`}`);
    if (track.beyond) console.log(`  beyond its limit, ${track.beyond.direction}, by ${track.beyond.degrees} degrees`);
  }
  const marks = /  "tracks": \[\n(?:[\s\S]*?\n)?  \],/;
  const file = readFileSync(FILE, 'utf8').replace(/\r\n/g, '\n');
  const merged = mergedTracks(tracks, JSON.parse(file).tracks);
  const kept = merged.length - tracks.length;
  if (kept > 0) console.log(`kept ${kept} track${kept === 1 ? '' : 's'} of the file that this tool does not write`);
  const text = textOf(merged);
  if (process.argv.includes('--write')) {
    const there = file;
    if (!marks.test(there)) throw new Error(`${FILE} has no list "tracks" to write into`);
    const next = there.replace(marks, () => text);
    // Nothing but the tracks may change: the first form of this tool once took the list of muscles with them.
    const before = JSON.parse(there);
    const after = JSON.parse(next);
    const rest = (file) => JSON.stringify({ ...file, tracks: null });
    if (rest(before) !== rest(after)) throw new Error(`the write would change more of ${FILE} than its tracks; nothing was written`);
    if (JSON.stringify(after.tracks) !== JSON.stringify(merged)) throw new Error(`the write would not leave this tool's tracks, and the file's others, in ${FILE}; nothing was written`);
    writeFileSync(FILE, next);
    console.log(`wrote the tracks into ${FILE}`);
  }
  if (process.argv.includes('--check')) {
    const there = file;
    if (marks.exec(there)?.[0] !== text || JSON.stringify(JSON.parse(there).tracks) !== JSON.stringify(merged)) { console.error(`the tracks in ${FILE} are not what this tool gives; run with --write and look at the difference`); process.exit(1); }
    console.log('the tracks in running.json are what this tool gives');
  }
}
