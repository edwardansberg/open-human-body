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
// - The shoulder girdle: the collarbone turns at its inner end, on the
//   breastbone, and carries the shoulder blade and the arm. The shoulder
//   blade turns at the collarbone's outer end, around the line that stands
//   at a right angle on the blade, and carries the arm. What hangs on such
//   a joint goes with it whole; which parts those are is listed with the
//   joint, by the bones their points lie nearest to. When the collarbone
//   is raised, the blade and the arm are lifted by its outer end and are
//   not turned (`slides`).
//
// - The spine: one column of pins, one between every two vertebrae from the
//   sacrum up to the skull. A pin stands in the middle of the disc between
//   the two; the two highest have no disc and stand in the dens of the axis
//   and between the upper facets of the atlas. The trunk's sliders turn the
//   pins below the first thoracic vertebra, the neck's those above it, each
//   pin by its share of the angle. The shares are set by eye after Gray's
//   account of where the column moves freely. A vertebra goes whole with
//   the pin it stands on; everything else follows by its height.
//
// - Fingers and toes: every joint of every finger and toe is a pin of its
//   own, in the row of joints of its arm or leg. A pin stands in the head
//   of the bone above it, the last fifth of that bone, and belongs to its
//   finger alone: it turns the points that lie nearest to that finger's
//   bones. Its axis of bending lies across the hand or the foot, along the
//   line through the heads of the outer metacarpal or metatarsal bones; the
//   thumb's stands on the palm, so that the thumb bends across it. Nobody
//   moves these pins one by one: a joint that is shown, "fingers", "thumb",
//   "toes", "big toe", turns its pins together, each by a fixed part
//   (`gear`) of the slider's angle.
//
// What is not measured: how a real joint moves. A real knee's axis shifts
// as it bends, a kneecap slides, a jaw glides forward as it opens, and a
// shoulder blade glides on the ribs. Here every joint is a pin.

/**
 * The joints the Move mode has. To add one, add an entry and read
 * docs/dev/add-a-movement.md. `kind` says how it is measured; `order` is
 * its place in the limb, counted from the trunk.
 */
