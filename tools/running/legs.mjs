// Works the legs of a running body out of the measured runner of Hamner and Delp (2013), the runner whose arms, pelvis
// and trunk the app already plays: subject 01 of "Muscle contributions to fore-aft and vertical body mass center
// accelerations over a range of running speeds", Journal of Biomechanics 46(4):780-787; the data at SimTK, project
// nmbl_running.
//
// The study's file is not in this repository and belongs nowhere in it. What this tool writes is a small file of
// means: the hip's three angles, the knee's and the ankle's through a stride, and the stride's events. None of the
// study's own rows.
//
//   node tools/running/legs.mjs <Subject01-latest.zip>            prints what it found
//   node tools/running/legs.mjs <Subject01-latest.zip> --write    also writes tools/running/leg-measures.json
//   node tools/running/legs.mjs <Subject01-latest.zip> --check    fails if that file is not what the data give
//
// The file is untrusted: its checksum is compared first (arms.mjs), its files are read as plain text, and nothing of
// it is unpacked to the disk or run.
//
// What is worked out, and how:
// - The angles: the study's columns of each leg (hip_flexion, hip_adduction, hip_rotation, knee_angle, ankle_angle,
//   each with _r and _l), as its model of linked bones gives them 100 times a second, at 3 and at 4 metres a second.
//   The study's own counts and signs are kept; tools/running/keys.mjs turns them into this model's.
// - Each leg's strides from one landing of its foot to its next, by the force on its plate, as arms.mjs finds them.
//   A stride longer than 1.2 seconds spans a landing that was not found, and is left out.
// - Both legs are one curve, each from its own landing: the mean of all strides of both legs at each speed, then the
//   mean of the two speeds. That is the builder's rule that makes the halves alike: the app plays the left leg half a
//   stride after the right. "right" and "left" say how each leg ran on its own, before the rule.
// - The stride's events: the foot leaves the ground at the first sample after its landing at which the plate's
//   upward force is no more than 50 newtons, the force at which arms.mjs counts a landing; the stride's time is from
//   a landing to the next of the same foot.
// - The body's rise and fall by his own force, as tools/running/measures.mjs works it out for the 39 runners: over
//   each stride of the right foot, the upward force of both plates, scaled so that its mean is the body's weight;
//   less the weight it lifts or lowers the body, twice summed over the stride's own time; the height about its mean.
//   The mean of his strides at each speed, then the mean of the two speeds.

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { between, FILE, LANDS, landings, readArchive, readMotion, SPEEDS } from './arms.mjs';
import { LONGEST, shapeOf } from './trunk.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = join(ROOT, 'tools', 'running', 'leg-measures.json');

/** The study's columns that are read, each with _r and _l, with this tool's name for each and what is positive. */
export const COLUMNS = [
  { column: 'hip_flexion', name: 'hip flexion', positive: 'the thigh forward against the pelvis' },
  { column: 'hip_adduction', name: 'hip adduction', positive: 'the thigh drawn in, toward the other leg' },
  { column: 'hip_rotation', name: 'hip rotation', positive: 'the thigh turned in about its length' },
  { column: 'knee_angle', name: 'knee angle', positive: 'the knee stretched past straight; below zero, bent' },
  { column: 'ankle_angle', name: 'ankle angle', positive: 'the foot drawn up' },
];

const round2 = (v) => Math.round(v * 100) / 100 + 0;
const round3 = (v) => Math.round(v * 1000) / 1000 + 0;
const mean = (values) => values.reduce((a, b) => a + b, 0) / values.length;
const meanCurve = (curves) => Array.from({ length: 100 }, (_, at) => mean(curves.map((c) => c[at])));

/** One leg's stances at one speed: the landing, the leaving and the next landing, in seconds. */
export function stancesOf(forces, side) {
  const [time, force] = readMotion(forces, [0, side === 'r' ? 2 : 8]);
  const lands = landings(time, force);
  return lands.slice(0, -1).map((start, k) => {
    let i = time.findIndex((t) => t >= start);
    while (i < time.length && force[i] > LANDS) i++;
    return { start, off: time[i], end: lands[k + 1] };
  }).filter(({ start, end }) => end - start <= LONGEST);
}

const GRAVITY = 9.81;

/** One speed: the height of the body's centre through a stride of the right foot by the force alone, in metres about its mean. */
export function riseAt(forces) {
  const [time, right, left] = readMotion(forces, [0, 2, 8]);
  const curves = stancesOf(forces, 'r').filter(({ start, end }) => start >= time[0] && end <= time[time.length - 1]).map(({ start, end }) => {
    const force = Array.from({ length: 100 }, (_, at) => {
      const x = start + ((end - start) * at) / 100;
      return between(time, right, x) + between(time, left, x);
    });
    const step = (end - start) / 100;
    const weight = mean(force);
    const pull = force.map((f) => (f * GRAVITY) / weight - GRAVITY);
    const speed = [0];
    for (let i = 1; i < 100; i++) speed.push(speed[i - 1] + ((pull[i - 1] + pull[i]) / 2) * step);
    const m = mean(speed);
    const height = [0];
    for (let i = 1; i < 100; i++) height.push(height[i - 1] + ((speed[i - 1] - m + speed[i] - m) / 2) * step);
    const h = mean(height);
    return height.map((v) => v - h);
  });
  return meanCurve(curves);
}

