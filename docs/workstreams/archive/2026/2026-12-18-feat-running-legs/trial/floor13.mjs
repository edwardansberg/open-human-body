// Goal 13's early test of the floor, before the plan: this model's legs and feet, turned by subject 01's mean leg
// angles under his pelvis, at every per cent of the stride, worked out in node from the model's own files. Nothing is
// drawn in the app; no file of the app is changed. It prints figures; it writes nothing.
//
//   node docs/workstreams/archive/2026/2026-12-18-feat-running-legs/trial/floor13.mjs <Subject01-latest.zip>
//
// How the model is turned, as the app does it (src/model/movement.ts, src/model/pelvis.ts):
// - each joint turns about its point and its axes as they lie at rest (public/data/joints.json); the far joints
//   first (ankle, knee, hip), and within the hip the turn about the thigh's length first, then the sideways one,
//   then flexion. A positive angle is the movement the axis is named after (the right-hand rule about the axis).
// - then the pelvis turns the whole body about the middle point between the hip joints: tilt, list, rotation,
//   R = Rx(tilt) Rz(list) Ry(rotation). This model's axes run to the left, up and forward.
// - the feet are the foot bones' rest boxes (public/data/index.json, bones lower than 0.09 m), rigid with the
//   ankle: the toes and the sole are left at rest. The app lifts the body so that the lower foot stays on the floor;
//   a lift is up and down only, so it changes nothing across or in the heading, and it is left out here.
// The left leg plays the same curves half a stride later, as the app plays a sided track.
//
// Two counts of his angles are tried:
// - "from standing": each angle less his own standing angle (subject01_static_pose_v191.sto);
// - "his model's zero": each angle as his model counts it.
// And his pelvis's way across the room, the middle point between his hip joints, with and without.

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

let root = dirname(fileURLToPath(import.meta.url));
while (!existsSync(join(root, 'package.json'))) root = dirname(root);
const { between, landings, readArchive, readMotion, SPEEDS } = await import(pathToFileURL(join(root, 'tools', 'running', 'arms.mjs')).href);

const path = process.argv[2];
if (!path) { console.error('give the path of Subject01-latest.zip'); process.exit(1); }
const files = readArchive(path, { pose: 'subject01/scale/subject01_static_pose_v191.sto' });
const joints = Object.fromEntries(JSON.parse(readFileSync(join(root, 'public', 'data', 'joints.json'), 'utf8')).joints.map((j) => [j.id, j]));
const parts = JSON.parse(readFileSync(join(root, 'public', 'data', 'index.json'), 'utf8')).parts;
const trunk = JSON.parse(readFileSync(join(root, 'tools', 'running', 'trunk-measures.json'), 'utf8'));

const DEG = Math.PI / 180;
const r1 = (v) => Math.round(v * 10) / 10 + 0;
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const meanCurve = (curves, n) => Array.from({ length: n }, (_, i) => mean(curves.map((c) => c[i])));

