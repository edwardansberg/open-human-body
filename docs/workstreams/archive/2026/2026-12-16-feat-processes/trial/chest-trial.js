// A trial of the chest in the page's memory. It changes no file and no code of
// the app: it asks the running app for the points of the chest's parts, moves
// them, measures, and a reload of the page undoes all of it.
//
// Run in the app's page (the dev server):
//   const t = await import('/docs/workstreams/archive/2026/2026-12-16-feat-processes/trial/chest-trial.js');
//   const chest = await t.prepare();          // once
//   t.measure(chest, { ribs: 1, sink: 0.030 }) // a pose and its measures
//
// Lengths are metres, as in the model: x to the left, y up, z to the front.
// Numbers that come from a text are named with it; every other number here is
// the builder's and is said to be so in the evidence.

// Wilson, Legrand, Gevenois, De Troyer, J Physiol 530:319-330, 2001, table 1:
// the change of the rib's plane from the resting level to full lungs, degrees,
// ribs two to nine. "pump" lifts the front end, "bucket" lifts the side.
const WILSON = {
  2: [14.3, 13.7], 3: [11.4, 13.3], 4: [10.7, 10.1], 5: [9.6, 8.9],
  6: [9.4, 6.9], 7: [7.9, 6.6], 8: [7.9, 6.2], 9: [6.0, 6.3],
};
// The same table's planes at the resting level, to compare the model with.
export const WILSON_REST = {
  2: [-40.3, -23.1], 3: [-37.8, -21.2], 4: [-40.3, -16.3], 5: [-41.9, -9.4],
  6: [-44.6, -0.3], 7: [-46.1, 8.8], 8: [-50.7, 10.8], 9: [-50.7, 10.3],
};
// The builder's, for the ribs the table does not hold: the first as the
// second, the tenth as the ninth, the last two still (Gray: held down).
const BUILDER_RIBS = { 1: WILSON[2], 10: WILSON[9], 11: [0, 0], 12: [0, 0] };

const ORDINALS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
const RAD = Math.PI / 180;
// How many of the nearest points around it a lobe's point follows. The builder's.
const K = 16;

function app() {
  const ohb = window.ohb;
  if (!ohb) throw new Error('the app is not loaded');
  return ohb;
}

function partIndex(name) {
  const index = app().catalog.parts.findIndex((p) => p.name === name);
  if (index < 0) throw new Error(`no part named ${name}`);
  return index;
}

function load(name) {
  const index = partIndex(name);
  const buffers = app().model.poseBuffers(index);
  if (!buffers) throw new Error(`${name} is not loaded`);
  const mesh = app().model.meshes[index];
  return { name, index, buffers, rest: buffers.rest, now: buffers.positions, tris: mesh.geometry.index.array, mesh, count: buffers.rest.length / 3 };
}

// ---- small geometry -------------------------------------------------------

function centroidOf(points, pick) {
  let x = 0, y = 0, z = 0, n = 0;
  for (let i = 0; i < points.length; i += 3) {
    if (pick && !pick(points[i], points[i + 1], points[i + 2])) continue;
    x += points[i]; y += points[i + 1]; z += points[i + 2]; n++;
  }
  return n ? [x / n, y / n, z / n] : null;
}

/** The plane y = a + b z + c u through a rib's points, u = the distance from the middle plane; angles as Wilson names them. */
function ribPlane(points) {
  // Least squares for y over (1, z, u).
  let s = Array(9).fill(0), r = [0, 0, 0];
  for (let i = 0; i < points.length; i += 3) {
    const row = [1, points[i + 2], Math.abs(points[i])], y = points[i + 1];
    for (let j = 0; j < 3; j++) { r[j] += row[j] * y; for (let k = 0; k < 3; k++) s[j * 3 + k] += row[j] * row[k]; }
  }
  const [a, b, c] = solve3(s, r);
  // xi: the plane's line in the middle plane, forward. eta: in the plane, across it, outward.
  const xi = norm([0, b, 1]);
  const n = norm([-c, 1, -b]); // (u, y, z)
  let eta = cross(n, xi);
  if (eta[0] < 0) eta = eta.map((v) => -v);
  return { pump: Math.atan(b) / RAD, bucket: Math.asin(eta[1]) / RAD, a, b, c };
}

