/**
 * The instrument for the deep breath as the app plays it. Read by the page of the builder's preview, never by the app:
 *   const t = await import('/docs/workstreams/archive/2026/2026-12-16-feat-processes/trial/deep-measures.js');
 *   const m = await t.prepare();          // chooses the process and reads the parts once
 *   await t.round(m);                     // every half per cent of the breath; the answer is m.result
 *   t.leave(m)                            // "Leave", and what is left behind
 * It reads the state and the drawn points and holds them to the file and to the plan's marks. The wall moves here,
 * so the diaphragm's rim and the lobes are measured against the wall as it is drawn, not as it stands at rest.
 * Lengths are metres, as in the model: x to the left, y up, z to the front.
 */
import { closedVolume, gridOf, insideCount, openLoops } from './breathing-measures.js';
import { looks, state } from './heart-measures.js';

const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
const SIDES = ['left', 'right'];
const GRAY = { up: 0.030, forward: 0.014, dome: 0.030 };
const mm = (v) => Math.round(v * 100000) / 100;
const cartilageName = (side, n) => (n <= 7 ? `${side} ${ORD[n - 1]} costal cartilage` : `${side} costal cartilage of ${ORD[n - 1]} rib`);
const solidKind = (kind) => kind.startsWith('base') || kind.startsWith('solid') || kind.startsWith('mark');
const frames = (n) => new Promise((done) => { const step = () => (n-- > 0 ? requestAnimationFrame(step) : done()); step(); });

function load(name) {
  const ohb = window.ohb;
  const index = ohb.catalog.parts.findIndex((p) => p.name === name);
  if (index < 0) throw new Error(`no part named ${name}`);
  const buffers = ohb.model.poseBuffers(index);
  if (!buffers) throw new Error(`${name} is not loaded`);
  return { name, index, rest: buffers.rest, now: buffers.positions, tris: ohb.model.meshes[index].geometry.index.array };
}

/** The places in `part` of its points within `within` of the others at rest; none so near, its nearest point. */
function near(part, others, within) {
  const grid = gridOf(others.map((p) => p.rest));
  const list = [];
  let best = Infinity, bestAt = 0;
  for (let o = 0; o < part.rest.length; o += 3) {
    const d = grid.nearest(part.rest[o], part.rest[o + 1], part.rest[o + 2], 0.05);
    if (d <= within) list.push(o);
    if (d < best) { best = d; bestAt = o; }
  }
  return list.length > 0 ? list : [bestAt];
}
const middle = (points, list) => {
  let x = 0, y = 0, z = 0;
  for (const o of list) { x += points[o]; y += points[o + 1]; z += points[o + 2]; }
  return [x / list.length, y / list.length, z / list.length];
};
/** How near the nearest points of two parts, or of a part and several, lie: at rest or now. `grids` keeps each grid for one place. */
function gap(pair, which, grids = new Map()) {
  const key = pair.many ?? pair.b;
  let grid = grids.get(key);
  if (!grid) grids.set(key, (grid = gridOf((pair.many ?? [pair.b]).map((p) => p[which]))));
  let least = 0.05;
  const a = pair.a[which];
  // The point that was nearest at rest is asked first: with it the reach is small at once, and the search is short.
  if (pair.first !== undefined) least = Math.min(least, grid.nearest(a[pair.first], a[pair.first + 1], a[pair.first + 2], least));
  let first = 0;
  for (let o = 0; o < a.length; o += 3) {
    const d = grid.nearest(a[o], a[o + 1], a[o + 2], least);
    if (d < least) { least = d; first = o; }
  }
  if (pair.first === undefined) pair.first = first;
  return least;
}
/** By how much the distances between a part's own points have changed, at most: 0 for a stiff piece. */
function bent(part) {
  let most = 0;
  const n = part.rest.length / 3, step = Math.max(1, Math.floor(n / 60));
  for (let i = 0; i < n; i += step) for (let j = i + step; j < n; j += step) {
    const a = i * 3, b = j * 3;
    const before = Math.hypot(part.rest[a] - part.rest[b], part.rest[a + 1] - part.rest[b + 1], part.rest[a + 2] - part.rest[b + 2]);
    const after = Math.hypot(part.now[a] - part.now[b], part.now[a + 1] - part.now[b + 1], part.now[a + 2] - part.now[b + 2]);
    most = Math.max(most, Math.abs(after - before));
  }
  return most;
}

