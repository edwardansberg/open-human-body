// Joints, measured from this body's own bones.
//
// The model has no skeleton to pull on: every part is a mesh of its own. For
// the Move mode the build measures where each joint is and how its axes
// lie, and which parts belong to each limb. The app then turns the parts of
// a limb around these axes (src/model/movement.ts).
//
// What is measured, and how:
// - A hinge (elbow, knee, wrist, ankle): its axis is the widest direction of
//   the lower end of the bone above it, its point the middle of that end.
// - A ball joint (shoulder, hip): its point is the middle of the ball of
//   the humerus or femur, found by fitting a sphere to the bone's upper end
//   where it faces the trunk. Its three axes are set by the body: across it
//   (forwards and back), front to back (away from the body and back), and
//   down the limb to the next joint (turning in and out).
// - The forearm's turn: the line from the head of the radius at the elbow
//   to the head of the ulna at the wrist. The radius and the hand turn
//   around it; the ulna stays.
// - The jaw: the line through the two heads of the mandible.
// - "Along" is the direction from the joint down the limb. A point of a
//   part turns with the joint by a share that rises from 0 above the joint
//   to 1 below it, across a zone at the joint; the zones are set by eye.
// - A point belongs to the limb of the bone it lies nearest to. For this a
//   long bone stands as a line, any other bone as a handful of its points.
//
// What is not measured: how a real joint moves. A real knee's axis shifts
// as it bends, a kneecap slides, a jaw glides forward as it opens, and the
// shoulder blade turns when the arm is raised. Here every joint is a pin.

/**
 * The joints the Move mode has. To add one, add an entry and read
 * docs/dev/add-a-movement.md. `kind` says how it is measured; `order` is
 * its place in the limb, counted from the trunk.
 */
export const JOINT_SPECS = [
  {
    id: 'shoulder',
    kind: 'ball',
    chain: 'arm',
    order: 1,
    bone: 'humerus',
    next: 'elbow',
    zone: 0.05,
    // It runs from the ribs to the shoulder blade and passes close under the arm without holding on to it.
    stays: ['serratus anterior'],
    measured: 'the middle of a sphere fitted to the upper end of the humerus where it faces the trunk; axes across the body, front to back, and down to the elbow',
  },
  {
    id: 'elbow',
    kind: 'hinge',
    chain: 'arm',
    order: 2,
    above: ['humerus'],
    below: ['ulna', 'radius'],
    endShare: 0.07,
    zone: 0.035,
    // Bending carries the forearm forwards.
    axes: { flexion: 'forwards' },
    carries: [],
    measured: 'the middle and the widest direction of the lowest 7 % of the humerus: the line through its two epicondyles',
  },
  {
    id: 'forearm',
    kind: 'turn',
    chain: 'arm',
    order: 3,
    from: 'radius',
    to: 'ulna',
    carries: ['radius'],
    stays: ['ulna'],
    measured: 'the line from the middle of the upper end of the radius to the middle of the lower end of the ulna',
  },
  {
    id: 'wrist',
    kind: 'hinge',
    chain: 'arm',
    order: 4,
    above: ['radius', 'ulna'],
    below: ['capitate', 'third metacarpal bone'],
    endShare: 0.05,
    zone: 0.02,
    // Bending carries the hand towards the palm, which faces forwards at rest.
    // Abduction carries it towards the thumb's side, which lies outwards at rest.
    axes: { flexion: 'forwards', abduction: 'outwards' },
    carries: [],
    alongTheBoneAbove: true,
    measured:
      'the middle and the widest direction of the lowest 5 % of radius and ulna: the line between their two styloid processes; the axis of the sideways movements runs from front to back, at a right angle to that line and to the forearm',
  },
  {
    id: 'hip',
    kind: 'ball',
    chain: 'leg',
    order: 1,
    bone: 'femur',
    next: 'knee',
    zone: 0.06,
    measured: 'the middle of a sphere fitted to the upper end of the femur where it faces the trunk; axes across the body, front to back, and down to the knee',
  },
  {
    id: 'knee',
    kind: 'hinge',
    chain: 'leg',
    order: 2,
    above: ['femur'],
    below: ['tibia', 'fibula'],
    endShare: 0.07,
    zone: 0.05,
    // Bending carries the shin backwards.
    axes: { flexion: 'backwards' },
    // The kneecap is tied to the shin by its ligament and goes with it.
    carries: ['patella'],
    throughTheSides: true,
    measured: 'the middle of the lowest 7 % of the femur, and the line through the outermost tenth of that end on either side: through its two condyles',
  },
  {
    id: 'ankle',
    kind: 'hinge',
    chain: 'leg',
    order: 3,
    above: ['tibia', 'fibula'],
    below: ['talus', 'calcaneus'],
    between: ['tibia', 'fibula'],
    endShare: 0.04,
    zone: 0.025,
    // Lifting the foot carries its front upwards.
    axes: { dorsiflexion: 'toes up' },
    carries: [],
    alongTheBoneAbove: true,
    measured: 'the line between the middles of the lowest 4 % of the tibia and of the fibula: between the two malleoli',
  },
];

