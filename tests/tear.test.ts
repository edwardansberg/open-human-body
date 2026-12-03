// How far the Move mode pulls a muscle apart where a limb leaves the trunk:
// the real meshes of the muscles between trunk and limb, bent by the real
// mover at the limits of the two movements that show it most.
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

interface Mesh {
  buffers: PoseBuffers;
  /** Three point numbers for each triangle. */
  triangles: Uint32Array;
}

/** The muscles that lie in a limb only in part: they run between trunk and limb. */
function spanning(chain: string): number[] {
  return joints.chains[chain]!.mixed.map((id) => index.parts.findIndex((p) => p.id === id)).filter((i) => i >= 0 && index.parts[i]!.group === 'muscle');
}

/** The muscles that hang on a joint of the shoulder girdle only in part: they run between the trunk and the shoulder blade, the collarbone or the arm. */
function hanging(jointId: string): number[] {
  return (joints.joints.find((j) => j.id === jointId)!.partly ?? []).map((id) => index.parts.findIndex((p) => p.id === id)).filter((i) => i >= 0 && index.parts[i]!.group === 'muscle');
}
const girdle = (side = 'left') => [...new Set([...hanging(`${side}-clavicle`), ...hanging(`${side}-scapula`), ...spanning(`${side}-arm`)])];
const degrees = (n: number) => (n * Math.PI) / 180;
/** The muscles that the spine carries or bends: all that reach above its lowest pin. */
const alongSpine = () => index.parts.map((_, i) => i).filter((i) => index.parts[i]!.group === 'muscle' && index.parts[i]!.max[1] > joints.column!.pins[0]!.point[1]);

const meshes = new Map<number, Mesh>();

beforeAll(async () => {
  await MeshoptDecoder.ready;
  const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization]).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
  const wanted = new Map([...girdle(), ...girdle('right'), ...spanning('left-leg'), ...spanning('right-leg'), ...alongSpine()].map((i) => [index.parts[i]!.id, i]));
  const layer = index.layers.find((l) => l.id === 'muscles')!;
  for (const file of layer.files) {
    const doc = await io.readBinary(new Uint8Array(readFileSync(join(dataDir, file.file))));
    for (const node of doc.getRoot().listNodes()) {
      const partIndex = wanted.get(node.getName());
      const primitive = node.getMesh()?.listPrimitives()[0];
      if (partIndex === undefined || !primitive) continue;
      const m = node.getWorldMatrix();
      const local = primitive.getAttribute('POSITION')!;
      const rest = new Float32Array(local.getCount() * 3);
      const p = [0, 0, 0];
      for (let i = 0; i < local.getCount(); i++) {
        local.getElement(i, p);
        rest[i * 3] = m[0]! * p[0]! + m[4]! * p[1]! + m[8]! * p[2]! + m[12]!;
        rest[i * 3 + 1] = m[1]! * p[0]! + m[5]! * p[1]! + m[9]! * p[2]! + m[13]!;
        rest[i * 3 + 2] = m[2]! * p[0]! + m[6]! * p[1]! + m[10]! * p[2]! + m[14]!;
      }
      meshes.set(partIndex, {
        buffers: { rest, positions: new Float32Array(rest), restNormals: null, normals: null, changed: () => {} },
        triangles: new Uint32Array(primitive.getIndices()!.getArray()!),
      });
    }
  }
});

const model = { poseBuffers: (i: number) => meshes.get(i)?.buffers ?? null, posed: (i: number) => meshes.get(i)?.buffers } as unknown as BodyModel;

