// What a moving trunk costs a pose, for goal 12's plan. Read by the page of the builder's preview, never by the app:
//   const s = await import('/docs/workstreams/active/feat-running-trunk/trial/speed12.js');
//   await ohb.chooseAnimation('running', 0)   // then let the page draw a frame
//   s.add('running, the trunk moving')         // adds the case's tracks in the page's memory; nothing is saved
//   s.time(40)                                 // the median time to work out a pose, at 40 places, and what was bent
// The trunk's numbers are round numbers near the runner's ranges (subject 01 of Hamner and Delp, 3 and 4 m/s): a turn
// of 10 degrees each way, a side bend of 7 and a bend forward and back of 2 to 7. They are a load for the clock, not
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
