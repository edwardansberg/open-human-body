// Builds the web model in public/data/ from the BodyParts3D download.
//
//   node tools/data/build.mjs            build everything
//   node tools/data/build.mjs --stats    print counts only, write nothing
//
// Input:  .cache/bodyparts3d/ (see tools/data/fetch.mjs), the Z-Anatomy export
//         in .cache/z-anatomy/export/ (see tools/data/zanatomy/export.py) and
//         the hand-made parts of tools/data/schematic/.
// Output: public/data/index.json and, for each source, one binary glTF file
//         per layer in a directory of its own: public/data/<source>/.
//
// The steps for each part: read its OBJ files, merge them, convert millimetres
// (x left, y back, z up) to glTF metres (x left, y up, z front), weld equal
// positions, simplify within an error bound, compute smooth normals. Each
// layer is then written as a quantized, meshopt-compressed .glb file.
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Document, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { meshopt } from '@gltf-transform/functions';
import { strFromU8, unzipSync } from 'fflate';
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import { GROUPS, LAYERS, classify, sideOf } from './classify.mjs';
import { parseObj } from './obj.mjs';
import { writeJoints } from './joints-file.mjs';
import { bodyParts } from './schematic/body.mjs';
import { earParts, earSets } from './schematic/ear.mjs';
import { HAND_MADE, SOURCE, Z_ANATOMY } from './source.mjs';
import { ORGAN_ANCHORS, buildFit, changeAxes, modelNamesOf } from './zanatomy/fit.mjs';
import { NOT_A_SET, nameOf, readZAnatomy, slug } from './zanatomy/parts.mjs';
import { ancestors, deriveParts, readTables } from './tables.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const cacheDir = join(root, '.cache', 'bodyparts3d');
const zExportDir = join(root, '.cache', 'z-anatomy', 'export');
const outDir = join(root, 'public', 'data');
const statsOnly = process.argv.includes('--stats');

// Simplification. The source meshes differ a lot in density: a femur has
// 3,200 triangles, an eyeball's sclera 39,000. A part is therefore thinned
// only down to a common density, and never beyond an error bound.
/**
 * Target density per layer: square millimetres of surface per triangle.
 * Bones have fine relief and keep the most; soft tissue is smooth.
 */
const AREA_PER_TRIANGLE_MM2 = { skeleton: 2, muscles: 8, nervous: 4, vessels: 6, organs: 4, skin: 8 };
/** The largest allowed deviation from the source surface, in metres. */
const MAX_ERROR_M = 0.0003;
/** ... and as a share of the part's own size, for very small parts. */
const MAX_ERROR_RELATIVE = 0.004;
/** No part is thinned below this many triangles. */
const MIN_TRIANGLES = Number(process.env.OHB_MIN_TRIANGLES ?? 600);
/** The lowest point of the source body, so that the floor is y = 0. */
const FLOOR_MM = -78.1112;
/** A set that contains more parts than this is too generic to be useful. */
const MAX_SET_PARTS = 800;

function fail(message) {
  console.error(`data:build failed: ${message}`);
  process.exit(1);
}

const zipPath = join(cacheDir, SOURCE.meshArchive.file);
if (!existsSync(zipPath)) fail(`${zipPath} is missing. Run "npm run data:fetch" first.`);

const tables = readTables(cacheDir);
const partFiles = deriveParts(tables);
const zipBytes = readFileSync(zipPath);
const zipFolder = SOURCE.meshArchive.file.replace(/\.zip$/, '');

/**
 * Two files of the source lie in each other's place: the mesh that its lists
 * call the left flexor pollicis brevis is in the right hand, and the right
 * one in the left, while the two heads of the same muscle and the other
 * muscles of the thumb lie on the side of their names. Each of the two is
 * read from the other's file, so that id, name, sets and place agree.
 * Found by an independent review on 2026-12-03; tests/movement.test.ts asks
 * of every part that a table of movements names that it lies on its side.
 */
const EXCHANGED_FILES = new Map([
  ['FJ1469', 'FJ1469M'],
  ['FJ1469M', 'FJ1469'],
]);

/**
 * Files that the source's lists put into a part they are not part of; the
 * part is built without them. The right fibular vein has three files: two lie
 * in the right calf and foot, mirrors of the left fibular vein's two, and the
 * third, FJ2190, lies high in the left thigh, 0.62 to 0.80 m above the floor,
 * among the left deep femoral and perforating veins, where no fibular vein
 * runs. The lists name it nowhere else. Found by goal 14's review on
 * 2026-12-18; tests/sides.test.ts asks of every part named left or right
 * that it lies on its side.
 */
const DROPPED_FILES = new Map([['FMA44885', ['FJ2190']]]);
for (const [id, dropped] of DROPPED_FILES) {
  const files = partFiles.get(id);
  if (!files || !dropped.every((file) => files.includes(file))) fail(`${id} no longer has the files ${dropped.join(', ')} that the build drops`);
  partFiles.set(id, files.filter((file) => !dropped.includes(file)));
}

