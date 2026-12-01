// Parts of the trunk that no open source has, drawn by hand.
//
// Neither BodyParts3D nor Z-Anatomy has, as parts that may be used, the
// rings of the trachea, the sac around the heart, the thoracic duct with its
// cisterna chyli, the phrenic nerves, the nerve of hearing and balance or a
// patellar ligament of its own. This script draws them from textbook anatomy
// around parts that the model does have: each shape takes its place and size
// from the model's own trachea, heart, spine, veins, ear and knee, so that
// it sits where it belongs in this body. The
// courses are typical ones, not those of the person the model was made of.
// The app marks every part from here as schematic.
//
// Model axes: x to the body's left, y up, z to the front; metres.
import { merge, normalize, smoothPath, tube } from './shapes.mjs';

const MM = 0.001;

/** The box of a cloud of points and its middle. */
function boxOf(positions) {
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < positions.length; i += 3) {
    for (let k = 0; k < 3; k++) {
      if (positions[i + k] < min[k]) min[k] = positions[i + k];
      if (positions[i + k] > max[k]) max[k] = positions[i + k];
    }
  }
  return { min, max, middle: [0, 1, 2].map((k) => (min[k] + max[k]) / 2) };
}

/** The points of a cloud in a slab of the given height around y. */
function slab(positions, y, halfHeight) {
  const points = [];
  for (let i = 0; i < positions.length; i += 3) {
    if (Math.abs(positions[i + 1] - y) <= halfHeight) points.push(positions[i], positions[i + 1], positions[i + 2]);
  }
  return points;
}

/**
 * The cartilages of the trachea: C-shaped rings around its front and sides,
 * open at the back, where the wall is muscle. A real trachea has 16 to 20.
 * @param {Float32Array} trachea the model's trachea
 * @param {Float32Array} cricoid the cartilage of the larynx that the trachea hangs from
 */
function trachealCartilages(trachea, cricoid) {
  const { min, max } = boxOf(trachea);
  const below = boxOf(cricoid).min[1];
  const spacing = 5.6 * MM; // a ring of 4 mm and the gap to the next
  const rings = [];
  // From below the cricoid cartilage to above the division into the bronchi.
  for (let y = Math.min(max[1] - 5 * MM, below - 3.5 * MM); y > min[1] + 9 * MM; y -= spacing) {
    const cut = boxOf(slab(trachea, y, 2.5 * MM));
    if (!Number.isFinite(cut.min[0])) continue;
    const radiusX = (cut.max[0] - cut.min[0]) / 2 + 0.5 * MM;
    const radiusZ = (cut.max[2] - cut.min[2]) / 2 + 0.5 * MM;
    // An ellipse with the trachea's width and depth; 0 is the front. The
    // ring's cross-section is flat: 3.6 mm high, 1.4 mm thick.
    const positions = [];
    const indices = [];
    const steps = 28;
    const sides = 8;
    for (let i = 0; i <= steps; i++) {
      const angle = (-0.74 + (1.48 * i) / steps) * Math.PI; // 266 degrees, open behind
      const out = [Math.sin(angle), 0, Math.cos(angle)];
      for (let s = 0; s < sides; s++) {
        const turn = (s / sides) * Math.PI * 2;
        const across = Math.cos(turn) * 0.7 * MM;
        positions.push(cut.middle[0] + out[0] * (radiusX + across), y + Math.sin(turn) * 1.8 * MM, cut.middle[2] + out[2] * (radiusZ + across));
      }
    }
    for (let i = 0; i < steps; i++) {
      for (let s = 0; s < sides; s++) {
        const a = i * sides + s;
        const b = i * sides + ((s + 1) % sides);
        indices.push(a, a + sides, b, b, a + sides, b + sides);
      }
    }
    // Close both ends.
    for (let s = 1; s < sides - 1; s++) {
      indices.push(0, s, s + 1);
      indices.push(steps * sides, steps * sides + s + 1, steps * sides + s);
    }
    rings.push({ positions, indices });
  }
  return { mesh: merge(...rings), rings: rings.length };
}

/**
 * The heart's outline as seen from its middle: for every direction of a grid
 * on the sphere, how far the heart reaches.
 */
