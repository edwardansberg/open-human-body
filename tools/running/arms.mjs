// Works the angles of a running arm out of the measured runner of Hamner and Delp (2013), for this model:
// "Muscle contributions to fore-aft and vertical body mass center accelerations over a range of running speeds",
// Journal of Biomechanics 46(4):780-787; the data at SimTK, project nmbl_running, the file of subject 01.
//
// The study's file is not in this repository and belongs nowhere in it. A person fetches it from SimTK, which asks
// for an account, and gives this tool its path. What this tool writes is the arm's angles and nothing else of the data.
//
//   node tools/running/arms.mjs <Subject01-latest.zip>            prints what it found
//   node tools/running/arms.mjs <Subject01-latest.zip> --write    also writes tools/running/arm-measures.json
//   node tools/running/arms.mjs <Subject01-latest.zip> --check    fails if that file is not what the data give
//
// The file is untrusted: its checksum is compared first, five of its files are read as plain text, and nothing of it
// is unpacked to the disk or run.
//
// What is worked out, and how:
// - The study followed markers on the trunk and the arms with cameras and gives, 100 times a second, the angles of a
//   body of linked bones. The arm hangs straight with the palm forward at zero; the shoulder counts against the trunk.
// - A stride goes from one landing of a foot to its next: the force on that foot's plate passes LANDS newtons.
//   Each arm counts in the strides of the foot on its own side, as the app plays it.
// - For every per cent of a stride the directions of the study's bones are worked out: from the shoulder to the middle
//   of the elbow, from there to the middle of the wrist, and across the wrist from the ulna's side to the radius's.
//   Then the turns of this model's joints that give the same directions, from where the model stands at rest. So the
//   model's rest is counted in full: the upper arm that stands out, the bent elbow, the palm that faces forward.
// - The means over the strides, for each arm and speed, and the plain mean of those four.

import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { strFromU8, unzipSync } from 'fflate';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = join(ROOT, 'tools', 'running', 'arm-measures.json');

export const FILE = { name: 'Subject01-latest.zip', bytes: 207415296, sha256: '80b5a3468ed218b0d90e9a41dccae7e00b2b45b8fcdd0989497f94ea7dfcdaa0' };
export const SPEEDS = [3, 4];
/** Newtons on a foot's plate from which it counts as landed, and the force that a real step reaches within a twelfth of a second. */
export const LANDS = 50;
const STEP = 400;
/** The arm's angles in the order in which they are kept: this model's joint and axis. */
export const ANGLES = [['shoulder', 'flexion'], ['shoulder', 'abduction'], ['shoulder', 'medial rotation'], ['elbow', 'flexion'], ['forearm', 'pronation']];
export const nameOf = (angle) => `${angle[0]} ${angle[1]}`;

// ---- vectors and turns

const DEG = Math.PI / 180;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const plus = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const times = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const unit = (a) => times(a, 1 / Math.hypot(...a));
const middle = (a, b) => times(plus(a, b), 0.5);
/** A direction turned about an axis of length one, by radians. */
export function turned(v, axis, angle) {
  const c = Math.cos(angle);
  return plus(plus(times(v, c), times(cross(axis, v), Math.sin(angle))), times(axis, dot(axis, v) * (1 - c)));
}
/** What is left of a direction at a right angle to an axis, with length one. */
const beside = (v, axis) => unit(minus(v, times(axis, dot(v, axis))));
/** The turn about an axis that brings one direction over another, as seen along the axis, in radians. */
export function turnBetween(from, to, axis) {
  const a = beside(from, axis);
  const b = beside(to, axis);
  return Math.atan2(dot(axis, cross(a, b)), dot(a, b));
}

/**
 * The turns `second`, then `first`, about two fixed axes that bring the direction `from` to `to`: of the two answers
 * the smaller. Null where no two such turns do it.
 */
export function twoTurns(from, to, first, second) {
  const k = dot(first, second);
  const a = (k * dot(second, from) - dot(first, to)) / (k * k - 1);
  const b = (k * dot(first, to) - dot(second, from)) / (k * k - 1);
  const across = cross(first, second);
  const left = (1 - a * a - b * b - 2 * a * b * k) / dot(across, across);
  if (left < -1e-9) return null;
  const g = Math.sqrt(Math.max(0, left));
  const answers = [g, -g].map((s) => {
    const between = plus(plus(times(first, a), times(second, b)), times(across, s));
    return { second: turnBetween(from, between, second), first: turnBetween(between, to, first) };
  });
  const size = (t) => Math.abs(t.first) + Math.abs(t.second);
  return size(answers[0]) <= size(answers[1]) ? answers[0] : answers[1];
}