function readObjFiles(fileIds) {
  const pathOf = (id) => `${zipFolder}/${EXCHANGED_FILES.get(id) ?? id}.obj`;
  const wanted = new Set(fileIds.map(pathOf));
  const entries = unzipSync(zipBytes, { filter: (file) => wanted.has(file.name) });
  return fileIds.map((id) => {
    const bytes = entries[pathOf(id)];
    if (!bytes) fail(`${EXCHANGED_FILES.get(id) ?? id}.obj is not in ${SOURCE.meshArchive.file}`);
    return parseObj(strFromU8(bytes));
  });
}

/** Merges meshes and converts BodyParts3D millimetres to glTF metres. */
function mergeAndConvert(meshes) {
  const vertexTotal = meshes.reduce((n, m) => n + m.positions.length / 3, 0);
  const indexTotal = meshes.reduce((n, m) => n + m.indices.length, 0);
  const positions = new Float32Array(vertexTotal * 3);
  const indices = new Uint32Array(indexTotal);
  let vertexOffset = 0;
  let indexOffset = 0;
  for (const mesh of meshes) {
    const count = mesh.positions.length / 3;
    for (let i = 0; i < count; i++) {
      const x = mesh.positions[i * 3];
      const y = mesh.positions[i * 3 + 1];
      const z = mesh.positions[i * 3 + 2];
      const o = (vertexOffset + i) * 3;
      positions[o] = x / 1000;
      positions[o + 1] = (z - FLOOR_MM) / 1000;
      positions[o + 2] = -y / 1000;
    }
    for (let i = 0; i < mesh.indices.length; i++) indices[indexOffset + i] = mesh.indices[i] + vertexOffset;
    vertexOffset += count;
    indexOffset += mesh.indices.length;
  }
  return { positions, indices };
}

/** Drops unused vertices and degenerate triangles. */
function compact(positions, indices) {
  const kept = [];
  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i];
    const b = indices[i + 1];
    const c = indices[i + 2];
    if (a !== b && b !== c && a !== c) kept.push(a, b, c);
  }
  const remap = new Int32Array(positions.length / 3).fill(-1);
  const outPositions = [];
  const outIndices = new Uint32Array(kept.length);
  for (let i = 0; i < kept.length; i++) {
    const v = kept[i];
    if (remap[v] === -1) {
      remap[v] = outPositions.length / 3;
      outPositions.push(positions[v * 3], positions[v * 3 + 1], positions[v * 3 + 2]);
    }
    outIndices[i] = remap[v];
  }
  return { positions: new Float32Array(outPositions), indices: outIndices };
}

function weld(positions, indices) {
  const remap = MeshoptSimplifier.generatePositionRemap(positions, 3);
  const welded = new Uint32Array(indices.length);
  for (let i = 0; i < indices.length; i++) welded[i] = remap[indices[i]];
  return compact(positions, welded);
}

function extent(positions) {
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < positions.length; i += 3) {
    for (let k = 0; k < 3; k++) {
      const v = positions[i + k];
      if (v < min[k]) min[k] = v;
      if (v > max[k]) max[k] = v;
    }
  }
  return { min, max };
}

function surfaceArea(positions, indices) {
  let area = 0;
  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i] * 3;
    const b = indices[i + 1] * 3;
    const c = indices[i + 2] * 3;
    const ux = positions[b] - positions[a];
    const uy = positions[b + 1] - positions[a + 1];
    const uz = positions[b + 2] - positions[a + 2];
    const vx = positions[c] - positions[a];
    const vy = positions[c + 1] - positions[a + 1];
    const vz = positions[c + 2] - positions[a + 2];
    area += Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx) / 2;
  }
  return area;
}

function simplifyMesh(positions, indices, layer, errorLimit = MAX_ERROR_M) {
  const triangles = indices.length / 3;
  if (triangles <= MIN_TRIANGLES) return { positions, indices };
  const areaMm2 = surfaceArea(positions, indices) * 1e6;
  const wanted = Math.max(MIN_TRIANGLES, Math.round(areaMm2 / AREA_PER_TRIANGLE_MM2[layer]));
  if (wanted >= triangles) return { positions, indices };
  const { min, max } = extent(positions);
  const diagonal = Math.hypot(max[0] - min[0], max[1] - min[1], max[2] - min[2]);
  const maxError = Math.min(errorLimit, diagonal * MAX_ERROR_RELATIVE);
  const [simplified] = MeshoptSimplifier.simplify(indices, positions, 3, wanted * 3, maxError, ['ErrorAbsolute']);
  return compact(positions, simplified);
}

function computeNormals(positions, indices) {
  const normals = new Float32Array(positions.length);
  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i] * 3;
    const b = indices[i + 1] * 3;
    const c = indices[i + 2] * 3;
    const ux = positions[b] - positions[a];
    const uy = positions[b + 1] - positions[a + 1];
    const uz = positions[b + 2] - positions[a + 2];
    const vx = positions[c] - positions[a];
    const vy = positions[c + 1] - positions[a + 1];
    const vz = positions[c + 2] - positions[a + 2];
    // The cross product's length is twice the triangle's area: area weighting.
    const nx = uy * vz - uz * vy;
    const ny = uz * vx - ux * vz;
    const nz = ux * vy - uy * vx;
    for (const o of [a, b, c]) {
      normals[o] += nx;
      normals[o + 1] += ny;
      normals[o + 2] += nz;
    }
  }
  for (let i = 0; i < normals.length; i += 3) {
    const length = Math.hypot(normals[i], normals[i + 1], normals[i + 2]);
    if (length > 0) {
      normals[i] /= length;
      normals[i + 1] /= length;
      normals[i + 2] /= length;
    } else {
      normals[i + 1] = 1;
    }
  }
  return normals;
}