/** Chooses the process at its start and reads the parts once. */
export async function prepare(id = 'deep-breath') {
  const ohb = window.ohb;
  await ohb.whenLoaded();
  const before = { state: state(), view: ohb.getView(), looks: looks() };
  await ohb.chooseAnimation(id, 0);
  await ohb.whenLoaded();
  for (let i = 0; i < 120 && (ohb.state().stride.waiting.length > 0 || ohb.state().move.status !== 'ready'); i++) await new Promise((r) => setTimeout(r, 250));
  await frames(2);
  const file = await import('/src/content/processes.ts');
  const m = { id, before, afterChoice: { view: ohb.getView() }, process: file.PROCESSES.find((p) => p.id === id) };
  m.spine = [...ORD.map((o) => `${o} thoracic vertebra`), ...ORD.slice(0, 5).map((o) => `${o} lumbar vertebra`)].map(load);
  m.sternum = ['manubrium', 'body of sternum', 'xiphoid process'].map(load);
  m.ribs = SIDES.flatMap((side) => ORD.map((o, k) => ({ ...load(`${side} ${o} rib`), side, n: k + 1 })));
  m.cartilages = SIDES.flatMap((side) => Array.from({ length: 10 }, (_, k) => ({ ...load(cartilageName(side, k + 1)), side, n: k + 1 })));
  m.clavicles = SIDES.map((side) => ({ ...load(`${side} clavicle`), side }));
  m.scapulae = SIDES.map((side) => ({ ...load(`${side} scapula`), side }));
  m.diaphragm = load('diaphragm');
  m.lobes = ['superior lobe of left lung', 'inferior lobe of left lung', 'superior lobe of right lung', 'middle lobe of right lung', 'inferior lobe of right lung'].map(load);
  m.under = [...['ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix'].map((n) => `hepatovenous segment ${n}`), 'caudate lobe of liver', 'stomach', 'spleen'].map(load);
  m.wall = [...m.ribs, ...m.cartilages, ...m.sternum, ...m.spine];
  m.loops = m.lobes.map((lobe) => openLoops(lobe.rest, lobe.tris));
  let top = 0;
  for (let o = 0; o < m.diaphragm.rest.length; o += 3) if (m.diaphragm.rest[o + 1] > m.diaphragm.rest[top + 1]) top = o;
  m.dome = top;
  m.rim = near(m.diaphragm, m.wall, 0.002);
  m.base = m.lobes.map((lobe) => near(lobe, [m.diaphragm], 0.004));
  // The front end of each of the first seven ribs, and each rib's end at the spine.
  for (const rib of m.ribs) {
    rib.head = near(rib, m.spine, 0.003);
    const cartilage = m.cartilages.find((c) => c.side === rib.side && c.n === rib.n);
    rib.front = cartilage ? near(rib, [cartilage], 0.003) : null;
  }
  // The pairs that are joined at rest.
  m.joints = [];
  for (const c of m.cartilages) {
    m.joints.push({ kind: 'rib and its cartilage', a: c, b: m.ribs.find((r) => r.side === c.side && r.n === c.n) });
    m.joints.push({ kind: 'cartilage and what it sits on', a: c, b: c.n <= 7 ? null : m.cartilages.find((k) => k.side === c.side && k.n === c.n - 1), many: c.n <= 7 ? m.sternum : null });
  }
  for (const c of m.clavicles) {
    m.joints.push({ kind: 'collarbone and breastbone', a: c, b: m.sternum[0] });
    m.joints.push({ kind: 'collarbone and shoulder blade', a: c, b: m.scapulae.find((s) => s.side === c.side) });
  }
  for (const rib of m.ribs) m.joints.push({ kind: 'rib and spine', a: rib, many: m.spine });
  const atRest = new Map();
  for (const pair of m.joints) pair.rest = gap(pair, 'rest', atRest);
  const stride = ohb.state().stride;
  m.taking = new Set(stride.takesPart);
  m.seeThrough = new Set(stride.seeThrough);
  return m;
}