// ---- the study's files

/** A motion table of the study: names after the line "endheader", then rows of numbers. Only the asked columns are kept. */
export function readMotion(text, wanted) {
  const lines = text.split(/\r?\n/);
  let at = lines.findIndex((line) => line.trim() === 'endheader') + 1;
  if (at === 0) throw new Error('no line "endheader": not a motion table');
  while (lines[at].trim() === '') at++;
  const names = lines[at].split('\t').map((name) => name.trim());
  const places = wanted.map((column) => (typeof column === 'number' ? column : names.indexOf(column)));
  if (places.includes(-1)) throw new Error(`no column "${wanted[places.indexOf(-1)]}"`);
  const rows = lines.slice(at + 1).filter((line) => line.trim() !== '').map((line) => {
    const cells = line.trim().split(/\s+/);
    return places.map((place) => Number(cells[place]));
  });
  if (rows.some((row) => row.some((v) => !Number.isFinite(v)))) throw new Error('a cell that is no number');
  return places.map((_, i) => rows.map((row) => row[i]));
}

/** The moments at which a foot lands, from the upward force on its plate. */
export function landings(time, force) {
  const found = [];
  for (let i = 1; i < force.length; i++) {
    if (force[i] > LANDS && force[i - 1] <= LANDS && Math.max(...force.slice(i, i + 80)) > STEP) found.push(time[i]);
  }
  return found;
}

const numbers = (text) => text.trim().split(/\s+/).map(Number);
/** One element of the model's file by its tag and name, as text. The file is read by its plain form; nothing of it is run. */
function element(text, tag, name) {
  const start = text.indexOf(`<${tag} name="${name}">`);
  if (start < 0) throw new Error(`the study's model has no ${tag} "${name}"`);
  return text.slice(start, text.indexOf(`</${tag}>`, start));
}
const inside = (text, tag) => {
  const found = new RegExp(`<${tag}>([^<]*)</${tag}>`).exec(text);
  if (!found) throw new Error(`no ${tag}`);
  return found[1];
};

/** The arm of the study's scaled model: where each joint sits on the bone above it, its axes in their order, and the markers. */
export function readArm(text, side) {
  const joint = (name) => {
    const own = element(text, 'CustomJoint', `${name}_${side}`);
    const axes = own.split('<TransformAxis name=').slice(1).filter((a) => inside(a, 'is_rotation').trim() === 'true')
      .map((a) => ({ angle: inside(a, 'coordinate').trim(), axis: unit(numbers(inside(a, 'axis'))) }));
    return { at: numbers(inside(own, 'location_in_parent')), axes };
  };
  const S = side.toUpperCase();
  const marker = (name) => numbers(inside(element(text, 'Marker', S + name), 'location'));
  return {
    joints: ['acromial', 'elbow', 'radioulnar'].map(joint),
    elbow: middle(marker('LEL'), marker('MEL')),
    radius: marker('FAradius'),
    ulna: marker('FAulna'),
  };
}

/** The study's axes run forward, up and to the right; this model's to the left, up and forward. */
const toOurs = ([forward, up, right]) => [-right, up, forward];

const angleOf = (angles, name) => {
  if (!Number.isFinite(angles[name])) throw new Error(`no angle "${name}"`);
  return angles[name];
};

/** The directions of the study's arm at its angles, in this model's axes: along the upper arm, along the forearm, across the wrist. */
export function directions(arm, angles) {
  // From the last bone back to the trunk: each joint's turns, the last named first, then the step to the bone above.
  const up = (point, from) => {
    let p = point;
    for (let j = from; j >= 0; j--) {
      const { at, axes } = arm.joints[j];
      for (const { angle, axis } of [...axes].reverse()) p = turned(p, axis, angleOf(angles, angle) * DEG);
      if (j > 0) p = plus(p, at);
    }
    return toOurs(p);
  };
  const elbow = up(arm.elbow, 0);
  const radius = up(arm.radius, 2);
  const ulna = up(arm.ulna, 2);
  const forearm = unit(minus(middle(radius, ulna), elbow));
  return { upper: unit(elbow), forearm, across: beside(minus(radius, ulna), forearm) };
}

// ---- this model

