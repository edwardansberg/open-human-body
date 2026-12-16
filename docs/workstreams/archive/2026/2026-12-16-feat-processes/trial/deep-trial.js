// A trial of the deepest breath in the page's memory, on Gray alone. It changes no file and no code of the app:
// it asks the running app for the points of the parts, moves them, measures, and a reload of the page undoes it.
//
// Run in the app's page (the dev server), with nothing chosen:
//   const t = await import('/docs/workstreams/archive/2026/2026-12-16-feat-processes/trial/deep-trial.js');
//   const d = await t.prepare();             // once: reads the parts, sets each rib's turn
//   t.pose(d, 1); t.draw(d);                 // the deepest breath in
//   t.measure(d, 1)                          // the plan's marks at one place
//
// What comes from a text, all of it Gray 1918 after Halls Dally: the dome goes 30 mm down (p. 407); the manubrium
// goes 30 mm up and 14 mm forward, and the angle under the ribs is 26 mm wider at 30 mm below the joint of the
// sternum's body and the xiphoid process (p. 408). Every other number here is the builder's. Nothing of the table of
// the paper of 2001 is read or used here: `chest-trial.js`, which holds it, is not loaded.
//
// Lengths are metres, as in the model: x to the left, y up, z to the front.
import { closedVolume, gridOf, insideCount, openLoops } from './breathing-measures.js';

const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
const SIDES = ['left', 'right'];
const GRAY = { domeDown: 0.030, up: 0.030, forward: 0.014, widerBelow: 0.026, below: 0.030 };
const mm = (v) => Math.round(v * 100000) / 100;
const cartilageName = (side, n) => (n <= 7 ? `${side} ${ORD[n - 1]} costal cartilage` : `${side} costal cartilage of ${ORD[n - 1]} rib`);

function load(name) {
  const ohb = window.ohb;
  const index = ohb.catalog.parts.findIndex((p) => p.name === name);
  if (index < 0) throw new Error(`no part named ${name}`);
  const buffers = ohb.model.poseBuffers(index);
  if (!buffers) throw new Error(`${name} is not loaded`);
  const mesh = ohb.model.meshes[index];
  return { name, index, buffers, mesh, rest: buffers.rest, positions: buffers.positions, now: buffers.positions, tris: mesh.geometry.index.array, triangles: mesh.geometry.index.array, restNormals: buffers.restNormals, normals: buffers.normals };
}

const middle = (points, list) => {
  let x = 0, y = 0, z = 0;
  for (const o of list) { x += points[o]; y += points[o + 1]; z += points[o + 2]; }
  return [x / list.length, y / list.length, z / list.length];
};
const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/** A turn about a line through `pivot` along `axis` (of length one) by `angle`: writes the turned point. */
function turn(pivot, axis, angle, x, y, z, out, o) {
  const c = Math.cos(angle), s = Math.sin(angle), t = 1 - c;
  const [ax, ay, az] = axis;
  const dx = x - pivot[0], dy = y - pivot[1], dz = z - pivot[2];
  out[o] = pivot[0] + (t * ax * ax + c) * dx + (t * ax * ay - s * az) * dy + (t * ax * az + s * ay) * dz;
  out[o + 1] = pivot[1] + (t * ax * ay + s * az) * dx + (t * ay * ay + c) * dy + (t * ay * az - s * ax) * dz;
  out[o + 2] = pivot[2] + (t * ax * az - s * ay) * dx + (t * ay * az + s * ax) * dy + (t * az * az + c) * dz;
}

/** The part's points that lie within `within` of the others' points at rest; if none does, the one nearest. */
function near(part, others, within, NearPoints) {
  const tree = new NearPoints(others.map((p) => p.rest));
  const list = [];
  let best = Infinity, bestAt = 0;
  for (let o = 0; o < part.rest.length; o += 3) {
    const hit = tree.nearest(part.rest[o], part.rest[o + 1], part.rest[o + 2], 1, 0.5);
    if (hit.length === 0) continue;
    if (hit[2] <= within) list.push(o);
    if (hit[2] < best) { best = hit[2]; bestAt = o; }
  }
  return list.length > 0 ? list : [bestAt];
}