/** By how many times the edges of the given parts are longer than at rest: the longest, and the one that only a thousandth exceed. */
function stretch(parts: readonly number[]): { longest: number; thousandth: number; worst: string } {
  const all: number[] = [];
  let longest = 0;
  let worst = '';
  for (const partIndex of parts) {
    const mesh = meshes.get(partIndex);
    if (!mesh) continue;
    const { rest, positions } = mesh.buffers;
    const length = (points: Float32Array, a: number, b: number) => Math.hypot(points[a * 3]! - points[b * 3]!, points[a * 3 + 1]! - points[b * 3 + 1]!, points[a * 3 + 2]! - points[b * 3 + 2]!);
    for (let t = 0; t < mesh.triangles.length; t += 3) {
      for (let e = 0; e < 3; e++) {
        const a = mesh.triangles[t + e]!;
        const b = mesh.triangles[t + ((e + 1) % 3)]!;
        const before = length(rest, a, b);
        if (before < 1e-5) continue;
        const ratio = length(positions, a, b) / before;
        all.push(ratio);
        if (ratio > longest) {
          longest = ratio;
          worst = index.parts[partIndex]!.name;
        }
      }
    }
  }
  all.sort((x, y) => x - y);
  return { longest, thousandth: all[Math.floor(all.length * 0.999)] ?? 0, worst };
}

describe('the muscles between trunk and limb', () => {
  it('are found in the layer files', () => {
    expect(spanning('left-arm').length).toBeGreaterThan(10);
    expect(spanning('left-leg').length).toBeGreaterThan(15);
    for (const i of [...spanning('left-arm'), ...spanning('left-leg')]) expect(meshes.has(i), index.parts[i]!.name).toBe(true);
  });

  // Before the muscles were drawn as bands (version 0.4.0) the longest edge was 22.0 times its rest length at the
  // shoulder and 19.2 at the hip, and one edge in a thousand was beyond 13.5 and 13.9 times. A muscle that is cut
  // where the limb leaves the trunk shows as a few edges of this kind.
  it('are not torn when the arm is raised sideways to its limit', () => {
    const mover = new Mover(catalog, model, joints);
    mover.setAngle('left-shoulder', 'abduction', (90 * Math.PI) / 180);
    const found = stretch(spanning('left-arm'));
    expect(found.longest, found.worst).toBeLessThan(6);
    expect(found.thousandth).toBeLessThan(4.5);
    // The broad muscle of the back, the worst before: 16.3 times.
    expect(stretch([index.parts.findIndex((p) => p.name === 'left latissimus dorsi muscle')]).thousandth).toBeLessThan(2.5);
  });

  it('are not torn when the hip is bent to its limit', () => {
    const mover = new Mover(catalog, model, joints);
    mover.setAngle('left-hip', 'flexion', (130 * Math.PI) / 180);
    const found = stretch(spanning('left-leg'));
    expect(found.longest, found.worst).toBeLessThan(6);
    expect(found.thousandth).toBeLessThan(4.5);
    // A muscle of the back of the thigh, the worst before: 18.3 times.
    expect(stretch([index.parts.findIndex((p) => p.name === 'left semitendinosus')]).thousandth).toBeLessThan(2.5);
  });

  it('keep the end on the trunk where it is and take the far end with the limb', () => {
    const hip = joints.joints.find((j) => j.id === 'left-hip')!;
    const part = index.parts.findIndex((p) => p.name === 'left semitendinosus');
    const { rest, positions } = meshes.get(part)!.buffers;
    const mover = new Mover(catalog, model, joints);
    mover.setAngle('left-hip', 'flexion', Math.PI / 2);
    // The highest point lies at the pelvis and stays; the lowest lies below the knee and turns a right angle around the hip.
    let top = 0;
    let bottom = 0;
    for (let k = 0; k < rest.length / 3; k++) {
      if (rest[k * 3 + 1]! > rest[top * 3 + 1]!) top = k;
      if (rest[k * 3 + 1]! < rest[bottom * 3 + 1]!) bottom = k;
    }
    const moved = (k: number) => Math.hypot(positions[k * 3]! - rest[k * 3]!, positions[k * 3 + 1]! - rest[k * 3 + 1]!, positions[k * 3 + 2]! - rest[k * 3 + 2]!);
    expect(moved(top)).toBeLessThan(0.001);
    const radius = Math.hypot(rest[bottom * 3]! - hip.point[0], rest[bottom * 3 + 1]! - hip.point[1], rest[bottom * 3 + 2]! - hip.point[2]);
    const now = Math.hypot(positions[bottom * 3]! - hip.point[0], positions[bottom * 3 + 1]! - hip.point[1], positions[bottom * 3 + 2]! - hip.point[2]);
    expect(Math.abs(now - radius)).toBeLessThan(0.001);
    expect(moved(bottom)).toBeGreaterThan(radius);
    // Back at rest every point is where it was.
    mover.rest();
    for (let i = 0; i < rest.length; i++) expect(Math.abs(positions[i]! - rest[i]!)).toBeLessThan(1e-6);
  });

  it('take the knee with them when both joints are bent', () => {
    const part = index.parts.findIndex((p) => p.name === 'left semitendinosus');
    const mover = new Mover(catalog, model, joints);
    mover.setAngle('left-knee', 'flexion', Math.PI / 2);
    mover.setAngle('left-hip', 'flexion', Math.PI / 3);
    expect(stretch([part]).thousandth).toBeLessThan(3);
  });
});

