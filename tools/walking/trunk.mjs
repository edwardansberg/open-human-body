// Writes walking's trunk and neck tracks into src/content/animations/walking.json (goal 12):
// - the trunk's turn against the still pelvis, 3 degrees each way, Prins 2016's 6.0 from one side to the other at
//   1.06 m/s; the right shoulder forward at 42 per cent and the left at 97, where Ceccato 2009's turn reverses (its 63
//   and 18 per cent less its heel's contact at 21.2, the builder's shift, as goal 10 placed them);
// - the trunk's rock forward and back, 1.5 degrees each way on Ceccato's thorax line, from the third thoracic vertebra
//   to the breastbone, about the model's upright rest: most forward at 97 and 46, least at 24 and 73 (its 18, 67, 45 and
//   94 less 21.2). On this model a degree of the trunk's bend turns that line by THORAX_PER_DEGREE, measured by the
//   builder on the drawn bones; the file's angle is 1.5 divided by it;
// - the neck's turn, which holds the head looking ahead against the trunk's turn: at each place where a key of the
//   trunk stands, the neck's turn that brings the head's heading back to rest, by the app's own column (through
//   tools/running/keys.mjs, `headTurn`). The head rocks with the trunk, as the plan leaves it. The builder's rule.
//
//   node tools/walking/trunk.mjs            prints the keys
//   node tools/walking/trunk.mjs --write    writes them into walking.json; the rest of the file is by hand
//   node tools/walking/trunk.mjs --check    fails if walking.json's tracks are not what this tool gives

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { curveAt, headTurn, textOf } from '../running/keys.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const FILE = join(ROOT, 'src', 'content', 'animations', 'walking.json');
const JOINTS = join(ROOT, 'public', 'data', 'joints.json');

/** The turn of Ceccato's thorax line, T3's back point to the top of the breastbone, for each degree of the trunk's bend: measured on the drawn bones at 1.5, 3 and -3 degrees, 2026-12-18. */
export const THORAX_PER_DEGREE = 0.945;
/** Prins 2016, Table 2: the thorax against the pelvis turns through 6.0 degrees; half of it each way. */
export const TURN = 3;
/** Ceccato 2009: the thorax rocks through 3 degrees; half of it each way. */
export const ROCK = 1.5;

const round1 = (v) => Math.sign(v) * Math.round(Math.abs(v) * 10) / 10;

/** The trunk's two tracks: the turn and the rock. */
export function trunkTracks() {
  const rock = round1(ROCK / THORAX_PER_DEGREE);
  const turnSource = (side, at, paper) => `prins: Table 2, the thorax against the pelvis turns through 6.0 degrees at 1.06 metres a second, half of it each way; ceccato: Results, Description of Trunk Kinematics, Horizontal plane, the upper trunk turns toward the swinging leg, and Angle Analysis, its turn reverses at ${paper} per cent of the paper's cycle; ${at} here, the paper's less its heel's contact at 21.2, the builder's shift; the ${side} shoulder forward`;
  const rockSource = (how, at, paper) => `ceccato: Results, Angle Analysis, Sagittal plane, the thorax rocks through 3 degrees and leans ${how} at ${paper} per cent of the paper's cycle, ${at} here by the builder's shift of 21.2; about the upright rest, as perry: Functional Elements, has walking upright; ${rock} degrees of the trunk's bend turn the thorax's line by 1.5, by the builder's measure on this model`;
  return [
    {
      joint: 'trunk',
      axis: 'flexion',
      keys: [
        { at: 24, degrees: -rock, source: rockSource('least', 24, 45) },
        { at: 46, degrees: rock, source: rockSource('most', 46, 67) },
        { at: 73, degrees: -rock, source: rockSource('least', 73, 94) },
        { at: 97, degrees: rock, source: rockSource('most', 97, 18) },
      ],
    },
    {
      joint: 'trunk',
      axis: 'rotation',
      keys: [
        { at: 42, degrees: TURN, source: turnSource('right', 42, 63) },
        { at: 97, degrees: -TURN, source: turnSource('left', 97, 18) },
      ],
    },
  ];
}

/** The head's heading in the room, degrees to the left, for a pose of the spine. */
export function heading(joints, pose) {
  const m = headTurn(joints, pose, { tilt: 0, list: 0, rotation: 0 });
  return (Math.atan2(m[2], m[8]) * 180) / Math.PI;
}

/** The neck's turn at each place where a key of the trunk stands, so that the head looks ahead. */
export function neckTrack(joints, trunk) {
  const places = [...new Set(trunk.flatMap((t) => t.keys.map((k) => k.at)))].sort((a, b) => a - b);
  const keys = places.map((at) => {
    const pose = { trunk: Object.fromEntries(trunk.map((t) => [t.axis, curveAt(t.keys, at)])), neck: { rotation: 0 } };
    for (let round = 0; round < 30 && Math.abs(heading(joints, pose)) > 0.001; round++) {
      const now = heading(joints, pose);
      const d = 0.01;
      const slope = (heading(joints, { ...pose, neck: { rotation: pose.neck.rotation + d } }) - now) / d;
      pose.neck.rotation -= now / slope;
    }
    const value = pose.neck.rotation;
    return { at, degrees: round1(value) || 0, source: `builder: the neck holds the head looking ahead against the trunk's turn: ${value.toFixed(2)} degrees at ${at} per cent of the stride bring the head's heading back to rest, worked out with the app's own column; the head rocks with the trunk; no measure` };
  });
  return { joint: 'neck', axis: 'rotation', keys };
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const joints = JSON.parse(readFileSync(JOINTS, 'utf8'));
  const trunk = trunkTracks();
  const own = [...trunk, neckTrack(joints, trunk)];
  for (const t of own) console.log(`${t.joint} ${t.axis}: ${t.keys.map((k) => `${k.at} ${k.degrees}`).join(', ')}`);
  const file = readFileSync(FILE, 'utf8').replace(/\r\n/g, '\n');
  const there = JSON.parse(file).tracks;
  // The tool's tracks go after the file's own, which stay where they stand.
  const merged = [...there.filter((t) => !own.some((o) => o.joint === t.joint && o.axis === t.axis)), ...own];
  const marks = /  "tracks": \[\n(?:[\s\S]*?\n)?  \],/;
  const text = textOf(merged);
  if (process.argv.includes('--write')) {
    if (!marks.test(file)) throw new Error(`${FILE} has no list "tracks" to write into`);
    const next = file.replace(marks, () => text);
    const rest = (f) => JSON.stringify({ ...JSON.parse(f), tracks: null });
    if (rest(file) !== rest(next)) throw new Error(`the write would change more of ${FILE} than its tracks; nothing was written`);
    if (JSON.stringify(JSON.parse(next).tracks) !== JSON.stringify(merged)) throw new Error('the write would not leave the tracks as meant; nothing was written');
    writeFileSync(FILE, next);
    console.log(`wrote the tracks into ${FILE}`);
  }
  if (process.argv.includes('--check')) {
    if (marks.exec(file)?.[0] !== text) { console.error(`the tracks in ${FILE} are not what this tool gives; run with --write and look at the difference`); process.exit(1); }
    console.log('the tracks in walking.json are what this tool gives');
  }
}