const round = (value, digits = 4) => Number(value.toFixed(digits));

/**
 * Is a point inside a closed mesh? Counts how often a ray from the point
 * towards +x passes through the surface: an odd count means inside.
 * @param {{ positions: Float32Array, indices: Uint32Array, min: number[], max: number[] }} mesh
 */
function isInside(x, y, z, mesh) {
  if (x < mesh.min[0] || x > mesh.max[0] || y < mesh.min[1] || y > mesh.max[1] || z < mesh.min[2] || z > mesh.max[2]) return false;
  const { positions, indices } = mesh;
  let crossings = 0;
  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i] * 3;
    const b = indices[i + 1] * 3;
    const c = indices[i + 2] * 3;
    // The triangle seen along x: is (y, z) inside it?
    const ay = positions[a + 1] - y;
    const az = positions[a + 2] - z;
    const by = positions[b + 1] - y;
    const bz = positions[b + 2] - z;
    const cy = positions[c + 1] - y;
    const cz = positions[c + 2] - z;
    const w0 = by * cz - bz * cy;
    const w1 = cy * az - cz * ay;
    const w2 = ay * bz - az * by;
    if (!((w0 >= 0 && w1 >= 0 && w2 >= 0) || (w0 <= 0 && w1 <= 0 && w2 <= 0))) continue;
    const sum = w0 + w1 + w2;
    if (sum === 0) continue;
    const hitX = (w0 * positions[a] + w1 * positions[b] + w2 * positions[c]) / sum;
    if (hitX > x) crossings++;
  }
  return crossings % 2 === 1;
}

