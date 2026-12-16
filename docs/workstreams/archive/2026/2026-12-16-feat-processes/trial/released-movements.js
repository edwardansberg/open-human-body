// Criterion P9: the released movements, walking and running, recorded in the
// app's page before a line of the player changes, and again after each slice.
// It changes no file: it chooses each movement, steps it and reads the app.
//
// Run in the app's page (the dev server), with the pane shown:
//   const r = await import('/docs/workstreams/archive/2026/2026-12-16-feat-processes/trial/released-movements.js');
//   const record = await r.record();      // about a minute
//   await r.save(record, 'released-before.json');  // to a receiver on this machine, see the evidence
// Two records are compared with trial/compare-released.mjs.

const frame = () => new Promise((resolve) => requestAnimationFrame(() => resolve()));
const frames = async (n) => { for (let i = 0; i < n; i++) await frame(); };

/** A short number for a long text: FNV-1a, 32 bits. */
function digest(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return (h >>> 0).toString(16).padStart(8, '0');
}

/** How every part is drawn: its material's name and whether it is shown. */
function look() {
  const meshes = window.ohb.model.meshes;
  const names = [];
  const counts = {};
  for (const mesh of meshes) {
    const name = mesh ? `${mesh.material.name}${mesh.visible ? '' : ' hidden'}` : 'not loaded';
    names.push(name);
    const kind = name.startsWith('mark:') ? name : name.includes(':') ? name.split(':')[1] : name === 'not loaded' ? name : 'base';
    counts[kind] = (counts[kind] ?? 0) + 1;
  }
  return { digest: digest(names.join('|')), counts };
}

/** Where every bent part's points are drawn, to a hundredth of a millimetre, as one number; and how many parts are bent. */
function points() {
  const poses = window.ohb.model.poses;
  let h = 0x811c9dc5;
  let parts = 0;
  for (const [index, buffers] of poses) {
    parts++;
    h ^= index; h = Math.imul(h, 0x01000193);
    const p = buffers.positions;
    for (let i = 0; i < p.length; i++) { h ^= Math.round(p[i] * 1e5); h = Math.imul(h, 0x01000193); }
  }
  return { digest: (h >>> 0).toString(16).padStart(8, '0'), parts };
}

const panel = () => ({
  stride: document.getElementById('move-stride')?.innerText ?? null,
  active: document.getElementById('move-active')?.innerText ?? null,
  legend: document.getElementById('move-legend')?.innerText ?? null,
});

/** The whole record. `strides`: how many strides the clock is read over. */
export async function record({ strides = 5 } = {}) {
  const ohb = window.ohb;
  await ohb.whenLoaded();
  const out = {
    revision: ohb.catalog.index.revision,
    window: [innerWidth, innerHeight],
    shown: document.visibilityState,
    movements: {},
  };
  for (const id of ['walking', 'running']) {
    await ohb.chooseAnimation(id);
    await ohb.whenLoaded();
    await frames(3);
    const one = { steps: [], panels: {}, speeds: {}, clock: null, leave: null, viewKept: null };
    const view = JSON.stringify(ohb.getView());
    for (let k = 0; k < 200; k++) {
      ohb.setStride(k / 2);
      one.steps.push({ at: k / 2, stride: ohb.state().stride, look: look(), points: points() });
    }
    for (const at of [0, 12, 37.5, 62]) {
      ohb.setStride(at);
      await frames(3);
      one.panels[at] = panel();
    }
    for (const speed of [1, 0.5, 0.25]) {
      ohb.setStrideSpeed(speed);
      ohb.setStride(20);
      await frames(2);
      one.speeds[speed] = { stride: ohb.state().stride, select: document.querySelector('#move-stride select')?.value ?? null };
    }
    ohb.setStrideSpeed(1);
    // The clock: so many strides at the speed of life, by the page's clock.
    ohb.setStride(0);
    await frames(2);
    ohb.playStride(true);
    // Counted from the first frame that was read to the last: each reading comes one pose's work after the clock
    // that set its place, and between two readings that lateness cancels. Counted from the click it would not.
    let last = 0, done = 0, n = 0, t0 = 0, done0 = 0, t1 = 0;
    while (done < (strides + 0.5) * 100) {
      await frame();
      const at = ohb.state().stride.at;
      t1 = performance.now();
      done += at >= last ? at - last : at + 100 - last;
      last = at;
      n++;
      if (n === 3) { t0 = t1; done0 = done; }
    }
    ohb.playStride(false);
    one.clock = { strides: (done - done0) / 100, seconds: (t1 - t0) / 1000, secondsAStride: (t1 - t0) / 10 / (done - done0), frames: n - 3 };
    one.viewKept = JSON.stringify(ohb.getView()) === view;
    await ohb.chooseAnimation(null);
    await frames(3);
    const state = ohb.state();
    // A count of the frames drawn so far: another number at every run.
    delete state.frames;
    one.leave = { state, look: look(), points: points(), panel: panel() };
    out.movements[id] = one;
  }
  return out;
}

/** What a link gave: call after the page was opened by it and the body stands. */
export async function opened() {
  const ohb = window.ohb;
  await ohb.whenLoaded();
  await frames(5);
  return { hash: location.hash, stride: ohb.state().stride, move: ohb.state().move, look: look(), points: points(), panel: panel() };
}

export async function save(value, name) {
  const response = await fetch(`http://127.0.0.1:5174/save/${name}`, { method: 'POST', body: JSON.stringify(value, null, 1) });
  return response.text();
}
