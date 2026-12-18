// Goal 13's survey before the plan: what subject 01's file says about his legs, his standing pose, his foot on the
// treadmill and his body's rise and fall. It prints figures; it writes nothing.
//
//   node docs/workstreams/archive/2026/2026-12-18-feat-running-legs/trial/survey13.mjs <Subject01-latest.zip>
//
// The file is read by tools/running/arms.mjs: its checksum first, then its files as plain text in memory. Nothing of
// it is unpacked to the disk or run. The repository's root is found by going up to package.json, so the script
// still runs after the workspace is archived.

import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

let root = dirname(fileURLToPath(import.meta.url));
while (!existsSync(join(root, 'package.json'))) root = dirname(root);
const { between, landings, readArchive, readMotion, SPEEDS } = await import(pathToFileURL(join(root, 'tools', 'running', 'arms.mjs')).href);
const { readMarkers } = await import(pathToFileURL(join(root, 'tools', 'running', 'trunk.mjs')).href);

const path = process.argv[2];
if (!path) { console.error('give the path of Subject01-latest.zip'); process.exit(1); }
const files = readArchive(path, {
  pose: 'subject01/scale/subject01_static_pose_v191.sto',
  standing: 'subject01/ExportedData/Static_FJC.trc',
});

const LANDS = 50; // newtons, as arms.mjs
const LONGEST = 1.2; // seconds, as trunk.mjs
const GRAVITY = 9.81;
const DEG = 180 / Math.PI;
const r1 = (v) => Math.round(v * 10) / 10 + 0;
const r2 = (v) => Math.round(v * 100) / 100 + 0;
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const meanCurve = (curves, n) => Array.from({ length: n }, (_, i) => mean(curves.map((c) => c[i])));
const summit = (c) => { const lo = Math.min(...c), hi = Math.max(...c); return `least ${r2(lo)} at ${c.indexOf(lo)}, most ${r2(hi)} at ${c.indexOf(hi)}`; };

/** Each foot's landings and the next toe-off, by its plate's upward force. */
function stancesOf(v, side) {
  const [time, force] = readMotion(files[`forces ${v}`], [0, side === 'r' ? 2 : 8]);
  const lands = landings(time, force);
  return lands.map((start, k) => {
    let i = time.findIndex((t) => t >= start);
    while (i < time.length && force[i] > LANDS) i++;
    return { start, off: time[i], end: lands[k + 1] };
  });
}

// ---- 1. The legs: each leg from its own landing to its next, both legs as one curve, the mean at each speed, then
// the mean of the two speeds. The study's names; its signs.
const LEG = ['hip_flexion', 'hip_adduction', 'hip_rotation', 'knee_angle', 'ankle_angle', 'subtalar_angle', 'mtp_angle'];
const legs = Object.fromEntries(LEG.map((c) => [c, []]));
const events = [];
for (const v of SPEEDS) {
  const perSpeed = Object.fromEntries(LEG.map((c) => [c, []]));
  for (const side of ['r', 'l']) {
    const [time, ...values] = readMotion(files[`motion ${v}`], ['time', ...LEG.map((c) => `${c}_${side}`)]);
    for (const { start, off, end } of stancesOf(v, side)) {
      if (!end || end - start > LONGEST || start < time[0] || end > time[time.length - 1]) continue;
      events.push({ v, side, seconds: end - start, off: ((off - start) / (end - start)) * 100 });
      LEG.forEach((c, k) => perSpeed[c].push(Array.from({ length: 100 }, (_, at) => between(time, values[k], start + ((end - start) * at) / 100))));
    }
  }
  for (const c of LEG) legs[c].push(meanCurve(perSpeed[c], 100));
}
console.log('1. The legs');
for (const v of SPEEDS) {
  const e = events.filter((x) => x.v === v);
  console.log(`  ${v} m/s: ${e.filter((x) => x.side === 'r').length} strides of the right leg and ${e.filter((x) => x.side === 'l').length} of the left; a stride ${r2(mean(e.map((x) => x.seconds)))} s; the foot leaves at ${r2(mean(e.map((x) => x.off)))} per cent (${r2(Math.min(...e.map((x) => x.off)))} to ${r2(Math.max(...e.map((x) => x.off)))})`);
}
for (const c of LEG) console.log(`  ${c}: ${summit(meanCurve(legs[c], 100))}`);

