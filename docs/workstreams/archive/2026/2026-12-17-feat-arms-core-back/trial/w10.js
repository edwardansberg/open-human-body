// W10's pictures, taken in the page of the builder's preview, never by the app:
//   const t = await import('/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/trial/w10.js');
//   await t.pictures('http://127.0.0.1:5199')   // eight places of each stride, from the side and the front
//   await t.pictures(saver, places, ['walking'], 'after-')   // again, for one movement, under other names
// The canvas is drawn and read in one task, so no frame of the pane is waited on. Each picture is sent to a
// local saver that the builder runs outside the repository; nothing is kept in the repository.

export async function pictures(saver, places = [0, 12.5, 25, 37.5, 50, 62.5, 75, 87.5], ids = ['walking', 'running'], prefix = '') {
  const app = window.ohb;
  await app.whenLoaded();
  await app.setMoveMode(true);
  app.select(null);
  if (app.model.isGhost()) app.setGhost(false);
  const nav = app.navigation;
  const fly = nav.flyTo;
  nav.flyTo = (view) => nav.setView(view);
  const viewer = app.viewer;
  const canvas = document.getElementById('view');
  const out = [];
  try {
    for (const id of ids) {
      await app.chooseAnimation(id, 0);
      for (const view of ['side', 'front']) {
        app.showStride(view);
        for (const at of places) {
          app.setStride(at);
          viewer.renderer.render(viewer.scene, viewer.camera);
          const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
          const name = `${prefix}${id}-${view}-${String(at).replace('.', '_')}.png`;
          const res = await fetch(`${saver}/?name=${name}`, { method: 'POST', body: blob });
          out.push(`${name} ${blob.size} ${res.status}`);
        }
      }
    }
  } finally {
    nav.flyTo = fly;
    app.chooseAnimation(null);
  }
  return { size: [innerWidth, innerHeight], canvas: [canvas.width, canvas.height], dpr: devicePixelRatio, out };
}