/** The measures at one place of the breath. `heavy`: with the two counts of points inside other parts, which take the longest. */
export function at(m, place, heavy = true) {
  const ohb = window.ohb;
  const began = performance.now();
  ohb.setStride(place);
  const out = { at: place, poseMs: performance.now() - began };
  const s = ohb.state().stride;
  out.depth = s.curves.depth;
  // The state against the file: the rows at work, the named part of the breath, the marked parts.
  const rows = m.process.rows.filter((row) => row.active.some((a) => place >= a.from && place < a.to));
  out.rowsWrong = JSON.stringify(s.working) !== JSON.stringify(rows.map((row) => row.name));
  out.phaseWrong = s.phase !== m.process.phases.find((p) => place >= p.from && place < p.to).id;
  out.markedWrong = JSON.stringify([...s.marked].sort()) !== JSON.stringify(rows.filter((row) => row.marks !== false).flatMap((row) => row.parts).sort());
  const d = m.diaphragm;
  out.domeDownMm = mm(d.rest[m.dome + 1] - d.now[m.dome + 1]);
  const way = (part) => { let y = 0, z = 0; for (let o = 0; o < part.rest.length; o += 3) { y += part.now[o + 1] - part.rest[o + 1]; z += part.now[o + 2] - part.rest[o + 2]; } const n = part.rest.length / 3; return [y / n, z / n]; };
  const top = way(m.sternum[0]);
  out.manubriumUpMm = mm(top[0]);
  out.manubriumForwardMm = mm(top[1]);
  out.litresExact = m.lobes.reduce((sum, lobe, i) => sum + closedVolume(lobe.now, lobe.tris, m.loops[i]), 0) * 1000;
  out.litres = Math.round(out.litresExact * 1000) / 1000;
  out.joints = {};
  const grids = new Map();
  for (const pair of m.joints) {
    const more = gap(pair, 'now', grids) - pair.rest;
    const known = out.joints[pair.kind];
    if (!known || more > known.farther) out.joints[pair.kind] = { farther: more, fartherMm: mm(more), atRestMm: mm(pair.rest), pair: pair.a.name };
  }
  const wall = gridOf(m.wall.map((p) => p.now));
  let rim = 0;
  for (const o of m.rim) rim = Math.max(rim, wall.nearest(d.now[o], d.now[o + 1], d.now[o + 2], 0.03));
  out.rimMostMm = mm(rim);
  const dome = gridOf([d.now]);
  let nearBase = 0, count = 0, worst = 0;
  m.lobes.forEach((lobe, i) => {
    for (const o of m.base[i]) {
      const far = dome.nearest(lobe.now[o], lobe.now[o + 1], lobe.now[o + 2], 0.05);
      count++;
      if (far <= 0.005) nearBase++;
      if (far > worst) worst = far;
    }
  });
  out.baseShare = Math.round((nearBase / count) * 10000) / 10000;
  out.baseWorstMm = mm(worst);
  out.bentMostMm = mm(Math.max(...[...m.ribs, ...m.clavicles, ...m.sternum].map(bent)));
  if (heavy) {
    const hard = insideCount(m.lobes, m.wall);
    out.lobesInHard = Math.round((hard.inside / hard.tested) * 10000) / 10000;
    const organs = insideCount([d], m.under);
    out.domeInOrgans = organs.inside;
    out.domeTested = organs.tested;
  }
  out.looks = looks();
  return out;
}

