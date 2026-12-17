// Slice 5's measures, read in the page of the builder's preview, never by the app:
//   const t = await import('/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/trial/handover-5.js');
//   await t.upperArm('walking')   // the upper arm's angle out from the upright and forward, at rest and through the stride
//   await t.hands('running')      // W4: each hand's nearest point to the body's middle line, through the stride
// The upper arm's line: from the shoulder joint's point, the middle of a sphere fitted to the humerus's head, to the
// elbow joint's point, the middle of the line through the epicondyles; both as the mover has them in the pose.

import { handParts } from './watch.js';

const round = (v, d = 1) => Math.round(v * 10 ** d) / 10 ** d;

function line(app, side) {
  const s = app.mover.joint(`${side}-shoulder`);
  const e = app.mover.joint(`${side}-elbow`);
  const p = app.mover.pointNow ? app.mover.pointNow(s.id) : null;
  const q = app.mover.pointNow ? app.mover.pointNow(e.id) : null;
  return { p: p ?? s.point, q: q ?? e.point, posed: !!(p && q) };
}

/** The humerus's own points: its upper end's middle and its lower end's middle, as drawn in the pose. */
function humerus(app, side) {
  const index = app.catalog.parts.findIndex((part) => part.name === `${side} humerus`);
  const a = app.model.poseBuffers(index).positions;
  let top = -Infinity, bottom = Infinity;
  for (let k = 1; k < a.length; k += 3) { top = Math.max(top, a[k]); bottom = Math.min(bottom, a[k]); }
  const band = (top - bottom) * 0.07;
  const mid = (near) => { let x = 0, y = 0, z = 0, n = 0; for (let k = 0; k < a.length; k += 3) if (Math.abs(a[k + 1] - near) < band) { x += a[k]; y += a[k + 1]; z += a[k + 2]; n++; } return [x / n, y / n, z / n]; };
  return { p: mid(top - band / 2), q: mid(bottom + band / 2) };
}

const angles = ({ p, q }) => {
  const v = [q[0] - p[0], q[1] - p[1], q[2] - p[2]];
  return { out: round((Math.atan2(Math.abs(v[0]), -v[1]) * 180) / Math.PI), forward: round((Math.atan2(v[2], -v[1]) * 180) / Math.PI) };
};

export async function upperArm(id, places = [0, 25, 50, 75]) {
  const app = window.ohb;
  await app.whenLoaded();
  await app.setMoveMode(true);
  app.chooseAnimation(null);
  app.restJoints();
  const rest = { joints: angles(line(app, 'right')), bone: angles(humerus(app, 'right')) };
  await app.chooseAnimation(id, 0);
  const at = {};
  for (const place of places) {
    app.setStride(place);
    at[place] = { right: angles(humerus(app, 'right')), left: angles(humerus(app, 'left')) };
  }
  app.chooseAnimation(null);
  return { id, rest, poseByBone: at };
}

export async function hands(id) {
  const app = window.ohb;
  await app.whenLoaded();
  await app.setMoveMode(true);
  await app.chooseAnimation(id, 0);
  const middle = (() => { const b = app.catalog.bodyBounds(); return (b.min[0] + b.max[0]) / 2; })();
  const out = {};
  for (const side of ['right', 'left']) {
    const parts = handParts(app, side);
    let nearest = Infinity, where = 0;
    for (let place = 0; place < 100; place++) {
      app.setStride(place);
      for (const index of parts) {
        const a = app.model.poseBuffers(index).positions;
        for (let k = 0; k < a.length; k += 3) {
          const d = side === 'right' ? middle - a[k] : a[k] - middle;
          if (d < nearest) { nearest = d; where = place; }
        }
      }
    }
    out[side] = { nearestToMiddleMm: round(nearest * 1000), at: where };
  }
  app.chooseAnimation(null);
  return { id, middleX: round(middle, 4), hands: out };
}