describe('the muscles between the trunk and the shoulder girdle', () => {
  const named = (name: string) => index.parts.findIndex((p) => p.name === name);

  it('are found in the layer files', () => {
    for (const name of ['ascending part of left trapezius', 'left rhomboid major', 'left levator scapulae', 'left serratus anterior', 'left pectoralis minor']) {
      expect(hanging('left-scapula'), name).toContain(named(name));
    }
    expect(hanging('left-clavicle')).toContain(named('left subclavius'));
    for (const i of girdle()) expect(meshes.has(i), index.parts[i]!.name).toBe(true);
  });

  it('are not torn when the shoulder blade turns upwards under the raised arm', () => {
    const mover = new Mover(catalog, model, joints);
    mover.setAngle('left-shoulder', 'abduction', degrees(90));
    mover.setAngle('left-scapula', 'upward rotation', degrees(60));
    // Measured when the two joints were added: the longest edge 4.8 times its rest length, in the smaller rhomboid, and one in a thousand beyond 4.3.
    const found = stretch(girdle());
    expect(found.longest, found.worst).toBeLessThan(6);
    expect(found.thousandth).toBeLessThan(5);
  });

  it('are not torn when the shoulder is raised and drawn forwards', () => {
    const mover = new Mover(catalog, model, joints);
    mover.setAngle('left-clavicle', 'elevation', degrees(30));
    mover.setAngle('left-clavicle', 'protraction', degrees(20));
    // Measured: the longest edge 3.1 times its rest length, in the pectoralis minor, and one in a thousand beyond 2.9.
    const found = stretch(girdle());
    expect(found.longest, found.worst).toBeLessThan(4.5);
    expect(found.thousandth).toBeLessThan(4);
  });

  it('carry the arm above the shoulder', () => {
    const mover = new Mover(catalog, model, joints);
    const shoulder = mover.joint('left-shoulder')!;
    const elbow = mover.joint('left-elbow')!;
    mover.setAngle('left-shoulder', 'abduction', degrees(90));
    const level = mover.placeOf(elbow, 'flexion').point[1] - mover.placeOf(shoulder, 'flexion').point[1];
    mover.setAngle('left-scapula', 'upward rotation', degrees(60));
    const raised = mover.placeOf(elbow, 'flexion').point[1] - mover.placeOf(shoulder, 'flexion').point[1];
    expect(Math.abs(level)).toBeLessThan(0.08);
    expect(raised).toBeGreaterThan(0.15);
  });

  it('keep the end on the spine where it is, and go back to rest', () => {
    const part = named('ascending part of left trapezius');
    const { rest, positions } = meshes.get(part)!.buffers;
    const mover = new Mover(catalog, model, joints);
    mover.setAngle('left-scapula', 'upward rotation', degrees(60));
    mover.setAngle('left-clavicle', 'elevation', degrees(20));
    // The point nearest the middle of the body lies on the spine and stays; the outermost lies on the shoulder blade and goes with it.
    let inner = 0;
    let outer = 0;
    for (let k = 0; k < rest.length / 3; k++) {
      if (rest[k * 3]! < rest[inner * 3]!) inner = k;
      if (rest[k * 3]! > rest[outer * 3]!) outer = k;
    }
    const moved = (k: number) => Math.hypot(positions[k * 3]! - rest[k * 3]!, positions[k * 3 + 1]! - rest[k * 3 + 1]!, positions[k * 3 + 2]! - rest[k * 3 + 2]!);
    expect(moved(inner)).toBeLessThan(0.001);
    expect(moved(outer)).toBeGreaterThan(0.02);
    mover.rest();
    for (let i = 0; i < rest.length; i++) expect(Math.abs(positions[i]! - rest[i]!)).toBeLessThan(1e-6);
  });
});