function solve3(m, r) {
  const d = det3(m);
  const col = (k) => m.map((v, i) => (i % 3 === k ? r[(i / 3) | 0] : v));
  return [det3(col(0)) / d, det3(col(1)) / d, det3(col(2)) / d];
}
const det3 = (m) => m[0] * (m[4] * m[8] - m[5] * m[7]) - m[1] * (m[3] * m[8] - m[5] * m[6]) + m[2] * (m[3] * m[7] - m[4] * m[6]);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/** A rib's turn as a 3 by 4 matrix: first about the line across the body through its head, then about its plane's forward line. */
function ribTurn(rib, share) {
  const [pumpDeg, bucketDeg] = rib.degrees;
  const p = pumpDeg * share * RAD;
  const q = bucketDeg * share * RAD * (rib.side === 'left' ? 1 : -1);
  // Pump: front goes up. (y, z) -> (y cos + z sin, -y sin + z cos).
  const cp = Math.cos(p), sp = Math.sin(p);
  const pump = [1, 0, 0, 0, cp, sp, 0, -sp, cp];
  // Bucket: about the forward line of the plane as it lies after the pump turn.
  const b = Math.tan((rib.plane.pump + pumpDeg * share) * RAD);
  const d = norm([0, b, 1]);
  const cq = Math.cos(q), sq = Math.sin(q), t = 1 - cq;
  const [x, y, z] = d;
  const bucket = [
    t * x * x + cq, t * x * y - sq * z, t * x * z + sq * y,
    t * x * y + sq * z, t * y * y + cq, t * y * z - sq * x,
    t * x * z - sq * y, t * y * z + sq * x, t * z * z + cq,
  ];
  const m = mul3(bucket, pump);
  return { m, pivot: rib.head };
}
const mul3 = (a, b) => {
  const o = Array(9);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j];
  return o;
};
function turned(turn, x, y, z, out, o) {
  const { m, pivot } = turn;
  const dx = x - pivot[0], dy = y - pivot[1], dz = z - pivot[2];
  out[o] = pivot[0] + m[0] * dx + m[1] * dy + m[2] * dz;
  out[o + 1] = pivot[1] + m[3] * dx + m[4] * dy + m[5] * dz;
  out[o + 2] = pivot[2] + m[6] * dx + m[7] * dy + m[8] * dz;
}

/** A grid over points, to find near ones. `sets` is a list of { points, id }. */
function gridOf(sets, cell) {
  const map = new Map();
  const key = (x, y, z) => `${Math.floor(x / cell)},${Math.floor(y / cell)},${Math.floor(z / cell)}`;
  sets.forEach((set, s) => {
    const p = set.points;
    for (let i = 0; i < p.length; i += 3 * (set.step ?? 1)) {
      const k = key(p[i], p[i + 1], p[i + 2]);
      let list = map.get(k);
      if (!list) map.set(k, (list = []));
      list.push(s, i);
    }
  });
  /** The nearest `count` points as [set, offset, distance]; looks `reach` cells around. */
  const near = (x, y, z, count, reach) => {
    const cx = Math.floor(x / cell), cy = Math.floor(y / cell), cz = Math.floor(z / cell);
    const found = [];
    for (let a = -reach; a <= reach; a++) for (let b = -reach; b <= reach; b++) for (let c = -reach; c <= reach; c++) {
      const list = map.get(`${cx + a},${cy + b},${cz + c}`);
      if (!list) continue;
      for (let i = 0; i < list.length; i += 2) {
        const p = sets[list[i]].points, o = list[i + 1];
        found.push([list[i], o, Math.hypot(p[o] - x, p[o + 1] - y, p[o + 2] - z)]);
      }
    }
    found.sort((u, v) => u[2] - v[2]);
    return found.slice(0, count);
  };
  return { near };
}

// ---- prepare: read the chest once -----------------------------------------

