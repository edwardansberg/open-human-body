// What a moving trunk costs a pose, for goal 12's plan. Read by the page of the builder's preview, never by the app:
//   const s = await import('/docs/workstreams/archive/2026/2026-12-18-feat-running-trunk/trial/speed12.js');
//   await ohb.chooseAnimation('running', 0)   // then let the page draw a frame
//   s.add('running, the trunk moving')         // adds the case's tracks in the page's memory; nothing is saved
//   s.time(40)                                 // the median time to work out a pose, at 40 places, and what was bent
//   s.frame(24)                                // the median whole frame: the pose, the drawing with its upload, and a read
//                                              // of one pixel that waits for the graphics card to finish
// The trunk's numbers are round numbers near the runner's ranges (subject 01 of Hamner and Delp, 3 and 4 m/s): a turn
// of 10 degrees each way, a side bend of 7 and a bend forward and back of 1 to 7. They are a load for the clock, not
// the plan's angles.
const key = (pairs) => pairs.map(([at, degrees]) => ({ at, degrees, source: 'builder: a trial' }));
const TRUNK = [
  { joint: 'trunk', axis: 'rotation', keys: key([[25, -10], [75, 10]]) },
  { joint: 'trunk', axis: 'lateral flexion', keys: key([[15, 7], [65, -7]]) },
  { joint: 'trunk', axis: 'flexion', keys: key([[0, 3], [20, 1], [40, 4], [60, 3], [85, 7]]) },
];
const NECK = [
  { joint: 'neck', axis: 'rotation', keys: key([[25, 10], [75, -10]]) },
  { joint: 'neck', axis: 'lateral flexion', keys: key([[15, -7], [65, 7]]) },
];
const WALK = [
  { joint: 'trunk', axis: 'rotation', keys: key([[42, 3], [97, -3]]) },
  { joint: 'trunk', axis: 'flexion', keys: key([[18, 1.5], [45, -1.5], [67, 1.5], [94, -1.5]]) },
];
const WALK_NECK = [{ joint: 'neck', axis: 'rotation', keys: key([[42, -3], [97, 3]]) }];
export const CASES = {
  'as released': [],
  'running, the trunk turning only': [TRUNK[0]],
  'running, the trunk moving': TRUNK,
  'running, the trunk moving, the neck against it': [...TRUNK, ...NECK],
  'walking, the trunk turning and rocking': WALK,
  'walking, the trunk turning and rocking, the neck against it': [...WALK, ...WALK_NECK],
};
const median = (a) => { const s = [...a].sort((x, y) => x - y); return Math.round(s[s.length >> 1] * 10) / 10; };
export function add(name) {
  const s = window.ohb.stride;
  s.tracks.whole = s.tracks.whole.filter((t) => t.keys?.[0]?.source !== 'builder: a trial').concat(CASES[name]);
  return s.tracks.whole.length;
}
/** Times `app.setStride` at n places and counts what one pose bends: parts, points, and the points of parts that the spine alone moves, each part by one level. */
export function time(n = 40) {
  const app = window.ohb;
  const times = [];
  app.setStride(1); app.setStride(2);
  for (let i = 1; i <= n; i++) {
    const t = performance.now();
    app.setStride((i * 2.47) % 100);
    times.push(performance.now() - t);
  }
  const bent = new Map();
  const undo = [];
  app.catalog.parts.forEach((_, index) => {
    const b = app.model.poseBuffers(index);
    if (!b) return;
    const before = b.changed;
    b.changed = () => { bent.set(index, b.rest.length / 3); before.call(b); };
    undo.push(() => { b.changed = before; });
  });
  app.setStride(37);
  undo.forEach((f) => f());
  const mover = app.mover;
  let points = 0, rigidPoints = 0, rigidParts = 0;
  for (const [index, n] of bent) {
    points += n;
    const chains = mover.partChains.get(index) ?? [];
    const level = mover.levels.get(index);
    if (chains.length === 1 && chains[0] === 'spine' && typeof level === 'number') { rigidPoints += n; rigidParts++; }
  }
  return { ms: median(times), min: Math.round(Math.min(...times) * 10) / 10, partsBent: bent.size, points, spineOnlyOneLevel: { parts: rigidParts, points: rigidPoints } };
}

/** The whole frame, as evidence.md gives it: at n places, the pose, then the drawing, then one pixel read back, which waits until the graphics card has finished. Medians in ms. */
export function frame(n = 24) {
  const app = window.ohb;
  const v = app.viewer;
  const gl = v.renderer.getContext();
  const px = new Uint8Array(4);
  for (let i = 0; i < 4; i++) { app.setStride(i * 7); v.renderer.render(v.scene, v.camera); }
  gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  const pose = [], draw = [], all = [];
  for (let i = 1; i <= n; i++) {
    const t0 = performance.now();
    app.setStride((i * 4.13) % 100);
    const t1 = performance.now();
    v.renderer.render(v.scene, v.camera);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    const t2 = performance.now();
    pose.push(t1 - t0); draw.push(t2 - t1); all.push(t2 - t0);
  }
  return { pose: median(pose), drawWithUpload: median(draw), frame: median(all), size: [innerWidth, innerHeight], pixelRatio: devicePixelRatio };
}

/**
 * The same pose drawn twice, with the spine's bend made by the graphics card and by the main processor, and the two
 * pictures compared pixel by pixel. At n places of the movement being played, with the trial tracks already added.
 * Returns, for each place, how many pixels differ at all, by more than 8 of 255 in a channel, and the largest
 * difference. The card is switched back on at the end.
 */
export async function pictures(n = 12) {
  const app = window.ohb;
  const v = app.viewer;
  const gl = v.renderer.getContext();
  const w = gl.drawingBufferWidth;
  const h = gl.drawingBufferHeight;
  const grab = (place, onCard) => {
    app.setColumnOnCard(onCard);
    app.setStride(place);
    v.renderer.render(v.scene, v.camera);
    const px = new Uint8Array(w * h * 4);
    gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
    return px;
  };
  const out = [];
  for (let i = 0; i < n; i++) {
    const place = Math.round(((i * 100) / n) * 10) / 10;
    const a = grab(place, true);
    const b = grab(place, false);
    let any = 0, more = 0, most = 0, drawn = 0;
    for (let k = 0; k < a.length; k += 4) {
      const d = Math.max(Math.abs(a[k] - b[k]), Math.abs(a[k + 1] - b[k + 1]), Math.abs(a[k + 2] - b[k + 2]));
      if (d > 0) any++;
      if (d > 8) more++;
      if (d > most) most = d;
      if (a[k] + a[k + 1] + a[k + 2] > 90) drawn++;
    }
    out.push({ place, pixels: w * h, lit: drawn, differ: any, differMoreThan8: more, largest: most });
  }
  app.setColumnOnCard(true);
  return { size: [w, h], out };
}