/** A part with at least this share of its points in a limb is in it whole. */
const WHOLE_SHARE = 0.97;

/** Bones of each limb, by a word of their name. Everything else is trunk or head. */
const LIMB_BONES = {
  arm: /humerus|radius|ulna|scaphoid|lunate|triquetr|pisiform|trapezium|trapezoid|capitate|hamate|metacarpal|(phalanx|sesamoid).*(finger|thumb|hand)/,
  leg: /femur|patella|tibia|fibula|talus|calcaneus|navicular|cuboid|cuneiform|metatarsal|(phalanx|sesamoid).*(toe|foot)/,
};
/** Long bones stand as a line; every other bone as some of its own points. */
const LONG_BONES = /humerus|radius|ulna|metacarpal|phalanx|femur|tibia|fibula|metatarsal|clavicle|rib$/;

/**
 * How far the flesh around a bone reaches, in metres, set by eye: a little
 * more than the distance from the bone to the skin over it. A point belongs
 * to the nearest bone, but beyond its reach a bone counts as much farther
 * away than it is (BEYOND times the excess). So skin of the thigh, two
 * fingers from the hand that hangs beside it and a hand's breadth from the
 * femur, is the thigh's and not the hand's. Only thin limbs beside thick
 * ones need it; the reach of the trunk's bones is wide and changes nothing.
 * The first entry that fits the name counts.
 */
const REACH = [
  [/femur/, 0.12],
  [/tibia|fibula|patella/, 0.08],
  [/talus|calcaneus|navicular|cuboid|cuneiform|metatarsal/, 0.05],
  [/(phalanx|sesamoid).*(toe|foot)/, 0.03],
  [/humerus/, 0.08],
  [/radius|ulna/, 0.055],
  [/scaphoid|lunate|triquetr|pisiform|trapezium|trapezoid|capitate|hamate|metacarpal/, 0.03],
  [/phalanx|sesamoid/, 0.02],
];
const REACH_OTHERWISE = 0.12;
export const BEYOND = 4;
const reachOf = (name) => REACH.find(([words]) => words.test(name))?.[1] ?? REACH_OTHERWISE;
/** The distance to a bone as it counts for belonging: longer beyond the bone's reach. */
const counted = (d, reach) => (d > reach ? d + BEYOND * (d - reach) : d);

/**
 * The parts that go with the lower jaw. A point's nearest bone does not
 * tell them apart, so they are named: what is fixed to the mandible turns
 * with it whole, what runs from the skull to the mandible bends.
 */
