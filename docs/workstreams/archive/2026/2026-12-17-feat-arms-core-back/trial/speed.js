// The time of a pose, and how often each part is bent in it, for the speed work of goal 10's slice 2. Read by the
// page of the builder's preview, never by the app:
//   const s = await import('/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/trial/speed.js');
//   await s.measure()       // the cases below, each at 30 places of the stride; the median time and the bends
//   await s.fingerprint()   // the points of every loaded part at 12 places of each case, as sums, to compare two builds
// Tracks are added in the page's memory to the movement being played, as in the evidence's second set; nothing is
// saved to a file. Times are to work a pose out, not to draw it.
const key = (pairs) => pairs.map(([at, degrees]) => ({ at, degrees, source: 'builder: a trial' }));
const ARMS = [
  { joint: 'shoulder', axis: 'flexion', keys: key([[25, 15], [75, -15]]) },
  { joint: 'elbow', axis: 'flexion', keys: key([[25, 25], [75, 10]]) },
];
const LEAN = { joint: 'trunk', axis: 'flexion', keys: key([[0, 8], [50, 8]]) };
const TURN = [
  { joint: 'trunk', axis: 'rotation', keys: key([[25, -4], [75, 4]]) },
  { joint: 'neck', axis: 'rotation', keys: key([[25, 4], [75, -4]]) },
];
export const CASES = [
  { name: 'walking as released', id: 'walking', whole: [], sided: [] },
  { name: 'walking with swinging arms', id: 'walking', whole: [], sided: ARMS },
  { name: 'walking with swinging arms and a held lean', id: 'walking', whole: [LEAN], sided: ARMS },
  { name: 'walking with arms, the trunk turning and the neck turned back', id: 'walking', whole: TURN, sided: ARMS },
  { name: 'running as released', id: 'running', whole: [], sided: [] },
  { name: 'running with a held lean and swinging arms', id: 'running', whole: [LEAN], sided: [ARMS[0], { joint: 'elbow', axis: 'flexion', keys: key([[25, 80], [75, 80]]) }] },
];
const median = (a) => { const s = [...a].sort((x, y) => x - y); return Math.round(s[s.length >> 1] * 10) / 10; };

async function choose(c) {
  const app = window.ohb;
  await app.chooseAnimation(c.id, 0);
  const s = app.stride;
  s.tracks.whole = [...s.tracks.whole, ...c.whole];
  s.tracks.sided = [...s.tracks.sided, ...c.sided];
  app.setStride(1);
  app.setStride(2);
  return app;
}

/** Counts each part's uploads: one for each time it is bent. */
function counting(app) {
  const counts = new Map();
  const undo = [];
  app.catalog.parts.forEach((_, index) => {
    const b = app.model.poseBuffers(index);
    if (!b) return;
    const before = b.changed;
    b.changed = () => { counts.set(index, (counts.get(index) ?? 0) + 1); before.call(b); };
    undo.push(() => { b.changed = before; });
  });
  return { counts, undo: () => undo.forEach((f) => f()) };
}

export async function measure() {
  const app = window.ohb;
  await app.whenLoaded();
  await app.setMoveMode(true);
  const out = [];
  for (const c of CASES) {
    await choose(c);
    const times = [];
    for (let i = 1; i <= 30; i++) {
      const t = performance.now();
      app.setStride((i * 3.3) % 100);
      times.push(performance.now() - t);
    }
    const watch = counting(app);
    app.setStride(37);
    watch.undo();
    const bends = [...watch.counts.values()];
    out.push({ case: c.name, ms: median(times), partsBent: bends.length, bends: bends.reduce((a, b) => a + b, 0), bentTwiceOrMore: bends.filter((n) => n > 1).length, mostBends: Math.max(0, ...bends) });
  }
  app.chooseAnimation(null);
  return { size: [innerWidth, innerHeight], hidden: document.hidden, cases: out };
}

export async function fingerprint() {
  const app = window.ohb;
  await app.whenLoaded();
  await app.setMoveMode(true);
  const out = {};
  for (const c of CASES) {
    await choose(c);
    const sums = [];
    for (const at of [0, 7, 13, 21, 30, 38, 46, 55, 63, 71, 80, 92]) {
      app.setStride(at);
      let s = 0, w = 0;
      app.catalog.parts.forEach((_, index) => {
        const p = app.model.poseBuffers(index)?.positions;
        if (!p) return;
        for (let i = 0; i < p.length; i += 7) { s += p[i] * ((i % 13) + 1); w += Math.abs(p[i]); }
      });
      sums.push([at, s, w]);
    }
    out[c.name] = sums;
  }
  app.chooseAnimation(null);
  return out;
}
