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
import { arc, cone, ellipsoid, merge, normalize, smoothPath, tube } from './shapes.mjs';

/** Inner end of the left bony ear canal, in model metres (x left, y up, z front). */
const ANCHOR_LEFT = [0.0435, 1.5825, 0.085];

/** Tube through a few hand-placed points, smoothed. */
const limb = (points, radii, sides = 8) => {
  const path = smoothPath(points, radii, 5);
  return tube(path.points, path.radii, sides);
};

function eardrum() {
  // About 9 mm across, pulled inwards at its centre, where the handle of the
  // malleus is attached. It faces outwards, forwards and down.
  return cone([0.6, 0, 0], [1, -0.35, 0.3], 4.4, 1.4);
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

/** A canal: most of a ring, open towards the vestibule, where both ends enter. */
function canal(center, normal) {
  const toVestibule = [VESTIBULE[0] - center[0], VESTIBULE[1] - center[1], VESTIBULE[2] - center[2]];
  const gap = 0.45; // radians left open on each side of the direction to the vestibule
  const points = arc(center, normal, 3.3, gap, Math.PI * 2 - gap, 32, toVestibule);
  const radii = points.map((_, i) => (i < 3 ? 0.75 : 0.45)); // the wider end is the ampulla
  return tube(points, radii, 8);
}

const anteriorCanal = () => canal([10.2, 6.3, -2.6], [0.7, 0, 0.7]);
const posteriorCanal = () => canal([11.2, 3.6, -6.4], [0.7, 0, -0.7]);
const lateralCanal = () => canal([8.4, 3.8, -5.6], [0, 1, 0.3]);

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
  // that every surface faces outwards.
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

/** Sets of ear parts: [id, name, test on a part's key]. */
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
    { id: 'OHB-semicircular-canals', name: 'semicircular canals', parts: both((p) => p.key.endsWith('semicircular-canal')) },
  ];
}