/** This model's arm at rest: its joints as public/data/joints.json has them, and the middles of the lower ends of radius and ulna. */
export function armAtRest(joints, ends, side) {
  const joint = (name) => joints.find((j) => j.id === `${side}-${name}`);
  const shoulder = joint('shoulder');
  const elbow = joint('elbow');
  const forearm = joint('forearm');
  return {
    flexion: shoulder.axes.flexion,
    abduction: shoulder.axes.abduction,
    rotation: shoulder.axes['medial rotation'],
    bend: elbow.axes.flexion,
    turn: forearm.axes.pronation,
    upper: unit(minus(elbow.point, shoulder.point)),
    elbow: elbow.point,
    pivot: forearm.point,
    radius: ends[`${side} radius`],
    ulna: ends[`${side} ulna`],
    /** A file counts the elbow from a straight arm: src/model/stride.ts, fromRest. */
    bent: Math.round(elbow.bentAtRest?.flexion ?? 0),
  };
}

/** The directions of this model's arm at the turns of its joints, in degrees from rest, made in the order of src/model/movement.ts. */
export function drawnDirections(rest, turns) {
  const [flexion, abduction, rotation, bend, turn] = turns;
  const low = [rest.radius, rest.ulna].map((p) => minus(plus(rest.pivot, turned(minus(p, rest.pivot), rest.turn, turn * DEG)), rest.elbow));
  const all = (v, withBend) => turned(turned(turned(withBend ? turned(v, rest.bend, bend * DEG) : v, rest.rotation, rotation * DEG), rest.abduction, abduction * DEG), rest.flexion, flexion * DEG);
  const forearm = unit(all(middle(low[0], low[1]), true));
  return { upper: unit(all(rest.upper, false)), forearm, across: beside(all(minus(low[0], low[1]), true), forearm) };
}

/** The bends of the elbow, in radians, at which the forearm makes the asked angle with the upper arm: the one nearest to `near`. */
function bendFor(rest, low, cosine, near) {
  // dot(upper, turned(low, axis, e)) = p cos e + q sin e + r
  const r = dot(rest.upper, rest.bend) * dot(low, rest.bend);
  const p = dot(rest.upper, low) - r;
  const q = dot(rest.upper, cross(rest.bend, low));
  const span = Math.hypot(p, q);
  const asked = (cosine - r) / span;
  if (Math.abs(asked) > 1 + 1e-9) throw new Error('the elbow cannot be bent or stretched that far');
  const spread = Math.acos(Math.max(-1, Math.min(1, asked)));
  const at = Math.atan2(q, p);
  return [at + spread, at - spread].sort((a, b) => Math.abs(a - near) - Math.abs(b - near))[0];
}

/** The turns of this model's joints, in degrees from rest, that give the asked directions. */
export function turnsFor(rest, asked) {
  let turn = 90 * DEG;
  let bend = 90 * DEG;
  let flexion = 0;
  let abduction = 0;
  let rotation = 0;
  for (let round = 0; round < 30; round++) {
    const low = [rest.radius, rest.ulna].map((p) => minus(plus(rest.pivot, turned(minus(p, rest.pivot), rest.turn, turn)), rest.elbow));
    const along = unit(middle(low[0], low[1]));
    bend = bendFor(rest, along, dot(asked.upper, asked.forearm), bend);
    const two = twoTurns(rest.upper, asked.upper, rest.flexion, rest.abduction);
    if (!two) throw new Error('the upper arm cannot be brought there by its two turns');
    flexion = two.first;
    abduction = two.second;
    const back = (v) => turned(turned(v, rest.flexion, -flexion), rest.abduction, -abduction);
    const bentAlong = turned(along, rest.bend, bend);
    rotation = turnBetween(bentAlong, back(asked.forearm), rest.rotation);
    // What is asked across the wrist, taken back to the forearm at rest, against what the turn so far gives.
    const acrossAtRest = turned(turned(back(asked.across), rest.rotation, -rotation), rest.bend, -bend);
    // The axis of the forearm's turn runs up the right arm and down the left; the difference is seen along that axis.
    const more = turnBetween(minus(low[0], low[1]), acrossAtRest, along) * Math.sign(dot(along, rest.turn));
    turn += more;
    if (Math.abs(more) < 1e-10) {
      const turns = [flexion, abduction, rotation, bend, turn].map((v) => v / DEG);
      // The answer is put back into the arm: it must point as it was asked to, within a hundredth of a degree or so.
      const drawn = drawnDirections(rest, turns);
      for (const name of ['upper', 'forearm', 'across']) if (Math.hypot(...minus(drawn[name], asked[name])) > 2e-4) throw new Error(`the turns found do not give the ${name} direction`);
      return turns;
    }
  }
  throw new Error('the turns of the arm were not found in 30 rounds');
}

