// Minimal Wavefront OBJ reader for BodyParts3D element files.
// Reads positions and triangle faces only; normals are recomputed later.

/**
 * @param {string} text OBJ file content
 * @returns {{ positions: Float32Array, indices: Uint32Array }}
 */
export function parseObj(text) {
  const positions = [];
  const indices = [];
  let lineStart = 0;
  const length = text.length;
  while (lineStart < length) {
    let lineEnd = text.indexOf('\n', lineStart);
    if (lineEnd === -1) lineEnd = length;
    const c0 = text.charCodeAt(lineStart);
    const c1 = text.charCodeAt(lineStart + 1);
    if (c0 === 118 /* v */ && c1 === 32 /* space */) {
      const fields = text.slice(lineStart + 2, lineEnd).trim().split(/\s+/);
      positions.push(Number(fields[0]), Number(fields[1]), Number(fields[2]));
    } else if (c0 === 102 /* f */ && c1 === 32) {
      const fields = text.slice(lineStart + 2, lineEnd).trim().split(/\s+/);
      const vertexCount = positions.length / 3;
      const corner = (field) => {
        const n = parseInt(field, 10); // "12/3/4" -> 12
        return n < 0 ? vertexCount + n : n - 1;
      };
      const first = corner(fields[0]);
      for (let i = 1; i + 1 < fields.length; i++) {
        indices.push(first, corner(fields[i]), corner(fields[i + 1]));
      }
    }
    lineStart = lineEnd + 1;
  }
  return { positions: new Float32Array(positions), indices: new Uint32Array(indices) };
}
