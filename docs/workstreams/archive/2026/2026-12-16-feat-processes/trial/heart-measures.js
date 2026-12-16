// The measures of the heart's beat as the app itself draws it: criteria P3, P6,
// P10 and P11 of the plan, and what the builder looked at beside them. It
// changes no file and no code of the app: it asks the running app for the drawn
// points and for how each part is drawn.
//
// Run in the app's page (the dev server), with nothing chosen:
//   const h = await import('/docs/workstreams/archive/2026/2026-12-16-feat-processes/trial/heart-measures.js');
//   const m = await h.prepare('heartbeat');   // chooses the process and reads the parts once
//   await h.round(m);                         // every half per cent; the answer is in m.result
//   h.leave(m)                                // "Leave", and what is left behind
//
// Lengths are metres, as in the model. The limits named here (0.05, 1 mm) are the plan's.

const CAVITIES = ['cavity of left atrium', 'cavity of right atrium', 'cavity of left ventricle', 'cavity of right ventricle'];
const WALLS = ['wall of left atrium', 'wall of right atrium', 'wall of ventricle'];
const VESSELS = ['pulmonary trunk', 'ascending aorta', 'superior vena cava', 'inferior vena cava', 'left superior pulmonary vein', 'left inferior pulmonary vein', 'right superior pulmonary vein', 'right inferior pulmonary vein'];

function load(name) {
  const ohb = window.ohb;
  const index = ohb.catalog.parts.findIndex((p) => p.name === name);
  if (index < 0) throw new Error(`no part named ${name}`);
  const buffers = ohb.model.poseBuffers(index);
  if (!buffers) throw new Error(`${name} is not loaded`);
  return { name, index, rest: buffers.rest, now: buffers.positions, tris: ohb.model.meshes[index].geometry.index.array };
}

function volume(points, tris) {
  let v = 0;
  for (let i = 0; i < tris.length; i += 3) {
    const a = tris[i] * 3, b = tris[i + 1] * 3, c = tris[i + 2] * 3;
    v += points[a] * (points[b + 1] * points[c + 2] - points[b + 2] * points[c + 1])
      - points[a + 1] * (points[b] * points[c + 2] - points[b + 2] * points[c])
      + points[a + 2] * (points[b] * points[c + 1] - points[b + 1] * points[c]);
  }
  return Math.abs(v / 6);
}

/** Points sorted into cells of 5 mm; `nearest` gives the distance from a place to the nearest of them, or `reach` if none is that near. */
function gridOf(sets, cell = 0.005) {
  const cells = new Map();
  const key = (x, y, z) => `${Math.floor(x / cell)},${Math.floor(y / cell)},${Math.floor(z / cell)}`;
  for (const p of sets) for (let o = 0; o < p.length; o += 3) {
    const k = key(p[o], p[o + 1], p[o + 2]);
    let list = cells.get(k);
    if (!list) cells.set(k, (list = []));
    list.push(p[o], p[o + 1], p[o + 2]);
  }
  return {
    nearest(x, y, z, reach) {
      const span = Math.ceil(reach / cell);
      const cx = Math.floor(x / cell), cy = Math.floor(y / cell), cz = Math.floor(z / cell);
      let best = reach * reach;
      for (let i = -span; i <= span; i++) for (let j = -span; j <= span; j++) for (let k = -span; k <= span; k++) {
        const list = cells.get(`${cx + i},${cy + j},${cz + k}`);
        if (!list) continue;
        for (let o = 0; o < list.length; o += 3) {
          const d = (list[o] - x) ** 2 + (list[o + 1] - y) ** 2 + (list[o + 2] - z) ** 2;
          if (d < best) best = d;
        }
      }
      return Math.sqrt(best);
    },
  };
}

/**
 * How every part is drawn: the kind of its material, and whether it is shown. "base" is solid in the part's own
 * colour and "solid" solid in a colour of the process; "dim" is see-through, in either, and "faint" fainter still.
 */