// ---- his mean leg curves, as goal 13's survey takes them: each leg from its own landing, both legs as one, the
// mean at each speed, then of the two speeds.
const LEG = ['hip_flexion', 'hip_adduction', 'hip_rotation', 'knee_angle', 'ankle_angle'];
const legs = Object.fromEntries(LEG.map((c) => [c, []]));
const sway = [];
for (const v of SPEEDS) {
  const perSpeed = Object.fromEntries(LEG.map((c) => [c, []]));
  const [ft, fr, fl] = readMotion(files[`forces ${v}`], [0, 2, 8]);
  for (const [side, force] of [['r', fr], ['l', fl]]) {
    const [time, ...values] = readMotion(files[`motion ${v}`], ['time', ...LEG.map((c) => `${c}_${side}`)]);
    const lands = landings(ft, force);
    for (let k = 1; k < lands.length; k++) {
      const [start, end] = [lands[k - 1], lands[k]];
      if (end - start > 1.2 || start < time[0] || end > time[time.length - 1]) continue;
      LEG.forEach((c, n) => perSpeed[c].push(Array.from({ length: 100 }, (_, at) => between(time, values[n], start + ((end - start) * at) / 100))));
    }
  }
  for (const c of LEG) legs[c].push(meanCurve(perSpeed[c], 100));
  // his pelvis's middle point between the hip joints, across the room, through strides of the right foot
  const [time, tz, tilt, list, rotation] = readMotion(files[`motion ${v}`], ['time', 'pelvis_tz', 'pelvis_tilt', 'pelvis_list', 'pelvis_rotation']);
  const hip = [-0.06983759, -0.06704297, 0]; // the middle of hip_r and hip_l in his pelvis (his scaled model)
  const across = time.map((_, i) => {
    const [a, b, c] = [tilt[i] * DEG, list[i] * DEG, rotation[i] * DEG];
    // R = Rz(tilt) Rx(list) Ry(rotation) in his model's axes (x forward, y up, z right); the third row of R times hip
    const Rz = [[Math.cos(a), -Math.sin(a), 0], [Math.sin(a), Math.cos(a), 0], [0, 0, 1]];
    const Rx = [[1, 0, 0], [0, Math.cos(b), -Math.sin(b)], [0, Math.sin(b), Math.cos(b)]];
    const Ry = [[Math.cos(c), 0, Math.sin(c)], [0, 1, 0], [-Math.sin(c), 0, Math.cos(c)]];
    const m = (A, B) => A.map((row) => [0, 1, 2].map((j) => row[0] * B[0][j] + row[1] * B[1][j] + row[2] * B[2][j]));
    const R = m(m(Rz, Rx), Ry);
    return tz[i] + R[2][0] * hip[0] + R[2][1] * hip[1] + R[2][2] * hip[2];
  });
  const lands = landings(ft, fr);
  const curves = [];
  for (let k = 1; k < lands.length; k++) {
    const [start, end] = [lands[k - 1], lands[k]];
    if (end - start > 1.2 || start < time[0] || end > time[time.length - 1]) continue;
    const c = Array.from({ length: 100 }, (_, at) => between(time, across, start + ((end - start) * at) / 100) * 1000);
    const m = mean(c);
    curves.push(c.map((x) => x - m));
  }
  sway.push(meanCurve(curves, 100));
}
const hisLeg = Object.fromEntries(LEG.map((c) => [c, meanCurve(legs[c], 100)]));
// across in his room is toward his right; made symmetric as a sided column: (f(k) - f(k + 50)) / 2
const swayRight = (() => { const s = meanCurve(sway, 100); return s.map((_, k) => (s[k] - s[(k + 50) % 100]) / 2); })();
const standing = (() => {
  const lines = files.pose.split(/\r?\n/);
  const at = lines.findIndex((l) => l.trim() === 'endheader');
  const names = lines[at + 1].split('\t').map((s) => s.trim());
  const row = lines[at + 2].trim().split(/\s+/).map(Number);
  return Object.fromEntries(LEG.map((c) => [c, (row[names.indexOf(`${c}_r`)] + row[names.indexOf(`${c}_l`)]) / 2]));
})();

/** This model's angles at a per cent, by one count. */
const measures = JSON.parse(readFileSync(join(root, 'tools', 'running', 'measures.json'), 'utf8'));
/** 0.12.0's legs, near enough: the 39 runners' means at the per cent (the file keys them and the app draws a curve
 * between the keys), the hip less the count of 7.5; the hip's other two angles not drawn. */
