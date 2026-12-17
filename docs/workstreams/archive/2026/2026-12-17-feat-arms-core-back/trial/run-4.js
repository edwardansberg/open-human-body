// Slice 4's measures of running, read in the page of the builder's preview, never by the app:
//   const t = await import('/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/trial/run-4.js');
//   await t.legend('running')   // A7: after a real click on a view button, every arm bone's box corners, at every
//                               // second per cent, against the legend and the canvas
//   await t.seen('running')     // W9: each marked part of the trunk, hit by a ray from the side or the front view

const ARM = /^(right|left) (humerus|radius|ulna|capitate|hamate|lunate|scaphoid|trapezium|trapezoid|pisiform|triquetr\w*)$|metacarpal bone|phalanx of (right|left) (thumb|index finger|middle finger|ring finger|little finger)/;

export async function legend(id) {
  const app = window.ohb;
  await app.whenLoaded();
  if (app.state().stride?.id !== id) await app.chooseAnimation(id, 0);
  const camera = app.viewer.camera;
  camera.updateMatrixWorld();
  const V = camera.position.constructor;
  const rect = document.getElementById('view').getBoundingClientRect();
  const leg = document.getElementById('move-legend');
  const L = leg && !leg.hidden ? leg.getBoundingClientRect() : null;
  const arm = app.catalog.parts.flatMap((p, i) => (p.group === 'bone' && ARM.test(p.name) ? [i] : []));
  let under = 0, outside = 0;
  for (let at = 0; at < 100; at += 2) {
    app.setStride(at);
    const lift = app.state().stride.lift ?? 0;
    for (const i of arm) {
      const b = app.mover.boundsNow([i]);
      if (!b) continue;
      for (const x of [b.min[0], b.max[0]]) for (const y of [b.min[1], b.max[1]]) for (const z of [b.min[2], b.max[2]]) {
        const v = new V(x, y + lift, z).project(camera);
        const px = rect.left + ((v.x + 1) / 2) * rect.width, py = rect.top + ((1 - v.y) / 2) * rect.height;
        if (px < rect.left || px > rect.right || py < rect.top || py > rect.bottom) outside++;
        if (L && px > L.left && px < L.right && py > L.top && py < L.bottom) under++;
      }
    }
  }
  return { size: [innerWidth, innerHeight], view: location.hash.match(/view=[^&]*/)?.[0], armBones: arm.length, cornersUnderLegend: under, cornersOutsideCanvas: outside };
}

export async function seen(id, points = 10) {
  const app = window.ohb;
  await app.whenLoaded();
  await app.setMoveMode(true);
  await app.chooseAnimation(id, 0);
  const legs = /hip|femor|glute|iliacus|psoas|vast|rectus femoris|soleus|gastro|tibialis|hallucis|digitorum|fibularis|adductor|tensor|sartorius|gracilis|semi|biceps femoris|popliteus|plantaris|pectineus|piriformis|obturator|gemell|quadratus femoris/;
  const first = new Map();
  for (let at = 0; at < 100; at++) {
    app.setStride(at);
    for (const name of app.state().stride.marked) if (!legs.test(name) && !first.has(name)) first.set(name, at);
  }
  const nav = app.navigation;
  const fly = nav.flyTo;
  nav.flyTo = (view) => nav.setView(view);
  const camera = app.viewer.camera;
  const V = camera.position.constructor;
  const canvas = document.getElementById('view');
  const out = {};
  try {
    for (const [name, at] of first) {
      await app.chooseAnimation(id, at);
      const idx = app.catalog.parts.findIndex((p) => p.name === name);
      let found = null;
      for (const view of ['side', 'front']) {
        app.showStride(view);
        camera.updateMatrixWorld();
        const lift = app.state().stride.lift ?? 0;
        const rect = canvas.getBoundingClientRect();
        const b = app.model.poseBuffers(idx).positions;
        const n = b.length / 3;
        for (let k = 0; k < points && !found; k++) {
          const o = Math.floor(((k + 0.5) / points) * n) * 3;
          const v = new V(b[o], b[o + 1] + lift, b[o + 2]).project(camera);
          if (Math.abs(v.x) > 1 || Math.abs(v.y) > 1) continue;
          const hit = app.viewer.pick(rect.left + ((v.x + 1) / 2) * rect.width, rect.top + ((1 - v.y) / 2) * rect.height);
          if (hit && hit.partIndex === idx) found = `${view} at ${at}`;
        }
        if (found) break;
      }
      out[name] = found ?? `not seen (marked at ${at})`;
    }
  } finally {
    nav.flyTo = fly;
  }
  app.chooseAnimation(null);
  return { size: [innerWidth, innerHeight], seen: out };
}