/**
 * Where a rib's turns carry a point, all about lines through its head: first the front end up, about the line across
 * the body; then the front end outward and back, about the upright line (Gray's "lateral and backward movement" of
 * the lower ribs); then, if asked, the side up, about the line from the head to the front end as it then lies.
 */
function ribPoint(rib, share, x, y, z, out, o) {
  const p = rib.pump * share, b = rib.bucket * share, c = rib.outward * share;
  turn(rib.head, [1, 0, 0], p * rib.pumpSense, x, y, z, out, o);
  if (c !== 0) turn(rib.head, [0, 1, 0], c * rib.outwardSense, out[o], out[o + 1], out[o + 2], out, o);
  if (b === 0) return;
  const end = [0, 0, 0];
  turn(rib.head, [1, 0, 0], p * rib.pumpSense, rib.front[0], rib.front[1], rib.front[2], end, 0);
  const axis = norm([end[0] - rib.head[0], end[1] - rib.head[1], end[2] - rib.head[2]]);
  turn(rib.head, axis, b * rib.bucketSense, out[o], out[o + 1], out[o + 2], out, o);
}

/** The width of the angle under the ribs, Gray's way: between the two rims of cartilage at the level that lies 30 mm below the joint of the sternum's body and the xiphoid process, as they are drawn now. */
function widthUnderTheRibs(d) {
  const body = d.sternum[1];
  let low = Infinity;
  for (let o = 1; o < body.now.length; o += 3) low = Math.min(low, body.now[o]);
  const level = low - GRAY.below;
  const inner = { left: Infinity, right: Infinity };
  for (const c of d.cartilages) {
    if (c.n < 7) continue;
    for (let o = 0; o < c.now.length; o += 3) if (Math.abs(c.now[o + 1] - level) < 0.003) inner[c.side] = Math.min(inner[c.side], Math.abs(c.now[o]));
  }
  return inner.left + inner.right;
}

