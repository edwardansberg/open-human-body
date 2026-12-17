// Slice 3's measures of walking, read in the page of the builder's preview, never by the app:
//   const t = await import('/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/trial/walk-3.js');
//   await t.file()      // W1, W6, W7 from the file's curve and the model's spine
//   await t.speed()     // W8: ms to work out a pose, poses drawn a second while playing, time to the first pose
//   await t.marks()     // W9: each marked muscle, is it hit by a ray from "From the side" or "From the front"
// W2 is watch.js's w2('walking').

const frames = (n = 2) => new Promise((done) => { const step = (k) => (k === 0 ? done() : requestAnimationFrame(() => step(k - 1))); step(n); });
const round = (v, d = 1) => Math.round(v * 10 ** d) / 10 ** d;

function buffers(app, name) {
  const index = app.catalog.parts.findIndex((p) => p.name === name);
  if (index < 0) throw new Error(`${name} is not there`);
  return app.model.poseBuffers(index);
}
const centre = (a) => { let x = 0, y = 0, z = 0; const n = a.length / 3; for (let k = 0; k < a.length; k += 3) { x += a[k]; y += a[k + 1]; z += a[k + 2]; } return [x / n, y / n, z / n]; };
const hindmost = (a) => { let o = 0, least = Infinity; for (let k = 0; k < a.length; k += 3) if (a[k + 2] < least) { least = a[k + 2]; o = k; } return [a[o], a[o + 1], a[o + 2]]; };
/** Ceccato's thorax: the line from the back of T3 to the manubrium, its slope in the side plane, in degrees. */
function thoraxSlope(app) {
  const p = hindmost(buffers(app, 'third thoracic vertebra').positions);
  const q = centre(buffers(app, 'manubrium').positions);
  return (Math.atan2(q[1] - p[1], q[2] - p[2]) * 180) / Math.PI;
}

export async function file() {
  const app = window.ohb;
  await app.whenLoaded();
  await app.setMoveMode(true);
  app.restJoints();
  const restSlope = thoraxSlope(app);
  await app.chooseAnimation('walking', 0);
  const { poseAt } = await import('/src/model/stride.ts');
  const tracks = app.stride.tracks;
  const angle = (at, jointId, axis) => poseAt(tracks, at).find((t) => t.jointId === jointId && t.axis === axis)?.degrees;
  const most = (jointId, axis, sign = 1) => { let best = null; for (let at = 0; at < 100; at += 0.5) { const v = sign * angle(at, jointId, axis); if (best === null || v > best.v) best = { at, v }; } return { at: best.at, degrees: round(sign * best.v, 2) }; };
  // W1: the right shoulder's furthest forward against the left hip's; the hip holds its peak over a stretch, so its middle.
  const hipPeak = most('left-hip', 'flexion');
  const plateau = [];
  for (let at = 0; at < 100; at += 0.5) if (angle(at, 'left-hip', 'flexion') >= hipPeak.degrees - 1e-6) plateau.push(at);
  // W7: the thorax line on the model, at every second per cent.
  const lean = [];
  for (let at = 0; at < 100; at += 2) {
    app.setStride(at);
    lean.push({ at, fileDegrees: round(angle(at, 'trunk', 'flexion'), 2), thoraxForward: round(restSlope - thoraxSlope(app), 2) });
  }
  const forward = lean.map((l) => l.thoraxForward);
  app.chooseAnimation(null);
  return {
    w1: { rightShoulderMostForward: most('right-shoulder', 'flexion'), leftHipMostForward: { degrees: hipPeak.degrees, from: plateau[0], to: plateau[plateau.length - 1] } },
    w6: { rightElbowMost: most('right-elbow', 'flexion'), rightElbowLeast: most('right-elbow', 'flexion', -1) },
    w7: { restSlope: round(restSlope, 2), thoraxMostForward: Math.max(...forward), thoraxMostBack: Math.min(...forward), lean },
  };
}

export async function speed() {
  const app = window.ohb;
  await app.whenLoaded();
  await app.setMoveMode(true);
  app.chooseAnimation(null);
  await frames(3);
  // The time to the first pose: from the call to the next frame drawn after it.
  let t = performance.now();
  await app.chooseAnimation('walking', 0);
  await frames(1);
  const firstPoseMs = round(performance.now() - t);
  const times = [];
  for (let i = 1; i <= 40; i++) { const s = performance.now(); app.setStride((i * 3.3) % 100); times.push(performance.now() - s); }
  times.sort((a, b) => a - b);
  app.playStride(true);
  await new Promise((r) => setTimeout(r, 4500));
  const rate = app.state().stride.rate ?? app.stride?.rate ?? null;
  app.playStride(false);
  app.chooseAnimation(null);
  return { size: [innerWidth, innerHeight], hidden: document.hidden, firstPoseMs, poseMsMedian: round(times[times.length >> 1]), posesDrawnASecond: rate === null ? null : round(rate) };
}

