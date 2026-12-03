// The skin and the fasciae where a limb leaves the trunk: the real meshes,
// bent by the real mover. They are one sheet from the chest onto the arm and
// from the hip onto the thigh, and the Move mode draws them out over a
// hand's breadth there (WRAP_BAND in src/viewer/mover.ts).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import { beforeAll, describe, expect, it } from 'vitest';
import { Catalog } from '../src/model/catalog';
import type { JointsFile } from '../src/model/movement';
import type { ModelIndex } from '../src/model/types';
import type { BodyModel, PoseBuffers } from '../src/viewer/body-model';
import { Mover } from '../src/viewer/mover';

const dataDir = join(__dirname, '..', 'public', 'data');
const index = JSON.parse(readFileSync(join(dataDir, 'index.json'), 'utf8')) as ModelIndex;
const joints = JSON.parse(readFileSync(join(dataDir, 'joints.json'), 'utf8')) as JointsFile;
const catalog = new Catalog(index);
const meshes = new Map<number, { buffers: PoseBuffers; triangles: Uint32Array }>();

beforeAll(async () => {
  await MeshoptDecoder.ready;
  const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization]).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
  const wanted = new Map(index.parts.map((p, i) => [p.id, i] as const).filter(([, i]) => index.parts[i]!.group === 'skin' || index.parts[i]!.group === 'fascia'));
  for (const layer of index.layers) {
    for (const file of layer.files) {
      const doc = await io.readBinary(new Uint8Array(readFileSync(join(dataDir, file.file))));
      for (const node of doc.getRoot().listNodes()) {
        const partIndex = wanted.get(node.getName());
        const mesh = node.getMesh();
        if (partIndex === undefined || !mesh) continue;
        const m = node.getWorldMatrix();
        const chunks: Float32Array[] = [];
        const tris: number[] = [];
        let base = 0;
        for (const primitive of mesh.listPrimitives()) {
          const local = primitive.getAttribute('POSITION')!;
          const rest = new Float32Array(local.getCount() * 3);
          const p = [0, 0, 0];
          for (let i = 0; i < local.getCount(); i++) {
            local.getElement(i, p);
            rest[i * 3] = m[0]! * p[0]! + m[4]! * p[1]! + m[8]! * p[2]! + m[12]!;
            rest[i * 3 + 1] = m[1]! * p[0]! + m[5]! * p[1]! + m[9]! * p[2]! + m[13]!;
            rest[i * 3 + 2] = m[2]! * p[0]! + m[6]! * p[1]! + m[10]! * p[2]! + m[14]!;
          }
          chunks.push(rest);
          for (const t of primitive.getIndices()!.getArray()!) tris.push(t + base);
          base += local.getCount();
        }
        const rest = new Float32Array(base * 3);
        let o = 0;
        for (const c of chunks) {
          rest.set(c, o);
          o += c.length;
        }
        meshes.set(partIndex, { buffers: { rest, positions: new Float32Array(rest), restNormals: null, normals: null, changed: () => {} }, triangles: new Uint32Array(tris) });
      }
    }
  }
});

const model = { poseBuffers: (i: number) => meshes.get(i)?.buffers ?? null, posed: (i: number) => meshes.get(i)?.buffers } as unknown as BodyModel;
const part = (name: string) => index.parts.findIndex((p) => p.name === name);
const degrees = (n: number) => (n * Math.PI) / 180;

/**
 * By how many times the edges of a part are longer than at rest: the longest, and the one that only a thousandth exceed.
 * With a box (x from, x to, y from, y to, at rest) only the edges that lie in it.
 */
function stretch(partIndex: number, box?: readonly number[]): { longest: number; thousandth: number } {
  const mesh = meshes.get(partIndex)!;
  const { rest, positions } = mesh.buffers;
  const inside = (k: number) => !box || (rest[k * 3]! >= box[0]! && rest[k * 3]! <= box[1]! && rest[k * 3 + 1]! >= box[2]! && rest[k * 3 + 1]! <= box[3]!);
  const length = (points: Float32Array, a: number, b: number) => Math.hypot(points[a * 3]! - points[b * 3]!, points[a * 3 + 1]! - points[b * 3 + 1]!, points[a * 3 + 2]! - points[b * 3 + 2]!);
  const all: number[] = [];
  for (let t = 0; t < mesh.triangles.length; t += 3) {
    for (let e = 0; e < 3; e++) {
      const a = mesh.triangles[t + e]!;
      const b = mesh.triangles[t + ((e + 1) % 3)]!;
      if (!inside(a) || !inside(b)) continue;
      const before = length(rest, a, b);
      if (before < 1e-5) continue;
      all.push(length(positions, a, b) / before);
    }
  }
  all.sort((x, y) => x - y);
  return { longest: all[all.length - 1] ?? 0, thousandth: all[Math.floor(all.length * 0.999)] ?? 0 };
}


/** How far the points of a part that lie in a box at rest have moved, at most, in metres. */
function moved(partIndex: number, box: readonly number[]): number {
  const { rest, positions } = meshes.get(partIndex)!.buffers;
  let most = 0;
  for (let k = 0; k < rest.length / 3; k++) {
    if (rest[k * 3]! < box[0]! || rest[k * 3]! > box[1]! || rest[k * 3 + 1]! < box[2]! || rest[k * 3 + 1]! > box[3]!) continue;
    most = Math.max(most, Math.hypot(positions[k * 3]! - rest[k * 3]!, positions[k * 3 + 1]! - rest[k * 3 + 1]!, positions[k * 3 + 2]! - rest[k * 3 + 2]!));
  }
  return most;
}