/** Every half per cent of the breath, a few places at a time so that the page stays alive. The answer is in `m.result`. */
export async function round(m, { heavyEvery = 2 } = {}) {
  const ohb = window.ohb;
  const names = ohb.catalog.parts.map((p) => p.name);
  const steps = [];
  const kinds = new Map();
  m.progress = 0;
  for (let k = 0; k < 200; k++) {
    const step = at(m, k / 2, k % heavyEvery === 0);
    step.looks.forEach((kind, i) => { let set = kinds.get(i); if (!set) kinds.set(i, (set = new Set())); set.add(kind); });
    delete step.looks;
    steps.push(step);
    m.progress = k + 1;
    if (k % 4 === 3) await new Promise((r) => setTimeout(r, 0));
  }
  const rest = steps[0];
  const turn = m.process.phases[0].to;
  const deepest = at(m, turn, true);
  // What Gray gives, at the deepest place: the front ends of the first seven ribs against the way of the breastbone.
  const ends = m.ribs.filter((r) => r.front && r.n <= 7).map((rib) => {
    const a = middle(rib.rest, rib.front), b = middle(rib.now, rib.front);
    return { rib: `${rib.side} ${rib.n}`, upMm: mm(b[1] - a[1]), forwardMm: mm(b[2] - a[2]), sidewaysMm: mm(b[0] - a[0]), fromTheSternumsWayMm: mm(Math.hypot(b[1] - a[1] - GRAY.up, b[2] - a[2] - GRAY.forward)) };
  });
  const frontRises = m.ribs.filter((r) => r.n <= 11).map((rib) => {
    // Every rib that turns lifts its end farthest from the spine.
    const h = middle(rib.rest, rib.head);
    let far = 0, most = -1;
    for (let o = 0; o < rib.rest.length; o += 3) { const v = Math.hypot(rib.rest[o] - h[0], rib.rest[o + 1] - h[1], rib.rest[o + 2] - h[2]); if (v > most) { most = v; far = o; } }
    return mm(rib.now[far + 1] - rib.rest[far + 1]);
  });
  // Where the sheet stands inside the organs under it, at the deepest place: each such point, by the organ.
  const found = [];
  insideCount([m.diaphragm], m.under, found);
  const byOrgan = {};
  for (const [name] of found) byOrgan[name] = (byOrgan[name] ?? 0) + 1;
  const worstOrgan = Object.entries(byOrgan).sort((a, b) => b[1] - a[1])[0]?.[0];
  const cluster = found.filter(([name]) => name === worstOrgan);
  const centre = cluster.length > 0 ? [1, 2, 3].map((k) => Math.round((cluster.reduce((sum, p) => sum + p[k], 0) / cluster.length) * 10000) / 10000) : null;
  // The organs under the dome: how far each goes, its point that goes most and its point that goes least.
  const travel = Object.fromEntries(m.under.map((part) => {
    let most = 0, least = Infinity;
    for (let o = 0; o < part.rest.length; o += 3) { const v = part.rest[o + 1] - part.now[o + 1]; if (v > most) most = v; if (v < least) least = v; }
    return [part.name, { mostDownMm: mm(most), leastDownMm: mm(least) }];
  }));
  const deepState = ohb.state().stride;
  let back = 0;
  for (let k = 1; k <= steps.length; k++) {
    const now = steps[k % steps.length], before = steps[k - 1];
    const stepBack = before.at < turn ? before.litresExact - now.litresExact : now.litresExact - before.litresExact;
    if (stepBack > back) back = stepBack;
  }
  const heavy = steps.filter((s) => s.lobesInHard !== undefined);
  const worstJoint = {};
  for (const step of steps) for (const [kind, j] of Object.entries(step.joints)) if (!worstJoint[kind] || j.farther > worstJoint[kind].farther) worstJoint[kind] = { ...j, at: step.at };
  for (const j of Object.values(worstJoint)) delete j.farther;
  const pose = steps.map((s) => s.poseMs).sort((a, b) => a - b);
  // P3: a part that takes part and is not said to be see-through is solid at every place; every other part never is.
  const takingSeeThrough = [...kinds].filter(([i, set]) => m.taking.has(names[i]) && !m.seeThrough.has(names[i]) && [...set].some((kind) => !solidKind(kind))).map(([i]) => names[i]);
  const othersSolid = [...kinds].filter(([i, set]) => !(m.taking.has(names[i]) && !m.seeThrough.has(names[i])) && [...set].some((kind) => solidKind(kind) && !kind.endsWith('hidden'))).map(([i]) => names[i]);
  const switching = [...kinds].filter(([, set]) => new Set([...set].map(solidKind)).size > 1).map(([i]) => names[i]);
  const count = {};
  for (const [, set] of kinds) { const key = [...set].sort().join(' / '); count[key] = (count[key] ?? 0) + 1; }
  ohb.setStride(0);
  m.result = {
    process: m.id, revision: ohb.catalog.index.revision, places: steps.length, size: [innerWidth, innerHeight], hidden: document.hidden,
    layers: ohb.state().layers.filter((l) => l.visible).map((l) => l.id),
    p1: { wrongRows: steps.filter((s) => s.rowsWrong).length, wrongPhases: steps.filter((s) => s.phaseWrong).length, wrongMarked: steps.filter((s) => s.markedWrong).length, legend: [...document.querySelectorAll('.move-legend li')].map((li) => li.textContent.trim()), speeds: [...document.querySelectorAll('select[aria-label=Speed] option')].map((o) => o.textContent) },
    gray: {
      deepestAt: steps.reduce((a, b) => (b.domeDownMm > a.domeDownMm ? b : a)).at,
      domeDownMm: deepest.domeDownMm, manubriumUpMm: deepest.manubriumUpMm, manubriumForwardMm: deepest.manubriumForwardMm,
      frontEndsOfTheFirstSevenRibs: ends, farEndOfEachTurnedRibRisesMm: { least: Math.min(...frontRises), most: Math.max(...frontRises) },
    },
    p5: {
      litresAtRest: rest.litres, litresMost: Math.max(...steps.map((s) => s.litres)), litresMostAt: steps.reduce((a, b) => (b.litresExact > a.litresExact ? b : a)).at, breathingInEndsAt: turn,
      gainLitres: Math.round((Math.max(...steps.map((s) => s.litres)) - rest.litres) * 1000) / 1000, largestStepBackLitres: Math.round(back * 1e6) / 1e6,
      lobesInHard: { placesRead: heavy.length, atRest: rest.lobesInHard, most: Math.max(...heavy.map((s) => s.lobesInHard)) },
      joints: worstJoint,
      rim: { points: m.rim.length, atRestMm: rest.rimMostMm, mostMm: Math.max(...steps.map((s) => s.rimMostMm)) },
      base: { points: m.base.reduce((n, list) => n + list.length, 0), shareAtRest: rest.baseShare, shareLeast: Math.min(...steps.map((s) => s.baseShare)), worstMm: Math.max(...steps.map((s) => s.baseWorstMm)) },
      domeInOrgans: { placesRead: heavy.length, tested: rest.domeTested, atRest: rest.domeInOrgans, most: Math.max(...heavy.map((s) => s.domeInOrgans)), mostAt: heavy.reduce((a, b) => (b.domeInOrgans > a.domeInOrgans ? b : a)).at, atTheDeepest: deepest.domeInOrgans, byOrgan, worstOrgan, middleOfItsPoints: centre },
    },
    stiff: { ribsCollarbonesAndBreastboneBentAtMostMm: Math.max(...steps.map((s) => s.bentMostMm)) },
    under: travel,
    p3: { switchingBetweenSolidAndSeeThrough: switching.length, takingPartNotSolid: takingSeeThrough, othersDrawnSolid: othersSolid.length, kinds: count },
    p11: { poseMs: { middle: Math.round(pose[100] * 10) / 10, p95: Math.round(pose[190] * 10) / 10, most: Math.round(pose[199] * 10) / 10 }, preparedMs: deepState.preparedMs, partsMoved: Object.keys(deepState.moved).length, waiting: deepState.waiting },
    movedMostMm: Object.entries(deepState.moved).sort((a, b) => b[1] - a[1]).slice(0, 6),
  };
  return m.result;
}