function anglesOf012(at) {
  const k = ((at % 100) + 100) % 100;
  return { flexion: measures.hip.mean[k] - 7.5, abduction: 0, medial: 0, knee: measures.knee.mean[k], ankle: measures.ankle.mean[k] };
}
function anglesAt(at, count) {
  if (count === '0.12.0') return anglesOf012(at);
  const g = (c) => hisLeg[c][((at % 100) + 100) % 100] - (count === 'from standing' ? standing[c] : 0);
  const angles = { flexion: g('hip_flexion'), abduction: -g('hip_adduction'), medial: g('hip_rotation'), knee: -g('knee_angle'), ankle: g('ankle_angle') };
  // A diagnosis only, by FLOOR13_HOLD=ankle: the ankle held at its stride's mean, to see what the ankle's axis does to the heading.
  // By FLOOR13_COUNT=<degrees>: the hip's flexion less a count, to keep his thigh's angle in the room under the drawn
  // pelvis. The drawn tilt is 6.5 plus the shape of his tilt column about its mean (-13.51, front up), and the two
  // pelvises turn in the same order, so his pelvis leans further forward than the drawn one by 13.51 - 6.5 = 7.01 at
  // every per cent. His knee's centre lies 0.6 degrees behind his femur's axis, seen from the hip; this model's at rest
  // 0.5 degrees behind its upright, so the thigh's line in the room is kept within about a degree.
  if (process.env.FLOOR13_COUNT) angles.flexion -= Number(process.env.FLOOR13_COUNT);
  if (process.env.FLOOR13_HOLD === 'ankle') angles.ankle = mean(hisLeg.ankle_angle) - (count === 'from standing' ? standing.ankle_angle : 0);
  return angles;
}

// ---- turning
function turnAbout(p, point, axis, degrees) {
  const a = degrees * DEG;
  const [ux, uy, uz] = axis;
  const [x, y, z] = [p[0] - point[0], p[1] - point[1], p[2] - point[2]];
  const c = Math.cos(a), s = Math.sin(a), d = (ux * x + uy * y + uz * z) * (1 - c);
  return [
    point[0] + x * c + (uy * z - uz * y) * s + ux * d,
    point[1] + y * c + (uz * x - ux * z) * s + uy * d,
    point[2] + z * c + (ux * y - uy * x) * s + uz * d,
  ];
}
// A trial only, by FLOOR13_ANKLE=directions: his ankle's turn, about his own axis, worked out into this model's ankle
// (dorsiflexion) and sole (inversion) as the nearest pair: for a small turn the two turns add as vectors, so the pair
// is the least-squares share of his turn on the two axes. His axis in this model's axes: his (forward, up, right)
// is this model's (-right as x, up, forward); the left is its mirror as an axis (x kept, y and z turned), as this
// model's own left dorsiflexion axis is the mirror of its right.
const HIS_ANKLE = { right: [-0.97912632, -0.17402245, -0.10501355], left: [-0.97912632, 0.17402245, 0.10501355] };
function ankleByDirections(side, degrees) {
  const u = joints[`${side}-ankle`].axes.dorsiflexion, w = joints[`${side}-sole`].axes.inversion, a = HIS_ANKLE[side];
  const dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
  const [uu, uw, ww, ua, wa] = [dot(u, u), dot(u, w), dot(w, w), dot(u, a), dot(w, a)];
  const det = uu * ww - uw * uw;
  return { ankle: (degrees * (ua * ww - wa * uw)) / det, sole: (degrees * (wa * uu - ua * uw)) / det };
}
function legPoints(side, angles, points) {
  const hip = joints[`${side}-hip`], knee = joints[`${side}-knee`], ankle = joints[`${side}-ankle`], sole = joints[`${side}-sole`];
  const byDirections = process.env.FLOOR13_ANKLE === 'directions' ? ankleByDirections(side, angles.ankle) : null;
  return points.map((p) => {
    if (byDirections) p = turnAbout(p, sole.pivot, sole.axes.inversion, byDirections.sole);
    let q = turnAbout(p, ankle.point, ankle.axes.dorsiflexion, byDirections ? byDirections.ankle : angles.ankle);
    q = turnAbout(q, knee.point, knee.axes.flexion, angles.knee);
    q = turnAbout(q, hip.point, hip.axes['medial rotation'], angles.medial);
    q = turnAbout(q, hip.point, hip.axes.abduction, angles.abduction);
    return turnAbout(q, hip.point, hip.axes.flexion, angles.flexion);
  });
}
const centre = joints['right-hip'].point.map((v, i) => (v + joints['left-hip'].point[i]) / 2);
function pelvisPoints(points, { tilt, list, rotation }, across) {
  const [ct, st, cl, sl, cr, sr] = [Math.cos(tilt * DEG), Math.sin(tilt * DEG), Math.cos(list * DEG), Math.sin(list * DEG), Math.cos(rotation * DEG), Math.sin(rotation * DEG)];
  const X = [[1, 0, 0], [0, ct, -st], [0, st, ct]], Z = [[cl, -sl, 0], [sl, cl, 0], [0, 0, 1]], Y = [[cr, 0, sr], [0, 1, 0], [-sr, 0, cr]];
  const m = (A, B) => A.map((row) => [0, 1, 2].map((j) => row[0] * B[0][j] + row[1] * B[1][j] + row[2] * B[2][j]));
  const R = m(m(X, Z), Y);
  return points.map((p) => {
    const d = [p[0] - centre[0], p[1] - centre[1], p[2] - centre[2]];
    // his rightward way across is this model's -x
    return [0, 1, 2].map((i) => centre[i] + R[i][0] * d[0] + R[i][1] * d[1] + R[i][2] * d[2] + (i === 0 ? -across / 1000 : 0));
  });
}
const pelvisAt = (at) => {
  const k = ((at % 100) + 100) % 100;
  const a = trunk.angles;
  // the tilt as 0.12.0 plays it: his marker change of 6.5 plus the shape of his tilt; the study counts the front up
  return { tilt: 6.5 - (a['pelvis tilt'].mean[k] - a['pelvis tilt'].shape.mean), list: a['pelvis list'].mean[k], rotation: a['pelvis rotation'].mean[k] };
};