export async function prepare(options = {}) {
  const follow = options.follow ?? true;
  const ohb = window.ohb;
  await ohb.whenLoaded();
  for (const layer of ['skeleton', 'muscles', 'organs']) await ohb.setLayerVisible(layer, true);
  await ohb.whenLoaded();
  const { NearPoints, PreparedChanges } = await import('/src/model/changes.ts');
  const file = await import('/src/content/processes.ts');
  const breathing = file.PROCESSES.find((p) => p.id === 'breathing');
  const d = { NearPoints };
  d.spine = ORD.map((o) => load(`${o} thoracic vertebra`));
  d.sternum = ['manubrium', 'body of sternum', 'xiphoid process'].map(load);
  d.cartilages = SIDES.flatMap((side) => Array.from({ length: 10 }, (_, k) => ({ ...load(cartilageName(side, k + 1)), side, n: k + 1 })));
  d.ribs = SIDES.flatMap((side) => ORD.map((o, k) => ({ ...load(`${side} ${o} rib`), side, n: k + 1 })));
  for (const rib of d.ribs) {
    // The head: the rib's points within 3 mm of the spine. The front end: its points within 3 mm of its cartilage, or, for the last two, its point farthest from the head.
    rib.head = middle(rib.rest, near(rib, d.spine, 0.003, NearPoints));
    const cartilage = d.cartilages.find((c) => c.side === rib.side && c.n === rib.n);
    if (cartilage) rib.front = middle(rib.rest, near(rib, [cartilage], 0.003, NearPoints));
    else {
      let far = 0, at = 0;
      for (let o = 0; o < rib.rest.length; o += 3) { const v = Math.hypot(rib.rest[o] - rib.head[0], rib.rest[o + 1] - rib.head[1], rib.rest[o + 2] - rib.head[2]); if (v > far) { far = v; at = o; } }
      rib.front = [rib.rest[at], rib.rest[at + 1], rib.rest[at + 2]];
    }
    rib.mid = middle(rib.rest, Array.from({ length: rib.rest.length / 3 }, (_, i) => i * 3));
    // The sense of each turn: the one that raises the front end, and the one that raises the rib's middle.
    const out = [0, 0, 0];
    turn(rib.head, [1, 0, 0], 0.01, rib.front[0], rib.front[1], rib.front[2], out, 0);
    rib.pumpSense = out[1] > rib.front[1] ? 1 : -1;
    const axis = norm([rib.front[0] - rib.head[0], rib.front[1] - rib.head[1], rib.front[2] - rib.head[2]]);
    turn(rib.head, axis, 0.01, rib.mid[0], rib.mid[1], rib.mid[2], out, 0);
    rib.bucketSense = out[1] > rib.mid[1] ? 1 : -1;
    turn(rib.head, [0, 1, 0], 0.01, rib.front[0], rib.front[1], rib.front[2], out, 0);
    rib.outwardSense = Math.abs(out[0]) > Math.abs(rib.front[0]) ? 1 : -1;
    rib.pump = 0;
    rib.bucket = 0;
    rib.outward = 0;
  }
  // Each of ribs one to seven: the turn that carries its front end nearest to where the sternum goes, 30 mm up and 14 mm forward.
  for (const rib of d.ribs) {
    if (rib.n > 7) continue;
    let best = Infinity;
    const out = [0, 0, 0];
    for (let k = 0; k <= 4000; k++) {
      const angle = (k / 4000) * 0.7;
      turn(rib.head, [1, 0, 0], angle * rib.pumpSense, rib.front[0], rib.front[1], rib.front[2], out, 0);
      const miss = Math.hypot(out[1] - rib.front[1] - GRAY.up, out[2] - rib.front[2] - GRAY.forward);
      if (miss < best) { best = miss; rib.pump = angle; rib.missMm = mm(miss); }
    }
  }
  // The builder's: ribs eight to ten as the seventh, the eleventh half of it, the twelfth still (Gray: all are raised except the last).
  const lower = options.lower ?? 1;
  for (const rib of d.ribs) {
    const seventh = d.ribs.find((r) => r.side === rib.side && r.n === 7);
    if (rib.n >= 8 && rib.n <= 10) rib.pump = seventh.pump * lower;
    if (rib.n === 11) rib.pump = (seventh.pump / 2) * lower;
  }
  d.diaphragm = load('diaphragm');
  d.lobes = ['superior lobe of left lung', 'inferior lobe of left lung', 'superior lobe of right lung', 'middle lobe of right lung', 'inferior lobe of right lung'].map(load);
  d.loops = d.lobes.map((lobe) => openLoops(lobe.rest, lobe.tris));
  d.under = [...['ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix'].map((n) => `hepatovenous segment ${n}`), 'caudate lobe of liver', 'stomach', 'spleen'].map(load);
  d.lumbar = ORD.slice(0, 5).map((o) => load(`${o} lumbar vertebra`));
  d.wall = [...d.ribs, ...d.cartilages, ...d.sternum, ...d.spine, ...d.lumbar];
  d.clavicles = SIDES.map((side) => ({ ...load(`${side} clavicle`), side }));
  d.scapulae = SIDES.map((side) => load(`${side} scapula`));

  // The changes that the app's own reckoning works out, in the form of a process file. The ribs are turned by this
  // script before it runs, and it finds them moved.
  const quiet = (kind, first) => breathing.changes.find((c) => c.kind === kind && c.parts[0] === first);
  const ribNames = (from, to) => SIDES.flatMap((side) => ORD.slice(from - 1, to).map((o) => `${side} ${o} rib`));
  const pair = (n) => SIDES.map((side) => cartilageName(side, n));
  const sternumNames = d.sternum.map((p) => p.name);
  const line = { says: 'a trial', source: 'builder: a trial' };
  d.changes = [
    { kind: 'shift', curve: 'depth', parts: sternumNames, direction: 'up', millimetres: GRAY.up * 1000, ...line },
    { kind: 'shift', curve: 'depth', parts: sternumNames, direction: 'forward', millimetres: GRAY.forward * 1000, ...line },
    { kind: 'follow', parts: [1, 2, 3, 4, 5, 6, 7].flatMap(pair), after: [...ribNames(1, 7), ...sternumNames], ...line },
    { kind: 'follow', parts: pair(8), after: [...ribNames(8, 8), ...pair(7)], ...line },
    { kind: 'follow', parts: pair(9), after: [...ribNames(9, 9), ...pair(8)], ...line },
    { kind: 'follow', parts: pair(10), after: [...ribNames(10, 10), ...pair(9)], ...line },
    { ...quiet('shift', 'diaphragm'), millimetres: GRAY.domeDown * 1000, ...(options.band ? { held: { ...quiet('shift', 'diaphragm').held, from: options.band[0], to: options.band[1] } } : {}) },
    ...breathing.changes.filter((c) => c.kind === 'follow'),
  ];
  d.followers = [];
  if (follow) {
    d.changes.push({ kind: 'follow', parts: d.clavicles.map((p) => p.name), after: ['manubrium', 'left scapula', 'right scapula'], ...line });
    d.followers = (await followers(d)).filter((f) => !options.only || options.only.test(f.name));
    // Each muscle goes with the bones it lies at, point by point: the moved ones carry it, the still ones hold it.
    const bones = [...new Set(d.followers.flatMap((f) => f.bones))];
    d.changes.push({ kind: 'follow', parts: d.followers.map((f) => f.name), after: bones, ...line });
  }
  const byName = new Map();
  const points = (name) => { if (!byName.has(name)) { try { byName.set(name, load(name)); } catch { byName.set(name, null); } } return byName.get(name); };
  const began = performance.now();
  d.engine = new PreparedChanges(d.changes, points);
  d.preparedMs = Math.round(performance.now() - began);
  d.missing = d.engine.missing;
  d.parts = byName;
  d.widthAtRest = widthUnderTheRibs(d);
  // The turn that carries a rib's front end outward and back: the eighth, ninth and tenth ribs, which Gray names
  // for it (p. 407), the seventh and the eleventh by half. The shares are the builder's. Its size: so that the angle
  // under the ribs is Gray's 26 mm wider.
  const outwardShare = options.outwardShare ?? ((n) => (n >= 8 && n <= 10 ? 1 : n === 7 || n === 11 ? 0.5 : 0));
  const sideShare = options.sideShare ?? (() => 0);
  const wider = (angle) => { for (const rib of d.ribs) { rib.outward = angle * outwardShare(rib.n); rib.bucket = (options.side ?? 0) * sideShare(rib.n); } pose(d, 1); return widthUnderTheRibs(d) - d.widthAtRest; };
  d.widerAt = [0, 0.05, 0.1, 0.2].map((angle) => [angle, mm(wider(angle))]);
  let lo = 0, hi = 0.5;
  for (let k = 0; k < 30; k++) { const midAngle = (lo + hi) / 2; if (wider(midAngle) < GRAY.widerBelow) lo = midAngle; else hi = midAngle; }
  d.bucket = (lo + hi) / 2;
  d.widerMm = mm(wider(d.bucket));
  pose(d, 0);
  // For the marks: the diaphragm's rim, the lobes' base, the joints.
  d.rim = near(d.diaphragm, d.wall, 0.002, NearPoints);
  d.base = d.lobes.map((lobe) => near(lobe, [d.diaphragm], 0.004, NearPoints));
  let top = 0;
  for (let o = 0; o < d.diaphragm.rest.length; o += 3) if (d.diaphragm.rest[o + 1] > d.diaphragm.rest[top + 1]) top = o;
  d.dome = top;
  d.joints = joints(d);
  return d;
}