function envelopeOf(heart) {
  const { middle } = boxOf(heart);
  const step = Math.max(1, Math.floor(heart.length / 3 / 20000)) * 3;
  const reach = (direction) => {
    let far = 0;
    for (let i = 0; i < heart.length; i += step) {
      const p = [heart[i] - middle[0], heart[i + 1] - middle[1], heart[i + 2] - middle[2]];
      const along = p[0] * direction[0] + p[1] * direction[1] + p[2] * direction[2];
      // Only points within about 25 degrees of the direction count.
      if (along > far && along * along > 0.82 * (p[0] * p[0] + p[1] * p[1] + p[2] * p[2])) far = along;
    }
    return far;
  };
  return { middle, reach };
}

/**
 * The pericardium: the sac in which the heart lies, drawn as a smooth skin
 * 3 mm outside the heart. The real sac also holds the roots of the great
 * vessels and is fixed to the diaphragm; this one shows where it is, no more.
 * @param {Float32Array} heart all parts of the model's heart
 */
function pericardium(heart) {
  const { middle, reach } = envelopeOf(heart);
  const rings = 16;
  const sides = 24;
  const directionAt = (r, s) => {
    const polar = (r / rings) * Math.PI;
    const azimuth = (s / sides) * Math.PI * 2;
    return [Math.sin(polar) * Math.cos(azimuth), Math.cos(polar), Math.sin(polar) * Math.sin(azimuth)];
  };
  let radii = [];
  for (let r = 0; r <= rings; r++) {
    radii.push([]);
    for (let s = 0; s < sides; s++) radii[r].push(reach(directionAt(r, s)));
  }
  // Smooth twice, so that the sac does not follow every vessel on the heart.
  for (let pass = 0; pass < 2; pass++) {
    radii = radii.map((ring, r) =>
      ring.map((value, s) => {
        if (r === 0 || r === rings) return ring.reduce((sum, v) => sum + v, 0) / sides;
        const around = [ring[(s + 1) % sides], ring[(s + sides - 1) % sides], radii[r - 1][s], radii[r + 1][s]];
        return (value * 2 + around.reduce((sum, v) => sum + v, 0)) / 6;
      }),
    );
  }
  const positions = [];
  const indices = [];
  for (let r = 0; r <= rings; r++) {
    for (let s = 0; s < sides; s++) {
      const d = directionAt(r, s);
      const radius = radii[r][s] + 3 * MM;
      positions.push(middle[0] + d[0] * radius, middle[1] + d[1] * radius, middle[2] + d[2] * radius);
    }
  }
  for (let r = 0; r < rings; r++) {
    for (let s = 0; s < sides; s++) {
      const a = r * sides + s;
      const b = r * sides + ((s + 1) % sides);
      indices.push(a, b, a + sides, b, b + sides, a + sides);
    }
  }
  return { positions, indices };
}

/** The two points, one of each cloud, that lie nearest to each other. */
function nearestPair(a, b) {
  const stepA = Math.max(1, Math.floor(a.length / 3 / 1500)) * 3;
  const stepB = Math.max(1, Math.floor(b.length / 3 / 1500)) * 3;
  let best = Infinity;
  let pair = null;
  for (let i = 0; i < a.length; i += stepA) {
    for (let j = 0; j < b.length; j += stepB) {
      const d = (a[i] - b[j]) ** 2 + (a[i + 1] - b[j + 1]) ** 2 + (a[i + 2] - b[j + 2]) ** 2;
      if (d < best) {
        best = d;
        pair = [[a[i], a[i + 1], a[i + 2]], [b[j], b[j + 1], b[j + 2]]];
      }
    }
  }
  return pair;
}

const ORDINALS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];

/**
 * The thoracic duct, the body's largest lymph vessel, and the cisterna
 * chyli, the small sac in front of the first and second lumbar vertebra from
 * which it begins. The duct climbs in front of the spine a little right of the middle, crosses to the
 * left at the fifth thoracic vertebra, climbs on into the neck, arches at
 * the seventh cervical vertebra and ends where the left subclavian vein and
 * the left internal jugular vein meet.
 * @param {(name: string) => Float32Array} cloud the points of a part of the model
 */