// ---- the means

export const between = (time, values, at) => {
  if (!(at >= time[0] && at <= time[time.length - 1])) throw new Error(`a stride reaches ${at} s, outside the motion table`);
  const next = time.findIndex((t) => t > at);
  const i = next < 0 ? time.length - 2 : next - 1;
  return values[i] + ((values[i + 1] - values[i]) * (at - time[i])) / (time[i + 1] - time[i]);
};
const mean = (values) => values.reduce((a, b) => a + b, 0) / values.length;
const spread = (values) => Math.sqrt(values.reduce((a, b) => a + (b - mean(values)) ** 2, 0) / (values.length - 1));
const round2 = (v) => Math.round(v * 100) / 100 + 0;

/** One arm at one speed: its strides, the mean of each angle at every whole per cent, and how far the strides lie around it. */
export function measureArm({ motion, forces, model, rest, side }) {
  const columns = ['arm_flex', 'arm_add', 'arm_rot', 'elbow_flex', 'pro_sup'].map((name) => `${name}_${side}`);
  const [time, ...angles] = readMotion(motion, ['time', ...columns]);
  // The table of forces names the columns of both plates alike: the second column after the time is the right foot's upward force, the eighth the left's.
  const [forceTime, force] = readMotion(forces, [0, side === 'r' ? 2 : 8]);
  const arm = readArm(model, side);
  const lands = landings(forceTime, force);
  const strides = lands.slice(1).map((end, i) => Array.from({ length: 100 }, (_, at) => {
    const t = lands[i] + ((end - lands[i]) * at) / 100;
    const turns = turnsFor(rest, directions(arm, Object.fromEntries(columns.map((name, k) => [name, between(time, angles[k], t)]))));
    turns[3] += rest.bent;
    return turns;
  }));
  return {
    strides: strides.length,
    mean: ANGLES.map((_, k) => Array.from({ length: 100 }, (_, at) => mean(strides.map((s) => s[at][k])))),
    spread: ANGLES.map((_, k) => mean(Array.from({ length: 100 }, (_, at) => spread(strides.map((s) => s[at][k]))))),
  };
}

/** What the repository keeps: the arm's angles. */
export function asFile(arms) {
  const named = (values, to) => Object.fromEntries(ANGLES.map((angle, k) => [nameOf(angle), to(values[k])]));
  return {
    about: 'Worked out by tools/running/arms.mjs: the angles of the arms of one runner, subject 01 of the study, as this model\'s joints turn, at each per cent of a stride from the landing of the foot on the arm\'s own side. The mean of both arms at 3 and at 4 metres a second, each arm and speed counted alike. Only the arms\' angles are here, and none of the study\'s own files is in the repository.',
    credit: 'Samuel R. Hamner and Scott L. Delp, Muscle contributions to fore-aft and vertical body mass center accelerations over a range of running speeds, Journal of Biomechanics 46(4):780-787, 2013; the data at SimTK, project nmbl_running, https://simtk.org/projects/nmbl_running, subject 01, read on 2026-12-17. Copyright (c) 2013, Stanford University, MIT licence. Changes: the arms\' angles were turned into this model\'s, the mean over the strides, both arms and two speeds was taken and rounded.',
    runners: 1,
    degrees: 'the shoulder and the forearm from where this model stands at rest; the elbow from a straight arm',
    positive: { 'shoulder flexion': 'forward', 'shoulder abduction': 'out to the side', 'shoulder medial rotation': 'turned in', 'elbow flexion': 'bent', 'forearm pronation': 'the palm turned down' },
    mean: named(ANGLES.map((_, k) => Array.from({ length: 100 }, (_, at) => mean(arms.map((a) => a.mean[k][at])))), (v) => v.map(round2)),
    arms: arms.map((a) => ({ arm: a.arm, speed: a.speed, strides: a.strides, spreadBetweenStrides: named(a.spread, round2), mean: named(a.mean, (v) => v.map(round2)) })),
  };
}

