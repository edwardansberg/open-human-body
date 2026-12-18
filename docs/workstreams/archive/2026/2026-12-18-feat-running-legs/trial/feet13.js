// Goal 13, slice 1: the floor under subject 01's own legs, measured on the drawn meshes, as goal 12 measured it (its
// trial/pelvis12.js). Not part of the app and not loaded by it. In the builder's preview, with running chosen:
//   const F = await import('/docs/workstreams/archive/2026/2026-12-18-feat-running-legs/trial/feet13.js')
//   await F.gate()     the owner's gate and the figures beside it
//   await F.floor()    TD-003's misfit, against his own force
// It reads the app's private fields, which only an unminified build has.
//
// For every whole per cent it sets the stride with the app's own posing and reads each foot's bones in the room, as
// the body's place puts them (the pelvis's turn and the lift): the heel bone's middle, across and forward; the foot's
// heading, from the heel bone's middle to the middle of the metatarsals, seen from above; the heel bone's lowest point
// and the foot's lowest point above the floor; and the gap across between the two feet where they overlap front to
// back. `before()` does the same with the tracks of 0.12.0 (running-before-13.json beside this file).

const room = (turn, lift, p) => (turn
  ? [turn[0] * p[0] + turn[1] * p[1] + turn[2] * p[2] + turn[3], turn[4] * p[0] + turn[5] * p[1] + turn[6] * p[2] + turn[7] + lift, turn[8] * p[0] + turn[9] * p[1] + turn[10] * p[2] + turn[11]]
  : [p[0], p[1] + lift, p[2]]);
const r1 = (v) => Math.round(v * 10) / 10 + 0;
const span = (values) => r1(Math.max(...values) - Math.min(...values));

/** Waits for a frame to be drawn, so that the posed points are current (the pane may draw seldom). */
const frame = () => new Promise((done) => requestAnimationFrame(() => done()));

export async function feet(step = 1) {
  const app = window.ohb;
  const stride = app.stride;
  const parts = app.catalog.parts;
  const kind = (name) => (/calcaneus/.test(name) ? 'heel' : /metatarsal/.test(name) ? 'ball' : 'other');
  const rows = [];
  for (let at = 0; at < 100; at += step) {
    app.setStride(at);
    const floor = stride.restLowest;
    const row = { at, lift: stride.lift * 1000, pelvis: { ...stride.pelvis } };
    const sides = {};
    for (const side of ['right', 'left']) {
      const acc = { heel: [0, 0, 0, 0], ball: [0, 0, 0, 0], low: Infinity, heelLow: Infinity, minX: Infinity, maxX: -Infinity, minZ: Infinity, maxZ: -Infinity };
      for (const i of stride.feet) {
        if (parts[i].side !== side) continue;
        const pts = app.model.posed(i)?.positions;
        if (!pts) throw new Error(`the bone ${parts[i].name} is not loaded`);
        const k = kind(parts[i].name);
        for (let j = 0; j < pts.length; j += 3) {
          const q = room(stride.turn, stride.lift, [pts[j], pts[j + 1], pts[j + 2]]);
          acc.low = Math.min(acc.low, q[1]);
          if (k === 'heel') acc.heelLow = Math.min(acc.heelLow, q[1]);
          acc.minX = Math.min(acc.minX, q[0]); acc.maxX = Math.max(acc.maxX, q[0]);
          acc.minZ = Math.min(acc.minZ, q[2]); acc.maxZ = Math.max(acc.maxZ, q[2]);
          if (k !== 'other') { const a = acc[k]; a[0] += q[0]; a[1] += q[1]; a[2] += q[2]; a[3]++; }
        }
      }
      const mid = (a) => [a[0] / a[3], a[1] / a[3], a[2] / a[3]];
      const heel = mid(acc.heel);
      const ball = mid(acc.ball);
      const outward = side === 'right' ? -1 : 1; // this model's x runs to the body's left
      sides[side] = {
        // Millimetres outward of the body's middle line, and forward.
        heelAcross: outward * heel[0] * 1000, heelForward: heel[2] * 1000,
        // The foot's heading from straight ahead, seen from above, in degrees: positive turned outward.
        heading: (outward * Math.atan2(ball[0] - heel[0], ball[2] - heel[2]) * 180) / Math.PI,
        aboveFloor: (acc.low - floor) * 1000,
        heelAboveFloor: (acc.heelLow - floor) * 1000,
        box: acc,
      };
    }
    const r = sides.right.box;
    const l = sides.left.box;
    const overlap = Math.min(r.maxZ, l.maxZ) - Math.max(r.minZ, l.minZ);
    row.gap = overlap > 0 ? (l.minX - r.maxX) * 1000 : null;
    for (const side of ['right', 'left']) delete sides[side].box;
    row.right = sides.right;
    row.left = sides.left;
    rows.push(row);
  }
  return rows;
}