// ---- 2. His standing pose, as the scaling step fitted it, and his pelvis against the room standing and running.
const pose = (() => {
  const lines = files.pose.split(/\r?\n/);
  const at = lines.findIndex((l) => l.trim() === 'endheader');
  const names = lines[at + 1].split('\t').map((s) => s.trim());
  const row = lines[at + 2].trim().split(/\s+/).map(Number);
  return (name) => row[names.indexOf(name)];
})();
console.log('2. Standing');
for (const c of ['hip_flexion', 'hip_adduction', 'hip_rotation', 'knee_angle', 'ankle_angle']) console.log(`  ${c}: right ${r2(pose(`${c}_r`))}, left ${r2(pose(`${c}_l`))}`);
console.log(`  lumbar_extension: ${r2(pose('lumbar_extension'))}`);
const turn = {
  x: (a) => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]],
  y: (a) => [[Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]],
  z: (a) => [[Math.cos(a), -Math.sin(a), 0], [Math.sin(a), Math.cos(a), 0], [0, 0, 1]],
};
const times = (A, B) => A.map((row) => [0, 1, 2].map((j) => row[0] * B[0][j] + row[1] * B[1][j] + row[2] * B[2][j]));
/** The pelvis's own forward and rightward axes against the room: the study turns it by tilt (z), list (x), rotation (y). */
function pelvisInRoom(tilt, list, rotation) {
  const R = times(times(turn.z(tilt / DEG), turn.x(list / DEG)), turn.y(rotation / DEG));
  return { frontUp: Math.asin(R[1][0]) * DEG, rightUp: Math.asin(R[1][2]) * DEG };
}
const standingPelvis = pelvisInRoom(pose('pelvis_tilt'), pose('pelvis_list'), pose('pelvis_rotation'));
console.log(`  the pelvis's front up by ${r2(standingPelvis.frontUp)}, its right side up by ${r2(standingPelvis.rightUp)} (the columns: tilt ${r2(pose('pelvis_tilt'))}, list ${r2(pose('pelvis_list'))}, rotation ${r2(pose('pelvis_rotation'))})`);
const runningFrontUp = SPEEDS.map((v) => {
  const [, tilt, list, rotation] = readMotion(files[`motion ${v}`], ['time', 'pelvis_tilt', 'pelvis_list', 'pelvis_rotation']);
  return mean(tilt.map((_, i) => pelvisInRoom(tilt[i], list[i], rotation[i]).frontUp));
});
console.log(`  running, the pelvis's front up by ${runningFrontUp.map(r2).join(' and ')} at ${SPEEDS.join(' and ')} m/s; the change from standing ${r2(mean(runningFrontUp) - standingPelvis.frontUp)}`);