describe('the right side', () => {
  // The four poses of the left side, made on the right. The model's two sides are not mirror images of one
  // another, so the figures differ a little: the left side's are in the tests above, these were measured on
  // 2026-12-03. Each holds the bound of its left twin.
  const poses: [string, [string, string, number][], () => number[], number, number, number, number][] = [
    ['the arm raised sideways', [['right-shoulder', 'abduction', 90]], () => spanning('right-arm'), 6, 4.5, 4.8, 4.0],
    ['the hip bent', [['right-hip', 'flexion', 130]], () => spanning('right-leg'), 6, 4.5, 4.1, 3.1],
    ['the blade turned under the raised arm', [['right-shoulder', 'abduction', 90], ['right-scapula', 'upward rotation', 60]], () => girdle('right'), 6, 5, 5.0, 4.4],
    ['the shoulder raised and drawn forwards', [['right-clavicle', 'elevation', 30], ['right-clavicle', 'protraction', 20]], () => girdle('right'), 4.5, 4, 3.3, 3.0],
  ];

  it('has as many muscles between trunk and limb as the left', () => {
    for (const i of [...girdle('right'), ...spanning('right-leg')]) expect(meshes.has(i), index.parts[i]!.name).toBe(true);
    expect(Math.abs(spanning('right-arm').length - spanning('left-arm').length)).toBeLessThanOrEqual(2);
    expect(Math.abs(spanning('right-leg').length - spanning('left-leg').length)).toBeLessThanOrEqual(2);
    expect(Math.abs(girdle('right').length - girdle().length)).toBeLessThanOrEqual(2);
  });

  it.each(poses)('is not torn with %s', (_name, turns, parts, longest, thousandth, wasLongest, wasThousandth) => {
    const mover = new Mover(catalog, model, joints);
    for (const [joint, axis, angle] of turns) mover.setAngle(joint, axis, degrees(angle));
    const found = stretch(parts());
    if (process.env.OHB_MEASURE) console.log(_name, found.longest.toFixed(2), found.thousandth.toFixed(2), found.worst, parts().length);
    expect(found.longest, found.worst).toBeLessThan(longest);
    expect(found.thousandth).toBeLessThan(thousandth);
    // And close to what was measured, so that a change shows.
    expect(Math.abs(found.longest - wasLongest)).toBeLessThan(0.5);
    expect(Math.abs(found.thousandth - wasThousandth)).toBeLessThan(0.5);
  });
});