export function looks() {
  return Array.from(window.ohb.model.meshes, (mesh) => {
    if (!mesh) return 'not loaded';
    const name = mesh.material.name;
    const kind = name.startsWith('mark:') ? 'mark' : name.includes(':') ? name.split(':')[1] : 'base';
    return `${kind}${mesh.visible ? '' : ' hidden'}`;
  });
}

const frames = (n) => new Promise((done) => { const step = () => (n-- > 0 ? requestAnimationFrame(step) : done()); step(); });
const mm = (v) => Math.round(v * 100000) / 100;
export const state = () => { const s = structuredClone(window.ohb.state()); delete s.frames; return s; };

/**
 * The nesting, by rays, as slice 0 measured the heart at rest: from the middle of each blood space a ray through
 * each of its points, against the three walls as they are drawn now. A point stands beyond the walls when the last
 * wall on its ray lies before it; by how far, in metres.
 */
function nesting(m) {
  const list = [];
  for (const w of m.walls) {
    const p = w.now, ix = w.tris;
    for (let i = 0; i < ix.length; i += 3) {
      const a = ix[i] * 3, b = ix[i + 1] * 3, c = ix[i + 2] * 3;
      list.push(p[a], p[a + 1], p[a + 2], p[b] - p[a], p[b + 1] - p[a + 1], p[b + 2] - p[a + 2], p[c] - p[a], p[c + 1] - p[a + 1], p[c + 2] - p[a + 2]);
    }
  }
  const T = new Float64Array(list);
  const last = (ox, oy, oz, dx, dy, dz) => {
    let far = -1;
    for (let i = 0; i < T.length; i += 9) {
      const e1x = T[i + 3], e1y = T[i + 4], e1z = T[i + 5], e2x = T[i + 6], e2y = T[i + 7], e2z = T[i + 8];
      const px = dy * e2z - dz * e2y, py = dz * e2x - dx * e2z, pz = dx * e2y - dy * e2x;
      const det = e1x * px + e1y * py + e1z * pz;
      if (det > -1e-14 && det < 1e-14) continue;
      const inv = 1 / det;
      const tx = ox - T[i], ty = oy - T[i + 1], tz = oz - T[i + 2];
      const u = (tx * px + ty * py + tz * pz) * inv;
      if (u < 0 || u > 1) continue;
      const qx = ty * e1z - tz * e1y, qy = tz * e1x - tx * e1z, qz = tx * e1y - ty * e1x;
      const v = (dx * qx + dy * qy + dz * qz) * inv;
      if (v < 0 || u + v > 1) continue;
      const along = (e2x * qx + e2y * qy + e2z * qz) * inv;
      if (along > 1e-6 && along > far) far = along;
    }
    return far;
  };
  return m.cavities.map((c) => {
    const p = c.now, n = p.length / 3;
    let cx = 0, cy = 0, cz = 0;
    for (let k = 0; k < p.length; k += 3) { cx += p[k]; cy += p[k + 1]; cz += p[k + 2]; }
    cx /= n; cy /= n; cz /= n;
    let beyond = 0, most = 0, open = 0;
    for (let k = 0; k < p.length; k += 3) {
      const dx = p[k] - cx, dy = p[k + 1] - cy, dz = p[k + 2] - cz;
      const r = Math.hypot(dx, dy, dz);
      if (r < 1e-6) continue;
      const far = last(cx, cy, cz, dx / r, dy / r, dz / r);
      if (far < 0) { open++; continue; }
      if (far >= r) continue;
      beyond++;
      if (r - far > most) most = r - far;
    }
    return { cavity: c.name, points: n, noWallOnTheRay: open, beyond, beyondMostMm: mm(most) };
  });
}