const measure = process.env.OHB_MEASURE === '1';
/** Around the left shoulder and around the left hip: x from, x to, y from, y to. */
const SHOULDER = [0.05, 0.45, 1.15, 1.6];
const HIP = [0, 0.35, 0.6, 1.15];

describe('the skin and the fasciae between trunk and limb', () => {
  const skin = part('skin');

  it('are found in the layer files', () => {
    expect(meshes.has(skin)).toBe(true);
    for (const name of ['left brachial fascia', 'left fascia lata']) expect(meshes.has(part(name)), name).toBe(true);
  });

  // With the narrow step of version 0.4.0 the longest edge of the skin was 20.2 times its rest length at the raised
  // arm and one in a thousandth was beyond 16.6 times; the sleeve of fascia around the upper arm 14.4 and 13.9.
  it('are drawn out and not cut when the arm is raised sideways', () => {
    const mover = new Mover(catalog, model, joints);
    mover.setAngle('left-shoulder', 'abduction', degrees(90));
    const found = { skin: stretch(skin, SHOULDER), sleeve: stretch(part('left brachial fascia')) };
    if (measure) console.log('arm sideways', JSON.stringify(found));
    expect(found.skin.longest).toBeLessThan(9.5);
    expect(found.skin.thousandth).toBeLessThan(8.7);
    expect(found.sleeve.longest).toBeLessThan(6.4);
    expect(found.sleeve.thousandth).toBeLessThan(6.1);
    mover.rest();
  });

  // Before: the skin 11.7 and 8.8, the fascia of the thigh 12.2 and 10.7.
  it('are drawn out and not cut when the hip is bent', () => {
    const mover = new Mover(catalog, model, joints);
    mover.setAngle('left-hip', 'flexion', degrees(90));
    const found = { skin: stretch(skin, HIP), lata: stretch(part('left fascia lata')) };
    if (measure) console.log('hip bent', JSON.stringify(found));
    expect(found.skin.longest).toBeLessThan(10.9);
    expect(found.skin.thousandth).toBeLessThan(6.5);
    expect(found.lata.longest).toBeLessThan(7.4);
    expect(found.lata.thousandth).toBeLessThan(4.6);
    mover.rest();
  });

  // The model is not the same on both sides: an independent review measured the right side, which the builder had
  // not, and found it drawn out further, most of all the fascia of the thigh (8.3 against 6.1).
  it('are drawn out and not cut on the right side either', () => {
    const mirror = (box: readonly number[]) => [-box[1]!, -box[0]!, box[2]!, box[3]!];
    const mover = new Mover(catalog, model, joints);
    mover.setAngle('right-shoulder', 'abduction', degrees(90));
    const arm = { skin: stretch(skin, mirror(SHOULDER)), sleeve: stretch(part('right brachial fascia')) };
    mover.rest();
    mover.setAngle('right-hip', 'flexion', degrees(90));
    const hip = { skin: stretch(skin, mirror(HIP)), lata: stretch(part('right fascia lata')) };
    mover.rest();
    if (measure) console.log('right side', JSON.stringify({ arm, hip }));
    expect(arm.skin.longest).toBeLessThan(9.5);
    expect(arm.skin.thousandth).toBeLessThan(8.7);
    expect(arm.sleeve.longest).toBeLessThan(6.9);
    expect(arm.sleeve.thousandth).toBeLessThan(6.1);
    expect(hip.skin.longest).toBeLessThan(10.9);
    expect(hip.skin.thousandth).toBeLessThan(6.5);
    expect(hip.lata.longest).toBeLessThan(9.3);
    expect(hip.lata.thousandth).toBeLessThan(4.6);
  });

  it('leave the other limbs and the far side of the trunk where they are', () => {
    const mover = new Mover(catalog, model, joints);
    mover.setAngle('left-shoulder', 'abduction', degrees(90));
    // The right half of the body, and the left leg beside which the hand hung.
    const arm = { right: moved(skin, [-1, -0.03, 0, 2]), leg: moved(skin, [0, 0.2, 0, 0.8]), chest: moved(skin, [0, 0.12, 1.1, 1.45]) };
    mover.rest();
    mover.setAngle('left-hip', 'flexion', degrees(90));
    const hip = { right: moved(skin, [-1, -0.03, 0, 2]), arm: moved(skin, [0.3, 1, 0.7, 2]), belly: moved(skin, [0, 0.1, 1.05, 1.2]) };
    if (measure) console.log('others', JSON.stringify({ arm, hip }));
    expect(arm.right).toBeLessThan(0.001);
    expect(arm.leg).toBeLessThan(0.001);
    // The middle of the chest, a hand's breadth from the arm, is all but still.
    expect(arm.chest).toBeLessThan(0.005);
    expect(hip.right).toBeLessThan(0.001);
    expect(hip.arm).toBeLessThan(0.001);
    mover.rest();
    expect(moved(skin, [-1, 1, 0, 2])).toBe(0);
  });
});