/** The middles of the lower ends of this model's radius and ulna: of the box around the lowest 7 % of each bone. */
async function lowerEnds() {
  const { NodeIO } = await import('@gltf-transform/core');
  const { EXTMeshoptCompression, KHRMeshQuantization } = await import('@gltf-transform/extensions');
  const { MeshoptDecoder } = await import('meshoptimizer');
  await MeshoptDecoder.ready;
  const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization]).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
  const data = join(ROOT, 'public', 'data');
  const index = JSON.parse(readFileSync(join(data, 'index.json'), 'utf8'));
  const wanted = new Map(index.parts.filter((p) => /^(left|right) (radius|ulna)$/.test(p.name)).map((p) => [p.id, p.name]));
  const ends = {};
  for (const { file } of index.layers.find((l) => l.id === 'skeleton').files) {
    const doc = await io.readBinary(new Uint8Array(readFileSync(join(data, file))));
    for (const node of doc.getRoot().listNodes()) {
      const name = wanted.get(node.getName());
      if (!name || !node.getMesh()) continue;
      const m = node.getWorldMatrix();
      const local = node.getMesh().listPrimitives()[0].getAttribute('POSITION');
      const points = Array.from({ length: local.getCount() }, (_, i) => {
        const p = local.getElement(i, []);
        return [0, 1, 2].map((k) => m[k] * p[0] + m[4 + k] * p[1] + m[8 + k] * p[2] + m[12 + k]);
      });
      const heights = points.map((p) => p[1]);
      const low = Math.min(...heights);
      const end = points.filter((p) => p[1] < low + 0.07 * (Math.max(...heights) - low));
      ends[name] = [0, 1, 2].map((k) => (Math.min(...end.map((p) => p[k])) + Math.max(...end.map((p) => p[k]))) / 2);
    }
  }
  return ends;
}

/** The five files of the study that are read, out of the archive in the archive, kept in memory, and any more that are asked by a name of their own. */
export function readArchive(path, more = {}) {
  const bytes = readFileSync(path);
  const sum = createHash('sha256').update(bytes).digest('hex');
  if (bytes.length !== FILE.bytes || sum !== FILE.sha256) throw new Error(`${path} is not the file that was read: ${bytes.length} bytes, SHA-256 ${sum}`);
  const outer = unzipSync(bytes, { filter: (f) => f.name === 'subject01.zip' });
  const names = { model: 'subject01/scale/subject01_scaled_v191.osim', ...more };
  for (const v of SPEEDS) {
    names[`motion ${v}`] = `subject01/ik/Results_191/Run_${v}0002.mot`;
    names[`forces ${v}`] = `subject01/ExportedData/Run_${v}00 02_newCOP3.mot`;
  }
  const wanted = new Set(Object.values(names));
  const inner = unzipSync(outer['subject01.zip'], { filter: (f) => wanted.has(f.name) });
  return Object.fromEntries(Object.entries(names).map(([key, name]) => {
    if (!inner[name]) throw new Error(`the archive has no ${name}`);
    return [key, strFromU8(inner[name], true)];
  }));
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const path = process.argv.slice(2).find((a) => !a.startsWith('--'));
  if (!path) { console.error(`give the path of ${FILE.name}, fetched from https://simtk.org/frs/?group_id=603`); process.exit(1); }
  const files = readArchive(path);
  const joints = JSON.parse(readFileSync(join(ROOT, 'public', 'data', 'joints.json'), 'utf8')).joints;
  const ends = await lowerEnds();
  const arms = [];
  for (const speed of SPEEDS) {
    for (const [side, arm] of [['r', 'right'], ['l', 'left']]) {
      const found = measureArm({ motion: files[`motion ${speed}`], forces: files[`forces ${speed}`], model: files.model, rest: armAtRest(joints, ends, arm), side });
      arms.push({ arm, speed, ...found });
    }
  }
  const out = asFile(arms);
  for (const [name, values] of Object.entries(out.mean)) {
    const most = Math.max(...values);
    const least = Math.min(...values);
    console.log(`${name}: from ${least} at ${values.indexOf(least)} to ${most} at ${values.indexOf(most)} per cent, ${round2(mean(values))} in the mean`);
  }
  for (const a of out.arms) console.log(`${a.arm} at ${a.speed} m/s: ${a.strides} strides; around their mean by ${Object.values(a.spreadBetweenStrides).join(', ')} degrees`);
  // One line for each row of numbers, so that a change can be read.
  const text = `${JSON.stringify(out, null, 2).replace(/\[\s+([-\d.,\s]+?)\s+\]/g, (_, list) => `[${list.replace(/\s+/g, ' ')}]`)}\n`;
  if (process.argv.includes('--write')) { writeFileSync(OUT, text); console.log(`wrote ${OUT}`); }
  if (process.argv.includes('--check')) {
    if (readFileSync(OUT, 'utf8').replace(/\r\n/g, '\n') !== text) { console.error(`${OUT} is not what the data give`); process.exit(1); }
    console.log('arm-measures.json is what the data give');
  }
}
