// How the builder's numbers in src/content/processes/deep-breath.json were set. Read by the page of the builder's
// preview, never by the app; it moves nothing:
//   const t = await import('/docs/workstreams/archive/2026/2026-12-16-feat-processes/trial/deep-fit.js'); await t.fit()
//
// From a text, all of it Gray 1918 after Halls Dally (p. 408): the manubrium goes 30 mm up and 14 mm forward.
// Each rib's angle is the builder's: the turn about the left-right line through the rib's hinge at the spine that
// carries its front end nearest to that way of the sternum. The hinge is found as the app finds it for a change of
// the kind "turn": the middle of the rib's points within 3 mm of the twelve vertebrae of the chest.
// Nothing of the table of the paper of 2001 is read or used here.
//
// Lengths are metres, as in the model: x to the left, y up, z to the front.
const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
const SIDES = ['left', 'right'];
const GRAY = { up: 0.030, forward: 0.014 };
const WITHIN = 0.003;
const mm = (v) => Math.round(v * 100000) / 100;
const cartilageName = (side, n) => (n <= 7 ? `${side} ${ORD[n - 1]} costal cartilage` : `${side} costal cartilage of ${ORD[n - 1]} rib`);

function rest(name) {
  const ohb = window.ohb;
  const index = ohb.catalog.parts.findIndex((p) => p.name === name);
  const buffers = index < 0 ? null : ohb.model.poseBuffers(index);
  if (!buffers) throw new Error(`${name} is not there`);
  return buffers.rest;
}

/** The middle of a part's points within `within` of the others; none so near, its nearest point. As the app's turn. */
function hingeOf(points, tree, within = WITHIN) {
  let x = 0, y = 0, z = 0, count = 0, least = Infinity, nearest = 0;
  for (let o = 0; o < points.length; o += 3) {
    const hit = tree.nearest(points[o], points[o + 1], points[o + 2], 1, 0.5);
    if (hit.length === 0) continue;
    if (hit[2] <= within) { x += points[o]; y += points[o + 1]; z += points[o + 2]; count++; }
    if (hit[2] < least) { least = hit[2]; nearest = o; }
  }
  return count > 0 ? [x / count, y / count, z / count] : [points[nearest], points[nearest + 1], points[nearest + 2]];
}