export async function prepare() {
  const ohb = app();
  await ohb.whenLoaded();
  for (const layer of ['skeleton', 'muscles', 'organs']) await ohb.setLayerVisible(layer, true);
  await ohb.whenLoaded();

  const ribs = [];
  for (const side of ['left', 'right']) {
    for (let n = 1; n <= 12; n++) {
      const part = load(`${side} ${ORDINALS[n - 1]} rib`);
      // The head: the points nearest the middle plane, at the back.
      let least = Infinity;
      for (let i = 0; i < part.rest.length; i += 3) least = Math.min(least, Math.abs(part.rest[i]));
      const head = centroidOf(part.rest, (x) => Math.abs(x) < least + 0.004);
      // The front end: the points farthest along the rib from the head (by z, then by distance).
      let far = 0;
      for (let i = 0; i < part.rest.length; i += 3) far = Math.max(far, part.rest[i + 2]);
      const front = centroidOf(part.rest, (x, y, z) => z > far - 0.006);
      const degrees = WILSON[n] ?? BUILDER_RIBS[n];
      ribs.push({ ...part, side, n, head, front, degrees, measured: Boolean(WILSON[n]), plane: ribPlane(part.rest) });
    }
  }
  const sternum = ['manubrium', 'body of sternum', 'xiphoid process'].map(load);
  const cartilages = [];
  for (const side of ['left', 'right']) {
    for (let n = 1; n <= 10; n++) {
      const name = n <= 7 ? `${side} ${ORDINALS[n - 1]} costal cartilage` : `${side} costal cartilage of ${ORDINALS[n - 1]} rib`;
      cartilages.push({ ...load(name), side, n });
    }
  }
  const diaphragm = load('diaphragm');
  const lobes = ['inferior lobe of left lung', 'superior lobe of left lung', 'inferior lobe of right lung', 'middle lobe of right lung', 'superior lobe of right lung'].map(load);
  const spine = ohb.catalog.parts.filter((p) => /(thoracic|lumbar) vertebra$/.test(p.name)).map((p) => load(p.name));
  const heart = ohb.catalog.parts.filter((p) => p.group === 'heart' && /^wall of|cavity of/.test(p.name)).map((p) => load(p.name));

  // Each cartilage point: how much it belongs to its rib (1) and how much to the far end (0).
  for (const c of cartilages) {
    const rib = ribs.find((r) => r.side === c.side && r.n === c.n);
    c.rib = rib;
    // The far end: the cartilage's point farthest from the rib's front end.
    let far = 0, farAt = 0;
    for (let i = 0; i < c.rest.length; i += 3) {
      const d = Math.hypot(c.rest[i] - rib.front[0], c.rest[i + 1] - rib.front[1], c.rest[i + 2] - rib.front[2]);
      if (d > far) { far = d; farAt = i; }
    }
    c.far = [c.rest[farAt], c.rest[farAt + 1], c.rest[farAt + 2]];
    c.weight = new Float32Array(c.count);
    for (let i = 0; i < c.count; i++) {
      const o = i * 3;
      const dr = Math.hypot(c.rest[o] - rib.front[0], c.rest[o + 1] - rib.front[1], c.rest[o + 2] - rib.front[2]);
      const df = Math.hypot(c.rest[o] - c.far[0], c.rest[o + 1] - c.far[1], c.rest[o + 2] - c.far[2]);
      const w = df / (dr + df || 1);
      c.weight[i] = w * w * (3 - 2 * w);
    }
  }

  // The wall: everything hard around the chest, for the diaphragm's rim and the lobes.
  const wall = [...ribs, ...cartilages, ...sternum, ...spine];
  const wallGrid = gridOf(wall.map((p) => ({ points: p.rest, step: 2 })), 0.012);
  // The diaphragm: each point's distance from the wall decides how much of the sinking it takes.
  diaphragm.wallAt = new Int32Array(diaphragm.count * 2);
  diaphragm.dome = new Float32Array(diaphragm.count);
  for (let i = 0; i < diaphragm.count; i++) {
    const o = i * 3;
    const [hit] = wallGrid.near(diaphragm.rest[o], diaphragm.rest[o + 1], diaphragm.rest[o + 2], 1, 4);
    if (hit) { diaphragm.wallAt[i * 2] = hit[0]; diaphragm.wallAt[i * 2 + 1] = hit[1]; }
    const d = hit ? hit[2] : 0.06;
    const w = Math.min(1, Math.max(0, (d - 0.004) / 0.036));
    diaphragm.dome[i] = w * w * (3 - 2 * w);
    diaphragm.wallAt[i * 2] = hit ? hit[0] : -1;
  }
  // The lobes follow what lies around them: wall and diaphragm, by the nearest points.
  const around = [...wall, diaphragm];
  const aroundGrid = gridOf(around.map((p) => ({ points: p.rest, step: 2 })), 0.012);
  for (const lobe of lobes) {
    lobe.from = new Int32Array(lobe.count * K * 2);
    lobe.share = new Float32Array(lobe.count * K);
    for (let i = 0; i < lobe.count; i++) {
      const o = i * 3;
      let hits = aroundGrid.near(lobe.rest[o], lobe.rest[o + 1], lobe.rest[o + 2], K, 2);
      if (hits.length < K) hits = aroundGrid.near(lobe.rest[o], lobe.rest[o + 1], lobe.rest[o + 2], K, 6);
      let sum = 0;
      for (let k = 0; k < K; k++) {
        const h = hits[k];
        lobe.from[(i * K + k) * 2] = h ? h[0] : -1;
        lobe.from[(i * K + k) * 2 + 1] = h ? h[1] : 0;
        const w = h ? 1 / (h[2] * h[2] + 1e-6) : 0;
        lobe.share[i * K + k] = w;
        sum += w;
      }
      for (let k = 0; k < K; k++) lobe.share[i * K + k] /= sum || 1;
    }
  }
  return { ribs, sternum, cartilages, diaphragm, lobes, spine, heart, wall, around };
}

