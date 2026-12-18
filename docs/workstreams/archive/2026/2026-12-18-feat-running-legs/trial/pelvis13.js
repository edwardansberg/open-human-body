// Goal 13, slice 2: W12, the pelvis's drop and turn as drawn. Not part of the app. In the builder's preview, with
// running chosen: `const P = await import('/docs/workstreams/archive/2026/2026-12-18-feat-running-legs/trial/pelvis13.js')`, then
// `await P.pelvis()`. It reads the app's private fields, which only an unminified build has.
//
// Each hip bone's front point (its point furthest forward at rest, near the front of the iliac crest) is followed as
// drawn and put in the room by the body's place. The line between the two is measured against its line at rest:
// seen from the front, the drop, positive with the right end lower; seen from above, the turn, positive with the right
// end forward. Both are set beside the file's own list and rotation at the same per cent.

const room = (turn, lift, p) => (turn
  ? [turn[0] * p[0] + turn[1] * p[1] + turn[2] * p[2] + turn[3], turn[4] * p[0] + turn[5] * p[1] + turn[6] * p[2] + turn[7] + lift, turn[8] * p[0] + turn[9] * p[1] + turn[10] * p[2] + turn[11]]
  : [p[0], p[1] + lift, p[2]]);
const deg = (v) => (v * 180) / Math.PI;
const r1 = (v) => Math.round(v * 10) / 10 + 0;

export async function pelvis() {
  const app = window.ohb;
  const parts = app.catalog.parts;
  const index = (name) => parts.findIndex((p) => p.name === name);
  const front = (name) => {
    const part = index(name);
    const pts = app.model.poseBuffers(part).rest;
    let best = 0;
    for (let k = 0; k < pts.length / 3; k++) if (pts[k * 3 + 2] > pts[best * 3 + 2]) best = k;
    return { part, vertex: best };
  };
  const marks = { right: front('right hip bone'), left: front('left hip bone') };
  const line = (atRest) => {
    const turn = atRest ? null : app.stride.turn;
    const lift = atRest ? 0 : app.stride.lift;
    const at = ({ part, vertex }) => {
      const p = atRest ? app.model.poseBuffers(part).rest : app.model.drawnPoints(part);
      return room(turn, lift, [p[vertex * 3], p[vertex * 3 + 1], p[vertex * 3 + 2]]);
    };
    const r = at(marks.right);
    const l = at(marks.left);
    // This model's x runs to the body's left.
    return { drop: deg(Math.atan2(l[1] - r[1], l[0] - r[0])), turn: deg(Math.atan2(r[2] - l[2], l[0] - r[0])) };
  };
  const rest = line(true);
  const track = (axis) => app.stride.tracks.pelvis.find((t) => t.axis === axis);
  const { curveAt } = await import('/src/model/stride.ts');
  const rows = [];
  for (let at = 0; at < 100; at++) {
    app.setStride(at);
    const now = line(false);
    rows.push({ at, drop: now.drop - rest.drop, turn: now.turn - rest.turn, list: curveAt(track('list').keys, at), rotation: curveAt(track('rotation').keys, at) });
  }
  const most = (key, sign) => rows.reduce((best, row) => (sign * row[key] > sign * best[key] ? row : best));
  const worst = (a, b) => r1(Math.max(...rows.map((row) => Math.abs(row[a] - row[b]))));
  return {
    drop: { rightLowestAt: most('drop', 1).at, by: r1(most('drop', 1).drop), leftLowestAt: most('drop', -1).at, byLeft: r1(-most('drop', -1).drop) },
    turn: { rightForwardMostAt: most('turn', 1).at, by: r1(most('turn', 1).turn), leftForwardMostAt: most('turn', -1).at, byLeft: r1(-most('turn', -1).turn) },
    file: { listMostAt: most('list', 1).at, list: r1(most('list', 1).list), rotationMostAt: most('rotation', 1).at, rotation: r1(most('rotation', 1).rotation) },
    offFromTheFile: { drop: worst('drop', 'list'), turn: worst('turn', 'rotation') },
  };
}
