// Fits Z-Anatomy geometry onto the BodyParts3D skeleton of this model.
//
// Z-Anatomy was made from BodyParts3D, but its body was straightened and
// made symmetric: after the plain change of axes, bones lie 5 to 20 mm away
// from the same bones in this model. Nerves and lungs taken over unchanged
// would run through the wrong places.
//
// The fit uses the bones that both models have as landmarks. Each bone gives
// three points (its middle and both ends of its long axis) and, for each, the
// shift from where Z-Anatomy has it to where this model has it. A point of a
// nerve is moved by the average shift of the landmarks nearest to it,
// weighted by closeness. Near a bone the part follows that bone; between
// bones the shift changes smoothly.

const ORDINALS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
const FINGERS = { first: 'thumb', second: 'index finger', third: 'middle finger', fourth: 'ring finger', fifth: 'little finger' };
const TOES = { first: 'big toe', second: 'second toe', third: 'third toe', fourth: 'fourth toe', fifth: 'little toe' };
const REGIONS = { C: 'cervical', T: 'thoracic', L: 'lumbar' };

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

const center = (box) => [0, 1, 2].map((k) => (box.min[k] + box.max[k]) / 2);

/** The plain change of axes: Z-Anatomy (x left, y back, z up) to the model (x left, y up, z front). */
const axes = (p) => [p[0], p[2], -p[1]];

/**
 * @param {{ name: string, min: number[], max: number[] }[]} zBones bone boxes from the export
 * @param {{ name: string, min: number[], max: number[] }[]} modelParts parts of this model
 */
export function buildFit(zBones, modelParts) {
  const byName = new Map(modelParts.map((p) => [p.name, p]));
  const pairs = [];
  for (const bone of zBones) {
    const model = modelNamesOf(bone.name).map((n) => byName.get(n)).find(Boolean);
    if (model) pairs.push({ z: bone, model });
  }
  if (pairs.length < 40) throw new Error(`only ${pairs.length} bones of Z-Anatomy were found in the model; the fit needs more`);

  // Landmarks: where a point is in Z-Anatomy (after the change of axes) and
  // where the same point of the same bone is in the model.
  const landmarks = [];
  for (const { z, model } of pairs) {
    const zBox = { min: axes(z.min), max: axes(z.max) };
    // The change of axes flips one axis, so sort each pair of bounds again.
    for (let k = 0; k < 3; k++) {
      if (zBox.min[k] > zBox.max[k]) [zBox.min[k], zBox.max[k]] = [zBox.max[k], zBox.min[k]];
    }
    const from = center(zBox);
    const to = center(model);
    landmarks.push({ from, to, bone: z.name });
    const size = [0, 1, 2].map((k) => zBox.max[k] - zBox.min[k]);
    const long = size.indexOf(Math.max(...size));
    for (const end of ['min', 'max']) {
      const a = [...from];
      const b = [...to];
      a[long] = zBox[end][long];
      b[long] = model[end][long];
      landmarks.push({ from: a, to: b, bone: z.name });
    }
  }
  for (const l of landmarks) l.shift = [0, 1, 2].map((k) => l.to[k] - l.from[k]);

  const NEAREST = 8;
  /** The shift at a point, from the nearest landmarks; `skipBone` leaves one bone out. */
  function shiftAt(p, skipBone) {
    const best = [];
    for (const l of landmarks) {
      if (l.bone === skipBone) continue;
      const d2 = (l.from[0] - p[0]) ** 2 + (l.from[1] - p[1]) ** 2 + (l.from[2] - p[2]) ** 2;
      if (best.length < NEAREST) {
        best.push([d2, l]);
        best.sort((a, b) => a[0] - b[0]);
      } else if (d2 < best[NEAREST - 1][0]) {
        best[NEAREST - 1] = [d2, l];
        best.sort((a, b) => a[0] - b[0]);
      }
    }
    let total = 0;
    const shift = [0, 0, 0];
    for (const [d2, l] of best) {
      const w = 1 / (d2 + 1e-6); // one square millimetre: no landmark dominates completely
      total += w;
      for (let k = 0; k < 3; k++) shift[k] += w * l.shift[k];
    }
    return shift.map((v) => v / total);
  }

  /** A point in Z-Anatomy's coordinates to the model's. */
  function toModel(x, y, z) {
    const p = axes([x, y, z]);
    const s = shiftAt(p);
    return [p[0] + s[0], p[1] + s[1], p[2] + s[2]];
  }

  // How good is the fit? Predict each bone's middle from the other bones and
  // compare with where the model has it.
  const errors = pairs.map(({ z, model }) => {
    const zBox = { min: axes(z.min), max: axes(z.max) };
    const from = [0, 1, 2].map((k) => (zBox.min[k] + zBox.max[k]) / 2);
    const s = shiftAt(from, z.name);
    const to = center(model);
    return Math.hypot(from[0] + s[0] - to[0], from[1] + s[1] - to[1], from[2] + s[2] - to[2]);
  });
  const plain = pairs.map(({ z, model }) => {
    const zBox = { min: axes(z.min), max: axes(z.max) };
    const from = [0, 1, 2].map((k) => (zBox.min[k] + zBox.max[k]) / 2);
    const to = center(model);
    return Math.hypot(from[0] - to[0], from[1] - to[1], from[2] - to[2]);
  });
  const sorted = (list) => [...list].sort((a, b) => a - b);
  const median = (list) => sorted(list)[Math.floor(list.length / 2)];
  const stats = {
    bones: pairs.length,
    landmarks: landmarks.length,
    unfittedMedianMm: median(plain) * 1000,
    leaveOneOutMedianMm: median(errors) * 1000,
    leaveOneOutWorstMm: Math.max(...errors) * 1000,
  };
  return { toModel, stats };
}