/** The parts of the muscles' layer that lie at the moved wall, and the bones that each lies at. */
async function followers(d) {
  const ohb = window.ohb;
  const moving = [...d.ribs.filter((r) => r.n <= 11), ...d.cartilages, ...d.sternum, ...d.clavicles];
  const tree = new d.NearPoints(moving.map((p) => p.rest));
  const skeleton = ohb.catalog.parts.filter((p) => p.layer === 'skeleton').map((p) => { try { return load(p.name); } catch { return null; } }).filter(Boolean);
  const bones = new d.NearPoints(skeleton.map((p) => p.rest));
  const list = [];
  for (const part of ohb.catalog.parts) {
    if (part.layer !== 'muscles' || part.name === 'diaphragm') continue;
    let m;
    try { m = load(part.name); } catch { continue; }
    let touching = 0;
    const at = new Set();
    const count = m.rest.length / 3;
    for (let o = 0; o < m.rest.length; o += 3) {
      if (tree.nearest(m.rest[o], m.rest[o + 1], m.rest[o + 2], 1, 0.003).length > 0) touching++;
      if (o % 12 === 0) { const hit = bones.nearest(m.rest[o], m.rest[o + 1], m.rest[o + 2], 1, 0.02); if (hit.length > 0) at.add(skeleton[hit[0]].name); }
    }
    if (touching > 0) list.push({ ...m, touching, count, share: Math.round((touching / count) * 1000) / 1000, bones: [...at] });
  }
  return list;
}

