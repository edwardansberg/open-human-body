// Goal 12, slice 2: where the feet stand once the pelvis turns the whole body. Not part of the app and not loaded by
// it. In the builder's preview: `const P = await import('/docs/workstreams/active/feat-running-trunk/trial/pelvis12.js')`,
// then `await P.feet()` with running chosen. It reads the app's private fields, which only an unminified build has.
//
// For every whole per cent it sets the stride with the app's own posing and reads each foot's bones in the room, as
// the body's place puts them (the pelvis's turn and the lift): the heel bone's middle, sideways and forward; the
// foot's heading, from the heel bone's middle to the middle of the metatarsals, seen from above; the lowest point
// above the floor; and the gap across between the two feet where they overlap front to back.
// `before()` plays the stride as released before this goal (running-before-12.json beside this file) for comparison.

const room = (turn, lift, p) => (turn
  ? [turn[0] * p[0] + turn[1] * p[1] + turn[2] * p[2] + turn[3], turn[4] * p[0] + turn[5] * p[1] + turn[6] * p[2] + turn[7] + lift, turn[8] * p[0] + turn[9] * p[1] + turn[10] * p[2] + turn[11]]
  : [p[0], p[1] + lift, p[2]]);

export async function feet(step = 1) {
  const app = window.ohb;
  const stride = app.stride;
  const parts = app.catalog.parts;
  const kind = (name) => (/calcaneus/.test(name) ? 'heel' : /metatarsal/.test(name) ? 'ball' : 'other');
  const rows = [];
  for (let at = 0; at < 100; at += step) {
    app.setStride(at);
    const floor = stride.restLowest;
    const row = { at, lift: Math.round(stride.lift * 10000) / 10, pelvis: stride.pelvis };
    const sides = {};
    for (const side of ['right', 'left']) {
      const acc = { heel: [0, 0, 0, 0], ball: [0, 0, 0, 0], low: Infinity, minX: Infinity, maxX: -Infinity, minZ: Infinity, maxZ: -Infinity };
      for (const i of stride.feet) {
        if (parts[i].side !== side) continue;
        const pts = app.model.posed(i)?.positions;
        if (!pts) continue;
        const k = kind(parts[i].name);
        for (let j = 0; j < pts.length; j += 3) {
          const q = room(stride.turn, stride.lift, [pts[j], pts[j + 1], pts[j + 2]]);
          acc.low = Math.min(acc.low, q[1]);
          acc.minX = Math.min(acc.minX, q[0]); acc.maxX = Math.max(acc.maxX, q[0]);
          acc.minZ = Math.min(acc.minZ, q[2]); acc.maxZ = Math.max(acc.maxZ, q[2]);
          if (k !== 'other') { const a = acc[k]; a[0] += q[0]; a[1] += q[1]; a[2] += q[2]; a[3]++; }
        }
      }
      const mid = (a) => [a[0] / a[3], a[1] / a[3], a[2] / a[3]];
      const heel = mid(acc.heel);
      const ball = mid(acc.ball);
      sides[side] = {
        // x runs to the body's left, z forward; millimetres.
        heelAcross: Math.round(heel[0] * 1000), heelForward: Math.round(heel[2] * 1000),
        // The foot's heading from straight ahead, seen from above: positive turned to the body's left.
        heading: Math.round(Math.atan2(ball[0] - heel[0], ball[2] - heel[2]) * 1800 / Math.PI) / 10,
        aboveFloor: Math.round((acc.low - floor) * 10000) / 10,
        box: acc,
      };
    }
    const r = sides.right.box;
    const l = sides.left.box;
    const overlap = Math.min(r.maxZ, l.maxZ) - Math.max(r.minZ, l.minZ);
    row.gap = overlap > 0 ? Math.round((l.minX - r.maxX) * 1000) : null;
    for (const side of ['right', 'left']) delete sides[side].box;
    row.right = sides.right;
    row.left = sides.left;
    rows.push(row);
  }
  return rows;
}

/** The same with the tracks as released before this goal, then the file's own again. */
export async function before(step = 1) {
  const app = window.ohb;
  const old = await (await fetch('/docs/workstreams/active/feat-running-trunk/trial/running-before-12.json')).json();
  const stride = app.stride;
  const kept = stride.tracks;
  const sort = (animation) => {
    const whole = [], sided = [], pelvis = [], notShown = [];
    for (const t of animation.tracks) {
      if (t.joint === 'pelvis') pelvis.push(t);
      else if (app.mover.joint(t.joint)?.axes[t.axis]) whole.push(t);
      else if (app.mover.joint(`right-${t.joint}`)?.axes[t.axis]) sided.push(t);
      else notShown.push(t);
    }
    return { whole, sided, pelvis, notShown };
  };
  stride.tracks = sort(old);
  try { return await feet(step); } finally { stride.tracks = kept; app.setStride(stride.at); }
}
