// The ribs of the deep breath by the angles of Wilson, Legrand, Gevenois and De Troyer (J Physiol 530(2), 2001),
// as goal 7's notes give them, held against the model before the file is changed. Read by the page of the
// builder's preview, never by the app; it moves nothing:
//   const t = await import('/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/trial/ribs-2001.js'); await t.measure()
//
// Three ways of the second ("bucket") turn are reckoned for each rib, after the first ("pump") turn about the
// left-right line through the rib's hinge:
//   world: about the forward line through the hinge, as a file can say it today ("about": "forward");
//   plane: about the forward line of the rib's own plane after the first turn, as goal 7's trial did it;
//   ends:  about the line from the hinge to the rib's front end, after the first turn.
// The hinge is found as the app finds it: the middle of the rib's points within 3 mm of the twelve vertebrae of
// the chest. The sense of each turn is the app's: the one in which the rib's point farthest from the hinge sets out
// toward the way named ("up" for both turns).
// The front end is the middle of the rib's points within 3 mm of its cartilage. For ribs one to seven the
// breastbone's way at that end is Gray's (p. 408, after Halls Dally): 30 mm up and 14 mm forward; the miss is the
// distance from there.
//
// Lengths are metres, as in the model: x to the left, y up, z to the front.
const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
const SIDES = ['left', 'right'];
const GRAY = { up: 0.030, forward: 0.014 };
const WITHIN = 0.003;
// Goal 7's notes (docs/workstreams/archive/2026/2026-12-16-feat-processes/sources.md): the change of the rib's
// plane from the resting level to full lungs, pump and bucket, degrees, ribs two to nine.
const WILSON = { 2: [14.3, 13.7], 3: [11.4, 13.3], 4: [10.7, 10.1], 5: [9.6, 8.9], 6: [9.4, 6.9], 7: [7.9, 6.6], 8: [7.9, 6.2], 9: [6.0, 6.3] };
// The builder's, as plan-1 says: the first as the second, the tenth as the ninth, the eleventh half of the tenth.
const ANGLES = { 1: WILSON[2], ...WILSON, 10: WILSON[9], 11: [WILSON[9][0] / 2, WILSON[9][1] / 2] };
const mm = (v) => Math.round(v * 100000) / 100;
const cartilageName = (side, n) => (n <= 7 ? `${side} ${ORD[n - 1]} costal cartilage` : `${side} costal cartilage of ${ORD[n - 1]} rib`);
const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

function rest(name) {
  const ohb = window.ohb;
  const index = ohb.catalog.parts.findIndex((p) => p.name === name);
  const buffers = index < 0 ? null : ohb.model.poseBuffers(index);
  if (!buffers) throw new Error(`${name} is not there`);
  return buffers.rest;
}

function hingeOf(points, tree, within = WITHIN) {
  let x = 0, y = 0, z = 0, count = 0, least = Infinity, nearest = 0;
  for (let o = 0; o < points.length; o += 3) {
    const hit = tree.nearest(points[o], points[o + 1], points[o + 2], 1, 0.5);
    if (hit.length === 0) continue;
    if (hit[2] <= within) { x += points[o]; y += points[o + 1]; z += points[o + 2]; count++; }
    if (hit[2] < least) { least = hit[2]; nearest = o; }
  }
  return count ? [x / count, y / count, z / count] : [points[nearest], points[nearest + 1], points[nearest + 2]];
}

/** The app's sense: + when a turn by the right hand about `axis` sets the farthest point out toward `far`. */
function senseOf(points, hinge, axis, far) {
  let at = 0, most = -1;
  for (let o = 0; o < points.length; o += 3) {
    const d = (points[o] - hinge[0]) ** 2 + (points[o + 1] - hinge[1]) ** 2 + (points[o + 2] - hinge[2]) ** 2;
    if (d > most) { most = d; at = o; }
  }
  const o = [points[at] - hinge[0], points[at + 1] - hinge[1], points[at + 2] - hinge[2]];
  const [ax, ay, az] = axis;
  const gained = (ay * o[2] - az * o[1]) * far[0] + (az * o[0] - ax * o[2]) * far[1] + (ax * o[1] - ay * o[0]) * far[2];
  return { sense: gained > 0 ? 1 : -1, farthest: [points[at], points[at + 1], points[at + 2]] };
}

