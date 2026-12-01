// Fits Z-Anatomy geometry onto the BodyParts3D body of this model.
//
// Z-Anatomy was made from BodyParts3D, but its body was straightened and
// made symmetric: after the plain change of axes, a bone lies 5 to 20 mm away
// from the same bone in this model. Nerves and lungs taken over unchanged
// would run through the wrong places.
//
// The fit uses structures that both models have as anchors: the bones, and a
// few organs around the lungs. Each anchor is cut into a 3 x 3 x 3 grid of
// its own bounding box, in both models; the middle of the points in each
// cell is a landmark, with the shift from where Z-Anatomy has it to where
// this model has it. Landmarks therefore lie on the bones themselves and
// follow their curves. A point of a nerve is moved by the average shift of
// the landmarks nearest to it, weighted by closeness, with weights that
// fade to nothing at the edge of the neighbourhood, so that the shift never
// jumps.

const ORDINALS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
const FINGERS = { first: 'thumb', second: 'index finger', third: 'middle finger', fourth: 'ring finger', fifth: 'little finger' };
const TOES = { first: 'big toe', second: 'second toe', third: 'third toe', fourth: 'fourth toe', fifth: 'little toe' };
const REGIONS = { C: 'cervical', T: 'thoracic', L: 'lumbar' };

/**
 * Organs used as anchors besides the bones: names in Z-Anatomy and a test for
 * the parts of this model that make up the same thing. The kidney is left
 * out on purpose: Z-Anatomy's comes from a model that allows no commercial use.
 */
export const ORGAN_ANCHORS = [
  { name: 'heart', z: ['Left ventricle', 'Right ventricle', 'Left atrium', 'Right atrium'], model: (p) => p.group === 'heart' && /^(wall|cavity) of/.test(p.name) },
  { name: 'diaphragm', z: ['Diaphragm'], model: (p) => p.name === 'diaphragm' },
  { name: 'trachea', z: ['Trachea'], model: (p) => p.name === 'trachea' },
  { name: 'stomach', z: ['Stomach'], model: (p) => p.name === 'stomach' },
  { name: 'spleen', z: ['Spleen'], model: (p) => p.name === 'spleen' },
  { name: 'urinary bladder', z: ['Urinary bladder'], model: (p) => p.name === 'urinary bladder' },
];

/** Names this model may use for a Z-Anatomy bone, most likely first. */
export function modelNamesOf(zName) {
  const match = /^(.*?)(?:\.([lr]))?$/.exec(zName);
  const side = match[2] === 'l' ? 'left ' : match[2] === 'r' ? 'right ' : '';
  const base = match[1].toLowerCase().replace(/\s*\(.*?\)/g, '').trim();
  const names = [side + base, side + base.replace(/ bone$/, '')];
  let m;
  if ((m = /^vertebra ([ctl])(\d+)$/i.exec(match[1]))) {
    names.push(`${ORDINALS[Number(m[2]) - 1]} ${REGIONS[m[1].toUpperCase()]} vertebra`);
  }
  if ((m = /^(distal|middle|proximal) phalanx of (\w+) finger of (hand|foot)$/.exec(base))) {
    const digit = (m[3] === 'hand' ? FINGERS : TOES)[m[2]];
    if (digit) names.push(`${m[1]} phalanx of ${side}${digit}`);
  }
  if ((m = /^costal cartilage of (\w+) rib$/.exec(base))) names.push(`${side}${m[1]} costal cartilage`);
  return names;
}

/** The plain change of axes: Z-Anatomy (x left, y back, z up) to the model (x left, y up, z front). */
export function changeAxes(positions) {
  const out = new Float32Array(positions.length);
  for (let i = 0; i < positions.length; i += 3) {
    out[i] = positions[i];
    out[i + 1] = positions[i + 2];
    out[i + 2] = -positions[i + 1];
  }
  return out;
}

function boxOf(points) {
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < points.length; i += 3) {
    for (let k = 0; k < 3; k++) {
      if (points[i + k] < min[k]) min[k] = points[i + k];
      if (points[i + k] > max[k]) max[k] = points[i + k];
    }
  }
  return { min, max };
}

const GRID = 3;
const OUTLIER_M = 0.03;

/** The middle of the points in each cell of the 3 x 3 x 3 grid of their box. */
function cellMiddles(points, box) {
  const cells = new Map();
  const size = [0, 1, 2].map((k) => Math.max(1e-9, box.max[k] - box.min[k]));
  for (let i = 0; i < points.length; i += 3) {
    const cell = [0, 1, 2].map((k) => Math.min(GRID - 1, Math.floor(((points[i + k] - box.min[k]) / size[k]) * GRID)));
    const key = cell[0] * GRID * GRID + cell[1] * GRID + cell[2];
    let entry = cells.get(key);
    if (!entry) cells.set(key, (entry = { sum: [0, 0, 0], count: 0 }));
    entry.sum[0] += points[i];
    entry.sum[1] += points[i + 1];
    entry.sum[2] += points[i + 2];
    entry.count++;
  }
  const total = points.length / 3;
  const out = new Map();
  for (const [key, { sum, count }] of cells) {
    // A cell that holds only a sliver of the anchor is a poor landmark.
    if (count >= Math.max(3, total * 0.01)) out.set(key, sum.map((v) => v / count));
  }
  return out;
}

const NEAREST = 12;
const median = (list) => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)];

