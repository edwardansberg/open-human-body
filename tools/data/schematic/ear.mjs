// The middle and inner ear, drawn by hand.
//
// No open data with a usable licence has these parts, so this script builds
// simple shapes from textbook anatomy: sizes and positions are typical
// values, not measurements of the body in the model. The app marks every
// part from here as schematic.
//
// The shapes are laid out in a local frame of the left ear, in millimetres,
// from an anchor at the inner end of the bony ear canal of the model's left
// temporal bone:
//   m: towards the middle of the head (medial)
//   u: up
//   a: towards the front (anterior)
// The right ear is the mirror image.
//
// The layout, as a textbook has it:
// - The eardrum closes the canal. Its outer face looks outwards, forwards
//   and down, and its middle is pulled inwards by the handle of the malleus.
// - The chain of ossicles crosses the middle ear: malleus on the eardrum,
//   incus behind it, stapes from the incus inwards to the vestibule.
// - The vestibule is the middle of the inner ear. The cochlea lies in front
//   of it; the three semicircular canals lie behind and above it, each in
//   its own plane, at right angles to one another. The anterior and the
//   posterior canal share one limb, the common crus.
// - The auditory tube runs from the middle ear forwards, inwards and down.
import { cone, ellipsoid, merge, normalize, smoothPath, tube } from './shapes.mjs';

/**
 * The origin of the local frame, in model metres (x left, y up, z front).
 * Measured in the model: the bony ear canal of the left temporal bone is free
 * from x = 0.044 to 0.052, about 7 mm high and 4 mm wide, with its middle at
 * y = 1.583, z = 0.0856; the right side is its mirror image within half a
 * millimetre. The origin puts the middle of the eardrum at x = 0.0465, inside
 * that canal. A real eardrum is wider than this model's canal, so its rim
 * lies in the bone and its middle closes the canal.
 */
const ANCHOR_LEFT = [0.0471, 1.583, 0.0856];

const add = (p, ...vectors) => vectors.reduce((sum, v) => [sum[0] + v[0], sum[1] + v[1], sum[2] + v[2]], p);
const times = (v, s) => [v[0] * s, v[1] * s, v[2] * s];
const UP = [0, 1, 0];
/** Directions in the horizontal plane, 45 degrees between the axes: the petrous bone points forwards and inwards. */
const FRONT_OUT = normalize([-1, 0, 1]);
const BACK_IN = normalize([1, 0, -1]);
const BACK_OUT = normalize([-1, 0, -1]);

/** Tube through a few hand-placed points, smoothed. */
const limb = (points, radii, sides = 8) => {
  const path = smoothPath(points, radii, 5);
  return tube(path.points, path.radii, sides);
};

function eardrum() {
  // About 9 mm across. The cone's tip, the umbo, points inwards; the outer
  // face therefore looks outwards, and it is tilted to look forwards and down.
  return cone([0.6, 0, 0], [1, 0.35, -0.3], 4.4, 1.4);
}

function malleus() {
  const handle = limb([[1.9, -0.4, 0], [2.0, 1.8, 0.1], [2.3, 4.0, 0.3], [2.7, 5.8, 0.3]], [0.3, 0.38, 0.45, 0.7]);
  const head = ellipsoid([2.9, 7.1, 0.2], [1.25, 1.5, 1.2]);
  const lateralProcess = limb([[2.2, 3.9, 0.3], [1.3, 4.3, 0.5]], [0.4, 0.25], 6);
  return merge(handle, head, lateralProcess);
}

function incus() {
  const body = ellipsoid([3.0, 7.0, -2.2], [1.15, 1.45, 1.5]);
  const shortProcess = limb([[3.0, 7.0, -3.2], [3.0, 6.8, -4.4], [3.0, 6.5, -5.6]], [0.8, 0.55, 0.3]);
  const longProcess = limb([[3.2, 6.0, -2.2], [3.6, 3.8, -2.0], [4.0, 1.9, -1.8], [4.5, 1.5, -1.8]], [0.6, 0.45, 0.35, 0.35]);
  return merge(body, shortProcess, longProcess);
}

function stapes() {
  const head = ellipsoid([4.9, 1.5, -1.8], [0.4, 0.45, 0.45]);
  const front = limb([[5.1, 1.5, -1.7], [6.3, 1.6, -0.8], [7.5, 1.5, -0.9]], [0.2, 0.2, 0.2], 6);
  const back = limb([[5.1, 1.5, -1.9], [6.3, 1.6, -2.8], [7.5, 1.5, -2.7]], [0.2, 0.2, 0.2], 6);
  const footplate = ellipsoid([7.7, 1.5, -1.8], [0.22, 0.75, 1.55]);
  return merge(head, front, back, footplate);
}