function thoracicDuct(cloud) {
  // The front of the spine at each level: the front of the vertebra's body,
  // which is the foremost centimetre of the bone near the middle plane.
  const front = (vertebra) => {
    const bone = cloud(`${vertebra} vertebra`);
    const box = boxOf(bone);
    let foremost = -Infinity;
    for (let i = 0; i < bone.length; i += 3) {
      if (Math.abs(bone[i] - box.middle[0]) < 8 * MM && bone[i + 2] > foremost) foremost = bone[i + 2];
    }
    let sum = 0;
    let count = 0;
    for (let i = 0; i < bone.length; i += 3) {
      if (Math.abs(bone[i] - box.middle[0]) < 8 * MM && bone[i + 2] > foremost - 10 * MM) {
        sum += bone[i + 1];
        count++;
      }
    }
    return [box.middle[0], sum / count, foremost];
  };
  const points = [];
  const radii = [];
  const push = (level, sideways, radius) => {
    const [x, y, z] = front(level);
    points.push([x + sideways * MM, y, z + (radius + 1.5) * MM]);
    radii.push(radius * MM);
  };
  push('second lumbar', -6, 2.2); // cisterna chyli
  push('first lumbar', -6, 3.0);
  push('twelfth thoracic', -5, 1.6);
  const sac = smoothPath(points.slice(), radii.slice(), 6);
  points.splice(0, 2);
  radii.splice(0, 2);
  for (let n = 11; n >= 7; n--) push(`${ORDINALS[n - 1]} thoracic`, -5, 1.4);
  push('sixth thoracic', -3, 1.4);
  push('fifth thoracic', 1, 1.4); // the crossing
  push('fourth thoracic', 5, 1.4);
  for (let n = 3; n >= 1; n--) push(`${ORDINALS[n - 1]} thoracic`, 8, 1.4);
  // The arch in the neck and the end in the angle of the two veins.
  const [inSubclavian, inJugular] = nearestPair(cloud('left subclavian vein'), cloud('left internal jugular vein'));
  const end = [0, 1, 2].map((k) => (inSubclavian[k] + inJugular[k]) / 2);
  const top = front('seventh cervical');
  const last = points[points.length - 1];
  points.push([last[0] + (end[0] - last[0]) * 0.45, Math.max(top[1], end[1] + 12 * MM), last[2] + (end[2] - last[2]) * 0.35]);
  radii.push(1.4 * MM);
  points.push([last[0] + (end[0] - last[0]) * 0.85, end[1] + 8 * MM, last[2] + (end[2] - last[2]) * 0.8]);
  radii.push(1.4 * MM);
  points.push(end);
  radii.push(1.4 * MM);
  const path = smoothPath(points, radii, 6);
  return { mesh: tube(path.points, path.radii, 8), cisterna: tube(sac.points, sac.radii, 10), end };
}

/**
 * A phrenic nerve, the nerve of the diaphragm. It comes from the third to
 * fifth cervical nerve, runs down on the front of the anterior scalene
 * muscle, enters the chest behind the first rib's cartilage and runs down
 * on the side of the pericardium, in front of the root of the lung, to the
 * diaphragm.
 * @param {'left' | 'right'} side
 * @param {(name: string) => Float32Array} cloud
 * @param {Float32Array} heart
 */
