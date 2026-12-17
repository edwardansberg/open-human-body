// Works the pelvis and the trunk of a running body out of the measured runner of Hamner and Delp (2013), the runner
// whose arms tools/running/arms.mjs already reads: subject 01 of "Muscle contributions to fore-aft and vertical body
// mass center accelerations over a range of running speeds", Journal of Biomechanics 46(4):780-787; the data at SimTK,
// project nmbl_running.
//
// The study's file is not in this repository and belongs nowhere in it. What this tool writes is a small file of
// means: the pelvis's and the lumbar joint's angles through a stride, and four lines of his markers from standing to
// running. None of the study's own rows.
//
//   node tools/running/trunk.mjs <Subject01-latest.zip>            prints what it found
//   node tools/running/trunk.mjs <Subject01-latest.zip> --write    also writes tools/running/trunk-measures.json
//   node tools/running/trunk.mjs <Subject01-latest.zip> --check    fails if that file is not what the data give
//
// The file is untrusted: its checksum is compared first (arms.mjs), its files are read as plain text, and nothing of
// it is unpacked to the disk or run.
//
// What is worked out, and how:
// - The angles: the study's columns of the pelvis (tilt, list, rotation) and of the lumbar joint (extension, bending,
//   rotation), as its model of linked bones gives them 100 times a second, at 3 and at 4 metres a second.
// - Strides from one landing of a foot to its next, by the force on its plate, as arms.mjs finds them. A stride longer
//   than 1.2 seconds spans a landing that was not found, and is left out.
// - Each foot's strides are one curve: the left foot's at k per cent is the right foot's at k + 50, with the same
//   sign. The mean of both feet's strides at each speed, then the mean of the two speeds: "before symmetry".
// - Then the builder's rule: the second half of the stride is the first half mirrored. A column that turns the body
//   to a side (list, rotation, bending, the lumbar rotation) changes its sign with the side: (f(k) - f(k + 50)) / 2.
//   The others keep it: (f(k) + f(k + 50)) / 2. So the left side does what the right does, half a stride later.
// - The markers: the line from the back points of the hip bones to their front points (the pelvis), the line from
//   the base of the neck (C7) to the top of the breastbone (the thorax), and the line from the middle of the back
//   points to C7; their slope forward in standing, at rest, and in running, the mean over the strides of the right
//   foot. The forward direction is the one the pelvis faces, the mean over the trial.

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { between, FILE, landings, readArchive, readMotion, SPEEDS } from './arms.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = join(ROOT, 'tools', 'running', 'trunk-measures.json');

/** The study's columns that are read, with this tool's name for each and whether it turns the body to a side. */
export const COLUMNS = [
  { column: 'pelvis_tilt', name: 'pelvis tilt', sided: false, positive: 'the front of the pelvis up' },
  { column: 'pelvis_list', name: 'pelvis list', sided: true, positive: 'the right side of the pelvis down' },
  { column: 'pelvis_rotation', name: 'pelvis rotation', sided: true, positive: 'the right side of the pelvis forward' },
  { column: 'lumbar_extension', name: 'lumbar extension', sided: false, positive: 'the trunk bent back against the pelvis' },
  { column: 'lumbar_bending', name: 'lumbar bending', sided: true, positive: 'the trunk bent to the right against the pelvis' },
  { column: 'lumbar_rotation', name: 'lumbar rotation', sided: true, positive: 'the trunk turned to the left against the pelvis: the right shoulder forward' },
];
/** A stride longer than this, in seconds, spans a landing that was not found. */
export const LONGEST = 1.2;

const round2 = (v) => Math.round(v * 100) / 100 + 0;
const mean = (values) => values.reduce((a, b) => a + b, 0) / values.length;

/** The landings of one foot: the second column after the time is the right foot's upward force, the eighth the left's. */
function landingsOf(forces, side) {
  const [time, force] = readMotion(forces, [0, side === 'r' ? 2 : 8]);
  return landings(time, force);
}

/** The strides between landings, as [start, end] in seconds, without the too long. */
function stridesOf(lands) {
  return lands.slice(1).map((end, i) => [lands[i], end]).filter(([start, end]) => end - start <= LONGEST);
}

/** One speed: for each column, the mean curve over both feet's strides at 100 places, the left foot's moved by half a stride. */
export function anglesAt({ motion, forces }) {
  const [time, ...values] = readMotion(motion, ['time', ...COLUMNS.map((c) => c.column)]);
  const curves = COLUMNS.map(() => []);
  const counted = {};
  for (const side of ['r', 'l']) {
    const strides = stridesOf(landingsOf(forces, side));
    counted[side] = strides.length;
    for (const [start, end] of strides) {
      COLUMNS.forEach((_, k) => {
        const curve = Array.from({ length: 100 }, (_, at) => between(time, values[k], start + ((end - start) * at) / 100));
        // A stride of the left foot at k per cent is the right foot's stride at k + 50.
        curves[k].push(side === 'r' ? curve : Array.from({ length: 100 }, (_, at) => curve[(at + 50) % 100]));
      });
    }
  }
  return { strides: counted, mean: curves.map((list) => Array.from({ length: 100 }, (_, at) => mean(list.map((c) => c[at])))) };
}