// ---- the feet
const box = (p) => { const out = []; for (const x of [p.min[0], p.max[0]]) for (const y of [p.min[1], p.max[1]]) for (const z of [p.min[2], p.max[2]]) out.push([x, y, z]); return out; };
const footBones = (side) => parts.filter((p) => p.group === 'bone' && p.max[1] < 0.09 && p.name.startsWith(`${side} `));
const middleOf = (p) => p.min.map((v, i) => (v + p.max[i]) / 2);
const feet = Object.fromEntries(['right', 'left'].map((side) => {
  const bones = footBones(side);
  const heel = bones.find((b) => /calcaneus/.test(b.name));
  const balls = bones.filter((b) => /metatarsal/.test(b.name));
  return [side, { corners: bones.flatMap(box), heelCorners: box(heel), heel: middleOf(heel), ball: meanCurve(balls.map(middleOf), 3) }];
}));

function frame(at, count, withSway) {
  const out = {};
  const pelvis = count === 'rest' ? { tilt: 0, list: 0, rotation: 0 } : count === '0.12.0' ? { ...pelvisAt(at), list: 0, rotation: 0 } : pelvisAt(at);
  for (const side of ['right', 'left']) {
    const a = count === 'rest' ? { flexion: 0, abduction: 0, medial: 0, knee: 0, ankle: 0 } : anglesAt(side === 'right' ? at : at + 50, count);
    const f = feet[side];
    const [heel, ball, ...rest] = pelvisPoints(legPoints(side, a, [f.heel, f.ball, ...f.corners, ...f.heelCorners]), pelvis, withSway ? swayRight[((at % 100) + 100) % 100] : 0);
    const corners = rest.slice(0, f.corners.length), heelCorners = rest.slice(f.corners.length);
    const outward = side === 'right' ? -1 : 1; // this model's x runs to the left
    out[side] = {
      across: outward * (heel[0] - centre[0]) * 1000,
      heading: outward * Math.atan2(ball[0] - heel[0], ball[2] - heel[2]) / DEG,
      pitch: Math.atan2(heel[1] - ball[1], Math.hypot(ball[0] - heel[0], ball[2] - heel[2])) / DEG,
      lowest: Math.min(...corners.map((c) => c[1])),
      heelLowest: Math.min(...heelCorners.map((c) => c[1])),
      x: [Math.min(...corners.map((c) => c[0])), Math.max(...corners.map((c) => c[0]))],
      z: [Math.min(...corners.map((c) => c[2])), Math.max(...corners.map((c) => c[2]))],
    };
  }
  return out;
}