function phrenicNerve(side, cloud, heart) {
  const diaphragm = cloud('diaphragm');
  const sign = side === 'left' ? 1 : -1;
  const points = [];
  // In the neck: from the side of the fourth cervical vertebra down the
  // front of the anterior scalene muscle.
  const c4 = boxOf(cloud('fourth cervical vertebra'));
  points.push([side === 'left' ? c4.max[0] + 2 * MM : c4.min[0] - 2 * MM, c4.middle[1], c4.middle[2] + 4 * MM]);
  const scalene = cloud(`${side} scalenus anterior`);
  const muscle = boxOf(scalene);
  for (const share of [0.75, 0.45, 0.15]) {
    const y = muscle.min[1] + (muscle.max[1] - muscle.min[1]) * share;
    const cut = boxOf(slab(scalene, y, 3 * MM));
    if (Number.isFinite(cut.min[0])) points.push([cut.middle[0], y, cut.max[2] + 1 * MM]);
  }
  // In the chest: down the side of the pericardium, a little in front.
  const { middle, reach } = envelopeOf(heart);
  const onHeart = [];
  for (const up of [0.85, 0.55, 0.25, -0.05, -0.35, -0.65]) {
    const d = normalize([sign * 1, up, 0.3]);
    const radius = reach(d) + 4.5 * MM;
    onHeart.push([middle[0] + d[0] * radius, middle[1] + d[1] * radius, middle[2] + d[2] * radius]);
  }
  // Between the neck and the heart: one point on the way, behind the inner
  // end of the first rib.
  const from = points[points.length - 1];
  const to = onHeart[0];
  points.push([from[0] + (to[0] - from[0]) * 0.4, (from[1] + to[1]) / 2, from[2] + (to[2] - from[2]) * 0.6]);
  points.push(...onHeart);
  // The end: straight down onto the diaphragm, where the nerve spreads out.
  const last = onHeart[onHeart.length - 1];
  let top = -Infinity;
  for (let i = 0; i < diaphragm.length; i += 3) {
    if (Math.hypot(diaphragm[i] - last[0], diaphragm[i + 2] - last[2]) < 12 * MM && diaphragm[i + 1] > top && diaphragm[i + 1] < last[1] + 5 * MM) top = diaphragm[i + 1];
  }
  if (Number.isFinite(top) && top < last[1]) points.push([last[0], top, last[2]]);
  const path = smoothPath(points, points.map(() => 1 * MM), 6);
  return tube(path.points, path.radii, 8);
}

/**
 * The nerve of hearing and balance, the eighth cranial nerve. Its two roots
 * come from the cochlea and from the vestibule of the inner ear, join in the
 * internal acoustic meatus of the temporal bone and reach the brainstem at
 * the lower edge of the pons, on its side.
 * @param {'left' | 'right'} side
 * @param {(name: string) => Float32Array} cloud
 */
function vestibulocochlearNerve(side, cloud) {
  const sign = side === 'left' ? 1 : -1;
  const cochlea = boxOf(cloud(`${side} cochlea`)).middle;
  const vestibule = boxOf(cloud(`${side} vestibule of ear`)).middle;
  const pons = boxOf(cloud('pons'));
  const brainstem = [sign * (pons.max[0] - pons.middle[0] - 3 * MM) + pons.middle[0], pons.min[1] + 2 * MM, pons.middle[2] - 4 * MM];
  const fromEar = [(cochlea[0] + vestibule[0]) / 2, (cochlea[1] + vestibule[1]) / 2, (cochlea[2] + vestibule[2]) / 2];
  const join = [0, 1, 2].map((k) => fromEar[k] + (brainstem[k] - fromEar[k]) * 0.35);
  const trunk = smoothPath([cochlea, join, brainstem], [0.7 * MM, 1.1 * MM, 1.3 * MM], 6);
  const root = smoothPath([vestibule, join], [0.7 * MM, 0.9 * MM], 6);
  return merge(tube(trunk.points, trunk.radii, 8), tube(root.points, root.radii, 8));
}

/**
 * The patellar ligament: the strong band from the lower end of the kneecap
 * to the tibia. In BodyParts3D it is the lowest stretch of the mesh of the
 * rectus femoris. This draws a band of its own around that stretch, a
 * little outside it, so that the ligament can be seen and selected.
 * @param {'left' | 'right'} side
 * @param {(name: string) => Float32Array} cloud
 */
