// W10's sheets for goal 13, drawn in the page of the builder's preview, never by the app:
//   const t = await import('/docs/workstreams/archive/2026/2026-12-18-feat-running-legs/trial/w10-13.js');
//   await t.sheets('http://127.0.0.1:5199')
// Running only, at the size the page has (380 by 719 for the human's window). Eight places of the stride from the side,
// the front and above, each view on one sheet of four by two, places in order from the top left; and a run of sixteen
// frames of the play from the side, every 6.25 per cent of one stride, on a sheet of eight by two. Each picture is the
// middle of the canvas, as wide as 0.6 of its height or the whole canvas if narrower. The canvas is drawn and read in
// one task, so no frame of the pane is waited on. Each sheet goes to a local saver that the builder runs outside the
// repository, under a name that does not say the view; `order` returns which is which, for the builder alone.
// After goal 12's trial/w10-12.js.

const PLACES = [0, 12.5, 25, 37.5, 50, 62.5, 75, 87.5];
const RUN = Array.from({ length: 16 }, (_, k) => k * 6.25);

export async function sheets(saver, names = ['k', 'm', 'h', 'p']) {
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
  try {
    await app.chooseAnimation('running', 0);
    const jobs = [
      { view: 'side', places: PLACES, across: 4 },
      { view: 'front', places: PLACES, across: 4 },
      { view: 'above', places: PLACES, across: 4 },
      { view: 'side', places: RUN, across: 8, run: true },
    ];
    for (const [i, job] of jobs.entries()) {
      if (job.view === 'above') {
        // From above and a little in front, at the front view's distance, looking down at the hips.
        app.showStride('front');
        const v = last;
        const dist = Math.hypot(v.position[0] - v.target[0], v.position[1] - v.target[1], v.position[2] - v.target[2]);
        const target = [v.target[0], 0.95, v.target[2]];
        nav.setView({ position: [target[0], target[1] + dist * 0.97, target[2] + dist * 0.24], target });
      } else app.showStride(job.view);
      const cw = Math.min(canvas.width, Math.round(canvas.height * 0.6));
      const cx = Math.round((canvas.width - cw) / 2);
      const h = canvas.height;
      const w = cw;
      const rows = Math.ceil(job.places.length / job.across);
      const sheet = document.createElement('canvas');
      sheet.width = w * job.across;
      sheet.height = h * rows;
      const pen = sheet.getContext('2d');
      pen.fillStyle = '#111';
      pen.fillRect(0, 0, sheet.width, sheet.height);
      job.places.forEach((at, k) => {
        app.setStride(at);
        viewer.renderer.render(viewer.scene, viewer.camera);
        pen.drawImage(canvas, cx, 0, cw, canvas.height, (k % job.across) * w, Math.floor(k / job.across) * h, w, h);
      });
      pen.strokeStyle = '#555';
      for (let k = 1; k < job.across; k++) pen.strokeRect(k * w, 0, 0, sheet.height);
      for (let k = 1; k < rows; k++) pen.strokeRect(0, k * h, sheet.width, 0);
      const blob = await new Promise((resolve) => sheet.toBlob(resolve, 'image/png'));
      const name = `sheet-${names[i]}.png`;
      const res = await fetch(`${saver}/?name=${name}`, { method: 'POST', body: blob });
      order.push(`${name} ${job.view}${job.run ? ' run' : ''} ${blob.size} ${res.status}`);
    }
  } finally {
    nav.flyTo = fly;
  }
  return { size: [innerWidth, innerHeight], canvas: [canvas.width, canvas.height], dpr: devicePixelRatio, order };
}