/** Each pair that is joined at rest: how near their nearest points lie. */
function joints(d) {
  const pairs = [];
  for (const c of d.cartilages) {
    pairs.push({ kind: 'rib and its cartilage', a: c, b: d.ribs.find((r) => r.side === c.side && r.n === c.n) });
    pairs.push({ kind: 'cartilage and what it sits on', a: c, b: c.n <= 7 ? null : d.cartilages.find((k) => k.side === c.side && k.n === c.n - 1), many: c.n <= 7 ? d.sternum : null });
  }
  for (const c of d.clavicles) {
    pairs.push({ kind: 'collarbone and manubrium', a: c, b: d.sternum[0] });
    pairs.push({ kind: 'collarbone and shoulder blade', a: c, b: d.scapulae.find((s) => s.name.startsWith(c.side)) });
  }
  for (const pair of pairs) pair.rest = gap(pair, 'rest');
  return pairs;
}
function gap(pair, which) {
  const others = pair.many ?? [pair.b];
  const grid = gridOf(others.map((p) => p[which]));
  let least = 0.05;
  const a = pair.a[which];
  for (let o = 0; o < a.length; o += 3) least = Math.min(least, grid.nearest(a[o], a[o + 1], a[o + 2], least));
  return least;
}

/** Writes the pose at `share` of the deepest breath in: the ribs by this script, everything else by the app's own reckoning. */
export function pose(d, share) {
  for (const rib of d.ribs) {
    if (rib.pump === 0 && rib.bucket === 0 && rib.outward === 0) { rib.now.set(rib.rest); continue; }
    for (let o = 0; o < rib.rest.length; o += 3) ribPoint(rib, share, rib.rest[o], rib.rest[o + 1], rib.rest[o + 2], rib.now, o);
  }
  d.engine.pose({ depth: share });
}

/** Tells the app that the points were written, so that it draws them. */
export function draw(d) {
  for (const part of [...d.ribs, ...d.parts.values()]) {
    if (!part) continue;
    part.mesh.geometry.computeVertexNormals();
    part.buffers.changed();
  }
  window.ohb.viewer.invalidate();
}