const JAW = {
  whole: /^mandible$|^(left|right) lower .*(incisor|canine|premolar|molar)|gingiva of lower jaw|inferior alveolar|\bmental (nerve|artery|vein|branch)|\bmentalis|depressor labii inferioris|genioglossus|geniohyoid|mylohyoid|anterior belly of digastric|sublingual/,
  bends: /masseter|temporalis|pterygoid muscle|pterygoid$|platysma|buccinator|depressor anguli oris|orbicularis oris|\bdigastric|sphenomandibular|stylomandibular|temporomandibular|lingual nerve|buccal nerve|facial artery|facial vein/,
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

/** Some points of a cloud, spread over it: each next one is the farthest from those taken. */
function spreadPoints(points, count) {
  const n = points.length / 3;
  const step = Math.max(1, Math.floor(n / 1500));
  const pool = [];
  for (let i = 0; i < n; i += step) pool.push([points[i * 3], points[i * 3 + 1], points[i * 3 + 2]]);
  const taken = [pool[0]];
  const nearest = pool.map((p) => Math.hypot(p[0] - pool[0][0], p[1] - pool[0][1], p[2] - pool[0][2]));
  while (taken.length < Math.min(count, pool.length)) {
    let far = 0;
    for (let i = 1; i < pool.length; i++) if (nearest[i] > nearest[far]) far = i;
    taken.push(pool[far]);
    for (let i = 0; i < pool.length; i++) {
      const d = Math.hypot(pool[i][0] - pool[far][0], pool[i][1] - pool[far][1], pool[i][2] - pool[far][2]);
      if (d < nearest[i]) nearest[i] = d;
    }
  }
  return taken;
}

function distanceToLine(p, a, b) {
  const ab = sub(b, a);
  const t = Math.min(1, Math.max(0, dot(sub(p, a), ab) / (dot(ab, ab) || 1)));
  const q = add(a, scale(ab, t));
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

/** The points of a cloud within a share of its length from one end of its line. */
function endOf(points, line, which, share) {
  const [top, bottom] = line.a[1] > line.b[1] ? [line.a, line.b] : [line.b, line.a];
  const from = which === 'lower' ? bottom : top;
  const inward = normalize(sub(which === 'lower' ? top : bottom, from));
  const out = [];
  for (let i = 0; i < points.length; i += 3) {
    const p = [points[i], points[i + 1], points[i + 2]];
    if (dot(sub(p, from), inward) <= line.length * share) out.push(...p);
  }
  return { points: out, down: normalize(sub(bottom, top)) };
}

/** The middle of the sphere that fits a cloud of points best, by least squares. */
function sphereMiddle(points) {
  // |p|^2 = 2 c.p + k: four unknowns, solved from the normal equations.
  const m = Array.from({ length: 4 }, () => [0, 0, 0, 0, 0]);
  for (let i = 0; i < points.length; i += 3) {
    const row = [2 * points[i], 2 * points[i + 1], 2 * points[i + 2], 1];
    const value = points[i] ** 2 + points[i + 1] ** 2 + points[i + 2] ** 2;
    for (let r = 0; r < 4; r++) {
      for (let k = 0; k < 4; k++) m[r][k] += row[r] * row[k];
      m[r][4] += row[r] * value;
    }
  }
  for (let col = 0; col < 4; col++) {
    let pivot = col;
    for (let r = col + 1; r < 4; r++) if (Math.abs(m[r][col]) > Math.abs(m[pivot][col])) pivot = r;
    [m[col], m[pivot]] = [m[pivot], m[col]];
    for (let r = 0; r < 4; r++) {
      if (r === col) continue;
      const f = m[r][col] / m[col][col];
      for (let k = col; k < 5; k++) m[r][k] -= f * m[col][k];
    }
  }
  return [m[0][4] / m[0][0], m[1][4] / m[1][1], m[2][4] / m[2][2]];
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
  const joined = (names) => {
    const clouds = names.map(need);
    const all = new Float32Array(clouds.reduce((n, c) => n + c.length, 0));
    let offset = 0;
    for (const c of clouds) {
      all.set(c, offset);
      offset += c.length;
    }
    return all;
  };
  const idsOf = (names, side) => names.map((name) => byName.get(`${side} ${name}`)?.id).filter(Boolean);
  /** Gives an axis the sense in which a positive angle moves a test point the way `towards` says. */
  const sensed = (axis, point, probe, moves) => (moves(turn(probe, point, axis, 0.2)) ? axis : scale(axis, -1));

  const joints = [];
  for (const side of ['left', 'right']) {
    const outwards = side === 'left' ? 1 : -1;
    const measured = new Map();
    // Hinges and the forearm first: a ball joint looks down to the next joint.
    for (const spec of [...JOINT_SPECS.filter((s) => s.kind !== 'ball'), ...JOINT_SPECS.filter((s) => s.kind === 'ball')]) {
      const common = { id: `${side}-${spec.id}`, name: `${side} ${spec.id}`, side, chain: `${side}-${spec.chain}`, order: spec.order };
      const text = spec.measured.replace(/the (humerus|femur|radius|ulna|tibia)/g, `the ${side} $1`);
      if (spec.kind === 'hinge') {
        const bone = joined(spec.above.map((name) => `${side} ${name}`));
        const end = endOf(bone, lineOf(bone), 'lower', spec.endShare);
        let point = centroid(end.points);
        let axis = widestDirection(end.points, point, end.down);
        if (spec.throughTheSides) {
          // The widest direction goes by how many points lie where, and the two knees came out 8 degrees apart.
          // The line through the two sides of the end does not: the middle of the outermost tenth on each side,
          // outermost across the body.
          let low = Infinity;
          let high = -Infinity;
          const sideways = normalize(sub([1, 0, 0], scale(end.down, end.down[0])));
          const along = (i) => dot([end.points[i] - point[0], end.points[i + 1] - point[1], end.points[i + 2] - point[2]], sideways);
          for (let i = 0; i < end.points.length; i += 3) {
            low = Math.min(low, along(i));
            high = Math.max(high, along(i));
          }
          const sides = [[], []];
          for (let i = 0; i < end.points.length; i += 3) {
            const t = along(i);
            if (t < low + (high - low) * 0.1) sides[0].push(end.points[i], end.points[i + 1], end.points[i + 2]);
            if (t > high - (high - low) * 0.1) sides[1].push(end.points[i], end.points[i + 1], end.points[i + 2]);
          }
          axis = sub(centroid(sides[1]), centroid(sides[0]));
          axis = normalize(sub(axis, scale(end.down, dot(axis, end.down))));
        }
        if (spec.between) {
          // The line between the lower ends of two bones: the two malleoli at the ankle.
          const [one, other] = spec.between.map((name) => {
            const cloud = need(`${side} ${name}`);
            return centroid(endOf(cloud, lineOf(cloud), 'lower', spec.endShare).points);
          });
          point = scale(add(one, other), 0.5);
          axis = normalize(sub(other, one));
          axis = normalize(sub(axis, scale(end.down, dot(axis, end.down))));
        }
        // Down the limb: along the bone above, or towards the bones below; at a right angle to the axis.
        let along = spec.alongTheBoneAbove ? end.down : sub(centroid(joined(spec.below.map((name) => `${side} ${name}`))), point);
        along = normalize(sub(along, scale(axis, dot(along, axis))));
        const axes = {};
        for (const [id, towards] of Object.entries(spec.axes)) {
          if (towards === 'outwards') {
            // A second axis of a hinge, from front to back: around it the limb goes sideways, away from the body.
            const probe = add(point, scale(along, 0.1));
            axes[id] = round(sensed(normalize(cross(axis, along)), point, probe, (p) => (p[0] - probe[0]) * outwards > 0));
            continue;
          }
          if (towards === 'toes up') {
            // A point in front of the joint rises.
            axis = sensed(axis, point, add(point, [0, 0, 0.1]), (p) => p[1] > point[1]);
          } else {
            const probe = add(point, scale(along, 0.1));
            axis = sensed(axis, point, probe, (p) => (towards === 'forwards' ? p[2] > probe[2] : p[2] < probe[2]));
          }
          axes[id] = round(axis);
        }
        const joint = { ...common, point: round(point), along: round(along), zone: spec.zone, axes, carries: idsOf(spec.carries, side), stays: [], measured: text };
        if (!spec.alongTheBoneAbove && !spec.between) {
          // How far the joint is bent as the model stands: the angle from the line of the bone above to the
          // line of the bones below, around the axis. The elbows of this model are a little bent, and the
          // typical ranges count from a straight limb.
          const lower = joined(spec.below.map((name) => `${side} ${name}`));
          let down = lineOf(lower).direction;
          if (dot(down, sub(centroid(lower), point)) < 0) down = scale(down, -1);
          const bentAtRest = {};
          for (const [id, axis] of Object.entries(axes)) {
            const flat = (v) => normalize(sub(v, scale(axis, dot(v, axis))));
            const from = flat(end.down);
            const to = flat(down);
            bentAtRest[id] = Number(((Math.atan2(dot(cross(from, to), axis), dot(from, to)) * 180) / Math.PI).toFixed(1));
          }
          joint.bentAtRest = bentAtRest;
        }
        measured.set(spec.id, joint);
        joints.push(joint);
      } else if (spec.kind === 'turn') {
        const from = need(`${side} ${spec.from}`);
        const to = need(`${side} ${spec.to}`);
        const top = centroid(endOf(from, lineOf(from), 'upper', 0.05).points);
        const bottom = centroid(endOf(to, lineOf(to), 'lower', 0.05).points);
        const along = normalize(sub(bottom, top));
        // Palm down: the thumb's side of the wrist, which lies outwards at rest, comes forwards.
        const probe = add(bottom, [outwards * 0.03, 0, 0]);
        const axis = sensed(along, top, probe, (p) => p[2] > probe[2]);
        const joint = {
          ...common,
          point: round(top),
          along: round(along),
          zone: 0,
          // The share rises from the elbow to the wrist: the forearm is wrung, not bent.
          span: Number(Math.hypot(...sub(bottom, top)).toFixed(5)),
          axes: { pronation: round(axis) },
          carries: idsOf(spec.carries, side),
          stays: idsOf(spec.stays, side),
          measured: text,
        };
        measured.set(spec.id, joint);
        joints.push(joint);
      } else if (spec.kind === 'ball') {
        const bone = need(`${side} ${spec.bone}`);
        const end = endOf(bone, lineOf(bone), 'upper', 0.12);
        // The ball faces the trunk: the part of the upper end that lies nearest the middle of the body.
        let inner = Infinity;
        let outer = -Infinity;
        for (let i = 0; i < end.points.length; i += 3) {
          inner = Math.min(inner, end.points[i] * outwards);
          outer = Math.max(outer, end.points[i] * outwards);
        }
        const facing = [];
        for (let i = 0; i < end.points.length; i += 3) {
          if (end.points[i] * outwards <= inner + (outer - inner) * 0.4) facing.push(end.points[i], end.points[i + 1], end.points[i + 2]);
        }
        const point = sphereMiddle(facing);
        const along = normalize(sub(measured.get(spec.next).point, point));
        const down = add(point, scale(along, 0.2));
        const across = normalize(sub([1, 0, 0], scale(along, along[0])));
        const frontToBack = normalize(cross(along, across));
        const joint = {
          ...common,
          point: round(point),
          along: round(along),
          zone: spec.zone,
          axes: {
            // Forwards; away from the body; the front of the limb towards the middle.
            flexion: round(sensed(across, point, down, (p) => p[2] > down[2])),
            abduction: round(sensed(frontToBack, point, down, (p) => (p[0] - down[0]) * outwards > 0)),
            'medial rotation': round(sensed(along, point, add(down, [0, 0, 0.05]), (p) => (p[0] - down[0]) * outwards < 0)),
          },
          carries: [],
          stays: idsOf(spec.stays ?? [], side),
          measured: text,
        };
        measured.set(spec.id, joint);
        joints.push(joint);
      }
    }
  }

  // The jaw: the line through the two heads of the mandible. A head is the
  // highest part of the bone's hinder third on each side.
  {
    const bone = need('mandible');
    let back = Infinity;
    let front = -Infinity;
    for (let i = 2; i < bone.length; i += 3) {
      if (bone[i] < back) back = bone[i];
      if (bone[i] > front) front = bone[i];
    }
    const head = (sign) => {
      let top = -Infinity;
      for (let i = 0; i < bone.length; i += 3) {
        if (bone[i] * sign > 0 && bone[i + 2] < back + (front - back) * 0.3 && bone[i + 1] > top) top = bone[i + 1];
      }
      const points = [];
      for (let i = 0; i < bone.length; i += 3) {
        if (bone[i] * sign > 0 && bone[i + 2] < back + (front - back) * 0.3 && bone[i + 1] > top - 0.006) points.push(bone[i], bone[i + 1], bone[i + 2]);
      }
      return centroid(points);
    };
    const left = head(1);
    const right = head(-1);
    let lowest = Infinity;
    for (let i = 1; i < bone.length; i += 3) lowest = Math.min(lowest, bone[i]);
    const point = scale(add(left, right), 0.5);
    let axis = normalize(sub(left, right));
    // Opening carries the chin down.
    const chin = [0, point[1] - 0.07, front];
    axis = sensed(axis, point, chin, (p) => p[1] < chin[1]);
    joints.push({
      id: 'jaw',
      name: 'jaw',
      side: 'both',
      chain: 'jaw',
      order: 1,
      // What runs from the skull to the jaw bends between the level of the joint and the lower edge of the jaw.
      point: round([point[0], point[1] - 0.025, point[2]]),
      pivot: round(point),
      along: [0, -1, 0],
      zone: 0.025,
      // Below the chin nothing follows the jaw: the platysma and the vessels of the face run on down the neck and stay there.
      fade: [Number((point[1] - 0.025 - lowest + 0.005).toFixed(4)), Number((point[1] - 0.025 - lowest + 0.04).toFixed(4))],
      axes: { opening: round(axis) },
      // What is fixed to the mandible turns with it whole.
      carries: parts.filter((p) => JAW.whole.test(p.name)).map((p) => p.id),
      stays: [],
      measured: 'the line through the two heads of the mandible, each the highest part of the hinder third of the bone on its side',
    });
  }

  // Limbs. Every bone stands for its limb: a long bone as a line, any other
  // as a handful of its points. A point of any part belongs to the limb of
  // the bone it lies nearest to, whatever the part's name says: BodyParts3D
  // has parts that span both hands and both feet, and the skin is one mesh.
  // Beyond its reach (REACH) a bone counts as farther away than it is.
  // A part that lies in one limb with nearly all its points is listed
  // whole; one that lies there in part is listed as mixed, and the app
  // decides for each of its points.
  const bones = [];
  for (const part of parts) {
    if (part.group !== 'bone') continue;
    const limb = LIMB_BONES.arm.test(part.name) ? 'arm' : LIMB_BONES.leg.test(part.name) ? 'leg' : null;
    const chain = limb && part.side ? `${part.side}-${limb}` : null;
    const line = lineOf(part.positions);
    const reach = reachOf(part.name);
    if (LONG_BONES.test(part.name) || line.length < 0.03) bones.push({ a: line.a, b: line.b, chain, reach });
    else for (const p of spreadPoints(part.positions, line.length > 0.12 ? 28 : 10)) bones.push({ a: p, b: p, chain, reach });
  }
  const chains = { jaw: { side: 'both', parts: [], mixed: [] } };
  for (const side of ['left', 'right']) {
    for (const limb of ['arm', 'leg']) chains[`${side}-${limb}`] = { side, parts: [], mixed: [] };
  }
  for (const part of parts) {
    if (JAW.whole.test(part.name) || JAW.bends.test(part.name)) chains.jaw.parts.push(part.id);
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
        const d = counted(distanceToLine(p, bone.a, bone.b), bone.reach);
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
    beyond: BEYOND,
    bones: bones.map((bone) => ({ a: round(bone.a, 4), b: round(bone.b, 4), chain: bone.chain, reach: bone.reach })),
  };
}