// ---- pose ------------------------------------------------------------------

/**
 * Moves the chest: `ribs` is the share of the measured turn (1 = the deepest
 * breath of the table), `sink` how far the diaphragm's dome goes down, metres.
 * `lobes: false` leaves the lobes at rest.
 */
export function pose(chest, { ribs: share = 0, sink = 0, lobes: moveLobes = true } = {}) {
  const { ribs, sternum, cartilages, diaphragm, lobes, spine } = chest;
  for (const rib of ribs) {
    rib.turn = ribTurn(rib, share);
    for (let o = 0; o < rib.rest.length; o += 3) turned(rib.turn, rib.rest[o], rib.rest[o + 1], rib.rest[o + 2], rib.now, o);
  }
  // The sternum: one stiff piece, turned and shifted in the middle plane so that it follows the
  // front ends of ribs one to seven (both sides together), by least squares.
  const before = [], after = [];
  for (const rib of ribs) {
    if (rib.n > 7) continue;
    const out = [0, 0, 0];
    turned(rib.turn, rib.front[0], rib.front[1], rib.front[2], out, 0);
    before.push([rib.front[2], rib.front[1]]);
    after.push([out[2], out[1]]);
  }
  const fit = fit2(before, after);
  chest.sternumFit = fit;
  const stern = (x, y, z, out, o) => {
    const dz = z - fit.from[0], dy = y - fit.from[1];
    out[o] = x;
    out[o + 2] = fit.to[0] + fit.cos * dz - fit.sin * dy;
    out[o + 1] = fit.to[1] + fit.sin * dz + fit.cos * dy;
  };
  for (const part of sternum) for (let o = 0; o < part.rest.length; o += 3) stern(part.rest[o], part.rest[o + 1], part.rest[o + 2], part.now, o);
  // The cartilages: at the rib they go with the rib, at the far end with what they sit on.
  const a = [0, 0, 0], b = [0, 0, 0];
  for (const c of cartilages) {
    // What the far end sits on: the sternum for one to seven, the cartilage above for eight to ten.
    let farShift;
    if (c.n <= 7) {
      stern(c.far[0], c.far[1], c.far[2], b, 0);
      farShift = null;
    } else {
      const above = cartilages.find((k) => k.side === c.side && k.n === c.n - 1);
      let best = Infinity, at = 0;
      for (let o = 0; o < above.rest.length; o += 3) {
        const d = Math.hypot(above.rest[o] - c.far[0], above.rest[o + 1] - c.far[1], above.rest[o + 2] - c.far[2]);
        if (d < best) { best = d; at = o; }
      }
      farShift = [above.now[at] - above.rest[at], above.now[at + 1] - above.rest[at + 1], above.now[at + 2] - above.rest[at + 2]];
    }
    for (let i = 0; i < c.count; i++) {
      const o = i * 3, w = c.weight[i];
      turned(c.rib.turn, c.rest[o], c.rest[o + 1], c.rest[o + 2], a, 0);
      if (farShift) { b[0] = c.rest[o] + farShift[0]; b[1] = c.rest[o + 1] + farShift[1]; b[2] = c.rest[o + 2] + farShift[2]; }
      else stern(c.rest[o], c.rest[o + 1], c.rest[o + 2], b, 0);
      c.now[o] = w * a[0] + (1 - w) * b[0];
      c.now[o + 1] = w * a[1] + (1 - w) * b[1];
      c.now[o + 2] = w * a[2] + (1 - w) * b[2];
    }
  }
  for (const part of spine) part.now.set(part.rest);
  // The diaphragm: the rim goes with the wall, the dome goes down.
  const wall = chest.wall;
  for (let i = 0; i < diaphragm.count; i++) {
    const o = i * 3, w = diaphragm.dome[i];
    const s = diaphragm.wallAt[i * 2], at = diaphragm.wallAt[i * 2 + 1];
    let wx = 0, wy = 0, wz = 0;
    if (s >= 0) { const p = wall[s]; wx = p.now[at] - p.rest[at]; wy = p.now[at + 1] - p.rest[at + 1]; wz = p.now[at + 2] - p.rest[at + 2]; }
    diaphragm.now[o] = diaphragm.rest[o] + (1 - w) * wx;
    diaphragm.now[o + 1] = diaphragm.rest[o + 1] + (1 - w) * wy - w * sink;
    diaphragm.now[o + 2] = diaphragm.rest[o + 2] + (1 - w) * wz;
  }
  // The lobes.
  const around = chest.around;
  for (const lobe of lobes) {
    if (!moveLobes) { lobe.now.set(lobe.rest); continue; }
    for (let i = 0; i < lobe.count; i++) {
      let dx = 0, dy = 0, dz = 0;
      for (let k = 0; k < K; k++) {
        const s = lobe.from[(i * K + k) * 2];
        if (s < 0) continue;
        const at = lobe.from[(i * K + k) * 2 + 1], w = lobe.share[i * K + k], p = around[s];
        dx += w * (p.now[at] - p.rest[at]); dy += w * (p.now[at + 1] - p.rest[at + 1]); dz += w * (p.now[at + 2] - p.rest[at + 2]);
      }
      const o = i * 3;
      lobe.now[o] = lobe.rest[o] + dx; lobe.now[o + 1] = lobe.rest[o + 1] + dy; lobe.now[o + 2] = lobe.rest[o + 2] + dz;
    }
  }
}