export async function marks(places = [5, 12, 40, 58, 62, 90], wait = 3) {
  const app = window.ohb;
  await app.whenLoaded();
  await app.setMoveMode(true);
  await app.chooseAnimation('walking', 0);
  const canvas = document.getElementById('view');
  const camera = app.viewer.camera;
  const Vector3 = camera.position.constructor;
  const seen = new Map();
  // The view flies in 0.7 seconds by drawn frames; with wait = 0 it is set at once, for a page nobody is looking at.
  const nav = app.navigation;
  const fly = nav.flyTo;
  if (wait === 0) nav.flyTo = (view) => nav.setView(view);
  const names = new Set();
  for (const view of ['side', 'front']) {
    app.showStride(view);
    for (const at of places) {
      app.setStride(at);
      if (wait > 0) await frames(wait);
      camera.updateMatrixWorld();
      const lift = app.state().stride.lift ?? 0;
      const rect = canvas.getBoundingClientRect();
      for (const name of app.state().stride.marked) {
        names.add(name);
        if (seen.get(name)) continue;
        const b = buffers(app, name).positions;
        const step = Math.max(3, Math.floor(b.length / 3 / 40) * 3);
        for (let k = 0; k < b.length; k += step) {
          const v = new Vector3(b[k], b[k + 1] + lift, b[k + 2]).project(camera);
          if (Math.abs(v.x) > 1 || Math.abs(v.y) > 1) continue;
          const x = rect.left + ((v.x + 1) / 2) * rect.width, y = rect.top + ((1 - v.y) / 2) * rect.height;
          const hit = app.viewer.pick(x, y);
          if (hit && app.catalog.parts[hit.partIndex]?.name === name) { seen.set(name, `${view} at ${at}`); break; }
        }
      }
    }
  }
  nav.flyTo = fly;
  app.chooseAnimation(null);
  const unseen = [...names].filter((n) => !seen.has(n));
  return { size: [innerWidth, innerHeight], marked: names.size, seen: Object.fromEntries(seen), unseen };
}

/**
 * W9 in short calls, for a page nobody is looking at: each part of the arms and the trunk that walking marks, tried
 * once at a place where it is marked, from the side and then from the front, by rays through up to `points` of its
 * points. A pick costs about 40 ms, so call it again until `left` is 0; the results gather in window.__w9.
 */
export async function marksStep(budgetMs = 30000, points = 8) {
  const app = window.ohb;
  await app.whenLoaded();
  await app.setMoveMode(true);
  const w = (window.__w9 ??= { todo: null, seen: {}, unseen: [] });
  if (!w.todo) {
    await app.chooseAnimation('walking', 0);
    const legs = /hip|femor|glute|iliacus|psoas|vast|rectus femoris|soleus|gastro|tibialis|hallucis|digitorum|fibularis|adductor|tensor|sartorius|gracilis|semi|biceps femoris|popliteus|plantaris|pectineus|piriformis|obturator|gemell|quadratus femoris/;
    const first = new Map();
    for (let at = 0; at < 100; at++) {
      app.setStride(at);
      for (const name of app.state().stride.marked) if (!legs.test(name) && !first.has(name)) first.set(name, at);
    }
    w.todo = [...first.entries()];
  }
  const nav = app.navigation;
  const fly = nav.flyTo;
  nav.flyTo = (view) => nav.setView(view);
  const canvas = document.getElementById('view');
  const camera = app.viewer.camera;
  const Vector3 = camera.position.constructor;
  const start = performance.now();
  try {
    while (w.todo.length > 0 && performance.now() - start < budgetMs) {
      const [name, at] = w.todo.shift();
      await app.chooseAnimation('walking', at);
      let found = null;
      for (const view of ['side', 'front']) {
        app.showStride(view);
        camera.updateMatrixWorld();
        const lift = app.state().stride.lift ?? 0;
        const rect = canvas.getBoundingClientRect();
        const b = buffers(app, name).positions;
        const n = b.length / 3;
        for (let k = 0; k < points && !found; k++) {
          const o = Math.floor(((k + 0.5) / points) * n) * 3;
          const v = new Vector3(b[o], b[o + 1] + lift, b[o + 2]).project(camera);
          if (Math.abs(v.x) > 1 || Math.abs(v.y) > 1) continue;
          const hit = app.viewer.pick(rect.left + ((v.x + 1) / 2) * rect.width, rect.top + ((1 - v.y) / 2) * rect.height);
          if (hit && app.catalog.parts[hit.partIndex]?.name === name) found = `${view} at ${at}`;
        }
        if (found) break;
      }
      if (found) w.seen[name] = found;
      else w.unseen.push(`${name} (marked at ${at})`);
    }
  } finally {
    nav.flyTo = fly;
  }
  return { size: [innerWidth, innerHeight], left: w.todo.length, seen: Object.keys(w.seen).length, unseen: w.unseen };
}