/** "Leave": what differs from before the choice, and how far any touched part lies from rest. */
export function leave(m) {
  const ohb = window.ohb;
  const moved = Object.keys(ohb.state().stride.moved);
  ohb.chooseAnimation(null);
  const after = { state: state(), view: ohb.getView(), looks: looks() };
  let far = 0;
  for (const name of moved) {
    const part = load(name);
    for (let o = 0; o < part.rest.length; o++) far = Math.max(far, Math.abs(part.now[o] - part.rest[o]));
  }
  const differs = [];
  const walk = (a, b, path) => {
    if (JSON.stringify(a) === JSON.stringify(b)) return;
    if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a)) for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) walk(a[key], b[key], `${path}.${key}`);
    else differs.push(path === 'state.layers' ? { path, switchedOn: b.filter((l, i) => l.visible && !a[i].visible).map((l) => l.id) } : { path, before: a, after: b });
  };
  walk(m.before.state, after.state, 'state');
  const shown = m.before.looks.map((kind) => kind !== 'not loaded' && !kind.endsWith(' hidden'));
  return {
    partsTouched: moved.length, farthestFromRestMm: mm(far), stateDiffers: differs,
    viewSame: JSON.stringify(m.before.view) === JSON.stringify(after.view),
    viewAfterChoiceSame: JSON.stringify(m.before.view) === JSON.stringify(m.afterChoice.view),
    looksDifferOfPartsShownBefore: after.looks.filter((kind, i) => shown[i] && kind !== m.before.looks[i]).length,
  };
}