/** Tells the app that the points were written, so that it draws them. */
export function draw(chest, normals = false) {
  for (const part of [...chest.ribs, ...chest.sternum, ...chest.cartilages, chest.diaphragm, ...chest.lobes]) {
    if (normals) part.mesh.geometry.computeVertexNormals();
    part.buffers.changed();
  }
}

/** A stiff turn and shift in a plane that carries `before` onto `after` as well as it can. */
function fit2(before, after) {
  const n = before.length;
  const mean = (list, k) => list.reduce((s, p) => s + p[k], 0) / n;
  const from = [mean(before, 0), mean(before, 1)], to = [mean(after, 0), mean(after, 1)];
  let sxx = 0, sxy = 0;
  for (let i = 0; i < n; i++) {
    const ax = before[i][0] - from[0], ay = before[i][1] - from[1], bx = after[i][0] - to[0], by = after[i][1] - to[1];
    sxx += ax * bx + ay * by; sxy += ax * by - ay * bx;
  }
  const angle = Math.atan2(sxy, sxx);
  return { from, to, cos: Math.cos(angle), sin: Math.sin(angle), degrees: angle / RAD };
}

// ---- measures --------------------------------------------------------------

/** The volume inside a surface, by the signed volumes of its triangles. Honest only for a closed surface. */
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