// ---- the directions, one angle at a time, at 20 degrees, on the right leg at rest
for (const side of ['right', 'left']) {
console.log(`Directions, the ${side} leg, one angle of 20 degrees at a time (mm: + left, + up, + forward):`);
const restKnee = joints[`${side}-knee`].point, restAnkle = joints[`${side}-ankle`].point;
for (const [name, a] of [['hip flexion', { flexion: 20 }], ['hip abduction', { abduction: 20 }], ['hip medial rotation, knee bent 90', { medial: 20, knee: 90 }], ['knee flexion', { knee: 20 }], ['ankle dorsiflexion', { ankle: 20 }]]) {
  const angles = { flexion: 0, abduction: 0, medial: 0, knee: 0, ankle: 0, ...a };
  const base = name.includes('rotation') ? legPoints(side, { ...angles, medial: 0 }, [restAnkle, feet[side].ball])[0] : null;
  const [k, an, ball] = legPoints(side, angles, [restKnee, restAnkle, feet[side].ball]);
  const d = (p, q) => p.map((v, i) => r1((v - q[i]) * 1000)).join(', ');
  if (name.startsWith('hip flexion') || name.startsWith('hip abduction')) console.log(`  ${name}: the knee moves ${d(k, restKnee)}`);
  else if (name.includes('rotation')) console.log(`  ${name}: the ankle moves ${d(an, base)} against the bent knee alone`);
  else if (name.startsWith('knee')) console.log(`  ${name}: the ankle moves ${d(an, restAnkle)}`);
  else console.log(`  ${name}: the metatarsals' middle moves ${d(ball, feet[side].ball)}`);
}
}
const restFoot = frame(0, 'rest', false);