/**
 * @param {{ name: string, z: Float32Array, model: Float32Array }[]} anchors point clouds of the same
 *   structure in Z-Anatomy's coordinates and in the model's
 */
export function buildFit(anchors) {
  const rejected = [];
  let landmarks = [];
  for (const anchor of anchors) {
    const zPoints = changeAxes(anchor.z);
    const zBox = boxOf(zPoints);
    const modelBox = boxOf(anchor.model);
    // The same structure has nearly the same size in both models. A pair
    // that differs much is two different things under one name.
    const differs = [0, 1, 2].some((k) => {
      const a = zBox.max[k] - zBox.min[k];
      const b = modelBox.max[k] - modelBox.min[k];
      return Math.abs(a - b) > 0.012 && Math.abs(a - b) > 0.25 * Math.max(a, b);
    });
    if (differs) {
      rejected.push(`${anchor.name} (size differs)`);
      continue;
    }
    const from = cellMiddles(zPoints, zBox);
    const to = cellMiddles(anchor.model, modelBox);
    for (const [key, a] of from) {
      const b = to.get(key);
      if (b) landmarks.push({ from: a, shift: [b[0] - a[0], b[1] - a[1], b[2] - a[2]], anchor: anchor.name });
    }
  }

  /** The shift at a point, from the nearest landmarks; `skip` leaves one anchor out. */
  function shiftAt(x, y, z, skip) {
    // The NEAREST + 1 closest landmarks, kept sorted; the last one only sets the radius.
    const dist = new Float64Array(NEAREST + 1).fill(Infinity);
    const near = new Array(NEAREST + 1).fill(null);
    for (const l of landmarks) {
      if (l.anchor === skip) continue;
      const d2 = (l.from[0] - x) ** 2 + (l.from[1] - y) ** 2 + (l.from[2] - z) ** 2;
      if (d2 >= dist[NEAREST]) continue;
      let i = NEAREST;
      while (i > 0 && dist[i - 1] > d2) {
        dist[i] = dist[i - 1];
        near[i] = near[i - 1];
        i--;
      }
      dist[i] = d2;
      near[i] = l;
    }
    const radius = Math.sqrt(dist[NEAREST]);
    let total = 0;
    const shift = [0, 0, 0];
    for (let i = 0; i < NEAREST && near[i]; i++) {
      // Close landmarks count most; the weight fades to zero at the radius,
      // so a landmark that enters or leaves the neighbourhood changes nothing.
      const fade = Number.isFinite(radius) ? (1 - Math.sqrt(dist[i]) / radius) ** 2 : 1;
      const w = fade / (dist[i] + 4e-6); // 2 mm: no single landmark dominates
      total += w;
      for (let k = 0; k < 3; k++) shift[k] += w * near[i].shift[k];
    }
    return total > 0 ? shift.map((v) => v / total) : [0, 0, 0];
  }

  /** How far each anchor's landmarks are from where the other anchors predict them. */
  function leaveOneOut() {
    const errors = new Map();
    for (const l of landmarks) {
      const s = shiftAt(l.from[0], l.from[1], l.from[2], l.anchor);
      const e = Math.hypot(s[0] - l.shift[0], s[1] - l.shift[1], s[2] - l.shift[2]);
      if (!errors.has(l.anchor)) errors.set(l.anchor, []);
      errors.get(l.anchor).push(e);
    }
    return new Map([...errors].map(([name, list]) => [name, list.reduce((a, b) => a + b, 0) / list.length]));
  }

  // An anchor that the others contradict grossly is badly matched: leave it
  // out and measure again. The limit is wide on purpose: a long bone such as
  // the femur is predicted poorly by its neighbours and is still right.
  let errors = leaveOneOut();
  const outliers = [...errors].filter(([, e]) => e > OUTLIER_M).map(([name]) => name);
  if (outliers.length > 0) {
    for (const name of outliers) rejected.push(`${name} (${(errors.get(name) * 1000).toFixed(0)} mm from the others)`);
    landmarks = landmarks.filter((l) => !outliers.includes(l.anchor));
    errors = leaveOneOut();
  }
  const used = new Set(landmarks.map((l) => l.anchor));
  if (used.size < 60) throw new Error(`only ${used.size} anchors of Z-Anatomy were found in the model; the fit needs more`);

  // For the report: how far apart the anchors were before, once the shift of
  // the whole body (about 10 cm) is taken away.
  const wholeBody = [0, 1, 2].map((k) => median(landmarks.map((l) => l.shift[k])));
  const before = landmarks.map((l) => Math.hypot(l.shift[0] - wholeBody[0], l.shift[1] - wholeBody[1], l.shift[2] - wholeBody[2]));
  const after = [...errors.values()];
  const stats = {
    anchors: used.size,
    landmarks: landmarks.length,
    rejected,
    beforeMedianMm: median(before) * 1000,
    beforeWorstMm: Math.max(...before) * 1000,
    leaveOneOutMedianMm: median(after) * 1000,
    leaveOneOutWorstMm: Math.max(...after) * 1000,
  };

  /** Moves points that are already in the model's axes (see changeAxes) onto the model's body, in place. */
  function apply(positions) {
    for (let i = 0; i < positions.length; i += 3) {
      const s = shiftAt(positions[i], positions[i + 1], positions[i + 2]);
      positions[i] += s[0];
      positions[i + 1] += s[1];
      positions[i + 2] += s[2];
    }
    return positions;
  }

  return { apply, stats };
}