// ---- 3. His foot on the treadmill through stance, by his model's markers: the heel (CAL) across from the pelvis's
// mean line, outward positive; the heel-to-toe heading seen from above; the heel's height. Both feet as one.
const foot = { across: [], heading: [], height: [] };
for (const v of SPEEDS) {
  const [, pz] = readMotion(files[`motion ${v}`], ['time', 'pelvis_tz']);
  const middleLine = mean(pz);
  for (const [side, outward] of [['r', 1], ['l', -1]]) {
    const S = side.toUpperCase();
    const [t, cx, cy, cz, tx, tz] = readMotion(files[`motion ${v}`], ['time', `${S}CAL_tx`, `${S}CAL_ty`, `${S}CAL_tz`, `${S}TOE_tx`, `${S}TOE_tz`]);
    for (const { start, off } of stancesOf(v, side)) {
      if (!(off > start) || off - start > 0.4 || start < t[0] || off > t[t.length - 1]) continue;
      const places = Array.from({ length: 21 }, (_, k) => start + ((off - start) * k) / 20);
      foot.across.push(places.map((x) => outward * (between(t, cz, x) - middleLine) * 1000));
      foot.heading.push(places.map((x) => outward * Math.atan2(between(t, tz, x) - between(t, cz, x), between(t, tx, x) - between(t, cx, x)) * DEG));
      foot.height.push(places.map((x) => between(t, cy, x) * 1000));
    }
  }
}
const across = meanCurve(foot.across, 21), heading = meanCurve(foot.heading, 21), height = meanCurve(foot.height, 21);
const span = (curve, places) => { const p = places.map((k) => curve[k]); return r1(Math.max(...p) - Math.min(...p)); };
const all = Array.from({ length: 21 }, (_, k) => k);
const middle = all.filter((k) => k >= 4 && k <= 16);
const low = Math.min(...height);
const down = all.filter((k) => height[k] <= low + 10);
console.log(`3. His foot through stance (${foot.across.length} stances), at every 5 per cent of the time on the ground`);
console.log(`  heel across: ${across.map(r1).join(' ')} mm`);
console.log(`  heading: ${heading.map(r1).join(' ')} degrees`);
console.log(`  heel height: ${height.map(r1).join(' ')} mm`);
console.log(`  the whole stance: ${span(across, all)} mm across, ${span(heading, all)} degrees`);
console.log(`  its middle, 20 to 80 per cent: ${span(across, middle)} mm, ${span(heading, middle)} degrees`);
console.log(`  while the heel is down, within 10 mm of its least (${down.map((k) => k * 5).join(' ')} per cent): ${span(across, down)} mm, ${span(heading, down)} degrees`);
const standing = readMarkers(files.standing);
const heel = (name) => mean(standing.filter((row) => row.at[name]).map((row) => row.at[name][1]));
console.log(`  standing, the heel markers' height in the marker table's own unit: right ${r1(heel('RCAL'))}, left ${r1(heel('LCAL'))} (header: ${files.standing.split(/\r?\n/)[2].split('\t').slice(0, 5).join(' ')})`);

// ---- 4. How close his feet come across while one passes the other: frames where the heels are within 150 mm
// fore and aft.
console.log('4. The feet passing');
for (const v of SPEEDS) {
  const [t, rx, rz, lx, lz] = readMotion(files[`motion ${v}`], ['time', 'RCAL_tx', 'RCAL_tz', 'LCAL_tx', 'LCAL_tz']);
  const gaps = t.map((_, i) => i).filter((i) => Math.abs(rx[i] - lx[i]) <= 0.15).map((i) => (rz[i] - lz[i]) * 1000).sort((a, b) => a - b);
  console.log(`  ${v} m/s: ${gaps.length} frames; the heels apart across, right of left, least ${r1(gaps[0])}, median ${r1(gaps[gaps.length >> 1])} mm`);
}