/** The plane y = a + b z + c u through a rib's points (u: distance from the middle plane), as goal 7's trial named it. */
function slopeOf(points) {
  const s = Array(9).fill(0), r = [0, 0, 0];
  for (let i = 0; i < points.length; i += 3) {
    const row = [1, points[i + 2], Math.abs(points[i])], y = points[i + 1];
    for (let j = 0; j < 3; j++) { r[j] += row[j] * y; for (let k = 0; k < 3; k++) s[j * 3 + k] += row[j] * row[k]; }
  }
  const det3 = (m) => m[0] * (m[4] * m[8] - m[5] * m[7]) - m[1] * (m[3] * m[8] - m[5] * m[6]) + m[2] * (m[3] * m[7] - m[4] * m[6]);
  const d = det3(s);
  const col = (k) => s.map((v, i) => (i % 3 === k ? r[(i / 3) | 0] : v));
  const b = det3(col(1)) / d, c = det3(col(2)) / d;
  const n = norm([-c, 1, -b]);
  const xi = norm([0, b, 1]);
  let eta = [n[1] * xi[2] - n[2] * xi[1], n[2] * xi[0] - n[0] * xi[2], n[0] * xi[1] - n[1] * xi[0]];
  if (eta[0] < 0) eta = eta.map((v) => -v);
  return { forwardDegrees: (Math.atan(b) * 180) / Math.PI, sidewaysDegrees: (Math.asin(eta[1]) * 180) / Math.PI };
}

export async function measure() {
  const ohb = window.ohb;
  await ohb.whenLoaded();
  const { NearPoints, turnAbout } = await import('/src/model/changes.ts');
  const spine = new NearPoints(ORD.map((o) => rest(`${o} thoracic vertebra`)));
  const turn = (h, axis, angle, p) => { const out = [0, 0, 0]; turnAbout(h, axis[0], axis[1], axis[2], angle, p[0], p[1], p[2], out); return out; };
  const rad = Math.PI / 180;
  const ribs = [];
  for (let n = 1; n <= 11; n++) {
    for (const side of SIDES) {
      const points = rest(`${side} ${ORD[n - 1]} rib`);
      const hinge = hingeOf(points, spine);
      const front = n <= 10 ? hingeOf(points, new NearPoints([rest(cartilageName(side, n))])) : null;
      const [pump, bucket] = ANGLES[n];
      const left = [1, 0, 0], forward = [0, 0, 1], up = [0, 1, 0];
      const p = senseOf(points, hinge, left, up);
      const q = senseOf(points, hinge, forward, up);
      const pumped = (pt) => turn(hinge, left, p.sense * pump * rad, pt);
      const plane = slopeOf(points);
      const ways = {
        world: (pt) => turn(hinge, forward, q.sense * bucket * rad, pumped(pt)),
        plane: (pt) => {
          const b = Math.tan((plane.forwardDegrees + pump) * rad);
          return turn(hinge, norm([0, b, 1]), q.sense * bucket * rad, pumped(pt));
        },
        ends: (pt) => {
          const f = pumped(front ?? p.farthest);
          const axis = norm([f[0] - hinge[0], f[1] - hinge[1], f[2] - hinge[2]]);
          // The sense along this line that sets the farthest point upward.
          const s = senseOf(points, hinge, axis, up).sense;
          return turn(hinge, axis, s * bucket * rad, pumped(pt));
        },
        pumpOnly: (pt) => pumped(pt),
      };
      const entry = { rib: n, side, pump, bucket, restSlope: { forward: Math.round(plane.forwardDegrees * 10) / 10, sideways: Math.round(plane.sidewaysDegrees * 10) / 10 } };
      for (const [name, f] of Object.entries(ways)) {
        const far = f(q.farthest);
        const result = { farthestOutwardMm: mm(Math.abs(far[0]) - Math.abs(q.farthest[0])), farthestUpMm: mm(far[1] - q.farthest[1]) };
        if (front) {
          const moved = f(front);
          result.front = { outwardMm: mm(Math.abs(moved[0]) - Math.abs(front[0])), upMm: mm(moved[1] - front[1]), forwardMm: mm(moved[2] - front[2]) };
          if (n <= 7) result.missMm = mm(Math.hypot(moved[0] - front[0], moved[1] - front[1] - GRAY.up, moved[2] - front[2] - GRAY.forward));
        }
        entry[name] = result;
      }
      ribs.push(entry);
    }
  }
  const worst = (way) => Math.max(...ribs.filter((r) => r[way].missMm !== undefined).map((r) => r[way].missMm));
  return { worstMissMm: { world: worst('world'), plane: worst('plane'), ends: worst('ends'), pumpOnly: worst('pumpOnly') }, ribs };
}
