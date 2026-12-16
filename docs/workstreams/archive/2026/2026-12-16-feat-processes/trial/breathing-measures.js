// The measures of quiet breathing as the app itself draws it: criteria P3, P4,
// P5 and P10 of the plan. It changes no file and no code of the app: it asks the
// running app for the drawn points and for how each part is drawn.
//
// Run in the app's page (the dev server), with nothing chosen:
//   const b = await import('/docs/workstreams/archive/2026/2026-12-16-feat-processes/trial/breathing-measures.js');
//   const m = await b.prepare('breathing');   // chooses the process and reads the parts once
//   await b.round(m);                         // every half per cent; the answer is in m.result
//   b.leave(m)                                // "Leave", and what is left behind
//   await b.clock('breathing', 5)             // five breaths by the page's clock
//
// Lengths are metres, as in the model: x to the left, y up, z to the front.
// The limits named here (0.02, 1 mm, 5 mm, 0.001 litre) are the plan's.

const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
const both = (f) => ['left', 'right'].flatMap(f);
const NAMES = {
  lobes: ['superior lobe of left lung', 'inferior lobe of left lung', 'superior lobe of right lung', 'middle lobe of right lung', 'inferior lobe of right lung'],
  ribs: both((side) => ORD.map((o) => `${side} ${o} rib`)),
  cartilages: both((side) => [...ORD.slice(0, 7).map((o) => `${side} ${o} costal cartilage`), ...ORD.slice(7, 10).map((o) => `${side} costal cartilage of ${o} rib`)]),
  sternum: ['manubrium', 'body of sternum', 'xiphoid process'],
  spine: [...ORD.map((o) => `${o} thoracic vertebra`), ...ORD.slice(0, 5).map((o) => `${o} lumbar vertebra`)],
  under: [...['ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix'].map((n) => `hepatovenous segment ${n}`), 'caudate lobe of liver', 'stomach', 'spleen'],
};

function load(name) {
  const ohb = window.ohb;
  const index = ohb.catalog.parts.findIndex((p) => p.name === name);
  if (index < 0) throw new Error(`no part named ${name}`);
  const buffers = ohb.model.poseBuffers(index);
  if (!buffers) throw new Error(`${name} is not loaded`);
  return { name, index, rest: buffers.rest, now: buffers.positions, tris: ohb.model.meshes[index].geometry.index.array };
}

/** Points sorted into cells; `nearest` gives the distance from a place to the nearest of them, or `reach` if none is that near. */
export function gridOf(sets, cell = 0.005) {
  const map = new Map();
  const key = (x, y, z) => (x + 512) * 1048576 + (y + 512) * 1024 + (z + 512);
  for (const points of sets) {
    for (let i = 0; i < points.length; i += 3) {
      const k = key(Math.floor(points[i] / cell), Math.floor(points[i + 1] / cell), Math.floor(points[i + 2] / cell));
      let list = map.get(k);
      if (!list) map.set(k, (list = []));
      list.push(points[i], points[i + 1], points[i + 2]);
    }
  }
  const nearest = (x, y, z, reach) => {
    const cx = Math.floor(x / cell), cy = Math.floor(y / cell), cz = Math.floor(z / cell);
    let best = reach;
    const rings = Math.ceil(reach / cell);
    for (let ring = 0; ring <= rings; ring++) {
      // The rings before this one hold every point nearer than this.
      if (best <= (ring - 1) * cell) break;
      for (let a = -ring; a <= ring; a++) for (let b = -ring; b <= ring; b++) for (let c = -ring; c <= ring; c++) {
        if (Math.max(Math.abs(a), Math.abs(b), Math.abs(c)) !== ring) continue;
        const list = map.get(key(cx + a, cy + b, cz + c));
        if (!list) continue;
        for (let i = 0; i < list.length; i += 3) {
          const d = Math.hypot(list[i] - x, list[i + 1] - y, list[i + 2] - z);
          if (d < best) best = d;
        }
      }
    }
    return best;
  };
  return { nearest };
}

