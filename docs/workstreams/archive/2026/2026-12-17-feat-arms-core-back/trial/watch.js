// The watcher's W2, read in the page of the builder's preview, never by the app:
//   const w = await import('/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/trial/watch.js');
//   await w.w2('walking')            // as the file has it
//   await w.w2('walking', { sided })  // with tracks added in the page's memory, as speed.js's trial
// W2, plan-1: the hand's travel forward and back through the stride, from the mover's box of each hand's bones,
// in millimetres; and in pixels, in the side view that "From the side" gives, at the window's size now.
// The reckoning: the box's middle, forward (+z) at each whole per cent; travel = most forward less most back. The
// scale: two points 100 mm apart along +z, at the hand's middle where it lies most forward, projected by the camera
// onto the canvas, in CSS pixels. The yardstick of plan-1 is the builder's: at least 10 pixels at 380 by 719.
const HAND = /\b(capitate|hamate|lunate|pisiform|scaphoid|trapezium|trapezoid|triquetr\w*|metacarpal bone|phalanx of (right|left) (thumb|index finger|middle finger|ring finger|little finger))\b/;

const frames = (n = 2) => new Promise((done) => { const step = (k) => (k === 0 ? done() : requestAnimationFrame(() => step(k - 1))); step(n); });

export function handParts(app, side) {
  return app.catalog.parts.flatMap((part, index) => (part.side === side && part.group === 'bone' && HAND.test(part.name) ? [index] : []));
}

export async function w2(id, trial = {}) {
  const app = window.ohb;
  await app.whenLoaded();
  await app.chooseAnimation(id, 0);
  app.stride.tracks.whole = [...app.stride.tracks.whole, ...(trial.whole ?? [])];
  app.stride.tracks.sided = [...app.stride.tracks.sided, ...(trial.sided ?? [])];
  app.setStride(0);
  app.showStride('side');
  await frames(3);
  const camera = app.viewer.camera;
  const canvas = document.getElementById('view');
  camera.updateMatrixWorld();
  const Vector3 = camera.position.constructor;
  const toPixels = (p) => {
    const v = new Vector3(p[0], p[1] + (app.state().stride.lift ?? 0), p[2]).project(camera);
    return [((v.x + 1) / 2) * canvas.clientWidth, ((1 - v.y) / 2) * canvas.clientHeight];
  };
  const out = { id, trial: Object.keys(trial).length > 0, size: [innerWidth, innerHeight], canvas: [canvas.clientWidth, canvas.clientHeight], hidden: document.hidden, sides: {} };
  for (const side of ['right', 'left']) {
    const parts = handParts(app, side);
    let most = null;
    let least = null;
    for (let at = 0; at < 100; at++) {
      app.setStride(at);
      const box = app.mover.boundsNow(parts);
      if (!box) continue;
      const middle = [0, 1, 2].map((k) => (box.min[k] + box.max[k]) / 2);
      if (!most || middle[2] > most.middle[2]) most = { at, middle };
      if (!least || middle[2] < least.middle[2]) least = { at, middle };
    }
    if (!most || !least) {
      out.sides[side] = { parts: parts.length, measured: false };
      continue;
    }
    app.setStride(most.at);
    await frames(2);
    const a = toPixels(most.middle);
    const b = toPixels([most.middle[0], most.middle[1], most.middle[2] + 0.1]);
    const pixelsPerMetre = Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.1;
    const travel = most.middle[2] - least.middle[2];
    out.sides[side] = {
      parts: parts.length,
      mostForwardAt: most.at,
      mostBackAt: least.at,
      travelMm: Math.round(travel * 10000) / 10,
      pixelsPerMetre: Math.round(pixelsPerMetre),
      travelPixels: Math.round(travel * pixelsPerMetre * 10) / 10,
    };
  }
  app.chooseAnimation(null);
  return out;
}