const VESTIBULE = [10.0, 1.8, -1.8];

function vestibule() {
  return ellipsoid(VESTIBULE, [2.2, 2.6, 2.0]);
}

function cochlea() {
  // Two and a half turns around an axis that points forwards, outwards and
  // a little down; the turns get smaller and the duct thinner to the tip.
  const axis = normalize([-0.45, -0.3, 0.8]);
  const base = [10.6, 0.2, 1.6];
  // Two directions at right angles to the axis and to each other.
  const u = normalize([0.87, 0, 0.49]);
  const side = [axis[1] * u[2] - axis[2] * u[1], axis[2] * u[0] - axis[0] * u[2], axis[0] * u[1] - axis[1] * u[0]];
  const points = [];
  const radii = [];
  const turns = 2.5;
  const steps = 90;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * turns * Math.PI * 2 + Math.PI;
    const ringRadius = 4.0 - 2.9 * t;
    const rise = 4.4 * t;
    points.push([0, 1, 2].map((k) => base[k] + axis[k] * rise + u[k] * Math.cos(angle) * ringRadius + side[k] * Math.sin(angle) * ringRadius));
    radii.push(1.05 - 0.6 * t);
  }
  return tube(points, radii, 10);
}

/**
 * A canal: the greater part of a circle from one point to another, bulging
 * towards `bulge`. The end at `from` is the ampulla, the wider end.
 */
function canal(from, to, bulge, radius = 3.3) {
  const chord = [to[0] - from[0], to[1] - from[1], to[2] - from[2]];
  const half = Math.hypot(...chord) / 2;
  const e1 = normalize(chord);
  const along = bulge[0] * e1[0] + bulge[1] * e1[1] + bulge[2] * e1[2];
  const e2 = normalize([bulge[0] - e1[0] * along, bulge[1] - e1[1] * along, bulge[2] - e1[2] * along]);
  const height = Math.sqrt(Math.max(0, radius * radius - half * half));
  const center = add(times(add(from, to), 0.5), times(e2, height));
  const start = Math.atan2(half, height); // the angle of `from`, measured from the direction away from the bulge
  const points = [];
  const radii = [];
  const steps = 32;
  for (let i = 0; i <= steps; i++) {
    const t = -start - (i / steps) * (2 * Math.PI - 2 * start);
    points.push(add(center, times(e1, Math.sin(t) * radius), times(e2, -Math.cos(t) * radius)));
    radii.push(i < 4 ? 0.75 : 0.45);
  }
  return tube(points, radii, 8);
}

/** Where the anterior and the posterior canal meet, above and behind the vestibule. */
const CRUS_TOP = add(VESTIBULE, times(BACK_IN, 1.6), times(UP, 4.2));

// The anterior canal stands upright, across the long axis of the petrous
// bone: from its ampulla at the front and outer side of the vestibule, up
// and over to the common crus.
const anteriorCanal = () => canal(add(VESTIBULE, times(FRONT_OUT, 2.0), times(UP, 2.0)), CRUS_TOP, UP);
// The posterior canal stands upright, along the long axis of the petrous
// bone: from its ampulla below and behind the vestibule, backwards and up to
// the common crus.
const posteriorCanal = () => canal(add(VESTIBULE, times(BACK_IN, 1.6), times(BACK_OUT, 1.6), times(UP, -1.6)), CRUS_TOP, BACK_OUT);
// The lateral canal lies nearly level, its front end about 30 degrees
// higher: from its ampulla at the front, outwards and round to the back of
// the vestibule.
const lateralCanal = () => canal(add(VESTIBULE, times(FRONT_OUT, 2.2), times(UP, 1.1)), add(VESTIBULE, [0.3, -1.1, -1.9]), [-1, 0.25, -0.35]);
/** The shared limb of the anterior and the posterior canal, down into the vestibule. */
const commonCrus = () => limb([CRUS_TOP, add(VESTIBULE, times(BACK_IN, 1.4), times(UP, 2.9)), add(VESTIBULE, times(BACK_IN, 1.1), times(UP, 1.6))], [0.5, 0.55, 0.6]);

