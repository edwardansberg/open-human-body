// Joints, measured from this body's own bones.
//
// The model has no skeleton to pull on: every part is a mesh of its own. For
// the Move mode the build measures where each joint is and how its axis
// lies, and which parts belong to each limb. The app then turns the parts of
// a limb around these axes (src/model/movement.ts).
//
// What is measured, and how:
// - A hinge joint's axis is the widest direction of the end of the bone
//   above it: through the two epicondyles of the humerus for the elbow,
//   through the two condyles of the femur for the knee. Its point is the
//   middle of that end.
// - "Along" is the direction from the joint down the limb, at a right angle
//   to the axis. A point of a part turns with the joint by a share that
//   rises from 0 above the joint to 1 below it, across a zone on both sides
//   of the joint; the zone is set here, by eye.
// - A point belongs to the limb of the bone it lies nearest to. Bones are
//   taken as lines for this: the two ends of each bone along its length.
//
// What is not measured: how a real joint moves. A real knee's axis shifts
// as it bends, and a kneecap slides. Here every joint is a pin.

/** The joints the Move mode has. To add one, add an entry and read docs/dev/add-a-movement.md. */
export const JOINT_SPECS = [
  {
    id: 'elbow',
    name: 'elbow',
    chain: 'arm',
    order: 2,
    above: 'humerus',
    below: ['ulna', 'radius'],
    endShare: 0.07,
    zone: 0.035,
    // Bending carries the forearm forwards.
    axes: { flexion: { carries: 'forwards' } },
    carries: [],
    measured: 'the middle and the widest direction of the lowest 7 % of the humerus: the line through its two epicondyles',
  },
  {
    id: 'knee',
    name: 'knee',
    chain: 'leg',
    order: 2,
    above: 'femur',
    below: ['tibia', 'fibula'],
    endShare: 0.07,
    zone: 0.05,
    // Bending carries the shin backwards.
    axes: { flexion: { carries: 'backwards' } },
    // The kneecap is tied to the shin by its ligament and goes with it.
    carries: ['patella'],
    measured: 'the middle and the widest direction of the lowest 7 % of the femur: the line through its two condyles',
  },
];

/** A part with at least this share of its points in a limb is in it whole. */
const WHOLE_SHARE = 0.97;

/** Bones of each limb, by a word of their name. Everything else is trunk or head. */
const LIMB_BONES = {
  arm: /humerus|radius|ulna|scaphoid|lunate|triquetr|pisiform|trapezium|trapezoid|capitate|hamate|metacarpal|(phalanx|sesamoid).*(finger|thumb|hand)/,
  leg: /femur|patella|tibia|fibula|talus|calcaneus|navicular|cuboid|cuneiform|metatarsal|(phalanx|sesamoid).*(toe|foot)/,
};

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const scale = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const normalize = (a) => scale(a, 1 / (Math.hypot(a[0], a[1], a[2]) || 1));
const round = (v, digits = 5) => v.map((x) => Number(x.toFixed(digits)));

function centroid(points) {
  const sum = [0, 0, 0];
  for (let i = 0; i < points.length; i += 3) {
    sum[0] += points[i];
    sum[1] += points[i + 1];
    sum[2] += points[i + 2];
  }
  return scale(sum, 3 / points.length);
}

/** The direction in which a cloud of points is widest: the first principal axis, by power iteration. */
function widestDirection(points, middle, across) {
  // The covariance matrix, with the part along `across` removed if given.
  const c = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (let i = 0; i < points.length; i += 3) {
    let d = [points[i] - middle[0], points[i + 1] - middle[1], points[i + 2] - middle[2]];
    if (across) d = sub(d, scale(across, dot(d, across)));
    for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) c[r][k] += d[r] * d[k];
  }
  let v = normalize([1, 0.3, 0.2]);
  for (let n = 0; n < 60; n++) v = normalize([dot(c[0], v), dot(c[1], v), dot(c[2], v)]);
  return v;
}

/** A bone as a line: its two ends along its longest direction. */
function lineOf(points) {
  const middle = centroid(points);
  const direction = widestDirection(points, middle);
  let low = Infinity;
  let high = -Infinity;
  for (let i = 0; i < points.length; i += 3) {
    const t = dot([points[i] - middle[0], points[i + 1] - middle[1], points[i + 2] - middle[2]], direction);
    if (t < low) low = t;
    if (t > high) high = t;
  }
  return { middle, direction, a: add(middle, scale(direction, low)), b: add(middle, scale(direction, high)), length: high - low };
}

function distanceToLine(p, line) {
  const ab = sub(line.b, line.a);
  const t = Math.min(1, Math.max(0, dot(sub(p, line.a), ab) / (dot(ab, ab) || 1)));
  const q = add(line.a, scale(ab, t));
  return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
}

/** Turns a point around an axis through an origin by an angle, by Rodrigues' formula. */
export function turn(p, origin, axis, angle) {
  const v = sub(p, origin);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const k = cross(axis, v);
  const along = dot(axis, v) * (1 - cos);
  return add(origin, [v[0] * cos + k[0] * sin + axis[0] * along, v[1] * cos + k[1] * sin + axis[1] * along, v[2] * cos + k[2] * sin + axis[2] * along]);
}