export const JOINT_SPECS = [
  {
    id: 'clavicle',
    label: 'collarbone',
    kind: 'girdle',
    chain: 'arm',
    order: -1,
    // They lie between the shoulder blade and the ribs, nearer to a rib with some of their points, and are fixed to the blade and the arm alone.
    carries: ['subscapularis', 'teres major', 'long head of triceps brachii'],
    // They lie on the ribs and the neck beside the girdle and are fixed to neither of its bones, or only at the collarbone's inner end, which does not move.
    stays: ['iliocostalis cervicis', 'iliocostalis lumborum', 'iliocostalis thoracis', 'longissimus thoracis', 'serratus posterior superior', 'set of levatores costarum longi', 'sternohyoid', 'sternothyroid'],
    measured:
      'the middle of the inner tenth of the clavicle, where it meets the breastbone; the axis of raising runs from front to back, the axis of drawing forwards runs upright',
  },
  {
    id: 'scapula',
    label: 'shoulder blade',
    kind: 'girdle',
    chain: 'arm',
    order: 0,
    carries: ['subscapularis', 'teres major', 'long head of triceps brachii'],
    stays: ['iliocostalis cervicis', 'iliocostalis lumborum', 'iliocostalis thoracis', 'longissimus thoracis', 'serratus posterior superior', 'set of levatores costarum longi'],
    measured:
      'the middle of the outer tenth of the clavicle, where the shoulder blade hangs on it; the axis stands at a right angle on the blade: across its two widest directions',
  },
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
    // Bending carries the shin backwards. Turning carries the front of the shin, and the toes with it, towards the
    // middle of the body; the table lets the knee turn only as far as it is bent.
    axes: { flexion: 'backwards', 'medial rotation': 'front inwards' },
    // The kneecap is tied to the shin by its ligament and goes with it.
    carries: ['patella'],
    throughTheSides: true,
    measured:
      'the middle of the lowest 7 % of the femur, and the line through the outermost tenth of that end on either side: through its two condyles; the axis of turning runs down the shin, from that middle to the middle of the lower ends of tibia and fibula',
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

/**
 * The spine. `vertebrae` from below upwards: each stands on the pin under
 * it, and the skull on the last pin. A joint turns the pins from `first` on,
 * as many as its lists are long; the numbers are each pin's weight in the
 * movement and are scaled to add up to one. They are set by eye after Gray
 * 1918, pp. 291-292: bending forwards is freest in the loins, whose pins
 * all get the same weight; bending sideways is freest in the neck and the
 * loins; turning is free in the chest, slight in the neck and next to none
 * in the loins; the head turns on the axis and nods on the atlas.
 */
export const SPINE = {
  vertebrae: [
    'sacrum',
    ...['fifth', 'fourth', 'third', 'second', 'first'].map((n) => `${n} lumbar vertebra`),
    ...['twelfth', 'eleventh', 'tenth', 'ninth', 'eighth', 'seventh', 'sixth', 'fifth', 'fourth', 'third', 'second', 'first'].map((n) => `${n} thoracic vertebra`),
    ...['seventh', 'sixth', 'fifth', 'fourth', 'third'].map((n) => `${n} cervical vertebra`),
    'axis',
    'atlas',
  ],
  joints: [
    {
      id: 'trunk',
      order: -3,
      first: 0,
      // The pin at which the joint is shown and around which its axes are drawn: between the second and third lumbar
      // vertebrae. The trunk has no handle; it is moved by its sliders.
      handle: 3,
      // Five pins of the loins, the pin between loins and chest, eleven of the chest.
      weights: {
        flexion: [12, 12, 12, 12, 12, 8, ...Array(11).fill(3)],
        'lateral flexion': [9, 9, 9, 9, 9, 7, ...Array(11).fill(4.4)],
        rotation: [2, 2, 2, 2, 2, 4, ...Array(11).fill(7.8)],
      },
      measured:
        'seventeen pins, from the disc under the fifth lumbar vertebra to the disc under the first thoracic, each in the middle of its disc; the axes run across the body, from front to back and upright; how much of a movement each pin takes is set by eye',
    },
    {
      id: 'neck',
      order: -2,
      first: 17,
      // Between the fourth and fifth cervical vertebrae.
      handle: 20,
      // The pin under the seventh cervical vertebra, five between the cervical vertebrae, the pin in the dens of the axis, the pin under the skull.
      weights: {
        flexion: [10, 12, 12, 12, 12, 12, 10, 20],
        'lateral flexion': [14, 16, 16, 16, 16, 16, 0, 6],
        rotation: [6, 8.4, 8.4, 8.4, 8.4, 8.4, 50, 2],
      },
      measured:
        'eight pins: six in the middles of the discs from the one under the seventh cervical vertebra to the one under the axis, one in the dens of the axis, around which the atlas turns with the skull, and one between the upper facets of the atlas, on which the skull nods; how much of a movement each pin takes is set by eye',
    },
  ],
  // Bone and cartilage that bend with the column by their height, a few degrees: they join one vertebra to another or to the breastbone.
  bends: /rib$|^body of sternum$|^manubrium$|^xiphoid process$|costal cartilage|^intervertebral dis[ck]/,
};

/**
 * Fingers and toes. A group is one joint in the panel; it turns the pins of
 * its `rays`, the fingers or toes it stands for. `bones` of a ray from the
 * hand or foot outwards, with "*" where the side stands in the name: the
 * first bone stays, and there is a pin between every two. `pins` names the
 * pins of a ray in the same order, with the stretch on both sides over which
 * the flesh bends, set by eye. `order` is the place of the first pin in the
 * limb; the next ones follow. `band` is the stretch over which skin and
 * flesh pass from one finger or toe to its neighbour, set by eye: narrow
 * where they lie side by side, wide around the thumb, which stands apart.
 *
 * The frame: `across` runs from the head of the first bone named to the head
 * of the second, `heel` is a bone at the root of the hand or foot, and the
 * side that `faces` says is the palm or the sole.
 *
 * Bending. With `ends` every joint of a ray has the angle, counted from a
 * straight finger, at which its bending ends; the gears are then worked out
 * from how far each joint stands bent in this model, so that at the one end
 * of the slider every joint is straight and at the other every joint is at
 * its end. Without it `gear` gives, for each pin of a ray, the part of the
 * slider's angle it takes backwards and forwards, set by eye, and the rest
 * position counts as nought.
 *
 * Spreading turns the first pin of a ray alone, away from the line of the
 * ray named in `line`, by `spread` times the slider's angle; the thumb,
 * which has no neighbour on one side, is lifted off the palm instead.
 */
export const DIGITS = [
  {
    id: 'fingers',
    chain: 'arm',
    order: 5,
    band: 0.008,
    across: ['* fifth metacarpal bone', '* second metacarpal bone'],
    heel: '* capitate',
    faces: 'forwards',
    pins: [
      { name: 'knuckle', zone: 0.008 },
      { name: 'middle joint', zone: 0.006 },
      { name: 'end joint', zone: 0.005 },
    ],
    rays: [
      { id: 'index-finger', bones: ['* second metacarpal bone', 'proximal phalanx of * index finger', 'middle phalanx of * index finger', 'distal phalanx of * index finger'], spread: 1 },
      { id: 'middle-finger', bones: ['* third metacarpal bone', 'proximal phalanx of * middle finger', 'middle phalanx of * middle finger', 'distal phalanx of * middle finger'], spread: 0 },
      { id: 'ring-finger', bones: ['* fourth metacarpal bone', 'proximal phalanx of * ring finger', 'middle phalanx of * ring finger', 'distal phalanx of * ring finger'], spread: 0.75 },
      { id: 'little-finger', bones: ['* fifth metacarpal bone', 'proximal phalanx of * little finger', 'middle phalanx of * little finger', 'distal phalanx of * little finger'], spread: 1.5 },
    ],
    line: 'middle-finger',
    // 38 CFR 4.71a, the note on the digits of the hand: knuckle, middle joint, end joint.
    ends: [90, 100, 70],
    // Four fingers spread four ways: no place on the screen that a pointer could pull.
    bySlider: ['abduction'],
    measured:
      'twelve pins, three in each of the four fingers: each in the head of the bone above it, the last fifth of that bone; the axes of bending lie across the palm, along the line through the heads of the fifth and the second metacarpal bone, the axes of spreading stand on the palm; shown at the knuckle of the middle finger',
  },
  {
    id: 'thumb',
    chain: 'arm',
    order: 5,
    band: 0.02,
    across: ['* fifth metacarpal bone', '* second metacarpal bone'],
    heel: '* capitate',
    faces: 'forwards',
    pins: [
      { name: 'joint at the wrist', zone: 0.01, between: true },
      { name: 'knuckle', zone: 0.007 },
      { name: 'end joint', zone: 0.006 },
    ],
    rays: [{ id: 'thumb', bones: ['* trapezium', '* first metacarpal bone', 'proximal phalanx of * thumb', 'distal phalanx of * thumb'], spread: 1 }],
    acrossThePalm: true,
    // Backwards and forwards, for each pin: set by eye.
    gear: [
      [1, 0.4],
      [0.5, 1],
      [0.5, 1.4],
    ],
    measured:
      'three pins: one between the trapezium and the first metacarpal bone, one in the head of that bone and one in the head of the first phalanx; the axes of bending stand on the palm, so that the thumb bends across it, the axis of lifting lies in the palm; shown at the joint at the wrist',
  },
  {
    id: 'toes',
    chain: 'leg',
    order: 5,
    band: 0.008,
    across: ['* fifth metatarsal bone', '* first metatarsal bone'],
    heel: '* calcaneus',
    faces: 'down',
    pins: [
      { name: 'joint at the ball of the foot', zone: 0.006 },
      { name: 'middle joint', zone: 0.004 },
      { name: 'end joint', zone: 0.003 },
    ],
    rays: [
      { id: 'second-toe', bones: ['* second metatarsal bone', 'proximal phalanx of * second toe', 'middle phalanx of * second toe', 'distal phalanx of * second toe'], spread: 0 },
      { id: 'third-toe', bones: ['* third metatarsal bone', 'proximal phalanx of * third toe', 'middle phalanx of * third toe', 'distal phalanx of * third toe'], spread: 0.5 },
      { id: 'fourth-toe', bones: ['* fourth metatarsal bone', 'proximal phalanx of * fourth toe', 'middle phalanx of * fourth toe', 'distal phalanx of * fourth toe'], spread: 0.75 },
      { id: 'little-toe', bones: ['* fifth metatarsal bone', 'proximal phalanx of * little toe', 'middle phalanx of * little toe', 'distal phalanx of * little toe'], spread: 1 },
    ],
    line: 'second-toe',
    gear: [
      [1, 1],
      [0, 0.9],
      [0, 0.5],
    ],
    bySlider: ['abduction'],
    measured:
      'twelve pins, three in each of the four small toes: each in the head of the bone above it, the last fifth of that bone; the axes of bending lie across the foot, along the line through the heads of the fifth and the first metatarsal bone, the axes of spreading stand on the sole; shown at the second toe',
  },
  {
    id: 'big-toe',
    label: 'big toe',
    chain: 'leg',
    order: 5,
    band: 0.008,
    across: ['* fifth metatarsal bone', '* first metatarsal bone'],
    heel: '* calcaneus',
    faces: 'down',
    pins: [
      { name: 'joint at the ball of the foot', zone: 0.008 },
      { name: 'end joint', zone: 0.005 },
    ],
    rays: [{ id: 'big-toe', bones: ['* first metatarsal bone', 'proximal phalanx of * big toe', 'distal phalanx of * big toe'], spread: 1 }],
    // Away from the second toe.
    line: 'second-toe',
    lineBone: '* second metatarsal bone',
    gear: [
      [1, 1],
      [0, 0.9],
    ],
    measured:
      'two pins: one in the head of the first metatarsal bone, the last fifth of that bone, and one in the head of the first phalanx; the axes of bending lie across the foot, the axis of the sideways movement stands on the sole',
  },
];

/** A part with at least this share of its points in a limb is in it whole. */
const WHOLE_SHARE = 0.97;

/** Bones of each limb, by a word of their name. Everything else is trunk or head. */
const LIMB_BONES = {
  arm: /humerus|radius|ulna|scaphoid|lunate|triquetr|pisiform|trapezium|trapezoid|capitate|hamate|metacarpal|(phalanx|sesamoid).*(finger|thumb|hand)/,
  leg: /femur|patella|tibia|fibula|talus|calcaneus|navicular|cuboid|cuneiform|metatarsal|(phalanx|sesamoid).*(toe|foot)/,
};
/**
 * The bones of the shoulder girdle. They hang between trunk and arm: the
 * joint of the collarbone carries both and the arm, the joint of the
 * shoulder blade carries the blade and the arm. The number is the bone's
 * level; a joint carries the bones of its limb from its own level on. The
 * arm's own bones have level 1.
 */
const GIRDLE_BONES = { clavicle: -1, scapula: 0 };
const girdleLevel = (part) => (part.side ? GIRDLE_BONES[part.name.slice(part.side.length + 1)] : undefined);
/** Long bones stand as a line; every other bone as some of its own points. */
const LONG_BONES = /humerus|radius|ulna|metacarpal|phalanx|femur|tibia|fibula|metatarsal|clavicle/;
/**
 * How many points stand for a bone that is no line. The shoulder blade is a
 * thin plate that lies on the ribs, and what lies on it is told from what
 * lies on the ribs under it: both need to be followed closely. A rib is
 * bent, so a line between its ends would run through the chest.
 */
const pointsFor = (name, length) => (/scapula/.test(name) ? 120 : /rib$/.test(name) ? 40 : length > 0.12 ? 28 : 10);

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
 * with it whole, what runs from the skull to the mandible bends. The
 * muscles under the tongue are tied at both ends: they run from the
 * mandible, which turns, to the hyoid bone, the tongue or the skull, which
 * stay. Such a muscle is given the places where it touches the one and the
 * others, and each of its points turns by how near it lies to which
 * (`tied` in src/model/movement.ts).
 */
const JAW = {
  whole: /^mandible$|^(left|right) lower .*(incisor|canine|premolar|molar)|gingiva of lower jaw|inferior alveolar|\bmental (nerve|artery|vein|branch)|\bmentalis|depressor labii inferioris|sublingual|nerve to mylohyoid/,
  bends: /masseter|temporalis|pterygoid muscle|pterygoid$|platysma|buccinator|depressor anguli oris|orbicularis oris|sphenomandibular|stylomandibular|temporomandibular|lingual nerve|buccal nerve|facial artery|facial vein/,
  tied: /genioglossus|geniohyoid|mylohyoid|\bdigastric/,
  /** What each tied muscle holds on to that does not go with the jaw: the first entry that fits its name counts. */
  holds: [
    [/genioglossus/, /^hyoid bone$|^tongue$/],
    [/\bdigastric/, /^hyoid bone$|temporal bone$/],
    [/./, /^hyoid bone$/],
  ],
  /** A point of a muscle touches a part if it lies within this many metres of it; set by eye. */
  touch: 0.006,
  /** A place that stays lies at least this far from the mandible, so that no point is asked to turn and to stay at once; set by eye. */
  apart: 0.012,
  /** How many places stand for each end of a muscle. */
  places: 24,
};

/** The points of `points` that lie within `near` metres of a point of `target`. */
function touching(points, target, near) {
  // The target thinned out to a few thousand points, in boxes of the size of `near` so that few are asked.
  const step = Math.max(1, Math.floor(target.length / 3 / 6000)) * 3;
  const boxes = new Map();
  const key = (x, y, z) => `${Math.floor(x / near)} ${Math.floor(y / near)} ${Math.floor(z / near)}`;
  for (let i = 0; i < target.length; i += step) {
    const k = key(target[i], target[i + 1], target[i + 2]);
    if (!boxes.has(k)) boxes.set(k, []);
    boxes.get(k).push(i);
  }
  const out = [];
  for (let i = 0; i < points.length; i += 3) {
    const [x, y, z] = [points[i], points[i + 1], points[i + 2]];
    let found = false;
    for (let dx = -1; dx <= 1 && !found; dx++) {
      for (let dy = -1; dy <= 1 && !found; dy++) {
        for (let dz = -1; dz <= 1 && !found; dz++) {
          for (const j of boxes.get(key(x + dx * near, y + dy * near, z + dz * near)) ?? []) {
            if (Math.hypot(x - target[j], y - target[j + 1], z - target[j + 2]) <= near) {
              found = true;
              break;
            }
          }
        }
      }
    }
    if (found) out.push(x, y, z);
  }
  return out;
}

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

/**
 * The end of a bone that looks towards a place: the points within a share
 * of the bone's reach along the line from its middle to that place. It asks
 * for no longest direction, which a toe's bone, broader than long, has not.
 */
function endTowards(points, target, share) {
  const middle = centroid(points);
  const direction = normalize(sub(target, middle));
  let low = Infinity;
  let high = -Infinity;
  for (let i = 0; i < points.length; i += 3) {
    const t = dot([points[i] - middle[0], points[i + 1] - middle[1], points[i + 2] - middle[2]], direction);
    if (t < low) low = t;
    if (t > high) high = t;
  }
  const out = [];
  for (let i = 0; i < points.length; i += 3) {
    const t = dot([points[i] - middle[0], points[i + 1] - middle[1], points[i + 2] - middle[2]], direction);
    if (t >= high - (high - low) * share) out.push(points[i], points[i + 1], points[i + 2]);
  }
  return out;
}

/** The middles of the two ends of a long bone: of the points within a share of its length from each end. */
function tipsOf(points, line, share) {
  const ends = [[], []];
  for (let i = 0; i < points.length; i += 3) {
    const t = dot([points[i] - line.a[0], points[i + 1] - line.a[1], points[i + 2] - line.a[2]], line.direction);
    if (t <= line.length * share) ends[0].push(points[i], points[i + 1], points[i + 2]);
    if (t >= line.length * (1 - share)) ends[1].push(points[i], points[i + 1], points[i + 2]);
  }
  return ends.map(centroid);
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
 * The sole's turn inwards and outwards. Gray 1918 has it made mainly in the
 * transverse tarsal joint, in front of the talus and the heel bone (pp. 352,
 * 355); textbooks of today have it made mainly under the talus, with the
 * joints in front of it. This drawing has one pin for it: the whole foot
 * but the talus turns around the line from the back of the heel bone to the
 * head of the talus, and the talus stays with the leg. What belongs to the
 * foot is told by the nearest bone, as for a finger: `block` names the bones
 * that turn, and a point between them and the bones of the leg is shared over
 * `band` metres, set by eye. The joint's plane lies above the ankle, so that
 * everything below it is asked; the turn has a slider and no handle, and a
 * grabbed foot moves the ankle as before.
 */
export const SOLE = {
  id: 'sole',
  chain: 'leg',
  order: 4,
  band: 0.012,
  block: /calcaneus|navicular|cuboid|cuneiform|metatarsal|(phalanx|sesamoid).*(toe|foot)/,
  measured:
    'the line from the back of the heel bone, the middle of its hindmost seventh along the foot, to the head of the talus, the middle of its fifth towards the navicular bone; the foot turns around it under the talus, which stays with the leg',
};

function soleOf(side, need, sensed, ankle) {
  const outwards = side === 'left' ? 1 : -1;
  const talus = need(`${side} talus`);
  const calcaneus = need(`${side} calcaneus`);
  const navicular = need(`navicular bone of ${side} foot`);
  // The foot's own line, flat on the ground: this model's feet point outwards, so the back of the heel is not the hindmost of the body.
  const forefoot = centroid(need(`${side} second metatarsal bone`));
  const heel = centroid(calcaneus);
  const lengthways = normalize([forefoot[0] - heel[0], 0, forefoot[2] - heel[2]]);
  const back = centroid(endTowards(calcaneus, sub(heel, lengthways), 1 / 7));
  const head = centroid(endTowards(talus, centroid(navicular), 0.2));
  let axis = normalize(sub(head, back));
  // The pin on that line: where it passes nearest to the middle between the two bones.
  const middle = scale(add(centroid(talus), centroid(calcaneus)), 0.5);
  const pivot = add(back, scale(axis, dot(sub(middle, back), axis)));
  // Turning inwards raises the inner border of the foot.
  const probe = add(pivot, [-outwards * 0.04, 0, 0.03]);
  axis = sensed(axis, pivot, probe, (p) => p[1] > probe[1]);
  return {
    id: `${side}-${SOLE.id}`,
    name: `${side} ${SOLE.id}`,
    side,
    chain: `${side}-${SOLE.chain}`,
    order: SOLE.order,
    // The plane from which a point is asked lies two centimetres above the ankle's; the pin is the pivot.
    point: round(sub(ankle.point, scale(ankle.along, 0.02))),
    along: ankle.along,
    zone: 0.02,
    pivot: round(pivot),
    axes: { inversion: round(axis) },
    carries: [],
    stays: [],
    block: SOLE.id,
    band: SOLE.band,
    bySlider: ['inversion'],
    measured: SOLE.measured,
  };
}

/** The finger or toe that a bone belongs to, by the lists of DIGITS; undefined for every other bone. */
function rayOf(part) {
  if (!part.side) return undefined;
  for (const group of DIGITS) {
    for (const ray of group.rays) if (ray.bones.some((pattern) => pattern.replace('*', part.side) === part.name)) return ray.id;
  }
  return undefined;
}

/**
 * Measures the pins of one group of fingers or toes on one side, and the
 * joint that is shown for them. Returns the pins, then that joint.
 */
function digitsOf(group, side, need, sensed) {
  const cloud = (pattern) => need(pattern.replace('*', side));
  const heel = centroid(cloud(group.heel));
  const headOf = (pattern) => centroid(endTowards(cloud(pattern), add(centroid(cloud(pattern)), sub(centroid(cloud(pattern)), heel)), 0.2));
  // The frame of the hand or the foot: across it, and the side that is the palm or the sole.
  const [fromHead, toHead] = group.across.map(headOf);
  const across = normalize(sub(toHead, fromHead));
  const lengthways = normalize(sub(scale(add(fromHead, toHead), 0.5), heel));
  let normal = normalize(cross(across, lengthways));
  if (group.faces === 'forwards' ? normal[2] < 0 : normal[1] > 0) normal = scale(normal, -1);
  const groupId = `${side}-${group.id}`;
  const label = group.label ?? group.id;
  const degrees = (radians) => (radians * 180) / Math.PI;
  const rays = group.rays.map((ray) => {
    const clouds = ray.bones.map(cloud);
    const middles = clouds.map(centroid);
    const pins = [];
    for (let i = 0; i + 1 < clouds.length; i++) {
      const spec = group.pins[i];
      let point = centroid(endTowards(clouds[i], middles[i + 1], 0.2));
      // The thumb's first joint has no head to turn in: it lies between the two bones.
      if (spec.between) point = scale(add(point, centroid(endTowards(clouds[i + 1], middles[i], 0.2))), 0.5);
      const along = normalize(sub(middles[i + 1], point));
      const probe = add(point, scale(along, 0.03));
      const flat = (v) => normalize(sub(v, scale(along, dot(v, along))));
      // Bending carries the tip towards the palm or the sole; the thumb's tip across the palm, towards the little finger.
      const flexion = group.acrossThePalm
        ? sensed(flat(normal), point, probe, (p) => dot(sub(p, probe), across) < 0)
        : sensed(flat(across), point, probe, (p) => dot(sub(p, probe), normal) > 0);
      const axes = { flexion: round(flexion) };
      pins.push({ spec, point, along, axes, flexion, probe });
    }
    return { ray, pins, clouds, middles };
  });
  // Spreading: away from the line of one finger or toe. The thumb is lifted off the palm.
  const lineRay = rays.find((r) => r.ray.id === group.line);
  const linePoint = group.lineBone ? headOf(group.lineBone) : lineRay?.pins[0].point;
  for (const { pins } of rays) {
    const first = pins[0];
    const side1 = linePoint ? Math.sign(dot(sub(first.point, linePoint), across)) || 1 : 1;
    const axis = normalize(cross(first.flexion, first.along));
    first.axes.abduction = round(
      group.acrossThePalm ? sensed(axis, first.point, first.probe, (p) => dot(sub(p, first.probe), normal) > 0) : sensed(axis, first.point, first.probe, (p) => dot(sub(p, first.probe), across) * side1 > 0),
    );
  }
  // How far each joint stands bent: from the line of the bone above to the line of the bone below, around the pin's axis.
  for (const { pins, middles } of rays) {
    pins.forEach((pin, i) => {
      if (pin.spec.between) return (pin.bent = 0);
      const around = (v) => normalize(sub(v, scale(pin.flexion, dot(v, pin.flexion))));
      const from = around(sub(pin.point, middles[i]));
      const to = around(pin.along);
      pin.bent = degrees(Math.atan2(dot(cross(from, to), pin.flexion), dot(from, to)));
    });
  }
  const shown = (lineRay && !group.lineBone ? lineRay : rays[0]).pins[0];
  // The joint that is shown counts from the mean of its first pins; under three degrees the app takes the limb as straight.
  const mean = Math.round(rays.reduce((sum, r) => sum + r.pins[0].bent, 0) / rays.length);
  const bentGroup = group.ends && Math.abs(mean) >= 3 ? mean : 0;
  const out = [];
  for (const { ray, pins } of rays) {
    pins.forEach((pin, i) => {
      const gear = {};
      if (group.ends) gear.flexion = [bentGroup > 0 ? pin.bent / bentGroup : 0, (group.ends[i] - pin.bent) / (group.ends[0] - bentGroup)];
      else gear.flexion = group.gear[i];
      if (i === 0) gear.abduction = [ray.spread, ray.spread];
      for (const axis of Object.keys(gear)) gear[axis] = gear[axis].map((g) => Number(g.toFixed(4)));
      out.push({
        id: `${side}-${ray.id}-${i + 1}`,
        name: `${side} ${ray.id.replace('-', ' ')}, ${pin.spec.name}`,
        side,
        chain: `${side}-${group.chain}`,
        order: group.order + i,
        point: round(pin.point),
        along: round(pin.along),
        zone: pin.spec.zone,
        axes: pin.axes,
        carries: [],
        stays: [],
        ray: ray.id,
        band: group.band,
        of: groupId,
        gear,
        bentAtRest: { flexion: Number(pin.bent.toFixed(1)) },
        measured: pin.spec.between
          ? `the middle between the facing ends of the ${side} ${ray.bones[i].replace('* ', '')} and the bone below it`
          : `the middle of the last fifth of the bone above it, the ${ray.bones[i].replace('*', side)}, towards the bone below`,
      });
    });
  }
  out.push({
    id: groupId,
    name: `${side} ${label}`,
    side,
    chain: `${side}-${group.chain}`,
    order: group.order,
    point: round(shown.point),
    along: round(shown.along),
    zone: shown.spec.zone,
    axes: { ...shown.axes },
    carries: [],
    stays: [],
    leads: out.map((pin) => pin.id),
    ...(group.bySlider ? { bySlider: group.bySlider } : {}),
    ...(group.ends ? { bentAtRest: { flexion: mean }, ends: group.ends } : {}),
    measured: group.measured,
  });
  return out;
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
    // Hinges and the forearm first: a ball joint looks down to the next joint, and the shoulder blade to the shoulder.
    const late = ['ball', 'girdle'];
    for (const spec of [...JOINT_SPECS.filter((s) => !late.includes(s.kind)), ...late.flatMap((kind) => JOINT_SPECS.filter((s) => s.kind === kind))]) {
      const common = { id: `${side}-${spec.id}`, name: `${side} ${spec.label ?? spec.id}`, side, chain: `${side}-${spec.chain}`, order: spec.order };
      const text = spec.measured.replace(/the (humerus|femur|radius|ulna|tibia|clavicle)/g, `the ${side} $1`);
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
          if (towards === 'front inwards') {
            // A further axis of a hinge, down the limb below it: around it that limb turns around its own length, and
            // its front goes towards the middle of the body. It runs from the joint's point to the middle of the lower
            // ends of the bones below, so that neither end of them leaves its place.
            const lower = joined(spec.below.map((name) => `${side} ${name}`));
            const down = normalize(sub(centroid(endOf(lower, lineOf(lower), 'lower', spec.endShare).points), point));
            const probe = add(add(point, scale(down, 0.1)), [0, 0, 0.05]);
            axes[id] = round(sensed(down, point, probe, (p) => (p[0] - probe[0]) * outwards < 0));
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
            // A limb is not bent around its own length: the turn has no such angle.
            if (spec.axes[id] === 'front inwards') continue;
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
      } else if (spec.kind === 'girdle') {
        const collar = need(`${side} clavicle`);
        const [one, other] = tipsOf(collar, lineOf(collar), 0.1);
        const [inner, outer] = one[0] * outwards < other[0] * outwards ? [one, other] : [other, one];
        let point;
        let along;
        let axes;
        let slides;
        if (spec.id === 'clavicle') {
          point = inner;
          along = normalize(sub(outer, inner));
          axes = {
            // The outer end, and the shoulder with it, goes up; and forwards.
            elevation: round(sensed([0, 0, 1], inner, outer, (p) => p[1] > outer[1])),
            protraction: round(sensed([0, 1, 0], inner, outer, (p) => p[2] > outer[2])),
          };
          // Raised, the collarbone lifts the shoulder blade and the arm by its outer end and does not tip them over:
          // the blade slides up on the ribs. Drawn forwards, it swings them around the chest, as the blade slides there.
          slides = { end: round(outer), axes: ['elevation'] };
        } else {
          const blade = need(`${side} scapula`);
          const middle = centroid(blade);
          const first = widestDirection(blade, middle);
          const second = widestDirection(blade, middle, first);
          let lowest = [0, Infinity, 0];
          for (let i = 0; i < blade.length; i += 3) if (blade[i + 1] < lowest[1]) lowest = [blade[i], blade[i + 1], blade[i + 2]];
          point = outer;
          along = normalize(sub(measured.get('shoulder').point, outer));
          // Upwards: the lower angle of the blade swings away from the spine, and the socket of the shoulder looks up.
          axes = { 'upward rotation': round(sensed(normalize(cross(first, second)), outer, lowest, (p) => (p[0] - lowest[0]) * outwards > 0)) };
        }
        const joint = { ...common, point: round(point), along: round(along), zone: 0, from: spec.order, ...(slides ? { slides } : {}), axes, carries: [], stays: [], whole: [], partly: [], measured: text };
        measured.set(spec.id, joint);
        joints.push(joint);
      }
    }
    joints.push(soleOf(side, need, sensed, measured.get('ankle')));
    for (const group of DIGITS) joints.push(...digitsOf(group, side, need, sensed));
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
      // The muscles under the tongue: where each touches the mandible, and where it touches what stays.
      ties: parts
        .filter((p) => p.group === 'muscle' && JAW.tied.test(p.name))
        .map((p) => {
          const names = JAW.holds.find(([muscle]) => muscle.test(p.name))[1];
          const holds = parts.filter((other) => names.test(other.name));
          // The muscle's points that lie clear of the mandible: only they can be places that stay.
          const close = new Set();
          const beside = touching(p.positions, bone, JAW.apart);
          for (let i = 0; i < beside.length; i += 3) close.add(`${beside[i]} ${beside[i + 1]} ${beside[i + 2]}`);
          const clear = [];
          for (let i = 0; i < p.positions.length; i += 3) {
            if (!close.has(`${p.positions[i]} ${p.positions[i + 1]} ${p.positions[i + 2]}`)) clear.push(p.positions[i], p.positions[i + 1], p.positions[i + 2]);
          }
          const ends = (points, targets) => {
            // A muscle that ends a little short of the bone in the model is asked with a longer reach.
            for (const near of [JAW.touch, JAW.touch * 2, JAW.touch * 4]) {
              const found = targets.flatMap((target) => touching(points, target, near));
              if (found.length >= 9) return spreadPoints(found, JAW.places).map((point) => round(point, 4));
            }
            throw new Error(`the muscle "${p.name}" is tied to the jaw and touches nothing at one of its ends`);
          };
          return { part: p.id, turns: ends(p.positions, [bone]), stays: ends(clear, holds.map((other) => other.positions)) };
        }),
      measured: 'the line through the two heads of the mandible, each the highest part of the hinder third of the bone on its side',
    });
  }

  // The spine: a pin between every two vertebrae, and the two joints that turn them.
  const column = { pins: [], levels: {}, bends: parts.filter((p) => (p.group === 'bone' || p.group === 'cartilage') && SPINE.bends.test(p.name)).map((p) => p.id) };
  {
    const heights = (points) => {
      let low = Infinity;
      let high = -Infinity;
      for (let i = 1; i < points.length; i += 3) {
        if (points[i] < low) low = points[i];
        if (points[i] > high) high = points[i];
      }
      return { low, high };
    };
    const above = (points, y) => {
      const out = [];
      for (let i = 0; i < points.length; i += 3) if (points[i + 1] > y) out.push(points[i], points[i + 1], points[i + 2]);
      return out;
    };
    const discs = parts.filter((p) => /^intervertebral dis[ck]/.test(p.name)).map((p) => centroid(p.positions)).sort((a, b) => a[1] - b[1]);
    if (discs.length !== SPINE.vertebrae.length - 2) throw new Error(`the spine needs ${SPINE.vertebrae.length - 2} discs between its vertebrae, and the model has ${discs.length}`);
    const atlas = need('atlas');
    const axis = need('axis');
    // The dens: what of the axis stands inside the ring of the atlas.
    const dens = centroid(above(axis, heights(atlas).low));
    // The skull nods on the upper facets of the atlas: the highest quarter of the bone.
    const facets = centroid(above(atlas, heights(atlas).high - (heights(atlas).high - heights(atlas).low) / 4));
    const points = [...discs, dens, facets];
    points.forEach((point, i) => {
      const under = SPINE.vertebrae[i + 1] ?? 'skull';
      const below = centroid(need(SPINE.vertebrae[i]))[1];
      if (i < discs.length && !(below < point[1] && point[1] < centroid(need(under))[1])) throw new Error(`the disc under the ${under} does not lie between it and the ${SPINE.vertebrae[i]}`);
      // A hard part bends across the stretch between a pin and the middle of the way to the next.
      const gaps = [points[i - 1], points[i + 1]].filter(Boolean).map((other) => Math.abs(other[1] - point[1]) / 2);
      column.pins.push({ point: round(point), zone: Number(Math.max(0.002, Math.min(...gaps)).toFixed(4)), under });
    });
    SPINE.vertebrae.forEach((name, level) => {
      column.levels[byName.get(name).id] = level;
    });
    // The hip bones reach up beside the lowest pins and must stay: a bone goes whole, by the height of its middle.
    for (const side of ['left', 'right']) {
      if (centroid(need(`${side} hip bone`))[1] > column.pins[0].point[1] - column.pins[0].zone) throw new Error(`the middle of the ${side} hip bone lies in the stretch of the lowest pin of the spine: it would bend with the loins`);
    }
    // Forwards is where the breastbone lies, seen from the spine.
    const forwards = Math.sign(centroid(need('body of sternum'))[2] - centroid(need('sixth thoracic vertebra'))[2]);
    for (const spec of SPINE.joints) {
      const count = spec.weights.flexion.length;
      const point = column.pins[spec.handle].point;
      const up = add(point, [0, 0.1, 0]);
      const front = add(point, [0, 0, 0.1 * forwards]);
      const shares = {};
      for (const [axis, weights] of Object.entries(spec.weights)) {
        if (weights.length !== count) throw new Error(`the ${spec.id} has ${count} pins, and its "${axis}" names ${weights.length}`);
        const sum = weights.reduce((a, b) => a + b, 0);
        shares[axis] = weights.map((w) => Number((w / sum).toFixed(4)));
      }
      joints.push({
        id: spec.id,
        name: spec.id,
        side: 'both',
        chain: 'spine',
        order: spec.order,
        point,
        along: [0, 1, 0],
        zone: 0,
        axes: {
          // Bending carries what lies above forwards; bending sideways and turning go to the left.
          flexion: sensed([1, 0, 0], point, up, (p) => (p[2] - up[2]) * forwards > 0),
          'lateral flexion': sensed([0, 0, 1], point, up, (p) => p[0] > up[0]),
          rotation: sensed([0, 1, 0], point, front, (p) => p[0] > front[0]),
        },
        carries: [],
        stays: [],
        pins: { first: spec.first, shares },
        measured: spec.measured,
      });
    }
    const last = SPINE.joints.at(-1);
    if (last.first + last.weights.flexion.length !== column.pins.length) throw new Error('the joints of the spine do not turn every pin');
  }
  // The bones of the head: the skull above the axis, and the lower jaw. What lies nearest to them goes with the head.
  const axisLow = (() => {
    const points = need('axis');
    let low = Infinity;
    for (let i = 1; i < points.length; i += 3) low = Math.min(low, points[i]);
    return low;
  })();
  const ofHead = (part) => {
    if (part.group !== 'bone' || /vertebra|^atlas$|^axis$|hyoid/.test(part.name)) return false;
    if (part.name === 'mandible') return true;
    for (let i = 1; i < part.positions.length; i += 3) if (part.positions[i] < axisLow) return false;
    return true;
  };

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
    // A bone of the shoulder girdle stands for the arm at its own level: it counts for the two joints of the girdle only.
    const after = girdleLevel(part);
    const chain = limb && part.side ? `${part.side}-${limb}` : after !== undefined ? `${part.side}-arm` : ofHead(part) ? 'head' : null;
    const line = lineOf(part.positions);
    const reach = reachOf(part.name);
    const ray = rayOf(part);
    // The bones of the foot that turn with the sole: all but the talus.
    const block = limb === 'leg' && part.side && SOLE.block.test(part.name) ? SOLE.id : undefined;
    if (LONG_BONES.test(part.name) || line.length < 0.03) bones.push({ a: line.a, b: line.b, chain, reach, after, ray, block });
    else for (const p of spreadPoints(part.positions, pointsFor(part.name, line.length))) bones.push({ a: p, b: p, chain, reach, after, ray, block });
  }
  const girdle = joints.filter((joint) => joint.from !== undefined);
  // What a joint of the girdle is told to carry or to leave, by name: "long head of triceps brachii" is the part "long head of left triceps brachii".
  const told = new Map(
    girdle.map((joint) => {
      const spec = JOINT_SPECS.find((s) => `${joint.side}-${s.id}` === joint.id);
      const ids = (names) => new Set(parts.filter((p) => p.side === joint.side && names.includes(p.name.replace(/\b(left|right) /, ''))).map((p) => p.id));
      return [joint, { carries: ids(spec.carries ?? []), stays: ids(spec.stays ?? []) }];
    }),
  );
  // The head is no limb of its own joint: the neck carries it, and the list says what goes with it.
  const chains = { jaw: { side: 'both', parts: [], mixed: [] }, head: { side: 'both', parts: [], mixed: [] } };
  for (const side of ['left', 'right']) {
    for (const limb of ['arm', 'leg']) chains[`${side}-${limb}`] = { side, parts: [], mixed: [] };
  }
  for (const part of parts) {
    if (JAW.whole.test(part.name) || JAW.bends.test(part.name) || (part.group === 'muscle' && JAW.tied.test(part.name))) chains.jaw.parts.push(part.id);
    // A bone is in a limb or not, by what it is: it does not bend.
    if (part.group === 'bone') {
      const limb = LIMB_BONES.arm.test(part.name) ? 'arm' : LIMB_BONES.leg.test(part.name) ? 'leg' : null;
      if (limb && part.side) chains[`${part.side}-${limb}`].parts.push(part.id);
      if (ofHead(part)) chains.head.parts.push(part.id);
      const level = limb === 'arm' ? 1 : girdleLevel(part);
      for (const joint of girdle) if (level !== undefined && joint.side === part.side && level >= joint.from) joint.whole.push(part.id);
      continue;
    }
    const hard = part.group === 'cartilage' || part.group === 'tooth';
    const count = new Map();
    const hangs = girdle.map(() => 0);
    let total = 0;
    const step = Math.max(1, Math.floor(part.positions.length / 3 / 150)) * 3;
    for (let i = 0; i < part.positions.length; i += step) {
      const p = [part.positions[i], part.positions[i + 1], part.positions[i + 2]];
      let best = Infinity;
      let nearest = null;
      for (const bone of bones) {
        const d = counted(distanceToLine(p, bone.a, bone.b), bone.reach);
        if (d < best) {
          best = d;
          nearest = bone;
        }
      }
      total++;
      // A limb is its own bones; the bones of the girdle count for the girdle's joints alone.
      if (nearest.chain && nearest.after === undefined) count.set(nearest.chain, (count.get(nearest.chain) ?? 0) + 1);
      girdle.forEach((joint, g) => {
        if (nearest.chain === joint.chain && (nearest.after ?? 1) >= joint.from) hangs[g]++;
      });
    }
    girdle.forEach((joint, g) => {
      if (told.get(joint).stays.has(part.id)) return;
      if (told.get(joint).carries.has(part.id) || hangs[g] >= total * (hard ? 0.5 : WHOLE_SHARE)) joint.whole.push(part.id);
      else if (!hard && hangs[g] >= total * (1 - WHOLE_SHARE)) joint.partly.push(part.id);
    });
    for (const [chain, n] of count) {
      // Cartilage is hard as well: it goes where most of it lies, whole.
      if (n >= total * (hard ? 0.5 : WHOLE_SHARE)) chains[chain].parts.push(part.id);
      else if (!hard && n >= total * (1 - WHOLE_SHARE)) chains[chain].mixed.push(part.id);
    }
  }
  return {
    joints,
    chains,
    column,
    beyond: BEYOND,
    bones: bones.map((bone) => ({
      a: round(bone.a, 4),
      b: round(bone.b, 4),
      chain: bone.chain,
      reach: bone.reach,
      ...(bone.after === undefined ? {} : { after: bone.after }),
      ...(bone.ray === undefined ? {} : { ray: bone.ray }),
      ...(bone.block === undefined ? {} : { block: bone.block }),
    })),
  };
}