describe('the muscles along the spine', () => {
  // The longest edge of a muscle against its rest length, and the one that only a thousandth exceed, measured when the spine was added.
  const measured: [string, string, number, number, number][] = [
    ['trunk', 'flexion', 90, 3.1, 1.5],
    ['trunk', 'flexion', -30, 1.4, 1.2],
    ['trunk', 'lateral flexion', 30, 2.8, 1.4],
    ['trunk', 'rotation', 30, 3.5, 1.7],
    ['neck', 'flexion', 45, 1.6, 1.3],
    ['neck', 'flexion', -45, 2.2, 1.3],
    ['neck', 'lateral flexion', 45, 2.2, 1.3],
    ['neck', 'rotation', 80, 4.1, 2.6],
    // To the right, measured on 2026-12-03.
    ['trunk', 'lateral flexion', -30, 2.7, 1.4],
    ['trunk', 'rotation', -30, 3.6, 1.7],
    ['neck', 'lateral flexion', -45, 2.1, 1.3],
    ['neck', 'rotation', -80, 4.0, 2.6],
  ];

  it('are found in the layer files', () => {
    expect(alongSpine().length).toBeGreaterThan(300);
    for (const i of alongSpine()) expect(meshes.has(i), index.parts[i]!.name).toBe(true);
  });

  it('are not torn at the limits of the trunk and the neck', () => {
    const mover = new Mover(catalog, model, joints);
    for (const [joint, axis, angle, longest, thousandth] of measured) {
      mover.setAngle(joint, axis, degrees(angle));
      const found = stretch(alongSpine());
      if (process.env.OHB_MEASURE) console.log(joint, axis, angle, found.longest.toFixed(2), found.thousandth.toFixed(2), found.worst);
      expect(found.longest, `${joint} ${axis} ${angle}: ${found.worst}`).toBeLessThan(longest * 1.2 + 0.1);
      expect(found.thousandth, `${joint} ${axis} ${angle}`).toBeLessThan(thousandth * 1.15 + 0.1);
      mover.rest();
    }
    // Back at rest every point is where it was.
    for (const i of alongSpine()) {
      const { rest, positions } = meshes.get(i)!.buffers;
      for (let k = 0; k < rest.length; k++) if (Math.abs(positions[k]! - rest[k]!) > 1e-6) throw new Error(`${index.parts[i]!.name} is not back at rest`);
    }
  }, 120000);
});

describe('the muscles under the tongue', () => {
  it('hold to the hyoid bone and go with the chin when the mouth opens', () => {
    const jaw = joints.joints.find((j) => j.id === 'jaw')!;
    expect(jaw.ties!.map((t) => index.parts.find((p) => p.id === t.part)!.name.replace(/^(left|right) /, '')).sort()).toEqual(['digastric', 'digastric', 'genioglossus', 'genioglossus', 'geniohyoid', 'geniohyoid', 'mylohyoid', 'mylohyoid']);
    const mover = new Mover(catalog, model, joints);
    mover.setAngle('jaw', 'opening', degrees(25));
    for (const tie of jaw.ties!) {
      const partIndex = index.parts.findIndex((p) => p.id === tie.part);
      const name = index.parts[partIndex]!.name;
      const { rest, positions } = meshes.get(partIndex)!.buffers;
      // How far the points within 3 mm of some places have moved: the least and the most.
      const moved = (places: readonly (readonly number[])[]) => {
        let least = Infinity;
        let most = 0;
        for (let i = 0; i < rest.length; i += 3) {
          if (!places.some((p) => Math.hypot(rest[i]! - p[0]!, rest[i + 1]! - p[1]!, rest[i + 2]! - p[2]!) < 0.003)) continue;
          const d = Math.hypot(positions[i]! - rest[i]!, positions[i + 1]! - rest[i + 1]!, positions[i + 2]! - rest[i + 2]!);
          least = Math.min(least, d);
          most = Math.max(most, d);
        }
        return { least, most };
      };
      // Where it touches the hyoid bone, the tongue or the skull it stays; where it touches the mandible it goes with it.
      // The mylohyoid is a sheet with the mandible along both its sides: there the two ends lie 12 mm apart and its staying end moves 5 mm.
      expect(moved(tie.stays).most, name).toBeLessThan(0.006);
      expect(moved(tie.turns).least, name).toBeGreaterThan(0.008);
      // Before the muscles were tied (version 0.4.0) they went with the jaw whole, 3.5 cm off the hyoid bone.
      // Their longest edge is now at most 6.6 times its rest length (the right genioglossus).
      expect(stretch([partIndex]).longest, name).toBeLessThan(8);
    }
    mover.rest();
  });
});