/** The plan's marks of criterion P5 and what Gray gives, at one place. `heavy`: with the counts of points inside other parts. */
export function measure(d, share, heavy = true) {
  pose(d, share);
  const out = { share };
  const shift = (part) => { let y = 0, z = 0; for (let o = 0; o < part.rest.length; o += 3) { y += part.now[o + 1] - part.rest[o + 1]; z += part.now[o + 2] - part.rest[o + 2]; } const n = part.rest.length / 3; return { upMm: mm(y / n), forwardMm: mm(z / n) }; };
  out.manubrium = shift(d.sternum[0]);
  out.widerUnderTheRibsMm = mm(widthUnderTheRibs(d) - d.widthAtRest);
  out.domeDownMm = mm(d.diaphragm.rest[d.dome + 1] - d.diaphragm.now[d.dome + 1]);
  out.litres = Math.round(d.lobes.reduce((sum, lobe, i) => sum + closedVolume(lobe.now, lobe.tris, d.loops[i]), 0) * 1e6) / 1000;
  // The joints: how much farther apart than at rest, the worst of each kind.
  out.joints = {};
  for (const pair of d.joints) {
    const more = gap(pair, 'now') - pair.rest;
    const known = out.joints[pair.kind];
    if (!known || more > known.fartherMm / 1000) out.joints[pair.kind] = { fartherMm: mm(more), atRestMm: mm(pair.rest), pair: `${pair.a.name}` };
  }
  const wall = gridOf(d.wall.map((p) => p.now));
  let rim = 0;
  for (const o of d.rim) rim = Math.max(rim, wall.nearest(d.diaphragm.now[o], d.diaphragm.now[o + 1], d.diaphragm.now[o + 2], 0.03));
  out.rimToWallMostMm = mm(rim);
  const dome = gridOf([d.diaphragm.now]);
  let nearBase = 0, count = 0, worst = 0;
  d.lobes.forEach((lobe, i) => {
    for (const o of d.base[i]) {
      const far = dome.nearest(lobe.now[o], lobe.now[o + 1], lobe.now[o + 2], 0.05);
      count++;
      if (far <= 0.005) nearBase++;
      if (far > worst) worst = far;
    }
  });
  out.baseShareWithin5Mm = Math.round((nearBase / count) * 10000) / 10000;
  out.baseWorstMm = mm(worst);
  if (heavy) {
    const hard = insideCount(d.lobes, d.wall);
    out.lobesInHard = Math.round((hard.inside / hard.tested) * 10000) / 10000;
    const organs = insideCount([d.diaphragm], d.under);
    out.domeInOrgans = `${organs.inside} of ${organs.tested}`;
  }
  return out;
}