/** The edges that belong to one triangle only, after points at the same place are taken as one; and loops of them. */
function openEdges(rest, tris) {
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
  // Loops: follow the directed open edges.
  const next = new Map(open.map((e) => [e.a, e.b]));
  const loops = [], seen = new Set();
  for (const e of open) {
    if (seen.has(e.a)) continue;
    const loop = [];
    let at = e.a;
    while (at !== undefined && !seen.has(at)) { seen.add(at); loop.push(at); at = next.get(at); }
    if (loop.length >= 3 && at === e.a) loops.push(loop);
  }
  return { open: open.length, loops, weldedPoints: same.size };
}

/** The volume with every loop of open edges closed by a fan to its middle. */
function closedVolume(points, tris, loops) {
  let v = signedVolume(points, tris);
  for (const loop of loops) {
    let cx = 0, cy = 0, cz = 0;
    for (const i of loop) { cx += points[i * 3]; cy += points[i * 3 + 1]; cz += points[i * 3 + 2]; }
    cx /= loop.length; cy /= loop.length; cz /= loop.length;
    for (let k = 0; k < loop.length; k++) {
      // The open edge runs a -> b in its triangle; the fan closes it with b -> a.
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

/** Is the point inside the surface? The data build's own test: crossings of a ray along x. */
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

/** The share of the lobes' points (every fourth, as the build counts) that lie inside a hard part. */
function insideShare(lobes, hard) {
  const solids = hard.map((p) => ({ points: p.now, tris: p.tris, ...boxOf(p.now) }));
  let inside = 0, tested = 0;
  for (const lobe of lobes) {
    for (let o = 0; o < lobe.now.length; o += 12) {
      tested++;
      if (solids.some((s) => isInside(lobe.now[o], lobe.now[o + 1], lobe.now[o + 2], s))) inside++;
    }
  }
  return { inside, tested, share: inside / tested };
}

/** The least distance between two parts' points as they are now, every `step`th point of the first. */
function gap(a, b, step = 1) {
  let least = Infinity;
  for (let i = 0; i < a.now.length; i += 3 * step) {
    for (let j = 0; j < b.now.length; j += 3) {
      const d = (a.now[i] - b.now[j]) ** 2 + (a.now[i + 1] - b.now[j + 1]) ** 2 + (a.now[i + 2] - b.now[j + 2]) ** 2;
      if (d < least) least = d;
    }
  }
  return Math.sqrt(least);
}

/** For the points of `a` that lay within `near` of `b` at rest: how far from `b` they lie now. */
function contact(chest, a, bs, near, key) {
  const cache = (chest.contacts ??= {});
  if (!cache[key]) {
    const grid = gridOf(bs.map((p) => ({ points: p.rest })), 0.01);
    const list = [];
    for (let o = 0; o < a.rest.length; o += 3) {
      const [hit] = grid.near(a.rest[o], a.rest[o + 1], a.rest[o + 2], 1, 1);
      if (hit && hit[2] <= near) list.push(o);
    }
    cache[key] = list;
  }
  const grid = gridOf(bs.map((p) => ({ points: p.now })), 0.01);
  const now = [];
  for (const o of cache[key]) {
    const [hit] = grid.near(a.now[o], a.now[o + 1], a.now[o + 2], 1, 3);
    now.push(hit ? hit[2] : 0.03);
  }
  now.sort((u, v) => u - v);
  const mm = (v) => Math.round(v * 10000) / 10;
  return { points: now.length, medianMm: mm(now[now.length >> 1] ?? 0), p95Mm: mm(now[Math.floor(now.length * 0.95)] ?? 0), mostMm: mm(now[now.length - 1] ?? 0) };
}

const round = (v, digits = 3) => Math.round(v * 10 ** digits) / 10 ** digits;

/** Poses the chest and measures everything the plan's criterion P5 asks for. */
export function measure(chest, options = {}) {
  pose(chest, options);
  const { ribs, sternum, cartilages, diaphragm, lobes, spine, heart } = chest;
  chest.open ??= lobes.map((l) => openEdges(l.rest, l.tris));
  const litres = (v) => round(v * 1000, 3);
  const volume = lobes.map((l, i) => ({ lobe: l.name, asItIs: litres(signedVolume(l.now, l.tris)), closed: litres(closedVolume(l.now, l.tris, chest.open[i].loops)), openEdges: chest.open[i].open, loops: chest.open[i].loops.length }));
  const total = { asItIs: round(volume.reduce((s, v) => s + v.asItIs, 0)), closed: round(volume.reduce((s, v) => s + v.closed, 0)) };
  const hard = [...ribs, ...cartilages, ...sternum, ...spine];
  const inHard = insideShare(lobes, hard);
  const inHeart = insideShare(lobes, heart.filter((h) => /^wall of/.test(h.name)));
  const mm = (v) => round(v * 1000, 1);
  const ribCartilage = cartilages.map((c) => mm(gap(c, c.rib, 2)));
  const cartilageFar = cartilages.map((c) => {
    const others = c.n <= 7 ? sternum : [cartilages.find((k) => k.side === c.side && k.n === c.n - 1)];
    return mm(Math.min(...others.map((o) => gap(c, o, 2))));
  });
  const manubrium = sternum[0];
  const shift = (part) => { const a = centroidOf(part.rest), b = centroidOf(part.now); return { upMm: mm(b[1] - a[1]), forwardMm: mm(b[2] - a[2]) }; };
  let top = -Infinity, topRest = -Infinity;
  for (let o = 1; o < diaphragm.now.length; o += 3) { top = Math.max(top, diaphragm.now[o]); topRest = Math.max(topRest, diaphragm.rest[o]); }
  const width = (points) => { const b = boxOf(points); return b.max[0] - b.min[0]; };
  const depth = () => { let front = -Infinity; for (const p of sternum) front = Math.max(front, boxOf(p.now).max[2]); return front; };
  const widest = (which) => { let lo = Infinity, hi = -Infinity; for (const r of ribs) { const b = boxOf(r[which]); lo = Math.min(lo, b.min[0]); hi = Math.max(hi, b.max[0]); } return hi - lo; };
  return {
    options,
    lobesLitres: { total, each: volume },
    lobePointsInsideBoneOrCartilage: { share: round(inHard.share, 4), inside: inHard.inside, tested: inHard.tested },
    lobePointsInsideHeartWall: round(inHeart.share, 4),
    gapsMm: {
      ribToItsCartilage: { most: Math.max(...ribCartilage), all: ribCartilage },
      cartilageToWhatItSitsOn: { most: Math.max(...cartilageFar), all: cartilageFar },
      diaphragmRimToWall: contact(chest, diaphragm, chest.wall, 0.002, 'rim'),
      lobesToDiaphragm: lobes.map((l, i) => ({ lobe: l.name, ...contact(chest, l, [diaphragm], 0.004, `base${i}`) })),
      lobesToWall: lobes.map((l, i) => ({ lobe: l.name, ...contact(chest, l, chest.wall, 0.004, `side${i}`) })),
      heartToDiaphragm: contact(chest, diaphragm, heart, 0.004, 'heart'),
    },
    sternum: { fitDegrees: round(chest.sternumFit.degrees, 2), manubrium: shift(manubrium), body: shift(sternum[1]) },
    diaphragmTopSunkMm: mm(topRest - top),
    chestWiderMm: mm(widest('now') - widest('rest')),
    sternumFrontForwardMm: mm(depth() - Math.max(...sternum.map((p) => boxOf(p.rest).max[2]))),
  };
}

/** How long one pose takes, in thousandths of a second: the points alone, and with the lobes' and diaphragm's normals. */
export function timing(chest, rounds = 40) {
  const t0 = performance.now();
  for (let i = 0; i < rounds; i++) pose(chest, { ribs: (i % 20) / 20, sink: 0.03 * ((i % 20) / 20) });
  const t1 = performance.now();
  for (let i = 0; i < rounds; i++) { pose(chest, { ribs: (i % 20) / 20, sink: 0.03 * ((i % 20) / 20) }); draw(chest, true); }
  const t2 = performance.now();
  return { pointsMs: round((t1 - t0) / rounds, 2), withNormalsAndDrawMs: round((t2 - t1) / rounds, 2), hidden: document.visibilityState, rounds };
}

/** The model's ribs at rest beside the table's ribs at the resting level. */
export function ribsAtRest(chest) {
  return chest.ribs.map((r) => ({ rib: `${r.side} ${r.n}`, pump: round(r.plane.pump, 1), bucket: round(r.plane.bucket, 1), table: WILSON_REST[r.n] ?? null }));
}