/** The same breath with another band in which the sheet goes part of the way, in the page's memory alone: the fifth mark, the dome's way and the gain. */
export async function bands(list = [[4, 40], [4, 50], [4, 60], [4, 70], [4, 75], [4, 80], [4, 96], [10, 75], [20, 75]]) {
  const ohb = window.ohb;
  await ohb.whenLoaded();
  if (ohb.state().stride) { ohb.chooseAnimation(null); await frames(2); }
  for (const layer of ['skeleton', 'muscles', 'organs']) await ohb.setLayerVisible(layer, true);
  await ohb.whenLoaded();
  const { PreparedChanges } = await import('/src/model/changes.ts');
  const file = await import('/src/content/processes.ts');
  const process = file.PROCESSES.find((p) => p.id === 'deep-breath');
  const parts = new Map();
  const points = (name) => { if (!parts.has(name)) { try { const p = load(name); parts.set(name, { ...p, positions: p.now }); } catch { parts.set(name, null); } } return parts.get(name); };
  const diaphragm = load('diaphragm');
  const under = [...['ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix'].map((n) => `hepatovenous segment ${n}`), 'caudate lobe of liver', 'stomach', 'spleen'].map(load);
  const lobes = ['superior lobe of left lung', 'inferior lobe of left lung', 'superior lobe of right lung', 'middle lobe of right lung', 'inferior lobe of right lung'].map(load);
  const loops = lobes.map((lobe) => openLoops(lobe.rest, lobe.tris));
  const base = lobes.map((lobe) => near(lobe, [diaphragm], 0.004));
  let top = 0;
  for (let o = 0; o < diaphragm.rest.length; o += 3) if (diaphragm.rest[o + 1] > diaphragm.rest[top + 1]) top = o;
  const litres = () => Math.round(lobes.reduce((sum, lobe, i) => sum + closedVolume(lobe.now, lobe.tris, loops[i]), 0) * 1e6) / 1000;
  const out = [];
  for (const [from, to] of list) {
    const changes = process.changes.map((c) => (c.kind === 'shift' && c.held ? { ...c, held: { ...c.held, from, to } } : c));
    const engine = new PreparedChanges(changes, points);
    engine.pose({ depth: 0 });
    const atRest = insideCount([diaphragm], under);
    const before = litres();
    let most = 0, mostAt = 0, least = 1;
    for (let k = 1; k <= 10; k++) {
      engine.pose({ depth: k / 10 });
      const n = insideCount([diaphragm], under).inside;
      if (n > most) { most = n; mostAt = k / 10; }
      const dome = gridOf([diaphragm.now]);
      let nearBase = 0, count = 0;
      lobes.forEach((lobe, i) => { for (const o of base[i]) { count++; if (dome.nearest(lobe.now[o], lobe.now[o + 1], lobe.now[o + 2], 0.05) <= 0.005) nearBase++; } });
      least = Math.min(least, nearBase / count);
    }
    out.push({ band: `${from} to ${to}`, domeDownMm: mm(diaphragm.rest[top + 1] - diaphragm.now[top + 1]), sheetInOrgansAtRest: atRest.inside, sheetInOrgansMost: most, mostAtDepth: mostAt, tested: atRest.tested, gainLitres: Math.round((litres() - before) * 1000) / 1000, baseShareLeast: Math.round(least * 10000) / 10000 });
    engine.rest();
    await new Promise((r) => setTimeout(r, 0));
  }
  return out;
}