function signedVolume(points, tris) {
  let v = 0;
  for (let i = 0; i < tris.length; i += 3) {
    const a = tris[i] * 3, b = tris[i + 1] * 3, c = tris[i + 2] * 3;
    v += points[a] * (points[b + 1] * points[c + 2] - points[b + 2] * points[c + 1])
      - points[a + 1] * (points[b] * points[c + 2] - points[b + 2] * points[c])
      + points[a + 2] * (points[b] * points[c + 1] - points[b + 1] * points[c]);
  }
  return v / 6;
}

/** The loops of edges that belong to one triangle only, after points at one place are taken as one. As the trial of slice 0 had it. */
export function openLoops(rest, tris) {
  const same = new Map(), id = new Int32Array(rest.length / 3);
  for (let i = 0; i < id.length; i++) {
    const k = `${Math.round(rest[i * 3] * 1e6)},${Math.round(rest[i * 3 + 1] * 1e6)},${Math.round(rest[i * 3 + 2] * 1e6)}`;
    if (!same.has(k)) same.set(k, i);
    id[i] = same.get(k);
  }
  const edges = new Map();
  for (let i = 0; i < tris.length; i += 3) {
    for (let e = 0; e < 3; e++) {
      const a = id[tris[i + e]], b = id[tris[i + ((e + 1) % 3)]];
      if (a === b) continue;
      const k = a < b ? `${a},${b}` : `${b},${a}`;
      const known = edges.get(k);
      if (known) known.n++; else edges.set(k, { n: 1, a, b });
    }
  }
  const open = [...edges.values()].filter((e) => e.n === 1);
  const next = new Map(open.map((e) => [e.a, e.b]));
  const loops = [], seen = new Set();
  for (const e of open) {
    if (seen.has(e.a)) continue;
    const loop = [];
    let at = e.a;
    while (at !== undefined && !seen.has(at)) { seen.add(at); loop.push(at); at = next.get(at); }
    if (loop.length >= 3 && at === e.a) loops.push(loop);
  }
  return loops;
}

/** The volume with every loop of open edges closed by a fan to its middle. */
export function closedVolume(points, tris, loops) {
  let v = signedVolume(points, tris);
  for (const loop of loops) {
    let cx = 0, cy = 0, cz = 0;
    for (const i of loop) { cx += points[i * 3]; cy += points[i * 3 + 1]; cz += points[i * 3 + 2]; }
    cx /= loop.length; cy /= loop.length; cz /= loop.length;
    for (let k = 0; k < loop.length; k++) {
      const b = loop[k] * 3, a = loop[(k + 1) % loop.length] * 3;
      v += (points[a] * (points[b + 1] * cz - points[b + 2] * cy) - points[a + 1] * (points[b] * cz - points[b + 2] * cx) + points[a + 2] * (points[b] * cy - points[b + 1] * cx)) / 6;
    }
  }
  return v;
}

function boxOf(points) {
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < points.length; i += 3) for (let k = 0; k < 3; k++) { const v = points[i + k]; if (v < min[k]) min[k] = v; if (v > max[k]) max[k] = v; }
  return { min, max };
}

/** Is the place inside the surface? The data build's own test: crossings of a ray along x. */
function isInside(x, y, z, solid) {
  const { min, max, points, tris } = solid;
  if (x < min[0] || x > max[0] || y < min[1] || y > max[1] || z < min[2] || z > max[2]) return false;
  let crossings = 0;
  for (let i = 0; i < tris.length; i += 3) {
    const a = tris[i] * 3, b = tris[i + 1] * 3, c = tris[i + 2] * 3;
    const ay = points[a + 1] - y, az = points[a + 2] - z, by = points[b + 1] - y, bz = points[b + 2] - z, cy = points[c + 1] - y, cz = points[c + 2] - z;
    const w0 = by * cz - bz * cy, w1 = cy * az - cz * ay, w2 = ay * bz - az * by;
    if (!((w0 >= 0 && w1 >= 0 && w2 >= 0) || (w0 <= 0 && w1 <= 0 && w2 <= 0))) continue;
    const sum = w0 + w1 + w2;
    if (sum === 0) continue;
    if ((w0 * points[a] + w1 * points[b] + w2 * points[c]) / sum > x) crossings++;
  }
  return crossings % 2 === 1;
}