// ---- 5. His pelvis's way in the room through a stride of the right foot, about its mean, and his body's rise and
// fall by his own force, worked out as tools/running/measures.mjs does for the 39 runners.
console.log('5. The pelvis in the room, and the rise by the force');
for (const v of SPEEDS) {
  const [time, tx, ty, tz] = readMotion(files[`motion ${v}`], ['time', 'pelvis_tx', 'pelvis_ty', 'pelvis_tz']);
  const strides = stancesOf(v, 'r').filter((s) => s.end && s.end - s.start <= LONGEST && s.start >= time[0] && s.end <= time[time.length - 1]);
  for (const [name, column] of [['fore and aft', tx], ['up and down', ty], ['across', tz]]) {
    const curves = strides.map(({ start, end }) => {
      const c = Array.from({ length: 100 }, (_, at) => between(time, column, start + ((end - start) * at) / 100) * 1000);
      const m = mean(c);
      return c.map((x) => x - m);
    });
    const c = meanCurve(curves, 100);
    console.log(`  ${v} m/s, ${name}: ${summit(c)}; range ${r1(Math.max(...c) - Math.min(...c))} mm`);
  }
  const [ft, fr, fl] = readMotion(files[`forces ${v}`], [0, 2, 8]);
  const forceCurves = strides.map(({ start, end }) => Array.from({ length: 100 }, (_, at) => {
    const x = start + ((end - start) * at) / 100;
    return between(ft, fr, x) + between(ft, fl, x);
  }));
  const both = meanCurve(forceCurves, 100);
  const seconds = mean(strides.map((s) => s.end - s.start));
  const step = seconds / 100;
  const pull = both.map((f) => (f * GRAVITY) / mean(both) - GRAVITY);
  const speed = [0];
  for (let i = 1; i < 100; i++) speed.push(speed[i - 1] + ((pull[i - 1] + pull[i]) / 2) * step);
  const m = mean(speed);
  const height = [0];
  for (let i = 1; i < 100; i++) height.push(height[i - 1] + ((speed[i - 1] - m + speed[i] - m) / 2) * step);
  console.log(`  ${v} m/s, the rise and fall by his force: ${r1((Math.max(...height) - Math.min(...height)) * 1000)} mm`);
}

// ---- 6. The feet's heading against the pelvis's facing, seen from above, standing and through stance: the line
// from the heel marker to the toe marker against the line from the middle of the back points of the hip bones to the
// middle of their front points. Outward turn positive, both feet as one.
console.log('6. The feet against the pelvis, seen from above');
const facing = (at) => {
  const front = [(at.LASI[0] + at.RASI[0]) / 2, (at.LASI[2] + at.RASI[2]) / 2];
  const back = [(at.LPSI[0] + at.RPSI[0]) / 2, (at.LPSI[2] + at.RPSI[2]) / 2];
  return Math.atan2(front[1] - back[1], front[0] - back[0]);
};
const rightOf = (at) => { // the pelvis's rightward direction seen from above, from its left front point to its right
  return Math.atan2(at.RASI[2] - at.LASI[2], at.RASI[0] - at.LASI[0]);
};
function footAgainstPelvis(at, side) {
  const S = side.toUpperCase();
  const foot = Math.atan2(at[`${S}TOE`][2] - at[`${S}CAL`][2], at[`${S}TOE`][0] - at[`${S}CAL`][0]);
  let turn = (foot - facing(at)) * DEG;
  turn = ((turn + 540) % 360) - 180;
  // outward is toward the pelvis's right for the right foot: the sign of the right direction against the facing
  const rightTurn = ((((rightOf(at) - facing(at)) * DEG) + 540) % 360) - 180;
  return (side === 'r' ? 1 : -1) * Math.sign(rightTurn) * turn;
}
const standRows = standing.filter((row) => ['LASI', 'RASI', 'LPSI', 'RPSI', 'RCAL', 'RTOE', 'LCAL', 'LTOE'].every((m) => row.at[m]));
console.log(`  standing (${standRows.length} rows): right ${r1(mean(standRows.map((row) => footAgainstPelvis(row.at, 'r'))))}, left ${r1(mean(standRows.map((row) => footAgainstPelvis(row.at, 'l'))))} degrees outward`);
for (const v of SPEEDS) {
  const names = ['LASI', 'RASI', 'LPSI', 'RPSI', 'RCAL', 'RTOE', 'LCAL', 'LTOE'];
  const cols = names.flatMap((m) => [`${m}_tx`, `${m}_ty`, `${m}_tz`]);
  const [t, ...c] = readMotion(files[`motion ${v}`], ['time', ...cols]);
  const atRow = (i) => Object.fromEntries(names.map((m, k) => [m, [c[3 * k][i], c[3 * k + 1][i], c[3 * k + 2][i]]]));
  const out = { r: [], l: [] };
  for (const side of ['r', 'l']) {
    for (const { start, off } of stancesOf(v, side)) {
      if (!(off > start) || off - start > 0.4 || start < t[0] || off > t[t.length - 1]) continue;
      const a = start + 0.2 * (off - start), b = start + 0.5 * (off - start); // the early, flat part of stance
      t.forEach((x, i) => { if (x >= a && x <= b) out[side].push(footAgainstPelvis(atRow(i), side)); });
    }
  }
  console.log(`  ${v} m/s, from 20 to 50 per cent of stance: right ${r1(mean(out.r))}, left ${r1(mean(out.l))} degrees outward`);
}