/**
 * The organs under the dome and the heart at the deepest place: how many of their points rise, and how far. And, in the
 * page's memory alone, two other ways that are not built: the organs under the dome carried down as stiff pieces by the
 * dome's own 30 millimetres, and the heart following the sheet as one stiff piece.
 */
export async function organs() {
  const ohb = window.ohb;
  await ohb.whenLoaded();
  if (ohb.state().stride) { ohb.chooseAnimation(null); await frames(2); }
  for (const layer of ['skeleton', 'muscles', 'organs']) await ohb.setLayerVisible(layer, true);
  await ohb.whenLoaded();
  const { PreparedChanges } = await import('/src/model/changes.ts');
  const file = await import('/src/content/processes.ts');
  const process = file.PROCESSES.find((p) => p.id === 'deep-breath');
  const parts = new Map();
  const points = (name) => { if (!parts.has(name)) { try { const p = load(name); parts.set(name, { ...p, positions: p.now }); } catch { parts.set(name, null); } } return parts.get(name); };
  const diaphragm = load('diaphragm');
  const liver = [...['ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix'].map((n) => `hepatovenous segment ${n}`), 'caudate lobe of liver'];
  const groups = { liver: liver.map(load), stomach: [load('stomach')], spleen: [load('spleen')] };
  const under = Object.values(groups).flat();
  const pericardium = load('pericardium');
  const heart = { 'wall of the ventricles': [load('wall of ventricle')], pericardium: [pericardium] };
  const travel = () => Object.fromEntries(Object.entries({ ...groups, ...heart }).map(([name, list]) => {
    let up = 0, down = 0, rising = 0, count = 0, volume = 0, before = 0;
    for (const part of list) {
      for (let o = 0; o < part.rest.length; o += 3) {
        const v = part.now[o + 1] - part.rest[o + 1];
        count++;
        if (v > 0.001) rising++;
        if (v > up) up = v;
        if (-v > down) down = -v;
      }
      volume += closedVolume(part.now, part.tris, []);
      before += closedVolume(part.rest, part.tris, []);
    }
    return [name, { mostUpMm: mm(up), mostDownMm: mm(down), shareOfPointsThatRise: Math.round((rising / count) * 1000) / 1000, volumeAgainstRest: Math.round((volume / before) * 1000) / 1000 }];
  }));
  const out = {};
  const ways = {
    'as the file has it: each organ follows the sheet, point by point': process.changes,
    'not built: the liver, the stomach and the spleen go down as stiff pieces by 30 millimetres': process.changes.map((c) => (c.kind === 'follow' && c.parts.some((name) => under.some((part) => part.name === name))
      ? { kind: 'shift', curve: 'depth', parts: c.parts, direction: 'down', millimetres: 30, says: c.says, source: c.source } : c)),
    'not built: the heart and its pericardium follow the sheet as one stiff piece': process.changes.map((c) => (c.kind === 'follow' && c.parts.includes('pericardium') ? { ...c, whole: true } : c)),
  };
  out['at rest'] = { sheetInOrgans: (({ inside, tested }) => `${inside} of ${tested}`)(insideCount([diaphragm], under)), sheetInPericardium: (({ inside, tested }) => `${inside} of ${tested}`)(insideCount([diaphragm], [pericardium])) };
  for (const [name, changes] of Object.entries(ways)) {
    const engine = new PreparedChanges(changes, points);
    engine.pose({ depth: 1 });
    const inside = insideCount([diaphragm], under);
    const inHeart = insideCount([diaphragm], [pericardium]);
    out[name] = { sheetInOrgans: `${inside.inside} of ${inside.tested}`, sheetInPericardium: `${inHeart.inside} of ${inHeart.tested}`, organs: travel() };
    engine.rest();
    await new Promise((r) => setTimeout(r, 0));
  }
  return out;
}

export async function save(value, name) {
  const response = await fetch(`http://127.0.0.1:5174/save/${name}`, { method: 'POST', body: JSON.stringify(value, null, 1) });
  return response.text();
}