/** How many of every fourth point of the parts lie inside one of the solids, as they are drawn now. With `found`, a list: each such point is added to it, as the solid's name and the place. */
export function insideCount(parts, solids, found) {
  const boxed = solids.map((p) => ({ name: p.name, points: p.now, tris: p.tris, ...boxOf(p.now) }));
  let inside = 0, tested = 0;
  for (const part of parts) {
    for (let o = 0; o < part.now.length; o += 12) {
      tested++;
      const solid = boxed.find((s) => isInside(part.now[o], part.now[o + 1], part.now[o + 2], s));
      if (!solid) continue;
      inside++;
      if (found) found.push([solid.name, part.now[o], part.now[o + 1], part.now[o + 2]]);
    }
  }
  return { inside, tested };
}

/** How every part is drawn: the kind of its material, and whether it is shown. */
function looks() {
  return Array.from(window.ohb.model.meshes, (mesh) => {
    if (!mesh) return 'not loaded';
    const name = mesh.material.name;
    const kind = name.startsWith('mark:') ? 'mark' : name.includes(':') ? name.split(':')[1] : 'base';
    return `${kind}${mesh.visible ? '' : ' hidden'}`;
  });
}

const frames = (n) => new Promise((done) => { const step = () => (n-- > 0 ? requestAnimationFrame(step) : done()); step(); });
const mm = (v) => Math.round(v * 100000) / 100;
const state = () => { const s = structuredClone(window.ohb.state()); delete s.frames; return s; };

/** Chooses the process at its start and reads the parts once. */
export async function prepare(id = 'breathing') {
  const ohb = window.ohb;
  await ohb.whenLoaded();
  const before = { state: state(), view: ohb.getView(), looks: looks() };
  await ohb.chooseAnimation(id, 0);
  await frames(2);
  const m = { id, before, afterChoice: { view: ohb.getView() } };
  for (const [group, names] of Object.entries(NAMES)) m[group] = names.map(load);
  m.diaphragm = load('diaphragm');
  m.wall = [...m.ribs, ...m.cartilages, ...m.sternum, ...m.spine];
  // The dome's point: the diaphragm's highest point at rest.
  let top = 0;
  for (let o = 0; o < m.diaphragm.rest.length; o += 3) if (m.diaphragm.rest[o + 1] > m.diaphragm.rest[top + 1]) top = o;
  m.dome = top;
  m.loops = m.lobes.map((lobe) => openLoops(lobe.rest, lobe.tris));
  // The diaphragm's rim: its points within 2 mm of the wall at rest. The wall stands still in this process, which the round checks.
  m.wallGrid = gridOf(m.wall.map((p) => p.rest));
  m.rim = [];
  for (let o = 0; o < m.diaphragm.rest.length; o += 3) if (m.wallGrid.nearest(m.diaphragm.rest[o], m.diaphragm.rest[o + 1], m.diaphragm.rest[o + 2], 0.01) <= 0.002) m.rim.push(o);
  // The lobes' base: their points within 4 mm of the diaphragm at rest.
  const dome = gridOf([m.diaphragm.rest]);
  m.base = m.lobes.map((lobe) => {
    const list = [];
    for (let o = 0; o < lobe.rest.length; o += 3) if (dome.nearest(lobe.rest[o], lobe.rest[o + 1], lobe.rest[o + 2], 0.01) <= 0.004) list.push(o);
    return list;
  });
  // Who takes part, by the app's own state: for the look of every part.
  const stride = ohb.state().stride;
  m.solid = new Set(stride.takesPart.filter((name) => !stride.seeThrough.includes(name)));
  return m;
}