/**
 * Measures the joints and sorts the parts into limbs.
 * @param {{ id: string, name: string, side?: string, group: string, positions: Float32Array }[]} parts the built parts, in model metres
 * @returns {{ joints: object[], chains: Record<string, { side: string, parts: string[], mixed: string[] }>, bones: object[] }}
 */
export function measureJoints(parts) {
  const byName = new Map(parts.map((p) => [p.name, p]));
  const need = (name) => {
    const part = byName.get(name);
    if (!part) throw new Error(`the joints need the bone "${name}", and the model has no such part`);
    return part.positions;
  };
  const joints = [];
  for (const side of ['left', 'right']) {
    for (const spec of JOINT_SPECS) {
      const bone = need(`${side} ${spec.above}`);
      const line = lineOf(bone);
      // The lower end of the bone above the joint.
      const [top, bottom] = line.a[1] > line.b[1] ? [line.a, line.b] : [line.b, line.a];
      const down = normalize(sub(bottom, top));
      const end = [];
      for (let i = 0; i < bone.length; i += 3) {
        const p = [bone[i], bone[i + 1], bone[i + 2]];
        if (dot(sub(bottom, p), down) <= line.length * spec.endShare) end.push(...p);
      }
      const point = centroid(end);
      let axis = widestDirection(end, point, down);
      // Down the limb: towards the middle of the bones below, at a right angle to the axis.
      const below = centroid(spec.below.flatMap((name) => [...centroid(need(`${side} ${name}`))]));
      let along = sub(below, point);
      along = normalize(sub(along, scale(axis, dot(along, axis))));
      const axes = {};
      for (const [id, rule] of Object.entries(spec.axes)) {
        // The sense of the axis: a positive angle carries the limb the way the rule says.
        const probe = turn(add(point, scale(along, 0.1)), point, axis, 0.2);
        const forwards = probe[2] > point[2] + along[2] * 0.1;
        if (forwards !== (rule.carries === 'forwards')) axis = scale(axis, -1);
        axes[id] = round(axis);
      }
      joints.push({
        id: `${side}-${spec.id}`,
        name: `${side} ${spec.name}`,
        side,
        chain: `${side}-${spec.chain}`,
        order: spec.order,
        point: round(point),
        along: round(along),
        zone: spec.zone,
        axes,
        carries: spec.carries.map((name) => byName.get(`${side} ${name}`)?.id).filter(Boolean),
        measured: spec.measured.replace(/the (humerus|femur)/g, `the ${side} $1`),
      });
    }
  }

  // Limbs. Every bone is a line with the limb it belongs to. A point of
  // any part belongs to the limb of the bone it lies nearest to, whatever
  // the part's name says: BodyParts3D has parts that span both hands and
  // both feet, and the skin is one mesh. A part that lies in one limb with
  // nearly all its points is listed whole; one that lies there in part is
  // listed as mixed, and the app decides for each of its points.
  const bones = parts
    .filter((p) => p.group === 'bone')
    .map((p) => {
      const limb = LIMB_BONES.arm.test(p.name) ? 'arm' : LIMB_BONES.leg.test(p.name) ? 'leg' : null;
      return { line: lineOf(p.positions), chain: limb && p.side ? `${p.side}-${limb}` : null };
    });
  const chains = {};
  for (const side of ['left', 'right']) {
    for (const limb of ['arm', 'leg']) chains[`${side}-${limb}`] = { side, parts: [], mixed: [] };
  }
  for (const part of parts) {
    // A bone is in a limb or not, by what it is: it does not bend.
    if (part.group === 'bone') {
      const limb = LIMB_BONES.arm.test(part.name) ? 'arm' : LIMB_BONES.leg.test(part.name) ? 'leg' : null;
      if (limb && part.side) chains[`${part.side}-${limb}`].parts.push(part.id);
      continue;
    }
    const hard = part.group === 'cartilage' || part.group === 'tooth';
    const count = new Map();
    let total = 0;
    const step = Math.max(1, Math.floor(part.positions.length / 3 / 150)) * 3;
    for (let i = 0; i < part.positions.length; i += step) {
      const p = [part.positions[i], part.positions[i + 1], part.positions[i + 2]];
      let best = Infinity;
      let chain = null;
      for (const bone of bones) {
        const d = distanceToLine(p, bone.line);
        if (d < best) {
          best = d;
          chain = bone.chain;
        }
      }
      total++;
      if (chain) count.set(chain, (count.get(chain) ?? 0) + 1);
    }
    for (const [chain, n] of count) {
      // Cartilage is hard as well: it goes where most of it lies, whole.
      if (n >= total * (hard ? 0.5 : WHOLE_SHARE)) chains[chain].parts.push(part.id);
      else if (!hard && n >= total * (1 - WHOLE_SHARE)) chains[chain].mixed.push(part.id);
    }
  }
  return {
    joints,
    chains,
    bones: bones.map((bone) => ({ a: round(bone.line.a, 4), b: round(bone.line.b, 4), chain: bone.chain })),
  };
}
