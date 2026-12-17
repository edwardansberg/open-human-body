// W8's time from choosing a movement to its first pose, as work alone, read in the page of the builder's preview:
//   const t = await import('/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/trial/first-pose.js');
//   await t.choose()   // on a page just loaded: walking, then running, then walking again
// A page that is not on screen draws about one frame a second, and the first pose waits for a frame that shows the
// sign "Working". For this trial only, the page's requestAnimationFrame is replaced in memory by a timer of 0 ms,
// so the time is the work's and not the frame's. The time as drawn is measured with the page on screen.

export async function choose(ids = ['walking', 'running', 'walking'], at = 35) {
  const app = window.ohb;
  await app.whenLoaded();
  await app.setMoveMode(true);
  const raf = window.requestAnimationFrame;
  window.requestAnimationFrame = (f) => window.setTimeout(() => f(performance.now()), 0);
  const out = [];
  try {
    for (const id of ids) {
      app.chooseAnimation(null);
      const t = performance.now();
      await app.chooseAnimation(id, at);
      out.push([id, Math.round(performance.now() - t)]);
    }
  } finally {
    window.requestAnimationFrame = raf;
    app.chooseAnimation(null);
  }
  return { size: [innerWidth, innerHeight], hidden: document.hidden, layers: location.hash.match(/layers=[^&]*/)?.[0], ms: out };
}

// The same, after the arms and the trunk were bent once by hand and set back to rest: what is left of the first
// pose's time when the points of the arms and the spine are already sorted to their bones.
export async function workAfterBending() {
  const app = window.ohb;
  await app.whenLoaded();
  await app.setMoveMode(true);
  const t = performance.now();
  for (const [joint, axis] of [['right-shoulder', 'flexion'], ['left-shoulder', 'flexion'], ['right-elbow', 'flexion'], ['left-elbow', 'flexion'], ['trunk', 'flexion']]) app.setJointAngle(joint, axis, 10);
  await new Promise((r) => setTimeout(r, 50));
  app.restJoints();
  const bendMs = Math.round(performance.now() - t);
  return { bendMs, ...(await work()) };
}

// The work of the first pose alone, without any wait: the app's two steps after the sign "Working" is drawn, the
// floating parts' measure and the pose, each timed by wrapping it in the page's memory for this trial only.
export async function work(ids = ['walking', 'running', 'walking'], at = 35) {
  const app = window.ohb;
  await app.whenLoaded();
  await app.setMoveMode(true);
  const timed = { measureFloats: [], poseStride: [] };
  const own = {};
  for (const name of Object.keys(timed)) {
    own[name] = Object.prototype.hasOwnProperty.call(app, name);
    const f = app[name];
    app[name] = function (...a) { const t = performance.now(); try { return f.apply(this, a); } finally { timed[name].push(performance.now() - t); } };
  }
  const out = [];
  try {
    for (const id of ids) {
      app.chooseAnimation(null);
      timed.measureFloats.length = 0;
      timed.poseStride.length = 0;
      await app.chooseAnimation(id, at);
      out.push({ id, measureFloatsMs: Math.round(timed.measureFloats[0] ?? NaN), firstPoseMs: Math.round(timed.poseStride[0] ?? NaN) });
    }
  } finally {
    for (const name of Object.keys(timed)) if (!own[name]) delete app[name];
    app.chooseAnimation(null);
  }
  return { size: [innerWidth, innerHeight], layers: location.hash.match(/layers=[^&]*/)?.[0], out };
}
