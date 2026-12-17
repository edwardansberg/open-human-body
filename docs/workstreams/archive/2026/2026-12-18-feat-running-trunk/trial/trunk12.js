// Goal 12, slice 3: the trunk against the pelvis, and the head, measured in the room as the app draws them. Not part
// of the app and not loaded by it. In the builder's preview:
// `const T = await import('/docs/workstreams/archive/2026/2026-12-18-feat-running-trunk/trial/trunk12.js')`, then `await T.trunk()`
// with a movement chosen. It reads the app's private fields, which only an unminified build has.
//
// Landmarks, each one point of a bone's mesh, chosen at rest and then followed:
// - the back point of the sacrum and of the seventh cervical vertebra (C7): the points furthest back at rest, as goal 10
//   measured the lean (W7);
// - the top of the breastbone: the manubrium's highest point at rest;
// - the outer end of each collarbone: its point furthest out at rest;
// - the head's way from the middles of four bones of the skull, as tests/watcher.test.ts counts it (W5).
// Points are as drawn (`model.drawnPoints`), then put in the room by the body's place (the pelvis's turn and the lift).

const room = (turn, lift, p) => (turn
  ? [turn[0] * p[0] + turn[1] * p[1] + turn[2] * p[2] + turn[3], turn[4] * p[0] + turn[5] * p[1] + turn[6] * p[2] + turn[7] + lift, turn[8] * p[0] + turn[9] * p[1] + turn[10] * p[2] + turn[11]]
  : [p[0], p[1] + lift, p[2]]);
const deg = (v) => (v * 180) / Math.PI;
const r1 = (v) => Math.round(v * 10) / 10;

function landmarks(app) {
  const parts = app.catalog.parts;
  const index = (name) => parts.findIndex((p) => p.name === name);
  const rest = (name) => app.model.poseBuffers(index(name)).rest;
  const pick = (name, better) => {
    const pts = rest(name);
    let best = 0;
    for (let k = 0; k < pts.length / 3; k++) if (better(pts, k, best)) best = k;
    return { part: index(name), vertex: best };
  };
  return {
    sacrum: pick('sacrum', (p, k, b) => p[k * 3 + 2] < p[b * 3 + 2]),
    c7: pick('seventh cervical vertebra', (p, k, b) => p[k * 3 + 2] < p[b * 3 + 2]),
    breastbone: pick('manubrium', (p, k, b) => p[k * 3 + 1] > p[b * 3 + 1]),
    rightShoulder: pick('right clavicle', (p, k, b) => p[k * 3] < p[b * 3]),
    leftShoulder: pick('left clavicle', (p, k, b) => p[k * 3] > p[b * 3]),
    skull: ['frontal bone', 'occipital bone', 'left temporal bone', 'right temporal bone'].map(index),
  };
}

function measureNow(app, marks, atRest) {
  const stride = app.stride;
  const turn = atRest ? null : stride?.turn ?? null;
  const lift = atRest ? 0 : stride?.lift ?? 0;
  const pointsOf = (part) => (atRest ? app.model.poseBuffers(part).rest : app.model.drawnPoints(part));
  const point = ({ part, vertex }) => {
    const p = pointsOf(part);
    return room(turn, lift, [p[vertex * 3], p[vertex * 3 + 1], p[vertex * 3 + 2]]);
  };
  const middle = (part) => {
    const p = pointsOf(part);
    const sum = [0, 0, 0];
    for (let k = 0; k < p.length; k += 3) for (let c = 0; c < 3; c++) sum[c] += p[k + c];
    return room(turn, lift, sum.map((v) => (v * 3) / p.length));
  };
  const s = point(marks.sacrum);
  const c = point(marks.c7);
  const b = point(marks.breastbone);
  const r = point(marks.rightShoulder);
  const l = point(marks.leftShoulder);
  const [front, back, left, right] = marks.skull.map(middle);
  const f = [front[0] - back[0], front[1] - back[1], front[2] - back[2]];
  const across = [left[0] - right[0], left[1] - right[1], left[2] - right[2]];
  return {
    // Forward lean of the line from the sacrum's back point up to C7's, from the upright.
    lean: deg(Math.atan2(c[2] - s[2], c[1] - s[1])),
    // The same line to the side, positive to the left.
    sideways: deg(Math.atan2(c[0] - s[0], c[1] - s[1])),
    // The thorax's line from C7 to the top of the breastbone, positive the front end lower.
    thorax: deg(Math.atan2(c[1] - b[1], b[2] - c[2])),
    // The line across the collarbones' outer ends seen from above, positive the right end forward.
    shoulders: deg(Math.atan2(r[2] - l[2], l[0] - r[0])),
    head: {
      turn: deg(Math.atan2(f[0], f[2])),
      bend: deg(-Math.atan2(f[1], Math.hypot(f[0], f[2]))),
      tilt: deg(-Math.atan2(across[1], Math.hypot(across[0], across[2]))),
    },
  };
}