function hexToLinear(hex) {
  const channel = (i) => {
    const s = parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return [channel(0), channel(1), channel(2), 1];
}

/** What the index says about a source: id -> description. */
const describe = (source, note) => ({
  name: source.name,
  release: source.release,
  url: source.homepage,
  licence: source.licence,
  licenceUrl: source.licenceUrl,
  attribution: source.attribution,
  note,
});
const SOURCES = {
  bodyparts3d: describe(SOURCE, 'The meshes were merged into named parts, simplified and given new normals.'),
  'z-anatomy': describe(
    Z_ANATOMY,
    'What Z-Anatomy has and BodyParts3D lacks was taken: muscles of the face and of chewing, nerves, joints and ligaments, lymph nodes, lungs, spinal cord, coverings and more. Not taken: its ear and kidney, the inside of its brain, nails and eyelashes; docs/audit lists each object and says why. The parts were moved to fit the BodyParts3D body of this model and simplified. Share-alike: what is made from these files keeps this licence.',
  ),
  schematic: describe(HAND_MADE, 'Drawn by hand from textbook anatomy; typical shapes, not measured from a body.'),
};

/** The licence text that lies beside each source's files. */
function licenceFile(id) {
  const source = SOURCES[id];
  return [
    `# ${`${source.name} ${source.release}`.trim()}`,
    '',
    `The model files in this directory come from this source and are under its licence: ${source.licence}, ${source.licenceUrl}`,
    '',
    `Credit: ${source.attribution}`,
    '',
    `Source: ${source.url}`,
    '',
    `Changes by Open Human Body: ${source.note}`,
    '',
    ...(id === 'z-anatomy'
      ? [`The licence text of Z-Anatomy itself, as its repository had it at commit 42cdefa, is in LICENSE-Z-Anatomy.txt.`, '']
      : []),
  ].join('\n');
}

async function main() {
  await MeshoptSimplifier.ready;
  await MeshoptEncoder.ready;

  // 1. Describe every part: those of BodyParts3D, then the hand-made ones.
  const parts = [];
  for (const [id, files] of partFiles) {
    const name = tables.names.get(id);
    const chain = [name, ...ancestors(id, tables.isaParent).map((a) => tables.names.get(a))];
    const { group, layer } = classify(chain);
    parts.push({ id, name, files, group, layer, side: sideOf(name), kind: chain[1] ?? null, source: 'bodyparts3d' });
  }
  const handMadeSets = earSets();
  for (const part of earParts()) parts.push({ ...part, files: [], source: 'schematic', schematic: true });
  // The hand-made parts of the trunk take their place from parts of this body.
  const pointsOf = (list) => {
    const clouds = list.map((part) => mergeAndConvert(readObjFiles(part.files)).positions);
    const all = new Float32Array(clouds.reduce((n, c) => n + c.length, 0));
    let offset = 0;
    for (const c of clouds) {
      all.set(c, offset);
      offset += c.length;
    }
    return all;
  };
  const byName = new Map(parts.map((p) => [p.name, p]));
  const trunk = bodyParts(
    (name) => {
      if (!byName.has(name)) throw new Error(`the hand-made parts need "${name}", and the model has no such part`);
      // A hand-made part, such as the ear, is given as it was drawn.
      if (byName.get(name).mesh) return byName.get(name).mesh.positions;
      return pointsOf([byName.get(name)]);
    },
    pointsOf(parts.filter((p) => p.group === 'heart')),
  );
  handMadeSets.push(...trunk.sets);
  for (const part of trunk.parts) parts.push({ ...part, files: [], source: 'schematic', schematic: true });
  // Z-Anatomy: what BodyParts3D lacks. A part whose name the model has already is left out.
  const zAnatomy = readZAnatomy(zExportDir, new Set(parts.map((p) => p.name)));
  for (const part of zAnatomy.parts) parts.push({ ...part, side: part.side ?? sideOf(part.name), files: [], source: 'z-anatomy' });
  console.log(`z-anatomy: ${zAnatomy.parts.length} parts taken` + (zAnatomy.leftOut.length ? `; left out: ${zAnatomy.leftOut.join('; ')}` : ''));

  // The fit of Z-Anatomy onto this body: the same bones and a few organs in
  // both models, as clouds of points.
  const cloudOf = (list) => {
    const clouds = list.map((part) => mergeAndConvert(readObjFiles(part.files)).positions);
    const all = new Float32Array(clouds.reduce((n, c) => n + c.length, 0));
    let offset = 0;
    for (const c of clouds) {
      all.set(c, offset);
      offset += c.length;
    }
    return all;
  };
  const joined = (arrays) => {
    const all = new Float32Array(arrays.reduce((n, a) => n + a.length, 0));
    let offset = 0;
    for (const a of arrays) {
      all.set(a, offset);
      offset += a.length;
    }
    return all;
  };
  const ownParts = parts.filter((p) => p.source === 'bodyparts3d');
  const ownBones = new Map(ownParts.filter((p) => p.layer === 'skeleton').map((p) => [p.name, p]));
  const anchors = [];
  for (const anchor of zAnatomy.anchors.filter((a) => a.kind === 'bone')) {
    const own = modelNamesOf(anchor.name).map((name) => ownBones.get(name)).find(Boolean);
    if (own) anchors.push({ name: anchor.name, z: anchor.load().positions, model: cloudOf([own]) });
  }
  for (const organ of ORGAN_ANCHORS) {
    const theirs = zAnatomy.anchors.filter((a) => organ.z.includes(a.name));
    const own = ownParts.filter(organ.model);
    if (theirs.length === organ.z.length && own.length > 0) {
      anchors.push({ name: organ.name, z: joined(theirs.map((a) => a.load().positions)), model: cloudOf(own) });
    }
  }
  const fit = buildFit(anchors);
  {
    const f = fit.stats;
    console.log(
      `z-anatomy fit: ${f.anchors} anchors, ${f.landmarks} landmarks; apart before ${f.beforeMedianMm.toFixed(1)} mm (median) to ${f.beforeWorstMm.toFixed(1)} mm, ` +
        `after ${f.leaveOneOutMedianMm.toFixed(1)} mm to ${f.leaveOneOutWorstMm.toFixed(1)} mm, each anchor predicted from the others` +
        (f.rejected.length ? `; not used: ${f.rejected.join('; ')}` : ''),
    );
  }
  const seen = new Set();
  for (const part of parts) {
    if (seen.has(part.id)) fail(`two parts share the id ${part.id}`);
    seen.add(part.id);
    if (GROUPS[part.group]?.layer !== part.layer) fail(`${part.id}: group ${part.group} is not in layer ${part.layer}`);
  }
  const layerOrder = new Map(LAYERS.map((l, i) => [l.id, i]));
  parts.sort(
    (a, b) => layerOrder.get(a.layer) - layerOrder.get(b.layer) || a.name.localeCompare(b.name, 'en') || (a.id < b.id ? -1 : 1),
  );

  // 2. Convert the meshes: one file per layer and source.
  let sourceTriangles = 0;
  let builtTriangles = 0;
  const layerInfo = [];
  const io = new NodeIO()
    .registerExtensions([EXTMeshoptCompression, KHRMeshQuantization])
    .registerDependencies({ 'meshopt.encoder': MeshoptEncoder });

  for (const layer of LAYERS) {
    const files = [];
    for (const sourceId of Object.keys(SOURCES)) {
      const fileParts = parts.filter((p) => p.layer === layer.id && p.source === sourceId);
      if (fileParts.length === 0) continue;
      const doc = new Document();
      doc.getRoot().getAsset().generator = 'open-human-body data:build';
      doc.getRoot().getAsset().copyright = SOURCES[sourceId].attribution;
      const buffer = doc.createBuffer();
      const scene = doc.createScene(layer.id);
      const materials = new Map();
      let fileTriangles = 0;

      for (const part of fileParts) {
        let mesh;
        if (part.mesh) {
          // Hand-made: already in model coordinates and as coarse as it should be.
          mesh = compact(part.mesh.positions, part.mesh.indices);
        } else if (part.load) {
          // Z-Anatomy: simplify in its own shape, then move every point onto
          // this model's body. Nerves are thin tubes: keep them closer to
          // the source than big organs.
          const raw = part.load();
          const welded = weld(changeAxes(raw.positions), raw.indices);
          mesh = simplifyMesh(welded.positions, welded.indices, layer.id, part.group === 'respiratory' ? MAX_ERROR_M : 0.0001);
          fit.apply(mesh.positions);
        } else {
          const merged = mergeAndConvert(readObjFiles(part.files));
          sourceTriangles += merged.indices.length / 3;
          const welded = weld(merged.positions, merged.indices);
          mesh = simplifyMesh(welded.positions, welded.indices, layer.id);
        }
        const triangles = mesh.indices.length / 3;
        if (triangles === 0) fail(`${part.id} ${part.name} has no triangles after conversion`);
        const { min, max } = extent(mesh.positions);
        part.min = min.map((v) => round(v));
        part.max = max.map((v) => round(v));
        part.triangles = triangles;
        fileTriangles += triangles;
        // Kept for the report on the fit, below.
        part.final = mesh;
        if (statsOnly) continue;

        let material = materials.get(part.group);
        if (!material) {
          material = doc
            .createMaterial(part.group)
            .setBaseColorFactor(hexToLinear(GROUPS[part.group].color))
            .setRoughnessFactor(0.7)
            .setMetallicFactor(0)
            .setDoubleSided(true);
          materials.set(part.group, material);
        }
        const vertexCount = mesh.positions.length / 3;
        const indexArray = vertexCount <= 65535 ? new Uint16Array(mesh.indices) : mesh.indices;
        const primitive = doc
          .createPrimitive()
          .setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(mesh.positions).setBuffer(buffer))
          .setAttribute(
            'NORMAL',
            doc.createAccessor().setType('VEC3').setArray(computeNormals(mesh.positions, mesh.indices)).setBuffer(buffer),
          )
          .setIndices(doc.createAccessor().setType('SCALAR').setArray(indexArray).setBuffer(buffer))
          .setMaterial(material);
        scene.addChild(doc.createNode(part.id).setMesh(doc.createMesh(part.id).addPrimitive(primitive)));
      }

      builtTriangles += fileTriangles;
      const info = { file: `${sourceId}/${layer.id}.glb`, source: sourceId, parts: fileParts.length, triangles: fileTriangles };
      if (!statsOnly) {
        await doc.transform(meshopt({ encoder: MeshoptEncoder, level: 'medium', quantizePosition: 14, quantizeNormal: 8 }));
        const glb = await io.writeBinary(doc);
        mkdirSync(join(outDir, sourceId), { recursive: true });
        writeFileSync(join(outDir, info.file), glb);
        writeFileSync(join(outDir, sourceId, 'LICENSE.md'), licenceFile(sourceId));
        if (sourceId === 'z-anatomy') {
          // The source's own licence text, word for word.
          const original = join(root, '.cache', 'z-anatomy', Z_ANATOMY.licenceText.file);
          if (!existsSync(original)) fail(`${original} is missing. Run "npm run data:fetch" first.`);
          copyFileSync(original, join(outDir, sourceId, 'LICENSE-Z-Anatomy.txt'));
        }
        info.bytes = glb.byteLength;
        info.sha256 = createHash('sha256').update(glb).digest('hex');
      }
      files.push(info);
      console.log(
        `${info.file.padEnd(28)} ${String(info.parts).padStart(5)} parts ${String(info.triangles).padStart(9)} triangles` +
          (info.bytes ? ` ${(info.bytes / 1e6).toFixed(2)} MB` : ''),
      );
    }
    layerInfo.push({
      id: layer.id,
      name: layer.name,
      parts: files.reduce((n, f) => n + f.parts, 0),
      triangles: files.reduce((n, f) => n + f.triangles, 0),
      files,
    });
  }
  console.log(`total ${parts.length} parts, ${builtTriangles} triangles (BodyParts3D source: ${sourceTriangles})`);
  if (statsOnly) return;

  // 3. Sets: concepts that are made of several parts, such as "femur",
  // "muscle of forearm" or "respiratory system", and the hand-made sets.
  const partIndexOfFile = new Map();
  parts.forEach((part, index) => part.files.forEach((file) => partIndexOfFile.set(file, index)));
  const partIndexOfId = new Map(parts.map((part, index) => [part.id, index]));
  const sets = [];
  // A file that the build drops belongs to no part, and so to no set.
  const droppedFiles = new Set([...DROPPED_FILES.values()].flat());
  for (const [id, files] of tables.filesOf) {
    if (partIndexOfId.has(id)) continue;
    const kept = [...files].filter((file) => !droppedFiles.has(file));
    if (kept.some((file) => !partIndexOfFile.has(file))) fail(`the set ${id} has a file that is in no part`);
    const members = [...new Set(kept.map((file) => partIndexOfFile.get(file)))].sort((a, b) => a - b);
    if (members.length < 2 || members.length > MAX_SET_PARTS) continue;
    sets.push({ id, name: tables.names.get(id), parts: members });
  }
  for (const set of handMadeSets) {
    const members = set.parts.map((id) => partIndexOfId.get(id));
    if (members.some((m) => m === undefined) || partIndexOfId.has(set.id)) fail(`the set ${set.id} is broken`);
    sets.push({ id: set.id, name: set.name, parts: members.sort((a, b) => a - b) });
  }

  // Names: the part or the parts that a name of the model stands for.
  const partIndexOfName = new Map(parts.map((p, i) => [p.name, i]));
  const resolve = (name) => {
    if (partIndexOfName.has(name)) return [partIndexOfName.get(name)];
    const set = sets.find((s) => s.name === name);
    if (set) return set.parts;
    const sided = ['left', 'right'].map((side) => partIndexOfName.get(`${side} ${name}`)).filter((i) => i !== undefined);
    return sided;
  };

  // Sets from the atlas's collections. The plan of the audit says who
  // belongs to each, taken from Z-Anatomy or in the model before, so a set
  // is whole. A collection of the atlas can hold what a structure supplies,
  // not only what it is: its "Facial nerve" holds the muscles of the face.
  // So a set keeps the parts of one layer only, the one its name says.
  const zNames = JSON.parse(readFileSync(join(root, 'tools', 'data', 'zanatomy', 'names.json'), 'utf8'));
  const LAYER_OF_WORD = [
    [/\b(nerves?|plexus|ganglia?|ganglion|rami|ramus)\b|\btrunk of\b/, 'nervous'],
    [/\b(artery|arteries|veins?|vessels|nodes?|sinus(es)?|aorta)\b/, 'vessels'],
    [/\b(muscles?|fascia|fasciae|aponeurosis)\b/, 'muscles'],
    [/\b(joints?|ligaments?|bones?|skeleton|vertebrae)\b/, 'skeleton'],
  ];
  const SLIPS = [[/\bpulonary\b/, 'pulmonary'], [/\barythenoid\b/, 'arytenoid']];
  const setNames = new Set(sets.map((s) => s.name));
  for (const [collection, who] of Object.entries(zNames.collections)) {
    if (NOT_A_SET.test(collection.toLowerCase())) continue;
    let name = nameOf(collection).name;
    for (const [slip, right] of SLIPS) name = name.replace(slip, right);
    // The model has a part or a set of this name already: it stays as it is.
    if (partIndexOfName.has(name) || setNames.has(name)) continue;
    let members = [...new Set([...who.taken.map((id) => partIndexOfId.get(id)), ...who.model.flatMap(resolve)])].filter((i) => i !== undefined);
    let layer = LAYER_OF_WORD.find(([word]) => word.test(name))?.[1];
    if (!layer) {
      const count = new Map();
      for (const i of members) count.set(parts[i].layer, (count.get(parts[i].layer) ?? 0) + 1);
      const [most, n] = [...count].sort((a, b) => b[1] - a[1])[0] ?? [];
      if (n >= members.length * 0.8) layer = most;
    }
    if (!layer) continue;
    members = members.filter((i) => parts[i].layer === layer).sort((a, b) => a - b);
    if (members.length < 2) continue;
    // A set must hold the part it is named after, if the model has one.
    const namesake = ['', 'left ', 'right '].map((side) => partIndexOfName.get(side + name)).filter((i) => i !== undefined);
    if (namesake.some((i) => !members.includes(i))) continue;
    // A nerve or a vessel with all that comes off it is more than its name says.
    const tree = namesake.length > 0 && members.length > namesake.length && (layer === 'nervous' || layer === 'vessels');
    const setName = tree ? `${name} and its branches` : name;
    if (setNames.has(setName)) continue;
    setNames.add(setName);
    sets.push({ id: `ZA-set-${slug(setName)}`, name: setName, parts: members });
  }
  {
    const cord = parts.map((p, i) => (p.group === 'cord' && p.source === 'z-anatomy' ? i : -1)).filter((i) => i >= 0);
    if (cord.length >= 2 && !setNames.has('spinal cord and roots')) sets.push({ id: 'ZA-set-spinal-cord-and-roots', name: 'spinal cord and roots', parts: cord });
  }

  // Other names, written by hand: wholes that the model has as parts, and
  // the names under which the search shall find a part.
  const otherNames = JSON.parse(readFileSync(join(root, 'tools', 'data', 'other-names.json'), 'utf8'));
  for (const [name, memberNames] of Object.entries(otherNames.sets)) {
    const members = [...new Set(memberNames.flatMap(resolve))].sort((a, b) => a - b);
    if (members.length < 2) fail(`tools/data/other-names.json: the set "${name}" finds fewer than two parts`);
    if (partIndexOfName.has(name) || sets.some((s) => s.name === name)) continue;
    sets.push({ id: `OHB-set-${slug(name)}`, name, parts: members });
  }
  const aliases = [];
  const knownNames = new Set([...parts.map((p) => p.name), ...sets.map((s) => s.name)]);
  const addAlias = (name, target, inside) => {
    const set = sets.find((s) => s.name === target);
    const exact = partIndexOfName.get(target);
    if (exact !== undefined) {
      if (!knownNames.has(name)) aliases.push({ name, id: parts[exact].id, ...(inside ? { inside: true } : {}) });
    } else if (set) {
      if (!knownNames.has(name)) aliases.push({ name, id: set.id, ...(inside ? { inside: true } : {}) });
    } else {
      const sides = ['left', 'right'].filter((side) => partIndexOfName.has(`${side} ${target}`));
      if (sides.length === 0) return false;
      for (const side of sides) {
        if (!knownNames.has(`${side} ${name}`)) aliases.push({ name: `${side} ${name}`, id: parts[partIndexOfName.get(`${side} ${target}`)].id, ...(inside ? { inside: true } : {}) });
      }
    }
    return true;
  };
  for (const [name, target] of Object.entries(otherNames.inside)) {
    if (!addAlias(name, target, true)) fail(`tools/data/other-names.json: "${name}" is said to lie inside "${target}", and the model has no such part or set`);
  }
  for (const [name, target] of Object.entries(otherNames.also)) {
    if (!addAlias(name, target, false)) fail(`tools/data/other-names.json: "${name}" is another name of "${target}", and the model has no such part or set`);
  }
  // The atlas's names of the structures that the model has under another name.
  for (const { name, target } of zNames.otherNames) addAlias(name, target, false);
  aliases.sort((a, b) => a.name.localeCompare(b.name, 'en') || (a.id < b.id ? -1 : 1));
  // The lobes of the lungs join the model's sets of each lung.
  for (const [index, part] of parts.entries()) {
    if (part.kind !== 'lobe of lung') continue;
    for (const name of [`${part.side} lung`, 'lung']) {
      const set = sets.find((s) => s.name === name);
      if (set && !set.parts.includes(index)) set.parts = [...set.parts, index].sort((a, b) => a - b);
    }
  }
  sets.sort((a, b) => a.name.localeCompare(b.name, 'en') || (a.id < b.id ? -1 : 1));

  // 4. A report on the fit of Z-Anatomy: how much of it ended up inside
  // something solid of this model. A nerve runs beside a bone, not through it.
  const share = (points, solids) => {
    let inside = 0;
    let tested = 0;
    for (const cloud of points) {
      for (let i = 0; i < cloud.length; i += 3 * 4) {
        tested++;
        if (solids.some((solid) => isInside(cloud[i], cloud[i + 1], cloud[i + 2], solid))) inside++;
      }
    }
    return tested === 0 ? 0 : inside / tested;
  };
  const solid = (part) => ({ ...part.final, ...extent(part.final.positions) });
  const bones = parts.filter((p) => p.final && p.source === 'bodyparts3d' && (p.group === 'bone' || p.group === 'cartilage')).map(solid);
  const heart = parts.filter((p) => p.final && p.source === 'bodyparts3d' && p.group === 'heart' && /^wall of/.test(p.name)).map(solid);
  const taken = parts.filter((p) => p.source === 'z-anatomy');
  // The same question asked of Z-Anatomy itself, before the fit: some nerves
  // lie inside its bones already, where a canal of the bone is not hollow in
  // the mesh (the cauda equina in the sacrum) or a nerve hugs a rib.
  const theirBones = zAnatomy.anchors
    .filter((a) => a.kind === 'bone')
    .map((a) => a.load())
    .map((mesh) => ({ ...mesh, ...extent(mesh.positions) }));
  const isNerve = (p) => p.group === 'nerve' || p.group === 'cord';
  const isLung = (p) => p.kind === 'lobe of lung';
  const theirNerves = zAnatomy.parts.filter(isNerve).map((p) => p.load().positions);
  const fitReport = {
    anchors: fit.stats.anchors,
    landmarks: fit.stats.landmarks,
    anchorsNotUsed: fit.stats.rejected,
    apartBeforeMedianMm: round(fit.stats.beforeMedianMm, 1),
    apartBeforeWorstMm: round(fit.stats.beforeWorstMm, 1),
    apartAfterMedianMm: round(fit.stats.leaveOneOutMedianMm, 1),
    apartAfterWorstMm: round(fit.stats.leaveOneOutWorstMm, 1),
    nervePointsInsideBoneInZAnatomy: round(share(theirNerves, theirBones), 3),
    nervePointsInsideBone: round(share(taken.filter(isNerve).map((p) => p.final.positions), bones), 3),
    lungPointsInsideBone: round(share(taken.filter(isLung).map((p) => p.final.positions), bones), 3),
    lungPointsInsideHeartWall: round(share(taken.filter(isLung).map((p) => p.final.positions), heart), 3),
  };

  // Taken twice? A part from Z-Anatomy that lies mostly inside one part of
  // BodyParts3D of the same kind is probably that part under another name,
  // which the audit's rules did not see. The list is for a person to look at.
  const FAMILY = {
    bone: 'hard', cartilage: 'hard', tooth: 'hard', ligament: 'ligament', capsule: 'ligament', muscle: 'muscle', fascia: 'fascia', artery: 'vessel', vein: 'vessel',
    heart: 'heart', lymph: 'lymph', nerve: 'nerve', cord: 'nerve', brain: 'brain', meninges: 'meninges', respiratory: 'organ', digestive: 'organ',
    urogenital: 'organ', gland: 'organ', eye: 'organ', ear: 'organ', covering: 'covering', otherOrgan: 'organ', skin: 'skin', hair: 'skin',
  };
  const ownSolids = parts.filter((p) => p.final && p.source === 'bodyparts3d').map((p) => ({ part: p, ...solid(p) }));
  const takenTwice = [];
  for (const part of taken) {
    const candidates = ownSolids.filter(
      (o) => FAMILY[o.part.group] === FAMILY[part.group] && [0, 1, 2].every((k) => o.min[k] <= part.max[k] && o.max[k] >= part.min[k]),
    );
    if (candidates.length === 0) continue;
    const positions = part.final.positions;
    const step = Math.max(1, Math.floor(positions.length / 3 / 60)) * 3;
    const hits = new Map();
    let tested = 0;
    for (let i = 0; i < positions.length; i += step) {
      tested++;
      for (const o of candidates) {
        if (isInside(positions[i], positions[i + 1], positions[i + 2], o)) hits.set(o.part.name, (hits.get(o.part.name) ?? 0) + 1);
      }
    }
    const [name, count] = [...hits].sort((a, b) => b[1] - a[1])[0] ?? [];
    if (name && count / tested >= 0.6) takenTwice.push({ id: part.id, name: part.name, inside: round(count / tested, 2), of: name });
  }
  console.log(`taken twice? ${takenTwice.length} parts from Z-Anatomy lie mostly inside one BodyParts3D part of the same kind`);
  console.log(`z-anatomy fit report: ${JSON.stringify(fitReport)}`);
  // The hand-made eardrum must close the bony canal, not lie inside the bone.
  const eardrums = parts.filter((p) => p.id.endsWith('tympanic-membrane')).map((p) => p.final.positions);
  const earReport = { eardrumPointsInsideBone: round(share(eardrums.map((cloud) => cloud.filter(() => true)), bones), 3) };
  console.log(`ear report: ${JSON.stringify(earReport)}`);
  // The hand-made duct and nerves run beside the bones, not through them.
  const handMade = (id) => parts.filter((p) => p.id === id).map((p) => p.final.positions);
  const handMadeReport = {
    ...trunk.report,
    thoracicDuctPointsInsideBone: round(share(handMade('OHB-thoracic-duct'), bones), 3),
    phrenicNervePointsInsideBone: round(share([...handMade('OHB-left-phrenic-nerve'), ...handMade('OHB-right-phrenic-nerve')], bones), 3),
  };
  console.log(`hand-made report: ${JSON.stringify(handMadeReport)}`);

  // 5. The index: everything the app needs before it loads any geometry.
  const index = {
    formatVersion: 2,
    licenceNote:
      'This index holds names, ids, boxes and groupings from every source listed under "sources". Each part names its source, and its entry is under that source\'s licence; a set may hold parts of several sources. The licence of each source lies beside its files, in <source>/LICENSE.md.',
    sources: SOURCES,
    units: 'metres; x to the body\'s left, y up, z to the front; the floor is y = 0',
    layers: layerInfo,
    groups: Object.fromEntries(
      Object.entries(GROUPS).map(([id, g]) => [id, { layer: g.layer, name: g.name, color: g.color, ...(g.hiddenAtFirst ? { hiddenAtFirst: true } : {}) }]),
    ),
    parts: parts.map((p) => ({
      id: p.id,
      name: p.name,
      layer: p.layer,
      group: p.group,
      source: p.source,
      ...(p.schematic ? { schematic: true } : {}),
      ...(p.side ? { side: p.side } : {}),
      ...(p.kind ? { kind: p.kind } : {}),
      min: p.min,
      max: p.max,
      triangles: p.triangles,
    })),
    sets,
    aliases,
    // The structures the project knows it does not draw, with its reason: the search answers them.
    notDrawn: Object.entries(otherNames.notDrawn).map(([name, reason]) => ({ name, reason })),
    // What the audit describes: parts and sets. The joints of the Move mode do not change it.
    partsRevision: createHash('sha256').update(JSON.stringify([parts.map((p) => [p.id, p.name, p.layer, p.group, p.source, p.min, p.max, p.triangles]), sets])).digest('hex').slice(0, 12),
    reports: { zAnatomyFit: fitReport, ear: earReport, handMade: handMadeReport, takenTwice },
  };
  writeFileSync(
    join(outDir, 'LICENSE.md'),
    [
      '# Licences of this body model',
      '',
      'The model is put together from several sources. Each has a directory of its own, with its licence and credit in a LICENSE.md:',
      '',
      ...Object.entries(SOURCES).map(([id, source]) => `- ${id}/: ${`${source.name} ${source.release}`.trim()}, ${source.licence}`),
      '',
      index.licenceNote,
      '',
    ].join('\n'),
  );
  const body = JSON.stringify(index);
  const revision = createHash('sha256').update(body).digest('hex').slice(0, 12);
  writeFileSync(join(outDir, 'index.json'), JSON.stringify({ revision, ...index }) + '\n');
  // A layer file of an earlier build that this one did not write is stale.
  const written = new Set(layerInfo.flatMap((layer) => layer.files.map((f) => f.file)));
  for (const sourceId of Object.keys(SOURCES)) {
    if (!existsSync(join(outDir, sourceId))) continue;
    for (const file of readdirSync(join(outDir, sourceId))) {
      if (file.endsWith('.glb') && !written.has(`${sourceId}/${file}`)) rmSync(join(outDir, sourceId, file));
    }
  }
  // The joints of the Move mode, measured from the files just written; this enters them into the index and sets the revision.
  const moved = await writeJoints(outDir);
  console.log(`joints.json: ${moved.joints} joints; ${Object.entries(moved.chains).map(([id, c]) => `${id} ${c.parts.length} whole and ${c.mixed.length} mixed`).join(', ')}`);
  console.log(`index.json: ${parts.length} parts, ${sets.length} sets, revision ${moved.revision}`);
}

main().catch((error) => fail(error.stack ?? String(error)));