// ---- the stride
// Each count is measured as goal 12 measured the floor (its trial/pelvis12.js), on bones' boxes here, not meshes:
// - the slide: the range across of the right heel bone's middle while the foot is on the ground (at < 36, as goal 12);
// - the pivot as goal 12 measured it: the range of the right foot's heading less 0.12.0's at the same per cent;
// - the heading's own range in the same window, and both again while the heel bone is within 10 mm of the floor;
// - the landing: the heel bone's middle across at 0; the least gap across between the feet's boxes where they
//   overlap fore and aft, edge to edge;
// - the body's lift as the app sets it (src/app.ts, poseStride): while a foot is down the lower foot's lowest point
//   on the rest floor; in a float the larger of that and the arc of a free fall from the lift at the leaving to the
//   lift at the landing (src/model/stride.ts, arcLift, GRAVITY 9.81), in the float's time; its range over the whole
//   stride is the rise and fall, as goal 12 took it over every per cent;
// - the right heel bone's lowest corner above the floor at 12 to 18 per cent.
const GRAVITY = 9.81;
function measure(count, withSway, leaves, seconds) {
  const rows = Array.from({ length: 100 }, (_, at) => frame(at, count, withSway));
  const floor = rows.map((r) => Math.min(r.right.lowest, r.left.lowest));
  const restLowest = Math.min(restFoot.right.lowest, restFoot.left.lowest);
  const carried = rows.map((r, at) => restLowest - floor[at]);
  const length = 50 - leaves;
  const lift = carried.map((c, at) => {
    for (const from of [leaves, leaves + 50]) {
      const share = (at - from) / length;
      if (share > 0 && share < 1) {
        const [a, b] = [carried[from % 100], carried[(from + length) % 100]];
        const s = (length / 100) * seconds;
        return Math.max(c, a + (b - a) * share + (GRAVITY / 2) * s * s * share * (1 - share));
      }
    }
    return c;
  });
  const window = rows.map((_, at) => at).filter((at) => at < 36);
  const heelDown = window.filter((at) => rows[at].right.heelLowest - floor[at] <= 0.010);
  let leastGap = Infinity, gapAt = -1;
  rows.forEach((r, at) => {
    const overlap = Math.min(r.right.z[1], r.left.z[1]) - Math.max(r.right.z[0], r.left.z[0]);
    if (overlap <= 0) return;
    const gap = (r.left.x[0] - r.right.x[1]) * 1000;
    if (gap < leastGap) { leastGap = gap; gapAt = at; }
  });
  return { rows, floor, lift: lift.map((l) => l * 1000), window, heelDown, leastGap, gapAt };
}
const span = (values) => r1(Math.max(...values) - Math.min(...values));
const before = measure('0.12.0', false, 36, 0.7);
function report(title, m) {
  const right = (ats, key) => ats.map((at) => m.rows[at].right[key]);
  const against = (ats) => ats.map((at) => m.rows[at].right.heading - before.rows[at].right.heading);
  const heelOff = [12, 13, 14, 15, 16, 17, 18].map((at) => (m.rows[at].right.heelLowest - m.floor[at]) * 1000);
  console.log(`\n${title}:`);
  console.log(`  the right heel bone's middle, mm outward of the middle line, at 0 5 ... 35: ${[0, 5, 10, 15, 20, 25, 30, 35].map((at) => r1(m.rows[at].right.across)).join(' ')}`);
  console.log(`  the right foot's heading, degrees outward, at 0 5 ... 35: ${[0, 5, 10, 15, 20, 25, 30, 35].map((at) => r1(m.rows[at].right.heading)).join(' ')}`);
  console.log(`  on the ground, 0 to 35: slide ${span(right(m.window, 'across'))} mm; pivot against 0.12.0 ${span(against(m.window))} degrees; the heading's own range ${span(right(m.window, 'heading'))} degrees`);
  console.log(`  while the heel bone is within 10 mm of the floor (${m.heelDown.length ? `${m.heelDown[0]} to ${m.heelDown[m.heelDown.length - 1]}` : 'never'}): slide ${m.heelDown.length ? span(right(m.heelDown, 'across')) : '-'} mm; pivot against 0.12.0 ${m.heelDown.length ? span(against(m.heelDown)) : '-'}; the heading's own range ${m.heelDown.length ? span(right(m.heelDown, 'heading')) : '-'} degrees`);
  console.log(`  the landing: the right heel bone's middle ${r1(m.rows[0].right.across)} mm outward; the feet's least gap across, box edge to box edge, ${r1(m.leastGap)} mm at ${m.gapAt}`);
  console.log(`  the body's rise and fall over the whole stride, floats drawn as the app draws them: ${span(m.lift)} mm; the right heel bone at 12 to 18 per cent ${r1(Math.min(...heelOff))} to ${r1(Math.max(...heelOff))} mm above the floor`);
}
if (process.env.FLOOR13_PITCH) {
  // A diagnosis: the right foot's pitch in the room, heel above ball positive, less its pitch at rest, from 25 to 40 per cent.
  const rest = restFoot.right.pitch;
  const his = measure("his model's zero", false, 35, 0.705);
  for (const [name, m] of [['0.12.0', before], ['his, the count of the run', his]]) console.log(`pitch, ${name}: ${[25, 28, 30, 32, 34, 35, 36, 38].map((at) => `${at}: ${r1(m.rows[at].right.pitch - rest)}`).join(', ')}`);
}
report('0.12.0 as released, near enough (the 39 runners\' means, the hip less 7.5, the pelvis tilted only, leaving at 36, 0.7 s)', before);
const LEAVES = 35; // his foot leaves at 35 per cent, the mean of 36.38 and 33.55
for (const count of ['from standing', "his model's zero"]) {
  for (const withSway of [false, true]) report(`${count}, ${withSway ? 'with' : 'without'} his pelvis's way across${process.env.FLOOR13_COUNT ? `, the hip less ${process.env.FLOOR13_COUNT}` : ''}`, measure(count, withSway, LEAVES, 0.705));
}
console.log(`\nAt rest, as this model stands: the right heel bone's middle ${r1(restFoot.right.across)} mm outward, the foot's heading ${r1(restFoot.right.heading)} degrees outward.`);
console.log(`His pelvis's way across, the middle of his hip joints, made symmetric: ${r1(Math.min(...swayRight))} to ${r1(Math.max(...swayRight))} mm toward his right.`);
