// Two more measures in the page's memory, beside chest-trial.js. They change
// no file and no code of the app; a reload of the page undoes them.
//
//   const t = await import('/docs/workstreams/archive/2026/2026-12-16-feat-processes/trial/chest-trial.js');
//   const m = await import('/docs/workstreams/archive/2026/2026-12-16-feat-processes/trial/more-measures.js');
//   const chest = await t.prepare();
//   m.heartAtRest(chest)
//   m.domeInOrgans(t, chest, [{ ribs: 0, sink: 0 }, { ribs: 0, sink: 0.0125 }, { ribs: 1, sink: 0.03 }])
//   m.ribTravel(t, chest, { ribs: 1, sink: 0.03 })

/**
 * The heart at rest, by rays. From the middle of each blood space a ray goes
 * through each of its points. Three things can be: a wall lies beyond the
 * point (the point is covered); no wall lies on the ray at all (the point
 * looks out through an opening); or the last wall on the ray lies before the
 * point, and the point stands beyond it by so many millimetres.
 */
export function heartAtRest(chest) {
  const walls = chest.heart.filter((h) => /^wall of/.test(h.name));
  const cavities = chest.heart.filter((h) => /^cavity of/.test(h.name));
  const list = [];
  for (const w of walls) {
    const p = w.rest, ix = w.tris;
    for (let i = 0; i < ix.length; i += 3) {
      const a = ix[i] * 3, b = ix[i + 1] * 3, c = ix[i + 2] * 3;
      list.push(p[a], p[a + 1], p[a + 2], p[b] - p[a], p[b + 1] - p[a + 1], p[b + 2] - p[a + 2], p[c] - p[a], p[c + 1] - p[a + 1], p[c + 2] - p[a + 2]);
    }
  }
  const T = new Float64Array(list);
  // Where a ray meets the walls' triangles (Moeller and Trumbore's test): the distances along it.
  const hits = (ox, oy, oz, dx, dy, dz) => {
    const out = [];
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
      if (along > 1e-6) out.push(along);
    }
    return out;
  };
  const mm = (v) => Math.round(v * 10000) / 10;
  return cavities.map((c) => {
    const p = c.rest, n = p.length / 3;
    let cx = 0, cy = 0, cz = 0;
    for (let k = 0; k < p.length; k += 3) { cx += p[k]; cy += p[k + 1]; cz += p[k + 2]; }
    cx /= n; cy /= n; cz /= n;
    let covered = 0, open = 0;
    const depth = [];
    for (let k = 0; k < p.length; k += 3) {
      const dx = p[k] - cx, dy = p[k + 1] - cy, dz = p[k + 2] - cz;
      const r = Math.hypot(dx, dy, dz);
      if (r < 1e-6) { covered++; continue; }
      const h = hits(cx, cy, cz, dx / r, dy / r, dz / r);
      if (h.some((x) => x > r)) { covered++; continue; }
      if (h.length === 0) { open++; continue; }
      depth.push(r - Math.max(...h));
    }
    depth.sort((a, b) => a - b);
    return {
      cavity: c.name, points: n, wallBeyondThePoint: covered, noWallOnTheRay: open, beyondTheLastWall: depth.length,
      beyondMedianMm: mm(depth[depth.length >> 1] ?? 0), beyondP95Mm: mm(depth[Math.floor(depth.length * 0.95)] ?? 0), beyondMostMm: mm(depth[depth.length - 1] ?? 0),
    };
  });
}

/** The share of the diaphragm's points (every fourth) that lie inside an organ under the dome, pose by pose. The organs stand still. */
export function domeInOrgans(trial, chest, poses) {
  const ohb = window.ohb;
  const parts = ohb.catalog.parts;
  const solids = [];
  parts.forEach((p, i) => {
    const under = p.layer === 'organs' && ['digestive', 'gland', 'otherOrgan', 'urogenital'].includes(p.group)
      && p.max[1] > 1.19 && p.min[1] < 1.27 && p.triangles > 800 && !/esophag|oesophag|gullet|duct|trachea|bronch/i.test(p.name);
    if (!under) return;
    const buffers = ohb.model.poseBuffers(i);
    if (!buffers) return;
    solids.push({ name: p.name, points: buffers.rest, tris: ohb.model.meshes[i].geometry.index.array, min: p.min.map((v) => v - 0.002), max: p.max.map((v) => v + 0.002) });
  });
  const inside = (x, y, z, s) => {
    if (x < s.min[0] || x > s.max[0] || y < s.min[1] || y > s.max[1] || z < s.min[2] || z > s.max[2]) return false;
    let crossings = 0;
    const p = s.points, tr = s.tris;
    for (let i = 0; i < tr.length; i += 3) {
      const a = tr[i] * 3, b = tr[i + 1] * 3, c = tr[i + 2] * 3;
      const ay = p[a + 1] - y, az = p[a + 2] - z, by = p[b + 1] - y, bz = p[b + 2] - z, cy = p[c + 1] - y, cz = p[c + 2] - z;
      const w0 = by * cz - bz * cy, w1 = cy * az - cz * ay, w2 = ay * bz - az * by;
      if (!((w0 >= 0 && w1 >= 0 && w2 >= 0) || (w0 <= 0 && w1 <= 0 && w2 <= 0))) continue;
      const sum = w0 + w1 + w2;
      if (sum === 0) continue;
      if ((w0 * p[a] + w1 * p[b] + w2 * p[c]) / sum > x) crossings++;
    }
    return crossings % 2 === 1;
  };
  const results = poses.map((options) => {
    trial.pose(chest, options);
    const d = chest.diaphragm.now;
    let n = 0, tested = 0;
    const by = {};
    for (let k = 0; k < d.length; k += 12) {
      tested++;
      const s = solids.find((solid) => inside(d[k], d[k + 1], d[k + 2], solid));
      if (s) { n++; by[s.name] = (by[s.name] ?? 0) + 1; }
    }
    return { options, share: Math.round((n / tested) * 10000) / 10000, tested, by };
  });
  trial.pose(chest, { ribs: 0, sink: 0 });
  return { organs: solids.map((s) => s.name), results };
}

/** The farthest that a point of a rib travels in a pose, millimetres. */
export function ribTravel(trial, chest, options) {
  trial.pose(chest, options);
  let most = 0;
  for (const r of chest.ribs) {
    for (let k = 0; k < r.rest.length; k += 3) most = Math.max(most, Math.hypot(r.now[k] - r.rest[k], r.now[k + 1] - r.rest[k + 1], r.now[k + 2] - r.rest[k + 2]));
  }
  trial.pose(chest, { ribs: 0, sink: 0 });
  return Math.round(most * 10000) / 10;
}