/** The measures at one place of the round. `heavy`: with the two counts of points inside other parts, which take the longest. */
export function at(m, place, heavy = true) {
  const ohb = window.ohb;
  ohb.setStride(place);
  const d = m.diaphragm;
  const out = { at: place, depth: ohb.state().stride.curves.depth };
  out.domeDownMm = mm(d.rest[m.dome + 1] - d.now[m.dome + 1]);
  out.litresExact = m.lobes.reduce((sum, lobe, i) => sum + closedVolume(lobe.now, lobe.tris, m.loops[i]), 0) * 1000;
  out.litres = Math.round(out.litresExact * 1000) / 1000;
  // The wall stands still: the farthest that any of its points lies from rest.
  let wallMoved = 0;
  for (const p of m.wall) for (let o = 0; o < p.rest.length; o += 3) wallMoved = Math.max(wallMoved, Math.abs(p.now[o] - p.rest[o]), Math.abs(p.now[o + 1] - p.rest[o + 1]), Math.abs(p.now[o + 2] - p.rest[o + 2]));
  out.wallMovedMm = mm(wallMoved);
  let rim = 0;
  for (const o of m.rim) rim = Math.max(rim, m.wallGrid.nearest(d.now[o], d.now[o + 1], d.now[o + 2], 0.03));
  out.rimMostMm = mm(rim);
  const dome = gridOf([d.now]);
  let near = 0, count = 0, worst = 0;
  m.lobes.forEach((lobe, i) => {
    for (const o of m.base[i]) {
      const far = dome.nearest(lobe.now[o], lobe.now[o + 1], lobe.now[o + 2], 0.05);
      count++;
      if (far <= 0.005) near++;
      if (far > worst) worst = far;
    }
  });
  out.baseShare = Math.round((near / count) * 10000) / 10000;
  out.baseWorstMm = mm(worst);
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

/** Every half per cent of the round, a few places at a time so that the page stays alive. The answer is in `m.result`. */
export async function round(m, { heavyEvery = 1 } = {}) {
  const steps = [];
  m.progress = 0;
  const first = looks();
  let switched = 0;
  const kinds = {};
  const wrong = [];
  for (let k = 0; k < 200; k++) {
    const step = at(m, k / 2, k % heavyEvery === 0);
    // P3: no part changes between solid and see-through within the round; a mark is a solid part's.
    step.looks.forEach((kind, i) => {
      const plain = (v) => v.replace('mark', 'base');
      if (plain(kind) !== plain(first[i])) switched++;
      const name = window.ohb.catalog.parts[i].name;
      const want = m.solid.has(name) ? 'base' : 'dim';
      if (kind !== 'not loaded' && !kind.endsWith('hidden') && plain(kind) !== want && wrong.length < 20) wrong.push(`${name} at ${k / 2}: ${kind}`);
    });
    const counts = {};
    for (const kind of step.looks) counts[kind] = (counts[kind] ?? 0) + 1;
    const key = JSON.stringify(counts);
    kinds[key] = (kinds[key] ?? 0) + 1;
    delete step.looks;
    steps.push(step);
    m.progress = k + 1;
    if (k % 4 === 3) await new Promise((r) => setTimeout(r, 0));
  }
  const rest = steps[0];
  const end = window.ohb.state().stride;
  const deepest = steps.reduce((a, b) => (b.domeDownMm > a.domeDownMm ? b : a));
  const heavy = steps.filter((s) => s.lobesInHard !== undefined);
  let back = 0;
  // The plan's mark: the volume grows all through breathing in and falls all through breathing out. Where breathing
  // in ends is the file's, the end of its first named part, and not where the volume happens to be largest; the
  // steps are compared before they are rounded.
  const file = await import('/src/content/processes.ts');
  const turn = file.PROCESSES.find((p) => p.id === m.id).phases[0].to;
  const largest = steps.reduce((a, b) => (b.litresExact > a.litresExact ? b : a)).at;
  for (let k = 1; k <= steps.length; k++) {
    // The last step is the one back to the start of the round.
    const now = steps[k % steps.length], before = steps[k - 1];
    const stepBack = before.at < turn ? before.litresExact - now.litresExact : now.litresExact - before.litresExact;
    if (stepBack > back) back = stepBack;
  }
  for (const step of steps) delete step.litresExact;
  m.result = {
    process: m.id,
    revision: window.ohb.catalog.index.revision,
    places: steps.length,
    p4: { domeDeepestAt: deepest.at, domeDownMm: deepest.domeDownMm, domeAtRestMm: rest.domeDownMm },
    p5: {
      litresAtRest: rest.litres,
      litresMost: Math.max(...steps.map((s) => s.litres)),
      litresMostAt: largest,
      breathingInEndsAt: turn,
      gainLitres: Math.round((Math.max(...steps.map((s) => s.litres)) - rest.litres) * 1000) / 1000,
      largestStepBackLitres: Math.round(back * 1e6) / 1e6,
      wallMovedMostMm: Math.max(...steps.map((s) => s.wallMovedMm)),
      rim: { points: m.rim.length, atRestMm: rest.rimMostMm, mostMm: Math.max(...steps.map((s) => s.rimMostMm)) },
      base: { points: m.base.reduce((n, list) => n + list.length, 0), shareAtRest: rest.baseShare, shareLeast: Math.min(...steps.map((s) => s.baseShare)), worstMm: Math.max(...steps.map((s) => s.baseWorstMm)), worstAtRestMm: rest.baseWorstMm },
      lobesInHard: { placesRead: heavy.length, atRest: rest.lobesInHard, most: Math.max(...heavy.map((s) => s.lobesInHard)) },
      domeInOrgans: { placesRead: heavy.length, tested: rest.domeTested, atRest: rest.domeInOrgans, most: Math.max(...heavy.map((s) => s.domeInOrgans)), mostAt: heavy.reduce((a, b) => (b.domeInOrgans > a.domeInOrgans ? b : a)).at },
    },
    p3: { switchedBetweenSolidAndSeeThrough: switched, notAsTheFileSays: wrong, kinds },
    every20th: steps.filter((_, k) => k % 20 === 0),
    waiting: end.waiting,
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
    else differs.push({ path, before: a, after: b });
  };
  walk(m.before.state, after.state, 'state');
  return {
    partsTouched: moved.length,
    farthestFromRestMm: mm(far),
    stateDiffers: differs,
    viewSame: JSON.stringify(m.before.view) === JSON.stringify(after.view),
    viewAfterChoiceSame: JSON.stringify(m.before.view) === JSON.stringify(m.afterChoice.view),
    looksDiffer: after.looks.filter((kind, i) => kind !== m.before.looks[i]).length,
  };
}

/** The time of some breaths at speed 1 by the page's clock, counted from the third frame read to the last; and the view before and after. */
export async function clock(id = 'breathing', rounds = 5) {
  const ohb = window.ohb;
  await ohb.chooseAnimation(id, 0);
  await frames(2);
  ohb.setStrideSpeed(1);
  const view = JSON.stringify(ohb.getView());
  ohb.playStride(true);
  await frames(3);
  const from = { t: performance.now(), at: ohb.state().stride.at };
  let turns = 0, last = from.at, now = from;
  while (turns + (last - from.at) / 100 < rounds) {
    await frames(1);
    const place = ohb.state().stride.at;
    if (place < last - 50) turns++;
    last = place;
    now = { t: performance.now(), at: place };
  }
  const went = turns + (now.at - from.at) / 100;
  ohb.playStride(false);
  const seconds = (now.t - from.t) / 1000 / went;
  return { rounds: Math.round(went * 1000) / 1000, secondsARound: Math.round(seconds * 10000) / 10000, posesPerSecond: ohb.state().stride.posesPerSecond, viewSameAfterPlay: view === JSON.stringify(ohb.getView()), hidden: document.hidden };
}

export async function save(value, name) {
  const response = await fetch(`http://127.0.0.1:5174/save/${name}`, { method: 'POST', body: JSON.stringify(value, null, 1) });
  return response.text();
}
