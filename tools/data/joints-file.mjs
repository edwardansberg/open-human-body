// Writes public/data/joints.json from the built model.
//
//   node tools/data/joints-file.mjs      (npm run data:joints)
//
// The joints of the Move mode are measured from the bones as the app gets
// them: this script reads the layer files and the index in public/data,
// measures (tools/data/joints.mjs), writes joints.json, and enters the file
// and the model's new revision into index.json. The data build runs it as
// its last step, so both ways give the same result. It needs no download
// and no Blender: a change to the list of joints is rebuilt with this
// script alone.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import { measureJoints } from './joints.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

/**
 * @param {string} outDir the directory with index.json and the layer files
 * @returns {Promise<{ revision: string, joints: number, chains: Record<string, { parts: string[], mixed: string[] }> }>}
 */
export async function writeJoints(outDir) {
  await MeshoptDecoder.ready;
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
  const { revision: _old, ...index } = JSON.parse(readFileSync(join(outDir, 'index.json'), 'utf8'));
  const byId = new Map(index.parts.map((part) => [part.id, part]));

  // Every part's points in the model's space: the files store small integers with scale and offset on the node.
  const parts = [];
  for (const file of index.layers.flatMap((layer) => layer.files)) {
    const document = await io.read(join(outDir, file.file));
    for (const node of document.getRoot().listNodes()) {
      const part = byId.get(node.getName());
      const mesh = node.getMesh();
      if (!part || !mesh) continue;
      const m = node.getWorldMatrix();
      const chunks = [];
      for (const primitive of mesh.listPrimitives()) {
        const position = primitive.getAttribute('POSITION');
        const points = new Float32Array(position.getCount() * 3);
        const p = [0, 0, 0];
        for (let i = 0; i < position.getCount(); i++) {
          position.getElement(i, p);
          points[i * 3] = m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12];
          points[i * 3 + 1] = m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13];
          points[i * 3 + 2] = m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14];
        }
        chunks.push(points);
      }
      const positions = new Float32Array(chunks.reduce((n, c) => n + c.length, 0));
      let offset = 0;
      for (const chunk of chunks) {
        positions.set(chunk, offset);
        offset += chunk.length;
      }
      parts.push({ id: part.id, name: part.name, side: part.side, group: part.group, positions });
    }
  }
  if (parts.length !== index.parts.length) {
    throw new Error(`the layer files hold ${parts.length} parts and the index ${index.parts.length}: run "npm run data:build" first`);
  }
  // In the order of the index, whatever the order of the files.
  const order = new Map(index.parts.map((part, i) => [part.id, i]));
  parts.sort((a, b) => order.get(a.id) - order.get(b.id));

  const movement = measureJoints(parts);
  const text =
    JSON.stringify(
      {
        formatVersion: 1,
        about:
          'Joints of the Move mode. Points and axes are measured from the bones of this model, in its units and axes; "measured" says how. A positive angle around an axis is the movement the axis is named after. "zone" is the stretch on both sides of the joint over which a part bends, set by eye. "chains" lists the parts of each limb: "parts" lie in it whole, "mixed" in part. "bones" are the bones as lines and points with their limb and their "reach", a little more than the distance in metres from the bone to the skin over it, set by eye. A point of a mixed part belongs to the limb of the nearest bone; beyond its reach a bone counts as farther away than it is, by "beyond" times the excess, so that a thin limb beside a thick one does not take its skin. "column" is the spine: its "pins" from the sacrum upwards, each with the vertebra that stands on it and the stretch over which bone and cartilage bend at it; "levels" says for each vertebra how many pins lie under it; "bends" lists the bones and cartilages that bend with the column by their height. A joint with "pins" turns the pins from "first" on, each by its share of the angle. Fingers and toes: a joint with "leads" turns nothing itself; it leads the joints listed there, one for each joint of each finger or toe. Such a led joint names its leader in "of" and its finger or toe in "ray", and turns by the leader\'s angle times its "gear" for the axis, the first number for a negative angle and the second for a positive one; it turns only the points whose nearest bone has the same "ray", blended with the neighbouring fingers over "band" metres, set by eye. "bentAtRest" is the bend measured in the model\'s resting pose, and "ends" are the angles from straight at which the joints of a finger end. An axis in "bySlider" has no handle in the view. The sole: a joint with "block" turns only the points whose nearest bone has the same "block", the bones of the foot without the talus, blended over "band" metres; its axis passes through "pivot", and its "point" is only the height from which points are asked. The "ties" of the jaw are the muscles under the tongue: each with places where it touches the mandible, "turns", and places where it touches the hyoid bone, the tongue or the skull, "stays"; a point of such a muscle turns by how near it lies to which. The chain "head" has no joint: it lists what goes with the skull. See docs/dev/add-a-movement.md.',
        joints: movement.joints,
        chains: movement.chains,
        column: movement.column,
        beyond: movement.beyond,
        bones: movement.bones,
      },
      null,
      1,
    ) + '\n';
  writeFileSync(join(outDir, 'joints.json'), text);

  // The index names the file; the model's revision is the hash of the index, so it follows.
  index.movement = { file: 'joints.json', bytes: Buffer.byteLength(text), sha256: createHash('sha256').update(text).digest('hex') };
  const revision = createHash('sha256').update(JSON.stringify(index)).digest('hex').slice(0, 12);
  writeFileSync(join(outDir, 'index.json'), JSON.stringify({ revision, ...index }) + '\n');
  return { revision, joints: movement.joints.length, chains: movement.chains };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = await writeJoints(join(root, 'public', 'data'));
  console.log(
    `joints.json: ${result.joints} joints; ${Object.entries(result.chains)
      .map(([id, chain]) => `${id} ${chain.parts.length} whole and ${chain.mixed.length} mixed`)
      .join(', ')}`,
  );
  console.log(`index.json: revision ${result.revision}`);
}