/** Chooses the process at its start and reads the parts once. */
export async function prepare(id = 'heartbeat') {
  const ohb = window.ohb;
  await ohb.whenLoaded();
  const before = { state: state(), view: ohb.getView(), looks: looks() };
  await ohb.chooseAnimation(id, 0);
  for (let i = 0; i < 80 && ohb.state().stride.waiting.length > 0; i++) await new Promise((r) => setTimeout(r, 250));
  await frames(2);
  const m = { id, before, afterChoice: { view: ohb.getView() }, layersSwitchedOn: ohb.state().layers.filter((l) => l.visible).map((l) => l.id) };
  m.cavities = CAVITIES.map(load);
  m.walls = WALLS.map(load);
  m.vessels = VESSELS.map(load);
  m.restVolume = m.cavities.map((c) => volume(c.rest, c.tris));
  // A vessel's root: its points within 2 mm of a wall at rest.
  const wallsAtRest = gridOf(m.walls.map((w) => w.rest));
  m.roots = m.vessels.map((v) => {
    const list = [];
    for (let o = 0; o < v.rest.length; o += 3) if (wallsAtRest.nearest(v.rest[o], v.rest[o + 1], v.rest[o + 2], 0.01) <= 0.002) list.push(o);
    return list;
  });
  // Where the atria's walls meet the ventricles' wall: an atrium's wall points within 1 mm of it at rest.
  const ventricleAtRest = gridOf([m.walls[2].rest]);
  m.junction = m.walls.slice(0, 2).map((w) => {
    const list = [];
    for (let o = 0; o < w.rest.length; o += 3) if (ventricleAtRest.nearest(w.rest[o], w.rest[o + 1], w.rest[o + 2], 0.01) <= 0.001) list.push(o);
    return list;
  });
  const stride = ohb.state().stride;
  m.solid = new Set(stride.takesPart.filter((name) => !stride.seeThrough.includes(name)));
  m.atRest = (() => {
    // The nesting of the model as it stands, before anything is moved: the walls and the blood at rest.
    const rest = { cavities: m.cavities.map((c) => ({ ...c, now: c.rest })), walls: m.walls.map((w) => ({ ...w, now: w.rest })) };
    return nesting(rest);
  })();
  return m;
}

/** The measures at one place of the round. `heavy`: with the nesting by rays, which takes the longest. */
export function at(m, place, heavy = true) {
  const ohb = window.ohb;
  ohb.setStride(place);
  const s = ohb.state().stride;
  const out = { at: place, phase: s.phase, working: s.working, marked: s.marked, curves: s.curves };
  out.share = m.cavities.map((c, i) => Math.round((volume(c.now, c.tris) / m.restVolume[i]) * 10000) / 10000);
  const walls = gridOf(m.walls.map((w) => w.now));
  out.rootsMostMm = m.vessels.map((v, i) => {
    let far = 0;
    for (const o of m.roots[i]) far = Math.max(far, walls.nearest(v.now[o], v.now[o + 1], v.now[o + 2], 0.03));
    return mm(far);
  });
  const ventricle = gridOf([m.walls[2].now]);
  out.junctionMostMm = m.walls.slice(0, 2).map((w, i) => {
    let far = 0;
    for (const o of m.junction[i]) far = Math.max(far, ventricle.nearest(w.now[o], w.now[o + 1], w.now[o + 2], 0.03));
    return mm(far);
  });
  if (heavy) out.nesting = nesting(m);
  out.looks = looks();
  return out;
}

