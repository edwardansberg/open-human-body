// The measure behind "the hip's count" of goal 9: the last form of the script
// that was run on 2026-12-09. The rows of floor-results.txt beside it were
// printed by this and by earlier forms with the same reckoning.
// Not part of the app and not loaded by it. To repeat it: start the preview
// (`npm run dev`), open the app, paste this file into the browser's console,
// then call `await floorMeasure([7, 12, 14], { hipLimit: false })`. It reads
// the app's private fields, which only an unminified build has.
//
// For each count it draws the stride from the mean curves of
// tools/running/measures.json, the hip less the count, at every whole per
// cent, with the app's own posing (`bendStride`), and reads how the bones of
// both feet lie against the floor: the heel bone, the bones of the ball, the
// toes. Options: `ankleLimit` holds the ankle to the model's 13 degrees drawn
// up; `hipLimit` holds the hip to 17 degrees behind the upright; `toes` bends
// the toes up by as much as the foot is tilted on its ball, so that they lie
// on the floor; `ankleZero` and `kneeZero` add degrees to the ankle's and the
// knee's whole curve, to try another zero than the data set's.
// The float's arc is reckoned here after the app's rule (`arcLift` in
// src/model/stride.ts), not by the app's own code.
async function floorMeasure(counts, { ankleLimit = false, hipLimit = true, toes = true, ankleZero = 0, kneeZero = 0 } = {}) {
  const app = window.ohb;
  await app.chooseAnimation('walking', 0);
  const measures = await (await fetch('/tools/running/measures.json')).json();
  const stride = app.stride;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const kind = (name) => (/calcaneus/.test(name) ? 'heel' : /metatarsal|sesamoid/.test(name) ? 'ball' : /phalanx/.test(name) ? 'toes' : 'mid');
  const feet = stride.feet.map((i) => ({ i, side: app.catalog.parts[i].side, kind: kind(app.catalog.parts[i].name), rest: app.catalog.parts[i].min[1] }));
  const track = (joint, axis, values) => ({ joint, axis, keys: values.map((degrees, at) => ({ at, degrees, source: 'trial' })) });
  const STRIDE_SECONDS = 0.7;
  const GRAVITY = 9.81;
  const LEAVES = 36; // the per cent at which the foot has left, tools/running/measures.json: leaving
  const mm = (v) => Math.round(v * 10000) / 10;
  const results = {};
  for (const count of counts) {
    const hip = measures.hip.mean.map((v) => clamp(v - count, hipLimit ? -17 : -90, 130));
    const knee = measures.knee.mean.map((v) => clamp(v + kneeZero, -1, 138));
    const ankle = measures.ankle.mean.map((v) => (ankleLimit ? clamp(v + ankleZero, -55, 13) : v + ankleZero));
    // The foot's own angle against the floor: toes up is positive.
    const pitch = hip.map((h, at) => h - knee[at] + ankle[at]);
    const bend = (limit) => pitch.map((p, at) => (at <= LEAVES ? -clamp(-p, 0, limit) : at < LEAVES + 10 ? (-clamp(-pitch[LEAVES], 0, limit) * (LEAVES + 10 - at)) / 10 : 0));
    const sided = [track('hip', 'flexion', hip), track('knee', 'flexion', knee), track('ankle', 'dorsiflexion', ankle)];
    if (toes) sided.push(track('toes', 'flexion', bend(50)), track('big-toe', 'flexion', bend(60)));
    stride.tracks = { whole: [], notShown: [], sided };
    const carried = [];
    const low = { right: { heel: [], ball: [], toes: [], all: [] }, left: { heel: [], ball: [], toes: [], all: [] } };
    for (let at = 0; at < 100; at++) {
      carried.push(app.bendStride(at).carried);
      const lowest = { right: { heel: Infinity, ball: Infinity, toes: Infinity, mid: Infinity }, left: { heel: Infinity, ball: Infinity, toes: Infinity, mid: Infinity } };
      for (const foot of feet) {
        const points = app.model.posed(foot.i)?.positions;
        let y = points ? Infinity : foot.rest;
        if (points) for (let k = 1; k < points.length; k += 3) if (points[k] < y) y = points[k];
        if (y < lowest[foot.side][foot.kind]) lowest[foot.side][foot.kind] = y;
      }
      for (const side of ['right', 'left']) {
        const l = lowest[side];
        low[side].heel.push(l.heel);
        low[side].ball.push(l.ball);
        low[side].toes.push(l.toes);
        low[side].all.push(Math.min(l.heel, l.ball, l.toes, l.mid));
      }
    }
    // The body's lift as the app would draw it: carried by the lower foot, and in the two floats on the arc of a free fall.
    const lift = carried.slice();
    for (const [from, to] of [[LEAVES, 50], [LEAVES + 50, 100]]) {
      const seconds = ((to - from) / 100) * STRIDE_SECONDS;
      for (let at = from; at < to; at++) {
        const share = (at - from) / (to - from);
        lift[at] = Math.max(carried[at], carried[from] + (carried[to % 100] - carried[from]) * share + (GRAVITY / 2) * seconds * seconds * share * (1 - share));
      }
    }
    const floor = carried.map((c, at) => Math.min(low.right.all[at], low.left.all[at]) + (c - lift[at]));
    const stance = [...Array(LEAVES).keys()];
    const fit = (places) => {
      const d = places.map((at) => lift[at] * 1000 - measures.rise.millimetres[at]);
      const mean = d.reduce((a, b) => a + b, 0) / d.length;
      const off = d.map((v) => Math.abs(v - mean));
      return { largest: Math.round(Math.max(...off)), at: places[off.indexOf(Math.max(...off))], rootMeanSquare: Math.round(Math.sqrt(off.reduce((a, b) => a + b * b, 0) / off.length)) };
    };
    const above = stance.map((at) => mm(low.right.all[at] - Math.min(low.right.all[at], low.left.all[at])));
    const standing = { most: Math.max(...above), at: above.indexOf(Math.max(...above)) };
    results[count] = {
      // R5's measure: through stance the standing foot must be the lower one, and at its landing a foot must reach the floor.
      standingFootAboveTheLowerFoot: standing.most,
      standingFootAboveTheLowerFootAt: standing.at,
      rightFootAboveTheLowerFootAtItsLanding: mm(low.right.all[0] - Math.min(low.right.all[0], low.left.all[0])),
      leftFootAboveTheLowerFootAtItsLanding: mm(low.left.all[50] - Math.min(low.right.all[50], low.left.all[50])),
      heelAboveTheFloor: Object.fromEntries([0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 35].map((at) => [at, mm(low.right.heel[at] - floor[at])])),
      ballAboveTheFloor: Object.fromEntries([0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 35].map((at) => [at, mm(Math.min(low.right.ball[at], low.right.toes[at]) - floor[at])])),
      lowerFootAboveTheFloorInTheFloat: Object.fromEntries([...Array(50 - LEAVES).keys()].map((k) => [LEAVES + k, mm(Math.min(low.right.all[LEAVES + k], low.left.all[LEAVES + k]) - floor[LEAVES + k])])),
      lift: Object.fromEntries([0, 6, 15, 24, 30, 36, 40, 43, 46, 50].map((at) => [at, mm(lift[at])])),
      liftAtTheLandingLessAtTheLeaving: mm(lift[50] - lift[LEAVES]),
      riseAndFallThroughTheStride: mm(Math.max(...lift) - Math.min(...lift)),
      riseFromTheForceAtTheLandingLessAtTheLeaving: Math.round((measures.rise.millimetres[50] - measures.rise.millimetres[LEAVES]) * 10) / 10,
      liftAgainstTheRiseThroughStance: fit(stance),
      liftAgainstTheRiseThroughTheStride: fit([...Array(100).keys()]),
    };
  }
  app.restJoints();
  return results;
}
