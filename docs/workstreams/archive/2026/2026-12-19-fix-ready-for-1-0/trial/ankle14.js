// Goal 14, slice 3: TD-017's trial. Running's ankle turned about his ankle's axis, placed in this model's shank, in
// the page's memory only. Not part of the app and not loaded by it. In the builder's preview, with running chosen:
//   const A = await import('/docs/workstreams/archive/2026/2026-12-19-fix-ready-for-1-0/trial/ankle14.js')
//   await A.trial()
// It reads the app's private fields, which only an unminified build has, and goal 13's feet13.js for the feet.
//
// His axis, by his model (goal 13's sources.md): on the right (-0.105, -0.174, 0.979) in his shank's frame, x
// forward, y up, z to the right: to the right, 6 degrees back and 10 degrees down. This model's x runs to the body's
// left and its z forward, so on the right it is (-0.979, -0.174, -0.105), and on the left its mirror. Each is given
// the sense of this model's own axis, so that a positive angle still draws the foot up. It passes through this
// model's ankle point, between the malleoli.
//
// Two gates, set in the plan before the trial and measured on the trial's own build:
// - heading: over the time on the ground the right foot's heading turns outward by at most 5 degrees, the largest
//   rise from any per cent to a later one (the builder's number);
// - floor: while the right heel bone is within 10 mm of the floor, its middle slides across by at most 25 mm and the
//   foot's heading turns by at most 4 degrees (the owner session's gates of goal 13).

import { feet } from '/docs/workstreams/archive/2026/2026-12-18-feat-running-legs/trial/feet13.js';

const HIS_RIGHT = [-0.979, -0.174, -0.105];
const r1 = (v) => Math.round(v * 10) / 10 + 0;
const span = (values) => r1(Math.max(...values) - Math.min(...values));
const unit = (v) => {
  const n = Math.hypot(...v);
  return v.map((c) => c / n);
};
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const angle = (a, b) => r1((Math.acos(Math.min(1, Math.abs(dot(unit(a), unit(b))))) * 180) / Math.PI);

/** The largest turn outward from any per cent to a later one. */
const outwardRise = (values) => {
  let least = Infinity;
  let most = 0;
  for (const v of values) {
    least = Math.min(least, v);
    most = Math.max(most, v - least);
  }
  return r1(most);
};

function measure(rows, leaves) {
  const ground = rows.filter((r) => r.at < leaves);
  const down = ground.filter((r) => r.right.heelAboveFloor <= 10);
  const gaps = rows.filter((r) => r.gap != null).map((r) => r.gap);
  const heading = ground.map((r) => r.right.heading);
  return {
    headingOutwardOnTheGround: outwardRise(heading),
    headingFrom: r1(heading[0]),
    headingLeast: r1(Math.min(...heading)),
    headingAtTheLastPerCent: r1(heading[heading.length - 1]),
    heelDown: { from: down[0]?.at, to: down[down.length - 1]?.at, slide: span(down.map((r) => r.right.heelAcross)), turn: span(down.map((r) => r.right.heading)) },
    leastGap: gaps.length ? r1(Math.min(...gaps)) : null,
    heelAboveFloorMidStance: rows.slice(12, 19).map((r) => r1(r.right.heelAboveFloor)),
  };
}

export async function trial() {
  const app = window.ohb;
  const leaves = app.stride.animation.ground.to;
  const right = app.mover.joint('right-ankle').axes.dorsiflexion;
  const left = app.mover.joint('left-ankle').axes.dorsiflexion;
  const kept = { right: [...right], left: [...left] };
  const at = app.stride.at;
  const his = { right: HIS_RIGHT, left: [-HIS_RIGHT[0], HIS_RIGHT[1], HIS_RIGHT[2]] };
  const today = measure(await feet(1), leaves);
  try {
    for (const side of ['right', 'left']) {
      const axis = side === 'right' ? right : left;
      const sense = Math.sign(dot(his[side], kept[side]));
      for (let k = 0; k < 3; k++) axis[k] = his[side][k] * sense;
    }
    // The mover skips an angle that has not changed: a pose elsewhere first, so that every joint is posed again.
    app.setStride(50);
    const tried = measure(await feet(1), leaves);
    return {
      axes: { right: { today: kept.right, his: [...right], apart: angle(kept.right, right) }, left: { today: kept.left, his: [...left], apart: angle(kept.left, left) } },
      today,
      tried,
      gates: {
        heading: { most: 5, measured: tried.headingOutwardOnTheGround, holds: tried.headingOutwardOnTheGround <= 5 },
        slide: { most: 25, measured: tried.heelDown.slide, holds: tried.heelDown.slide <= 25 },
        turn: { most: 4, measured: tried.heelDown.turn, holds: tried.heelDown.turn <= 4 },
      },
    };
  } finally {
    for (let k = 0; k < 3; k++) {
      right[k] = kept.right[k];
      left[k] = kept.left[k];
    }
    // Away and back, so that the pose is drawn again with today's axes, at the place the trial began.
    app.setStride(at === 50 ? 51 : 50);
    app.setStride(at);
  }
}