function auditoryTube() {
  // From the front of the middle ear forwards, inwards and down to the throat
  // behind the nose, about 36 mm; narrowest about a third of the way.
  return limb([[3.5, -1.5, 3.0], [10, -6, 11], [20, -13, 21], [30, -20, 30]], [1.3, 0.8, 1.2, 1.9], 10);
}

const PARTS = [
  { key: 'tympanic-membrane', name: 'tympanic membrane (eardrum)', layer: 'organs', group: 'ear', kind: 'middle ear', make: eardrum },
  { key: 'malleus', name: 'malleus', layer: 'skeleton', group: 'bone', kind: 'auditory ossicle', make: malleus },
  { key: 'incus', name: 'incus', layer: 'skeleton', group: 'bone', kind: 'auditory ossicle', make: incus },
  { key: 'stapes', name: 'stapes', layer: 'skeleton', group: 'bone', kind: 'auditory ossicle', make: stapes },
  { key: 'auditory-tube', name: 'auditory tube', layer: 'organs', group: 'ear', kind: 'middle ear', make: auditoryTube },
  { key: 'vestibule', name: 'vestibule of ear', layer: 'organs', group: 'ear', kind: 'inner ear', make: vestibule },
  { key: 'cochlea', name: 'cochlea', layer: 'organs', group: 'ear', kind: 'inner ear', make: cochlea },
  { key: 'anterior-semicircular-canal', name: 'anterior semicircular canal', layer: 'organs', group: 'ear', kind: 'inner ear', make: anteriorCanal },
  { key: 'posterior-semicircular-canal', name: 'posterior semicircular canal', layer: 'organs', group: 'ear', kind: 'inner ear', make: posteriorCanal },
  { key: 'lateral-semicircular-canal', name: 'lateral semicircular canal', layer: 'organs', group: 'ear', kind: 'inner ear', make: lateralCanal },
  { key: 'common-crus', name: 'common crus of semicircular canals', layer: 'organs', group: 'ear', kind: 'inner ear', make: commonCrus },
];

/** Local millimetres of the left ear to model metres, for one side. */
function toModel(mesh, side) {
  const mirror = side === 'right' ? -1 : 1;
  const positions = new Float32Array(mesh.positions.length);
  for (let i = 0; i < mesh.positions.length; i += 3) {
    const [m, u, a] = [mesh.positions[i], mesh.positions[i + 1], mesh.positions[i + 2]];
    positions[i] = mirror * (ANCHOR_LEFT[0] - m / 1000);
    positions[i + 1] = ANCHOR_LEFT[1] + u / 1000;
    positions[i + 2] = ANCHOR_LEFT[2] + a / 1000;
  }
  const indices = new Uint32Array(mesh.indices);
  // The local frame (m, u, a) is the mirror image of the model's axes on the
  // left side, and not on the right: turn the triangles where needed, so
  // that every surface faces the same way on both sides.
  if (side === 'left') {
    for (let i = 0; i < indices.length; i += 3) [indices[i + 1], indices[i + 2]] = [indices[i + 2], indices[i + 1]];
  }
  return { positions, indices };
}

/** The parts of both ears, ready for the build. */
export function earParts() {
  const parts = [];
  for (const side of ['left', 'right']) {
    for (const part of PARTS) {
      parts.push({
        id: `OHB-${side}-${part.key}`,
        name: `${side} ${part.name}`,
        layer: part.layer,
        group: part.group,
        side,
        kind: part.kind,
        mesh: toModel(part.make(), side),
      });
    }
  }
  return parts;
}

/** Sets of ear parts. */
export function earSets() {
  const ids = (side, test) => PARTS.filter((p) => test(p)).map((p) => `OHB-${side}-${p.key}`);
  const both = (test) => [...ids('left', test), ...ids('right', test)];
  const middle = (p) => p.kind === 'middle ear' || p.kind === 'auditory ossicle';
  const inner = (p) => p.kind === 'inner ear';
  return [
    { id: 'OHB-left-ear', name: 'left middle and inner ear', parts: ids('left', () => true) },
    { id: 'OHB-right-ear', name: 'right middle and inner ear', parts: ids('right', () => true) },
    { id: 'OHB-middle-ear', name: 'middle ear', parts: both(middle) },
    { id: 'OHB-inner-ear', name: 'inner ear', parts: both(inner) },
    { id: 'OHB-auditory-ossicles', name: 'auditory ossicles', parts: both((p) => p.kind === 'auditory ossicle') },
    { id: 'OHB-semicircular-canals', name: 'semicircular canals', parts: both((p) => p.key.endsWith('semicircular-canal') || p.key === 'common-crus') },
  ];
}