function patellarLigament(side, cloud) {
  const muscle = cloud(`${side} rectus femoris`);
  const patella = boxOf(cloud(`${side} patella`));
  const lowest = boxOf(muscle).min[1];
  const sections = [];
  for (let y = patella.min[1] + 2 * MM; y >= lowest + 1 * MM; y -= 3 * MM) {
    const cut = boxOf(slab(muscle, y, 2 * MM));
    if (!Number.isFinite(cut.min[0])) continue;
    sections.push({ y, x: cut.middle[0], z: cut.middle[2], rx: (cut.max[0] - cut.min[0]) / 2 + 0.5 * MM, rz: (cut.max[2] - cut.min[2]) / 2 + 0.5 * MM });
  }
  const sides = 14;
  const positions = [];
  const indices = [];
  for (const section of sections) {
    for (let k = 0; k < sides; k++) {
      const angle = (k / sides) * Math.PI * 2;
      positions.push(section.x + Math.cos(angle) * section.rx, section.y, section.z + Math.sin(angle) * section.rz);
    }
  }
  for (let i = 0; i < sections.length - 1; i++) {
    for (let k = 0; k < sides; k++) {
      const a = i * sides + k;
      const b = i * sides + ((k + 1) % sides);
      indices.push(a, b, a + sides, b, b + sides, a + sides);
    }
  }
  const lastRing = (sections.length - 1) * sides;
  for (let k = 1; k < sides - 1; k++) {
    indices.push(0, k + 1, k);
    indices.push(lastRing, lastRing + k, lastRing + k + 1);
  }
  return { mesh: { positions, indices }, lengthMm: (sections[0].y - sections[sections.length - 1].y) / MM };
}

/**
 * The hand-made parts of the trunk, ready for the build.
 * @param {(name: string) => Float32Array} cloud the points of a BodyParts3D part of this model, by its name
 * @param {Float32Array} heart the points of all parts of the heart
 */
export function bodyParts(cloud, heart) {
  const typed = (mesh) => ({ positions: new Float32Array(mesh.positions), indices: new Uint32Array(mesh.indices) });
  const rings = trachealCartilages(cloud('trachea'), cloud('cricoid cartilage'));
  const knees = { left: patellarLigament('left', cloud), right: patellarLigament('right', cloud) };
  const duct = thoracicDuct(cloud);
  const part = (id, name, layer, group, kind, mesh, side = null) => ({ id: `OHB-${id}`, name, layer, group, side, kind, mesh: typed(mesh) });
  return {
    parts: [
      part('tracheal-cartilages', 'tracheal cartilages', 'skeleton', 'cartilage', 'cartilage of airway', rings.mesh),
      part('pericardium', 'pericardium', 'organs', 'covering', 'covering of an organ', pericardium(heart)),
      part('thoracic-duct', 'thoracic duct', 'vessels', 'lymph', 'lymph vessel', duct.mesh),
      part('cisterna-chyli', 'cisterna chyli', 'vessels', 'lymph', 'lymph vessel', duct.cisterna),
      part('left-vestibulocochlear-nerve', 'left vestibulocochlear nerve', 'nervous', 'nerve', 'nerve', vestibulocochlearNerve('left', cloud), 'left'),
      part('right-vestibulocochlear-nerve', 'right vestibulocochlear nerve', 'nervous', 'nerve', 'nerve', vestibulocochlearNerve('right', cloud), 'right'),
      part('left-patellar-ligament', 'left patellar ligament', 'skeleton', 'ligament', 'joint or ligament', knees.left.mesh, 'left'),
      part('right-patellar-ligament', 'right patellar ligament', 'skeleton', 'ligament', 'joint or ligament', knees.right.mesh, 'right'),
      part('left-phrenic-nerve', 'left phrenic nerve', 'nervous', 'nerve', 'nerve', phrenicNerve('left', cloud, heart), 'left'),
      part('right-phrenic-nerve', 'right phrenic nerve', 'nervous', 'nerve', 'nerve', phrenicNerve('right', cloud, heart), 'right'),
    ],
    sets: [
      { id: 'OHB-phrenic-nerves', name: 'phrenic nerve', parts: ['OHB-left-phrenic-nerve', 'OHB-right-phrenic-nerve'] },
      { id: 'OHB-vestibulocochlear-nerves', name: 'vestibulocochlear nerve', parts: ['OHB-left-vestibulocochlear-nerve', 'OHB-right-vestibulocochlear-nerve'] },
      { id: 'OHB-patellar-ligaments', name: 'patellar ligament', parts: ['OHB-left-patellar-ligament', 'OHB-right-patellar-ligament'] },
    ],
    report: { trachealRings: rings.rings, patellarLigamentMm: Math.round(knees.left.lengthMm) },
  };
}
