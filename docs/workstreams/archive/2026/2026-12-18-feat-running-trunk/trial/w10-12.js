// W10's sheets for goal 12, drawn in the page of the builder's preview, never by the app:
//   const t = await import('/docs/workstreams/archive/2026/2026-12-18-feat-running-trunk/trial/w10-12.js');
//   await t.sheets('http://127.0.0.1:5199')
// Eight places of each stride, from the side, the front and above, each view laid out on one sheet of four by two,
// places in order from the top left. Each picture is the middle of the canvas, as wide as 0.6 of its height, drawn 540
// pixels high; taken at 1280 by 800, where the body is larger than at 380 by 719. The canvas is drawn and read in one task, so no frame of the
// pane is waited on. Each sheet goes to a local saver that the builder runs outside the repository, under a name that
// does not say the movement or the view; `order` returns which is which, for the builder alone.

const PLACES = [0, 12.5, 25, 37.5, 50, 62.5, 75, 87.5];

export async function sheets(saver, names = ['c', 'f', 'a', 'e', 'b', 'd']) {
  const app = window.ohb;
  await app.whenLoaded();
  await app.setMoveMode(true);
  app.select(null);
  if (app.model.isGhost()) app.setGhost(false);
  const nav = app.navigation;
  const fly = nav.flyTo;
  let last = null;
  nav.flyTo = (view) => { last = view; nav.setView(view); };
  const viewer = app.viewer;
  const canvas = document.getElementById('view');
  const order = [];
  let i = 0;
  try {
    for (const id of ['walking', 'running']) {
      await app.chooseAnimation(id, 0);
      for (const view of ['side', 'front', 'above']) {
        if (view === 'above') {
          // From above and a little in front, at the front view's distance, looking down at the hips.
          app.showStride('front');
          const v = last;
          const dist = Math.hypot(v.position[0] - v.target[0], v.position[1] - v.target[1], v.position[2] - v.target[2]);
          const target = [v.target[0], 0.95, v.target[2]];
          nav.setView({ position: [target[0], target[1] + dist * 0.97, target[2] + dist * 0.24], target });
        } else app.showStride(view);
        const cw = Math.round(canvas.height * 0.6);
        const cx = Math.round((canvas.width - cw) / 2);
        const h = 540;
        const w = Math.round((cw / canvas.height) * h);
        const sheet = document.createElement('canvas');
        sheet.width = w * 4;
        sheet.height = h * 2;
        const pen = sheet.getContext('2d');
        pen.fillStyle = '#111';
        pen.fillRect(0, 0, sheet.width, sheet.height);
        PLACES.forEach((at, k) => {
          app.setStride(at);
          viewer.renderer.render(viewer.scene, viewer.camera);
          pen.drawImage(canvas, cx, 0, cw, canvas.height, (k % 4) * w, Math.floor(k / 4) * h, w, h);
        });
        pen.strokeStyle = '#555';
        for (let k = 1; k < 4; k++) pen.strokeRect(k * w, 0, 0, sheet.height);
        pen.strokeRect(0, h, sheet.width, 0);
        const blob = await new Promise((resolve) => sheet.toBlob(resolve, 'image/png'));
        const name = `sheet-${names[i]}.png`;
        const res = await fetch(`${saver}/?name=${name}`, { method: 'POST', body: blob });
        order.push(`${name} ${id} ${view} ${blob.size} ${res.status}`);
        i++;
      }
    }
  } finally {
    nav.flyTo = fly;
    app.chooseAnimation(null);
  }
  return { size: [innerWidth, innerHeight], canvas: [canvas.width, canvas.height], dpr: devicePixelRatio, order };
}