// ---- 7. Before and after: his curves counted from his standing pose (the mean of his two legs standing), in this
// model's counts, beside the 39 runners' means of tools/running/measures.json as the app holds them.
console.log("7. In this model's counts, from his standing pose; the 39 runners beside");
const { readFileSync } = await import('node:fs');
const rbds = JSON.parse(readFileSync(join(root, 'tools', 'running', 'measures.json'), 'utf8'));
const stand = (c) => (pose(`${c}_r`) + pose(`${c}_l`)) / 2;
const MODEL = [
  ['hip flexion', 'hip_flexion', 1, 'hip'],
  ['hip abduction', 'hip_adduction', -1, 'hipSideways'],
  ['hip medial rotation', 'hip_rotation', 1, 'hipTurn'],
  ['knee flexion', 'knee_angle', -1, 'knee'],
  ['ankle dorsiflexion', 'ankle_angle', 1, 'ankle'],
];
for (const [name, column, sign, theirs] of MODEL) {
  const his = meanCurve(legs[column], 100).map((v) => sign * (v - stand(column)));
  const rb = rbds[theirs]?.mean;
  console.log(`  ${name}: his ${summit(his)}, at 0 ${r2(his[0])}; standing ${r2(stand(column))} in the study's count${rb ? `; the 39 runners' columns ${summit(rb)}, at 0 ${r2(rb[0])}` : ''}`);
}

// 8. His model's pelvis markers and his knee's place in the femur, for the count of the hip.
console.log('8. His model: the pelvis markers and the knee in the femur');
{
  const xml = files.model;
  const marks = {};
  for (const m of xml.matchAll(/<Marker name="([^"]+)">([\s\S]*?)<\/Marker>/g)) {
    const body = (m[2].match(/<(?:socket_parent_frame|body)>([^<]+)</) || [])[1];
    const loc = (m[2].match(/<location>([^<]+)</) || [])[1];
    if (body && /pelvis/.test(body) && loc) marks[m[1]] = loc.trim().split(/\s+/).map(Number);
  }
  for (const side of ['R', 'L']) {
    const [asis, psis] = [marks[`${side}ASI`], marks[`${side}PSI`]];
    if (asis && psis) console.log(`  ${side}: the line from the back spine to the front spine, ${(Math.atan2(psis[1] - asis[1], asis[0] - psis[0]) * 180 / Math.PI).toFixed(2)} degrees front down at his model's zero tilt`);
  }
  const knee = xml.slice(xml.indexOf('name="knee_r"'));
  const spline = (axis) => {
    const at = knee.indexOf(`<TransformAxis name="${axis}">`);
    const part = knee.slice(at, knee.indexOf('</TransformAxis>', at));
    const [xs, ys] = ['x', 'y'].map((tag) => part.match(new RegExp(`<${tag}>([^<]+)<`))[1].trim().split(/\s+/).map(Number));
    return (q) => { let i = 1; while (i < xs.length - 1 && xs[i] < q) i++; return ys[i - 1] + ((ys[i] - ys[i - 1]) * (q - xs[i - 1])) / (xs[i] - xs[i - 1]); };
  };
  const [tx, ty] = [spline('tx'), spline('ty')];
  for (const degrees of [0, -10, -45, -90]) {
    const q = (degrees * Math.PI) / 180;
    console.log(`  knee at ${degrees}: its centre in the femur at x ${tx(q).toFixed(4)}, y ${ty(q).toFixed(4)} m, ${((Math.atan2(-tx(q), -ty(q)) * 180) / Math.PI).toFixed(2)} degrees behind the femur's axis (straight-line reading between the spline's points)`);
  }
}