/** Every half per cent of the round, a few places at a time so that the page stays alive. The answer is in `m.result`. */
export async function round(m, { heavyEvery = 8 } = {}) {
  const ohb = window.ohb;
  const file = await import('/src/content/processes.ts');
  const process = [...file.PROCESSES, ...(file.LOOKS ?? [])].find((p) => p.id === m.id);
  const stretchOf = (name) => process.rows.find((row) => row.name === name).active[0];
  const atria = stretchOf('The walls of the two atria'), ventricles = stretchOf('The wall of the two ventricles');
  const steps = [];
  const poseMs = [];
  for (let k = 0; k < 200; k++) {
    const began = performance.now();
    ohb.setStride(k / 2);
    poseMs.push(performance.now() - began);
    steps.push(at(m, k / 2, k % heavyEvery === 0));
    if (k % 10 === 9) await new Promise((r) => setTimeout(r, 0));
  }
  const names = ohb.catalog.parts.map((p) => p.name);
  const rest = m.before.looks;
  // P6, the order: which wall is at work where, by the state, against the file's stretches.
  let wrongOrder = 0, both = 0;
  for (const s of steps) {
    const a = s.working.includes('The walls of the two atria'), v = s.working.includes('The wall of the two ventricles');
    if (a !== (s.at >= atria.from && s.at < atria.to)) wrongOrder++;
    if (v !== (s.at >= ventricles.from && s.at < ventricles.to)) wrongOrder++;
    if (a && v) both++;
  }
  // P6, the size: each blood space at its smallest, as a share of its largest.
  const smallest = m.cavities.map((c, i) => {
    const shares = steps.map((s) => s.share[i]);
    const least = Math.min(...shares), most = Math.max(...shares);
    return { cavity: c.name, smallestShareOfLargest: Math.round((least / most) * 10000) / 10000, smallestAt: steps[shares.indexOf(least)].at, largestAt: steps[shares.indexOf(most)].at, largestShareOfRest: most };
  });
  // P6, the nesting: the farthest that a point of a blood space stands beyond the walls, against the model at rest.
  const heavy = steps.filter((s) => s.nesting);
  const nestingMost = m.cavities.map((c, i) => {
    const worst = heavy.reduce((a, b) => (b.nesting[i].beyondMostMm > a.nesting[i].beyondMostMm ? b : a));
    return { cavity: c.name, atRestMm: m.atRest[i].beyondMostMm, atRestPoints: m.atRest[i].beyond, mostMm: worst.nesting[i].beyondMostMm, at: worst.at, mostPoints: Math.max(...heavy.map((s) => s.nesting[i].beyond)) };
  });
  // P3: how each part is drawn at every place.
  const kinds = new Map();
  steps.forEach((s) => s.looks.forEach((kind, i) => {
    let set = kinds.get(i);
    if (!set) kinds.set(i, (set = new Set()));
    set.add(kind);
  }));
  const switching = [...kinds].filter(([, set]) => set.size > 1).map(([i, set]) => `${names[i]}: ${[...set].join(' / ')}`);
  const solidSeeThrough = [...kinds].filter(([i, set]) => m.solid.has(names[i]) && [...set].some((k) => k.startsWith('dim') || k.startsWith('faint'))).map(([i]) => names[i]);
  const otherSolid = [...kinds].filter(([i, set]) => !m.solid.has(names[i]) && [...set].some((k) => (k === 'base' || k === 'solid') && rest[i] !== 'not loaded')).map(([i]) => names[i]);
  const count = {};
  for (const [, set] of kinds) { const k = [...set].sort().join(' / '); count[k] = (count[k] ?? 0) + 1; }
  poseMs.sort((a, b) => a - b);
  m.steps = steps;
  m.result = {
    id: m.id, places: steps.length, heavyPlaces: heavy.length, layers: m.layersSwitchedOn,
    order: { wrongPlaces: wrongOrder, bothAtWork: both, atria, ventricles },
    smallest,
    nestingMost,
    rootsMostMm: Object.fromEntries(m.vessels.map((v, i) => [v.name, { points: m.roots[i].length, mostMm: Math.max(...steps.map((s) => s.rootsMostMm[i])) }])),
    junctionMostMm: m.walls.slice(0, 2).map((w, i) => ({ wall: w.name, points: m.junction[i].length, mostMm: Math.max(...steps.map((s) => s.junctionMostMm[i])) })),
    looks: { switching, solidDrawnSeeThrough: solidSeeThrough, othersDrawnSolid: otherSolid.length, kinds: count },
    poseMs: { middle: Math.round(poseMs[100] * 10) / 10, p95: Math.round(poseMs[190] * 10) / 10, most: Math.round(poseMs[199] * 10) / 10 },
    preparedMs: ohb.state().stride.preparedMs,
    moved: ohb.state().stride.moved,
    hidden: document.hidden,
    size: [innerWidth, innerHeight],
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

export async function save(value, name) {
  const response = await fetch(`http://127.0.0.1:5174/save/${name}`, { method: 'POST', body: JSON.stringify(value, null, 1) });
  return response.text();
}