/** Every whole per cent of the stride chosen, against the body at rest. */
export async function trunk(step = 1) {
  const app = window.ohb;
  const marks = landmarks(app);
  const rest = measureNow(app, marks, true);
  const rows = [];
  for (let at = 0; at < 100; at += step) {
    app.setStride(at);
    await new Promise((resolve) => requestAnimationFrame(() => resolve()));
    const now = measureNow(app, marks, false);
    rows.push({
      at,
      lean: now.lean,
      sideways: now.sideways - rest.sideways,
      thorax: now.thorax - rest.thorax,
      shoulders: now.shoulders - rest.shoulders,
      head: { turn: now.head.turn - rest.head.turn, bend: now.head.bend - rest.head.bend, tilt: now.head.tilt - rest.head.tilt },
    });
  }
  const most = (key, sign, get = (row) => row[key]) => rows.reduce((best, row) => (sign * get(row) > sign * get(best) ? row : best));
  const span = (get) => [r1(Math.min(...rows.map(get))), r1(Math.max(...rows.map(get)))];
  const meanOf = (get) => rows.reduce((sum, row) => sum + get(row), 0) / rows.length;
  return {
    rest: { lean: r1(rest.lean) },
    lean: { mean: r1(meanOf((row) => row.lean)), span: span((row) => row.lean) },
    sideways: { span: span((row) => row.sideways), mostLeftAt: most('sideways', 1).at, mostRightAt: most('sideways', -1).at },
    thorax: { mean: r1(meanOf((row) => row.thorax)), span: span((row) => row.thorax) },
    shoulders: { span: span((row) => row.shoulders), rightForwardMostAt: most('shoulders', 1).at, leftForwardMostAt: most('shoulders', -1).at, every2: rows.filter((row) => row.at % 2 === 0).map((row) => r1(row.shoulders)) },
    head: {
      turn: span((row) => row.head.turn),
      bend: span((row) => row.head.bend),
      tilt: span((row) => row.head.tilt),
      worst: r1(Math.max(...rows.map((row) => Math.max(Math.abs(row.head.turn), Math.abs(row.head.bend), Math.abs(row.head.tilt))))),
    },
  };
}

/**
 * The trunk's posture as a watcher sees it from the side, at the places given, in the room: the lean of the line from
 * the sacrum's back point to C7's; the thorax line (C7 to the top of the breastbone), positive with its front end lower;
 * and how far forward of the sacrum's back point C7 and the skull's middle stand, in millimetres. Added for the fresh
 * reader's "upright to slightly leaning back", goal 12, slice 5.
 */
export async function posture(places) {
  const app = window.ohb;
  const marks = landmarks(app);
  const rows = [];
  for (const at of places) {
    app.setStride(at);
    await new Promise((resolve) => requestAnimationFrame(() => resolve()));
    const turn = app.stride?.turn ?? null;
    const lift = app.stride?.lift ?? 0;
    const at3 = ({ part, vertex }) => { const p = app.model.drawnPoints(part); return room(turn, lift, [p[vertex * 3], p[vertex * 3 + 1], p[vertex * 3 + 2]]); };
    const s = at3(marks.sacrum);
    const c = at3(marks.c7);
    const b = at3(marks.breastbone);
    const skull = marks.skull.map((part) => { const p = app.model.drawnPoints(part); const m = [0, 0, 0]; for (let k = 0; k < p.length; k += 3) for (let q = 0; q < 3; q++) m[q] += p[k + q]; return room(turn, lift, m.map((v) => (v * 3) / p.length)); });
    const head = [0, 1, 2].map((q) => skull.reduce((sum, m) => sum + m[q], 0) / skull.length);
    rows.push({ at, lean: r1(deg(Math.atan2(c[2] - s[2], c[1] - s[1]))), thorax: r1(deg(Math.atan2(c[1] - b[1], b[2] - c[2]))), c7Ahead: Math.round((c[2] - s[2]) * 1000), headAhead: Math.round((head[2] - s[2]) * 1000) });
  }
  return rows;
}