/** The same with the tracks of 0.12.0, then the file's own again. */
export async function before(step = 1) {
  const app = window.ohb;
  const old = await (await fetch('/docs/workstreams/archive/2026/2026-12-18-feat-running-legs/trial/running-before-13.json')).json();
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
  // A joint's angle that the old file has no track for stays where the last pose left it (Mover.setAngles skips an
  // angle that has not changed), so each such track is played as nought.
  const has = (t) => old.tracks.some((o) => o.joint === t.joint && o.axis === t.axis);
  const nought = (t) => ({ joint: t.joint, axis: t.axis, keys: [{ at: 0, degrees: 0 }, { at: 50, degrees: 0 }] });
  const missing = Object.values(kept).flat().filter((t) => !has(t)).map(nought);
  stride.tracks = sort({ tracks: [...old.tracks, ...missing] });
  try { return await feet(step); } finally { stride.tracks = kept; app.setStride(stride.at); }
}

/**
 * The owner session's gate of 2026-12-18: while the right heel bone is within 10 mm of the floor, the heel bone's
 * middle slides across by no more than 25 mm and the foot's heading changes against 0.12.0's at the same per cent by
 * no more than 4 degrees; the feet never cross. The whole time on the ground is reported beside it, with no gate.
 */
export async function gate() {
  const app = window.ohb;
  const leaves = app.stride.animation.ground.to;
  const now = await feet(1);
  const was = await before(1);
  const ground = now.filter((r) => r.at < leaves).map((r) => r.at);
  const down = ground.filter((at) => now[at].right.heelAboveFloor <= 10);
  const measure = (ats) => ({
    from: ats[0], to: ats[ats.length - 1], count: ats.length,
    slide: span(ats.map((at) => now[at].right.heelAcross)),
    pivotAgainst012: span(ats.map((at) => now[at].right.heading - was[at].right.heading)),
    headingsOwnRange: span(ats.map((at) => now[at].right.heading)),
  });
  const gaps = now.filter((r) => r.gap != null);
  const leastGap = Math.min(...gaps.map((r) => r.gap));
  const wasGaps = was.filter((r) => r.gap != null);
  const heelDown = measure(down);
  return {
    heelDown,
    wholeTimeOnTheGround: measure(ground),
    gaps: gaps.length === 0 ? null : { least: r1(leastGap), at: gaps.find((r) => r.gap === leastGap).at, crossed: gaps.some((r) => r.gap <= 0), before: r1(Math.min(...wasGaps.map((r) => r.gap))) },
    landing: { heelAcross: r1(now[0].right.heelAcross), before: r1(was[0].right.heelAcross) },
    before: {
      slideOnTheGround: span(was.filter((r) => r.at < 36).map((r) => r.right.heelAcross)),
      headingsOwnRangeOnTheGround: span(was.filter((r) => r.at < 36).map((r) => r.right.heading)),
    },
    passes: heelDown.slide <= 25 && heelDown.pivotAgainst012 <= 4 && !gaps.some((r) => r.gap <= 0),
    rows: now.map((r) => ({ at: r.at, heelAcross: r1(r.right.heelAcross), heading: r1(r.right.heading), headingBefore: r1(was[r.at].right.heading), heelAboveFloor: r1(r.right.heelAboveFloor), gap: r.gap == null ? null : r1(r.gap) })),
  };
}

/**
 * TD-003's misfit, as goal 12 measured it, against his own force (tools/running/leg-measures.json: rise): how much
 * lower the body lands than it left; how far the drawn height strays from the force's through stance, both laid
 * over each other at their means; the drawn rise and fall over the whole stride; the heel bone's lowest point above
 * the floor in the middle of stance. The body's height is its lift, which the floor and the floats give.
 */
export async function floor() {
  const app = window.ohb;
  const stride = app.stride;
  const leaves = stride.animation.ground.to;
  const legs = await (await fetch('/tools/running/leg-measures.json?v=' + Date.now())).json();
  const rows = await feet(1);
  const lift = rows.map((r) => r.lift);
  const heel = rows.map((r) => r1(r.right.heelAboveFloor));
  const rise = legs.rise.millimetres;
  const stance = [...Array(leaves).keys()];
  const meanOf = (a) => a.reduce((s, v) => s + v, 0) / a.length;
  const d = stance.map((at) => lift[at] - rise[at]);
  const md = meanOf(d);
  const off = d.map((v) => Math.abs(v - md));
  return {
    landsLowerThanLeft: { drawn: r1(lift[leaves] - lift[50]), byHisForce: r1(rise[leaves] - rise[50]) },
    stanceStraysUpTo: r1(Math.max(...off)), at: off.indexOf(Math.max(...off)),
    riseAndFall: { drawn: span(lift), byHisForce: legs.rise.range, atEachSpeed: legs.rise.rangeAtEachSpeed },
    heelAboveFloorMidStance: heel.slice(12, 19),
    floats: rows.filter((r) => r.at >= leaves && r.at < 50).map((r) => ({ at: r.at, rightFootAboveFloor: r1(r.right.aboveFloor) })),
  };
}

export { frame };
