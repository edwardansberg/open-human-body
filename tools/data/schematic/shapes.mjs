// Small mesh generators for hand-made, schematic parts: tubes along a path,
// ellipsoids and shallow cones. Everything is plain arrays; units are
// whatever the caller uses (the ear uses millimetres and converts once).

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const scale = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const length = (a) => Math.hypot(a[0], a[1], a[2]);
export const normalize = (a) => scale(a, 1 / (length(a) || 1));

/** Any unit vector at a right angle to `v`. */
function perpendicular(v) {
  const other = Math.abs(v[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  return normalize(cross(v, other));
}

/** Two unit vectors that span the plane with the given normal. */
export function planeAxes(normal) {
  const n = normalize(normal);
  const u = perpendicular(n);
  return [u, normalize(cross(n, u))];
}

/**
 * Smooths a path: a Catmull-Rom curve through the points, with the radii
 * interpolated along it.
 * @param {number[][]} points
 * @param {number[]} radii one per point
 * @param {number} steps samples between two points
 */
export function smoothPath(points, radii, steps = 6) {
  const outPoints = [];
  const outRadii = [];
  const at = (i) => points[Math.min(points.length - 1, Math.max(0, i))];
  for (let i = 0; i < points.length - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      const t2 = t * t;
      const t3 = t2 * t;
      outPoints.push(
        [0, 1, 2].map(
          (k) =>
            0.5 *
            (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3),
        ),
      );
      outRadii.push(radii[i] + (radii[i + 1] - radii[i]) * t);
    }
  }
  outPoints.push(points[points.length - 1]);
  outRadii.push(radii[radii.length - 1]);
  return { points: outPoints, radii: outRadii };
}

/**
 * A tube along a path, closed with a cap at both ends.
 * @param {number[][]} points the centre line
 * @param {number[]} radii one per point
 * @param {number} sides corners of the cross-section
 */
export function tube(points, radii, sides = 10) {
  const positions = [];
  const indices = [];
  // Carry the cross-section's orientation along the path without twisting.
  let tangent = normalize(sub(points[1], points[0]));
  let u = perpendicular(tangent);
  for (let i = 0; i < points.length; i++) {
    const next = points[Math.min(i + 1, points.length - 1)];
    const previous = points[Math.max(i - 1, 0)];
    const newTangent = normalize(sub(next, previous));
    u = normalize(sub(u, scale(newTangent, dot(u, newTangent))));
    tangent = newTangent;
    const v = cross(tangent, u);
    for (let s = 0; s < sides; s++) {
      const angle = (s / sides) * Math.PI * 2;
      const offset = add(scale(u, Math.cos(angle) * radii[i]), scale(v, Math.sin(angle) * radii[i]));
      positions.push(...add(points[i], offset));
    }
  }
  for (let i = 0; i < points.length - 1; i++) {
    for (let s = 0; s < sides; s++) {
      const a = i * sides + s;
      const b = i * sides + ((s + 1) % sides);
      const c = a + sides;
      const d = b + sides;
      indices.push(a, b, c, b, d, c);
    }
  }
  const capStart = positions.length / 3;
  positions.push(...points[0]);
  const capEnd = capStart + 1;
  positions.push(...points[points.length - 1]);
  const last = (points.length - 1) * sides;
  for (let s = 0; s < sides; s++) {
    indices.push(capStart, (s + 1) % sides, s);
    indices.push(capEnd, last + s, last + ((s + 1) % sides));
  }
  return { positions, indices };
}

/**
 * An ellipsoid.
 * @param {number[]} center
 * @param {number[]} radii along the three axes below
 * @param {number[][]} [axes] three unit vectors; default: the coordinate axes
 */
export function ellipsoid(center, radii, axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], rings = 8, sides = 12) {
  const positions = [];
  const indices = [];
  for (let r = 0; r <= rings; r++) {
    const polar = (r / rings) * Math.PI;
    for (let s = 0; s < sides; s++) {
      const azimuth = (s / sides) * Math.PI * 2;
      const local = [Math.sin(polar) * Math.cos(azimuth) * radii[0], Math.cos(polar) * radii[1], Math.sin(polar) * Math.sin(azimuth) * radii[2]];
      positions.push(...add(center, add(add(scale(axes[0], local[0]), scale(axes[1], local[1])), scale(axes[2], local[2]))));
    }
  }
  for (let r = 0; r < rings; r++) {
    for (let s = 0; s < sides; s++) {
      const a = r * sides + s;
      const b = r * sides + ((s + 1) % sides);
      indices.push(a, a + sides, b, b, a + sides, b + sides);
    }
  }
  return { positions, indices };
}

/**
 * A shallow cone: a round membrane whose centre is pulled along its normal.
 * One surface; the app draws both sides.
 */
export function cone(center, normal, radius, depth, sides = 24, rings = 3) {
  const [u, v] = planeAxes(normal);
  const n = normalize(normal);
  const positions = [...add(center, scale(n, depth))];
  const indices = [];
  for (let r = 1; r <= rings; r++) {
    const share = r / rings;
    for (let s = 0; s < sides; s++) {
      const angle = (s / sides) * Math.PI * 2;
      const rim = add(scale(u, Math.cos(angle) * radius * share), scale(v, Math.sin(angle) * radius * share));
      positions.push(...add(add(center, rim), scale(n, depth * (1 - share))));
    }
  }
  for (let s = 0; s < sides; s++) indices.push(0, 1 + s, 1 + ((s + 1) % sides));
  for (let r = 1; r < rings; r++) {
    for (let s = 0; s < sides; s++) {
      const a = 1 + (r - 1) * sides + s;
      const b = 1 + (r - 1) * sides + ((s + 1) % sides);
      indices.push(a, a + sides, b, b, a + sides, b + sides);
    }
  }
  return { positions, indices };
}

/** Points on a circular arc in the plane with the given normal. */
export function arc(center, normal, radius, fromAngle, toAngle, steps = 28, startDirection) {
  let [u, v] = planeAxes(normal);
  if (startDirection) {
    const n = normalize(normal);
    u = normalize(sub(startDirection, scale(n, dot(startDirection, n))));
    v = cross(n, u);
  }
  const points = [];
  for (let i = 0; i <= steps; i++) {
    const angle = fromAngle + ((toAngle - fromAngle) * i) / steps;
    points.push(add(center, add(scale(u, Math.cos(angle) * radius), scale(v, Math.sin(angle) * radius))));
  }
  return points;
}

/** Joins meshes into one. */
export function merge(...meshes) {
  const positions = [];
  const indices = [];
  for (const mesh of meshes) {
    const offset = positions.length / 3;
    positions.push(...mesh.positions);
    for (const i of mesh.indices) indices.push(i + offset);
  }
  return { positions, indices };
}