/** The collarbones and the muscles at the deepest breath in: do they stay with what they lie at, and do they keep out of the bones? */
export function following(d, share = 1) {
  const out = { muscles: d.followers.length, points: d.followers.reduce((n, f) => n + f.count, 0) };
  const hard = [...d.wall, ...d.clavicles, ...d.scapulae];
  pose(d, 0);
  const atRest = insideCount(d.followers, hard);
  // The muscles' points that touch the moved wall at rest, within 2 mm: how far from it they lie afterwards.
  const tree = new d.NearPoints(hard.map((p) => p.rest));
  const touching = d.followers.map((f) => { const list = []; for (let o = 0; o < f.rest.length; o += 3) if (tree.nearest(f.rest[o], f.rest[o + 1], f.rest[o + 2], 1, 0.002).length > 0) list.push(o); return list; });
  pose(d, share);
  const now = insideCount(d.followers, hard);
  out.pointsInsideBone = { atRest: `${atRest.inside} of ${atRest.tested}`, now: `${now.inside} of ${now.tested}` };
  const grid = gridOf(hard.map((p) => p.now));
  const far = [];
  const worst = [];
  d.followers.forEach((f, i) => {
    let most = 0;
    for (const o of touching[i]) { const v = grid.nearest(f.now[o], f.now[o + 1], f.now[o + 2], 0.03); far.push(v); if (v > most) most = v; }
    worst.push([f.name, mm(most), touching[i].length]);
  });
  far.sort((a, b) => a - b);
  out.touchingPoints = far.length;
  out.farFromBoneMm = { middle: mm(far[far.length >> 1]), p95: mm(far[Math.floor(far.length * 0.95)]), most: mm(far[far.length - 1]) };
  out.worstMuscles = worst.sort((a, b) => b[1] - a[1]).slice(0, 8);
  // The collarbones: how far their points have left one stiff piece, by the change of the distances between far points.
  out.collarbones = d.clavicles.map((c) => {
    let stretch = 0, most = 0;
    const n = c.rest.length / 3, step = Math.max(1, Math.floor(n / 60));
    for (let i = 0; i < n; i += step) for (let j = i + step; j < n; j += step) {
      const a = i * 3, b = j * 3;
      const before = Math.hypot(c.rest[a] - c.rest[b], c.rest[a + 1] - c.rest[b + 1], c.rest[a + 2] - c.rest[b + 2]);
      const after = Math.hypot(c.now[a] - c.now[b], c.now[a + 1] - c.now[b + 1], c.now[a + 2] - c.now[b + 2]);
      stretch = Math.max(stretch, Math.abs(after - before));
    }
    for (let o = 0; o < c.rest.length; o += 3) most = Math.max(most, Math.hypot(c.now[o] - c.rest[o], c.now[o + 1] - c.rest[o + 1], c.now[o + 2] - c.rest[o + 2]));
    return { name: c.name, movedMostMm: mm(most), lengthsChangedByAtMostMm: mm(stretch) };
  });
  return out;
}

/** Twenty-one places from rest to the deepest breath in, and what fails of the plan's marks. */
export function round(d, steps = 20) {
  const list = [];
  for (let k = 0; k <= steps; k++) list.push(measure(d, k / steps, k % 4 === 0));
  let back = 0;
  for (let k = 1; k < list.length; k++) back = Math.max(back, list[k - 1].litres - list[k].litres);
  const rest = list[0], deep = list[list.length - 1];
  const worstJoint = {};
  for (const step of list) for (const [kind, j] of Object.entries(step.joints)) if (!worstJoint[kind] || j.fartherMm > worstJoint[kind].fartherMm) worstJoint[kind] = { ...j, at: step.share };
  pose(d, 0);
  return {
    ribs: d.ribs.filter((r) => r.side === 'left').map((r) => ({ rib: r.n, frontUpDegrees: Math.round(r.pump * 5729.58) / 100, frontOutwardDegrees: Math.round(r.outward * 5729.58) / 100, sideUpDegrees: Math.round(r.bucket * 5729.58) / 100, frontEndMissesTheSternumByMm: r.missMm ?? null })),
    gray: { manubrium: deep.manubrium, widerUnderTheRibsMm: deep.widerUnderTheRibsMm, domeDownMm: deep.domeDownMm },
    litres: { atRest: rest.litres, deepest: deep.litres, gain: Math.round((deep.litres - rest.litres) * 1000) / 1000, largestStepBack: Math.round(back * 1e6) / 1e6 },
    lobesInHard: { atRest: rest.lobesInHard, most: Math.max(...list.filter((s) => s.lobesInHard !== undefined).map((s) => s.lobesInHard)) },
    domeInOrgans: { atRest: rest.domeInOrgans, deepest: deep.domeInOrgans },
    joints: worstJoint,
    rimToWallMm: { atRest: rest.rimToWallMostMm, most: Math.max(...list.map((s) => s.rimToWallMostMm)) },
    base: { shareAtRest: rest.baseShareWithin5Mm, shareLeast: Math.min(...list.map((s) => s.baseShareWithin5Mm)), worstMm: Math.max(...list.map((s) => s.baseWorstMm)) },
    widthUnderTheRibsAtRestMm: mm(d.widthAtRest), widerAt: d.widerAt,
    preparedMs: d.preparedMs, missing: d.missing,
  };
}