/** The builder's rule: the second half of the stride as the first half mirrored. */
export function symmetric(curve, sided) {
  return curve.map((v, at) => (sided ? (v - curve[(at + 50) % 100]) / 2 : (v + curve[(at + 50) % 100]) / 2));
}

/** How a curve runs: its mean, its least and most and where, its range. */
export function shapeOf(curve) {
  const least = Math.min(...curve);
  const most = Math.max(...curve);
  return { mean: round2(mean(curve)), least: round2(least), leastAt: curve.indexOf(least), most: round2(most), mostAt: curve.indexOf(most), range: round2(most - least) };
}

// ---- the markers

/** A marker table: for each row the time and each marker's place, where the row has it. */
export function readMarkers(text) {
  const lines = text.split(/\r?\n/);
  const names = lines[3].split('\t').slice(2).map((n) => n.trim()).filter((n) => n !== '');
  const rows = [];
  for (const line of lines.slice(5)) {
    const cells = line.split('\t');
    if (cells.length < 3 || cells[0].trim() === '') continue;
    const at = {};
    names.forEach((name, i) => {
      const p = [2, 3, 4].map((k) => cells[k + 3 * i]);
      if (p.every((c) => c !== undefined && c.trim() !== '')) {
        const n = p.map(Number);
        if (n.every(Number.isFinite)) at[name] = n;
      }
    });
    rows.push({ time: Number(cells[1]), at });
  }
  return rows;
}

const UP = [0, 1, 0];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const middle = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
const unit = (a) => a.map((v) => v / Math.hypot(...a));
const DEG = 180 / Math.PI;
const HEADING = ['LASI', 'RASI', 'LPSI', 'RPSI', 'LACR', 'RACR', 'C7', 'CLAV'];
const LINES = ['LASI', 'RASI', 'LPSI', 'RPSI', 'C7', 'CLAV'];

/** The way the pelvis faces, level, over a whole trial: the mean of each row's. The study's axes run forward, up and right. */
function headingOf(rows) {
  const ways = rows.filter((r) => HEADING.every((n) => r.at[n])).map((r) => {
    const right = unit(minus(r.at.RASI, r.at.LASI));
    const level = unit([right[0], 0, right[2]]);
    return [level[2], 0, -level[0]];
  });
  return unit([0, 1, 2].map((k) => mean(ways.map((w) => w[k]))));
}

/** The three lines of one row, in degrees: positive where the line's front end lies lower, or where C7 lies ahead. */
function linesOf(at, forward) {
  const slope = (d) => Math.atan2(-dot(d, UP), dot(d, forward)) * DEG;
  const back = middle(at.RPSI, at.LPSI);
  const toNeck = minus(at.C7, back);
  const pelvis = slope(minus(middle(at.RASI, at.LASI), back));
  const thorax = slope(minus(at.CLAV, at.C7));
  return { pelvis, thorax, thoraxOnPelvis: thorax - pelvis, backToNeck: Math.atan2(dot(toNeck, forward), dot(toNeck, UP)) * DEG };
}

/** The lines in standing, the mean over the trial. */
export function standing(text) {
  const rows = readMarkers(text);
  const forward = headingOf(rows);
  const found = rows.filter((r) => LINES.every((n) => r.at[n])).map((r) => linesOf(r.at, forward));
  return Object.fromEntries(Object.keys(found[0]).map((k) => [k, mean(found.map((f) => f[k]))]));
}

/** The lines in running at one speed: at 100 places of each stride of the right foot, the first row at or after the place. */
export function running({ markers, forces }) {
  const rows = readMarkers(markers).filter((r) => LINES.every((n) => r.at[n]));
  const forward = headingOf(readMarkers(markers));
  const times = rows.map((r) => r.time);
  const found = [];
  for (const [start, end] of stridesOf(landingsOf(forces, 'r'))) {
    for (let at = 0; at < 100; at++) {
      const t = start + ((end - start) * at) / 100;
      let i = times.findIndex((x) => x >= t);
      if (i < 0) i = rows.length - 1;
      found.push(linesOf(rows[i].at, forward));
    }
  }
  return Object.fromEntries(Object.keys(found[0]).map((k) => [k, mean(found.map((f) => f[k]))]));
}