export async function fit() {
  const ohb = window.ohb;
  await ohb.whenLoaded();
  const { NearPoints, turnAbout } = await import('/src/model/changes.ts');
  const file = await import('/src/content/processes.ts');
  const spine = new NearPoints(ORD.map((o) => rest(`${o} thoracic vertebra`)));
  const out = [0, 0, 0];
  const ribs = [];
  for (let n = 1; n <= 7; n++) {
    const sides = SIDES.map((side) => {
      const rib = rest(`${side} ${ORD[n - 1]} rib`);
      const hinge = hingeOf(rib, spine);
      const front = hingeOf(rib, new NearPoints([rest(cartilageName(side, n))]));
      // The sense that raises the front end, then the angle whose end lies nearest to 30 mm up and 14 mm forward.
      turnAbout(hinge, 1, 0, 0, 0.01, front[0], front[1], front[2], out);
      const sense = out[1] > front[1] ? 1 : -1;
      let best = Infinity, degrees = 0;
      for (let k = 0; k <= 4000; k++) {
        const d = k / 100;
        turnAbout(hinge, 1, 0, 0, (sense * d * Math.PI) / 180, front[0], front[1], front[2], out);
        const miss = Math.hypot(out[1] - front[1] - GRAY.up, out[2] - front[2] - GRAY.forward);
        if (miss < best) { best = miss; degrees = d; }
      }
      return { side, degrees, missMm: mm(best), hinge, front };
    });
    const mean = Math.round(((sides[0].degrees + sides[1].degrees) / 2) * 10) / 10;
    // What the angle in the file, one for both sides, leaves of the way.
    const withMean = sides.map((s) => {
      // The sense in which the front end rises, as the app finds it: by a small turn.
      turnAbout(s.hinge, 1, 0, 0, 0.01, s.front[0], s.front[1], s.front[2], out);
      const sense = out[1] > s.front[1] ? 1 : -1;
      turnAbout(s.hinge, 1, 0, 0, (sense * mean * Math.PI) / 180, s.front[0], s.front[1], s.front[2], out);
      return { side: s.side, upMm: mm(out[1] - s.front[1]), forwardMm: mm(out[2] - s.front[2]), missMm: mm(Math.hypot(out[1] - s.front[1] - GRAY.up, out[2] - s.front[2] - GRAY.forward)) };
    });
    ribs.push({ rib: n, left: sides[0].degrees, right: sides[1].degrees, inTheFile: mean, withTheFilesAngle: withMean });
  }
  // The collarbones: hinged at the shoulder blade; the end at the sternum is to go where the manubrium goes.
  const collarbones = SIDES.map((side) => {
    const bone = rest(`${side} clavicle`);
    const hinge = hingeOf(bone, new NearPoints([rest(`${side} scapula`)]));
    const end = hingeOf(bone, new NearPoints([rest('manubrium')]));
    const sense = (ax, ay, az, k) => { turnAbout(hinge, ax, ay, az, 0.01, end[0], end[1], end[2], out); return out[k] > end[k] ? 1 : -1; };
    const up = sense(0, 0, 1, 1), forward = sense(0, 1, 0, 2);
    let best = { miss: Infinity };
    const mid = [0, 0, 0];
    for (let i = 0; i <= 250; i++) for (let j = 0; j <= 150; j++) {
      const a = i / 10, b = j / 10;
      turnAbout(hinge, 0, 0, 1, (up * a * Math.PI) / 180, end[0], end[1], end[2], mid);
      turnAbout(hinge, 0, 1, 0, (forward * b * Math.PI) / 180, mid[0], mid[1], mid[2], out);
      const miss = Math.hypot(out[0] - end[0], out[1] - end[1] - GRAY.up, out[2] - end[2] - GRAY.forward);
      if (miss < best.miss) best = { miss, upDegrees: a, forwardDegrees: b, sidewaysMm: mm(out[0] - end[0]) };
    }
    return { side, lengthMm: mm(Math.hypot(end[0] - hinge[0], end[1] - hinge[1], end[2] - hinge[2])), upDegrees: best.upDegrees, forwardDegrees: best.forwardDegrees, missMm: mm(best.miss), sidewaysMm: best.sidewaysMm };
  });
  // The diaphragm: how far the top of its dome lies from what holds the sheet, by the quiet breath's own list.
  const quiet = file.PROCESSES.find((p) => p.id === 'breathing').changes.find((c) => c.kind === 'shift');
  const holders = new NearPoints(quiet.held.by.map(rest));
  const sheet = rest('diaphragm');
  let top = 0;
  for (let o = 0; o < sheet.length; o += 3) if (sheet[o + 1] > sheet[top + 1]) top = o;
  const far = [];
  for (let o = 0; o < sheet.length; o += 3) far.push(holders.nearest(sheet[o], sheet[o + 1], sheet[o + 2], 1, 0.5)[2] ?? 0.5);
  far.sort((a, b) => a - b);
  return {
    ribs,
    collarbones,
    diaphragm: {
      topOfTheDomeFromWhatHoldsItMm: mm(holders.nearest(sheet[top], sheet[top + 1], sheet[top + 2], 1, 0.5)[2]),
      farthestPointFromWhatHoldsItMm: mm(far[far.length - 1]),
      shareOfPointsBeyondMm: Object.fromEntries([40, 50, 60, 70, 80, 96].map((d) => [d, Math.round((far.filter((v) => v > d / 1000).length / far.length) * 1000) / 1000])),
    },
  };
}