/** How long one pose takes, in thousandths of a second. */
export function timing(d, rounds = 30) {
  const times = [];
  for (let k = 0; k < rounds; k++) { const began = performance.now(); pose(d, (k % 10) / 10); times.push(performance.now() - began); }
  times.sort((a, b) => a - b);
  pose(d, 0);
  return { middleMs: Math.round(times[rounds >> 1] * 10) / 10, mostMs: Math.round(times[rounds - 1] * 10) / 10, hidden: document.hidden };
}

export async function save(value, name) {
  const response = await fetch(`http://127.0.0.1:5174/save/${name}`, { method: 'POST', body: JSON.stringify(value, null, 1) });
  return response.text();
}

/**
 * The collarbones as stiff pieces: each turns about its end at the shoulder blade, first about the line that runs
 * forward (its end at the sternum rises), then about the upright line (that end goes forward). The two turns that
 * carry that end nearest to where the manubrium goes, and by how much it misses.
 */
export function collarbones(d) {
  return d.clavicles.map((c) => {
    const hinge = middle(c.rest, near(c, d.scapulae, 0.003, d.NearPoints));
    const end = middle(c.rest, near(c, [d.sternum[0]], 0.003, d.NearPoints));
    const out = [0, 0, 0];
    const sense = (axis, k) => { turn(hinge, axis, 0.01, end[0], end[1], end[2], out, 0); return out[k] > end[k] ? 1 : -1; };
    const up = sense([0, 0, 1], 1), forward = sense([0, 1, 0], 2);
    let best = { miss: Infinity };
    for (let i = 0; i <= 300; i++) for (let j = 0; j <= 300; j++) {
      const a = (i / 300) * 0.35, b = (j / 300) * 0.25;
      turn(hinge, [0, 0, 1], a * up, end[0], end[1], end[2], out, 0);
      turn(hinge, [0, 1, 0], b * forward, out[0], out[1], out[2], out, 0);
      const miss = Math.hypot(out[0] - end[0], out[1] - end[1] - GRAY.up, out[2] - end[2] - GRAY.forward);
      if (miss < best.miss) best = { miss, a, b, sideways: out[0] - end[0] };
    }
    return { name: c.name, lengthMm: mm(Math.hypot(end[0] - hinge[0], end[1] - hinge[1], end[2] - hinge[2])), endUpDegrees: Math.round(best.a * 5729.58) / 100, endForwardDegrees: Math.round(best.b * 5729.58) / 100, endMissesTheManubriumByMm: mm(best.miss), endGoesSidewaysMm: mm(best.sideways) };
  });
}

/** What else lies at the moved wall, within 3 mm at rest, in every layer that is loaded: the parts that this trial does not move. */
export function atTheWall(d) {
  const ohb = window.ohb;
  const moving = [...d.ribs.filter((r) => r.n <= 11), ...d.cartilages, ...d.sternum];
  const tree = new d.NearPoints(moving.map((p) => p.rest));
  const moved = new Set([...d.engine.movedParts(), ...d.ribs.map((r) => r.name)]);
  const out = {};
  ohb.catalog.parts.forEach((part, index) => {
    if (moved.has(part.name)) return;
    const buffers = ohb.model.poseBuffers(index);
    if (!buffers) return;
    let touching = 0;
    for (let o = 0; o < buffers.rest.length; o += 3) if (tree.nearest(buffers.rest[o], buffers.rest[o + 1], buffers.rest[o + 2], 1, 0.003).length > 0) touching++;
    if (touching === 0) return;
    const layer = (out[part.layer] ??= { parts: 0, points: 0, names: [] });
    layer.parts++;
    layer.points += touching;
    layer.names.push(`${part.name} (${touching})`);
  });
  for (const layer of Object.values(out)) layer.names = layer.names.sort((a, b) => Number(b.match(/\((\d+)\)$/)[1]) - Number(a.match(/\((\d+)\)$/)[1])).slice(0, 14);
  return out;
}