// ---- the file

/** What the repository keeps. */
export function asFile({ speeds, still, ran }) {
  const both = COLUMNS.map((_, k) => Array.from({ length: 100 }, (_, at) => mean(speeds.map((s) => s.mean[k][at]))));
  const angles = Object.fromEntries(COLUMNS.map((c, k) => {
    const made = symmetric(both[k], c.sided);
    return [c.name, { positive: c.positive, beforeSymmetry: shapeOf(both[k]), shape: shapeOf(made), mean: made.map(round2) }];
  }));
  const lines = Object.fromEntries(Object.keys(still).map((k) => [k, { standing: round2(still[k]), running: ran.map((r) => round2(r[k])), change: round2(mean(ran.map((r) => r[k])) - still[k]) }]));
  return {
    about: 'Worked out by tools/running/trunk.mjs: the pelvis and the trunk of one runner, subject 01 of the study, the runner whose arms the app already plays. "angles": the study\'s own columns for the pelvis and the lumbar joint at each per cent of a stride from the landing of the right foot, the mean of both feet\'s strides at 3 and at 4 metres a second, each speed counted alike; then made symmetric by the builder\'s rule, the second half of the stride the first half mirrored, with "beforeSymmetry" saying how the curve ran before it. "lines": from his markers, the slope of three lines in degrees, standing at rest and running at 3 and 4 m/s, and the change from standing to running, the mean of the two speeds. None of the study\'s own rows is here, and none of its files is in the repository.',
    credit: 'Samuel R. Hamner and Scott L. Delp, Muscle contributions to fore-aft and vertical body mass center accelerations over a range of running speeds, Journal of Biomechanics 46(4):780-787, 2013; the data at SimTK, project nmbl_running, https://simtk.org/projects/nmbl_running, subject 01, read on 2026-12-17. Copyright (c) 2013, Stanford University, MIT licence. Changes: the means over the strides, both feet and two speeds were taken, made symmetric and rounded; four lines were worked out from the markers.',
    runners: 1,
    file: FILE.name,
    strides: Object.fromEntries(SPEEDS.map((v, i) => [`${v} m/s`, speeds[i].strides])),
    degrees: 'the angles as the study\'s model counts them; the lines from level or upright',
    lines: {
      what: {
        pelvis: 'the line from the middle of the back points of the hip bones to the middle of their front points; positive: the front end lower',
        thorax: 'the line from the base of the neck (C7) to the top of the breastbone; positive: the front end lower',
        thoraxOnPelvis: 'the thorax\'s line less the pelvis\'s',
        backToNeck: 'the line from the middle of the back points of the hip bones up to C7; positive: C7 ahead of upright',
      },
      ...lines,
    },
    angles,
  };
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const path = process.argv.slice(2).find((a) => !a.startsWith('--'));
  if (!path) { console.error(`give the path of ${FILE.name}, fetched from https://simtk.org/frs/?group_id=603`); process.exit(1); }
  const more = { standing: 'subject01/ExportedData/Static_FJC.trc' };
  for (const v of SPEEDS) more[`markers ${v}`] = `subject01/ExportedData/Run_${v}00 02.trc`;
  const files = readArchive(path, more);
  const speeds = SPEEDS.map((v) => anglesAt({ motion: files[`motion ${v}`], forces: files[`forces ${v}`] }));
  const still = standing(files.standing);
  const ran = SPEEDS.map((v) => running({ markers: files[`markers ${v}`], forces: files[`forces ${v}`] }));
  const out = asFile({ speeds, still, ran });
  console.log(`strides: ${JSON.stringify(out.strides)}`);
  for (const [name, a] of Object.entries(out.angles)) {
    const s = (x) => `mean ${x.mean}, from ${x.least} at ${x.leastAt} to ${x.most} at ${x.mostAt}, range ${x.range}`;
    console.log(`${name}: ${s(a.shape)}\n  before symmetry: ${s(a.beforeSymmetry)}`);
  }
  for (const [name, l] of Object.entries(out.lines)) if (name !== 'what') console.log(`${name}: standing ${l.standing}, running ${l.running.join(' and ')}, change ${l.change}`);
  const text = `${JSON.stringify(out, null, 2).replace(/\[\s+([-\d.,\s]+?)\s+\]/g, (_, list) => `[${list.replace(/\s+/g, ' ')}]`)}\n`;
  if (process.argv.includes('--write')) { writeFileSync(OUT, text); console.log(`wrote ${OUT}`); }
  if (process.argv.includes('--check')) {
    if (readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n') !== text) { console.error(`${OUT} is not what the data give`); process.exit(1); }
    console.log('trunk-measures.json is what the data give');
  }
}
