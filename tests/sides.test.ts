// Every part named left or right lies on its side of the body: no piece of it lies far across the middle line.
// Measured on the shipped meshes. Two kinds of part are let pass, each named below: the parts of an organ that lies
// across the middle line, whose left and right are the organ's, and the parts found on 2026-12-19 and not judged.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import { beforeAll, describe, expect, it } from 'vitest';
import type { ModelIndex } from '../src/model/types';

const dataDir = join(__dirname, '..', 'public', 'data');
const index = JSON.parse(readFileSync(join(dataDir, 'index.json'), 'utf8')) as ModelIndex;
/** Metres across the middle line, on the wrong side, beyond which a point is out of place. */
const ACROSS = 0.02;
/** Organs that lie across the middle line, by the model's own sets: their parts name the organ's sides, not the body's. */
const ACROSS_ORGANS = ['heart', 'liver'];
/**
 * Parts found across the middle line when this test was written, on 2026-12-19, other than the right fibular vein,
 * which the build now mends. Whether each is a fault is an anatomical call that was not made here, and nothing of
 * them was cut: they were shown to the owner session. Among them the right and the left ascending lumbar vein lie
 * mostly on each other's side; the right seventh costal cartilage reaches across by three points.
 */
const NOT_JUDGED = [
  'FMA3848', // second septal branch of right posterior interventricular artery
  'FMA71710', // left lobe branch of left hepatic artery
  'FMA15804', // lateral inferior segmental tributary of left hepatic vein
  'FMA4843', // right ascending lumbar vein
  'FMA4950', // left ascending lumbar vein
  'ZA-right-vagus-nerve',
  'FMA50872', // right pulmonary artery
  'FMA14781', // right gastro-epiploic artery
  'FMA15397', // right gastroepiploic vein
  'FMA4761', // left brachiocephalic vein
  'FMA14776', // right gastric artery
  'FMA46313', // right rectus capitis anterior
  'FMA8248', // right seventh costal cartilage
];

interface Found {
  id: string;
  name: string;
  points: number;
  across: number;
  farthest: number;
}

let found: Found[] = [];
/** Every part with a side that has a mesh, by id, with how far its farthest point lies across the middle line. */
const farthestOf = new Map<string, number>();

beforeAll(async () => {
  await MeshoptDecoder.ready;
  const io = new NodeIO().registerExtensions([EXTMeshoptCompression, KHRMeshQuantization]).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
  const byId = new Map(index.parts.map((p) => [p.id, p]));
  for (const layer of index.layers) {
    for (const file of layer.files) {
      const doc = await io.readBinary(new Uint8Array(readFileSync(join(dataDir, file.file))));
      for (const node of doc.getRoot().listNodes()) {
        const part = byId.get(node.getName());
        const primitive = node.getMesh()?.listPrimitives()[0];
        if (!part || !primitive || (part.side !== 'left' && part.side !== 'right')) continue;
        const m = node.getWorldMatrix();
        const positions = primitive.getAttribute('POSITION')!;
        const p = [0, 0, 0];
        // x runs to the body's left: a left part's wrong side is below nought, a right part's above.
        const wrong = part.side === 'left' ? -1 : 1;
        let across = 0;
        let farthest = 0;
        for (let i = 0; i < positions.getCount(); i++) {
          positions.getElement(i, p);
          const x = m[0]! * p[0]! + m[4]! * p[1]! + m[8]! * p[2]! + m[12]!;
          const beyond = wrong * x;
          if (beyond > ACROSS) across++;
          farthest = Math.max(farthest, beyond);
        }
        farthestOf.set(part.id, farthest);
        if (across > 0) found.push({ id: part.id, name: part.name, points: positions.getCount(), across, farthest });
      }
    }
  }
  found = found.sort((a, b) => (a.id < b.id ? -1 : 1));
}, 300_000);

const organParts = (name: string) => new Set(index.sets.find((s) => s.name === name)!.parts.map((i) => index.parts[i]!.id));

describe('the parts named left or right', () => {
  it('are measured, all of them', () => {
    const named = index.parts.filter((p) => p.side === 'left' || p.side === 'right').map((p) => p.id);
    expect([...farthestOf.keys()].sort()).toEqual(named.sort());
  });

  it('lie on their side of the body, but for the parts of the heart and the liver and those not judged', () => {
    const ofOrgans = new Set(ACROSS_ORGANS.flatMap((name) => [...organParts(name)]));
    const others = found.filter((f) => !ofOrgans.has(f.id)).map((f) => f.id);
    // A part that newly reaches across fails here.
    expect(others.filter((id) => !NOT_JUDGED.includes(id))).toEqual([]);
  });

  it('name as not judged only parts that still reach across, or nearly: a rebuild may move a point by a fraction of a millimetre', () => {
    // On 2026-12-19 the nearest of them, the right rectus capitis anterior, reached 20.02 mm across.
    for (const id of NOT_JUDGED) expect(farthestOf.get(id), id).toBeGreaterThan(ACROSS - 0.002);
  });

  it('let the parts of an organ pass only for an organ that lies across the middle line', () => {
    for (const name of ACROSS_ORGANS) {
      const ids = organParts(name);
      const parts = index.parts.filter((p) => ids.has(p.id));
      expect(Math.min(...parts.map((p) => p.min[0])), name).toBeLessThan(-ACROSS);
      expect(Math.max(...parts.map((p) => p.max[0])), name).toBeGreaterThan(ACROSS);
    }
  });

  it('hold the right fibular vein in the right leg', () => {
    const vein = index.parts.find((p) => p.id === 'FMA44885')!;
    expect(vein.max[0]).toBeLessThan(0);
    expect(found.some((f) => f.id === 'FMA44885')).toBe(false);
  });
});