/** One speed: each leg's curves of each column at 100 places, and its events. */
export function legsAt({ motion, forces }) {
  const out = { curves: { r: COLUMNS.map(() => []), l: COLUMNS.map(() => []) }, events: { r: [], l: [] } };
  for (const side of ['r', 'l']) {
    const [time, ...values] = readMotion(motion, ['time', ...COLUMNS.map((c) => `${c.column}_${side}`)]);
    for (const { start, off, end } of stancesOf(forces, side)) {
      if (start < time[0] || end > time[time.length - 1]) continue;
      out.events[side].push({ seconds: end - start, leaves: ((off - start) / (end - start)) * 100 });
      COLUMNS.forEach((_, k) => out.curves[side][k].push(Array.from({ length: 100 }, (_, at) => between(time, values[k], start + ((end - start) * at) / 100))));
    }
  }
  out.rise = riseAt(forces);
  return out;
}

/** What the repository keeps. */
export function asFile(speeds) {
  const angles = Object.fromEntries(COLUMNS.map((c, k) => {
    const of = (sides) => meanCurve(speeds.map((s) => meanCurve(sides.flatMap((side) => s.curves[side][k]))));
    const both = of(['r', 'l']);
    return [c.name, { positive: c.positive, right: shapeOf(of(['r'])), left: shapeOf(of(['l'])), shape: shapeOf(both), mean: both.map(round2) }];
  }));
  const events = Object.fromEntries(SPEEDS.map((v, i) => {
    const all = [...speeds[i].events.r, ...speeds[i].events.l];
    const leaves = all.map((e) => e.leaves);
    return [`${v} m/s`, {
      strides: { right: speeds[i].events.r.length, left: speeds[i].events.l.length },
      seconds: round3(mean(all.map((e) => e.seconds))),
      leaves: { mean: round2(mean(leaves)), least: round2(Math.min(...leaves)), most: round2(Math.max(...leaves)) },
    }];
  }));
  const perSpeed = Object.values(events);
  const millimetres = meanCurve(speeds.map((s) => s.rise)).map((v) => v * 1000);
  const seconds = speeds.map((s) => mean([...s.events.r, ...s.events.l].map((e) => e.seconds)));
  return {
    about: 'Worked out by tools/running/legs.mjs: the legs of one runner, subject 01 of the study, the runner whose arms, pelvis and trunk the app already plays. "angles": the study\'s own columns for the hip, the knee and the ankle at each per cent of a stride from the landing of the foot on that leg\'s side, in the study\'s own count; both legs as one curve, the mean of all strides of both legs at each speed, then the mean of the two speeds; "right" and "left" say how each leg ran on its own. "events": the strides counted, the time of a stride, and the per cent of the stride at which the foot leaves the ground, the first sample with no more than 50 newtons on its plate. "rise": the height of the body\'s centre through a stride by his own force, as its own "says" gives it. None of the study\'s own rows is here, and none of its files is in the repository.',
    credit: 'Samuel R. Hamner and Scott L. Delp, Muscle contributions to fore-aft and vertical body mass center accelerations over a range of running speeds, Journal of Biomechanics 46(4):780-787, 2013; the data at SimTK, project nmbl_running, https://simtk.org/projects/nmbl_running, subject 01, read on 2026-12-17. Copyright (c) 2013, Stanford University, MIT licence. Changes: the means over the strides, both legs and two speeds were taken and rounded; the leaving of the foot and the rise of the body were worked out from the force.',
    runners: 1,
    file: FILE.name,
    speed: round2(mean(SPEEDS)),
    events: {
      ...events,
      mean: { seconds: round3(mean(seconds)), leaves: round2(mean(perSpeed.map((e) => e.leaves.mean))) },
    },
    rise: {
      says: 'the height of the centre of the body through a stride of the right foot in millimetres, about its mean, worked out from the upward force of both plates alone, scaled so that its mean is the weight of the body, over each stride\'s own time; the mean of his strides at each speed, then of the two speeds',
      millimetres: millimetres.map((v) => Math.round(v * 10) / 10 + 0),
      range: Math.round((Math.max(...millimetres) - Math.min(...millimetres)) * 10) / 10,
      rangeAtEachSpeed: Object.fromEntries(SPEEDS.map((v, i) => [`${v} m/s`, Math.round((Math.max(...speeds[i].rise) - Math.min(...speeds[i].rise)) * 10000) / 10])),
    },
    degrees: 'the angles as the study\'s model counts them',
    angles,
  };
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const path = process.argv.slice(2).find((a) => !a.startsWith('--'));
  if (!path) { console.error(`give the path of ${FILE.name}, fetched from https://simtk.org/frs/?group_id=603`); process.exit(1); }
  const files = readArchive(path);
  const speeds = SPEEDS.map((v) => legsAt({ motion: files[`motion ${v}`], forces: files[`forces ${v}`] }));
  const out = asFile(speeds);
  console.log(`events: ${JSON.stringify(out.events)}`);
  console.log(`rise and fall by his force: ${out.rise.range} mm, at each speed ${JSON.stringify(out.rise.rangeAtEachSpeed)}`);
  for (const [name, a] of Object.entries(out.angles)) {
    const s = (x) => `mean ${x.mean}, from ${x.least} at ${x.leastAt} to ${x.most} at ${x.mostAt}, range ${x.range}`;
    console.log(`${name}: ${s(a.shape)}\n  right: ${s(a.right)}\n  left: ${s(a.left)}`);
  }
  const text = `${JSON.stringify(out, null, 2).replace(/\[\s+([-\d.,\s]+?)\s+\]/g, (_, list) => `[${list.replace(/\s+/g, ' ')}]`)}\n`;
  if (process.argv.includes('--write')) { writeFileSync(OUT, text); console.log(`wrote ${OUT}`); }
  if (process.argv.includes('--check')) {
    if (readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n') !== text) { console.error(`${OUT} is not what the data give`); process.exit(1); }
    console.log('leg-measures.json is what the data give');
  }
}
