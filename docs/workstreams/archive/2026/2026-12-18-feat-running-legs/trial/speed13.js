// Goal 13, slice 1: what one runner's legs cost a frame against 0.12.0's tracks, in the same page. Not part of the app.
// In the builder's preview, with running chosen:
//   const S = await import('/docs/workstreams/archive/2026/2026-12-18-feat-running-legs/trial/speed13.js')
//   await S.compare(3)   rounds of 40 frames each, 0.12.0's tracks and the file's, one after the other
// A frame is the pose, the drawing, and a read of one pixel that waits until the graphics card has finished, as goal
// 12 measured it (its trial/speed12.js). Medians in ms. A pane that is not on screen gives a comparison, not a count.

const median = (a) => { const s = [...a].sort((x, y) => x - y); return Math.round(s[s.length >> 1] * 10) / 10; };

export function frame(n = 40) {
  const app = window.ohb;
  const v = app.viewer;
  const gl = v.renderer.getContext();
  const px = new Uint8Array(4);
  for (let i = 0; i < 4; i++) { app.setStride(i * 7); v.renderer.render(v.scene, v.camera); }
  gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  const pose = [], all = [];
  for (let i = 1; i <= n; i++) {
    const t0 = performance.now();
    app.setStride((i * 4.13) % 100);
    const t1 = performance.now();
    v.renderer.render(v.scene, v.camera);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    const t2 = performance.now();
    pose.push(t1 - t0); all.push(t2 - t0);
  }
  return { pose: median(pose), frame: median(all) };
}

/** 0.12.0's tracks (running-before-13.json beside this file), each axis that they lack played as nought, then the file's. */
export async function compare(rounds = 3) {
  const app = window.ohb;
  const old = await (await fetch('/docs/workstreams/archive/2026/2026-12-18-feat-running-legs/trial/running-before-13.json')).json();
  const stride = app.stride;
  const kept = stride.tracks;
  const sort = (animation) => {
    const whole = [], sided = [], pelvis = [], notShown = [];
    for (const t of animation.tracks) {
      if (t.joint === 'pelvis') pelvis.push(t);
      else if (app.mover.joint(t.joint)?.axes[t.axis]) whole.push(t);
      else if (app.mover.joint(`right-${t.joint}`)?.axes[t.axis]) sided.push(t);
      else notShown.push(t);
    }
    return { whole, sided, pelvis, notShown };
  };
  const has = (t) => old.tracks.some((o) => o.joint === t.joint && o.axis === t.axis);
  const missing = Object.values(kept).flat().filter((t) => !has(t)).map((t) => ({ joint: t.joint, axis: t.axis, keys: [{ at: 0, degrees: 0 }, { at: 50, degrees: 0 }] }));
  const out = [];
  try {
    for (let round = 0; round < rounds; round++) {
      stride.tracks = sort({ tracks: [...old.tracks, ...missing] });
      out.push(['0.12.0', frame()]);
      stride.tracks = kept;
      out.push(['goal 13', frame()]);
    }
  } finally { stride.tracks = kept; app.setStride(0); }
  return { out, size: [innerWidth, innerHeight], hidden: document.hidden };
}
