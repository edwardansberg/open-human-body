// Checks the committed model in public/data/: the index agrees with the
// layer files, and the things the product promises are really in the data.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import { beforeAll, describe, expect, it } from 'vitest';
import { PLACES } from '../src/content/places';
import { Catalog } from '../src/model/catalog';
import type { ModelIndex } from '../src/model/types';

const dataDir = join(__dirname, '..', 'public', 'data');
const index = JSON.parse(readFileSync(join(dataDir, 'index.json'), 'utf8')) as ModelIndex;
const catalog = new Catalog(index);

describe('index.json', () => {
  it('has the six layers in order', () => {
    expect(index.layers.map((l) => l.id)).toEqual(['skeleton', 'muscles', 'nervous', 'vessels', 'organs', 'skin']);
  });

  it('names its source and licence', () => {
    expect(index.source.name).toBe('BodyParts3D');
    expect(index.source.licence).toBe('CC BY 4.0');
    expect(index.source.attribution).toContain('The Database Center for Life Science');
  });

  it('has unique part ids, known layers and groups, and sane bounds', () => {
    const ids = new Set<string>();
    const layers = new Set(index.layers.map((l) => l.id));
    for (const part of index.parts) {
      expect(ids.has(part.id), part.id).toBe(false);
      ids.add(part.id);
      expect(part.id).toMatch(/^FMA\d+$/);
      expect(layers.has(part.layer), part.name).toBe(true);
      expect(index.groups[part.group]?.layer, part.name).toBe(part.layer);
      expect(part.triangles).toBeGreaterThan(0);
      for (let k = 0; k < 3; k++) {
        expect(part.min[k]!).toBeLessThanOrEqual(part.max[k]!);
        expect(part.min[k]!).toBeGreaterThan(-0.5);
        expect(part.max[k]!).toBeLessThan(2);
      }
    }
    expect(index.parts.length).toBeGreaterThan(1500);
  });

  it('counts parts per layer correctly', () => {
    for (const layer of index.layers) {
      expect(index.parts.filter((p) => p.layer === layer.id).length, layer.id).toBe(layer.parts);
    }
  });

  it('stands on the floor, faces the front and keeps left on +x', () => {
    const body = catalog.bodyBounds();
    expect(body.min[1]).toBeCloseTo(0, 2);
    expect(body.max[1]).toBeGreaterThan(1.6);
    const centerX = (name: string) => {
      const part = index.parts.find((p) => p.name === name)!;
      return (part.min[0] + part.max[0]) / 2;
    };
    expect(centerX('left femur')).toBeGreaterThan(0);
    expect(centerX('right femur')).toBeLessThan(0);
    expect(centerX('spleen')).toBeGreaterThan(0);
    // The toes point to the front: +z.
    const toe = index.parts.find((p) => p.name === 'distal phalanx of left big toe')!;
    const heel = index.parts.find((p) => p.name === 'left calcaneus')!;
    expect(toe.max[2]).toBeGreaterThan(heel.max[2]);
  });

  it('has valid sets that are not parts', () => {
    const ids = new Set(index.parts.map((p) => p.id));
    for (const set of index.sets) {
      expect(ids.has(set.id), set.name).toBe(false);
      expect(set.parts.length).toBeGreaterThanOrEqual(2);
      for (const i of set.parts) expect(index.parts[i], set.name).toBeDefined();
    }
  });

  it('contains what the product promises', () => {
    const layerOf = (name: string) => index.parts.find((p) => p.name === name)?.layer;
    expect(layerOf('left femur')).toBe('skeleton');
    expect(layerOf('right biceps brachii')).toBeUndefined(); // the source splits it into heads
    expect(layerOf('long head of right biceps brachii')).toBe('muscles');
    expect(layerOf('right optic nerve')).toBe('nervous');
    expect(layerOf('abdominal aorta')).toBe('vessels');
    expect(layerOf('stomach')).toBe('organs');
    expect(layerOf('skin')).toBe('skin');
    // For the flights into the nose and the ear.
    expect(layerOf('right inferior nasal concha')).toBe('skeleton');
    expect(layerOf('left temporal bone')).toBe('skeleton');
    expect(layerOf('external ear')).toBe('skin');
  });

  it('knows every part or set that a place selects', () => {
    for (const place of PLACES) {
      if (place.select) expect(catalog.find(place.select), `${place.id}: ${place.select}`).not.toBeNull();
    }
  });

  it('finds sets and parts through the catalog', () => {
    const hits = catalog.search('femur').map((hit) => catalog.nameOf({ type: hit.type, index: hit.index }));
    expect(hits.slice(0, 3)).toEqual(['femur', 'left femur', 'right femur']);
    const femur = catalog.find(index.sets.find((s) => s.name === 'femur')!.id)!;
    expect(catalog.partsOf(femur)).toHaveLength(2);
    expect(catalog.layersOf(femur)).toEqual(['skeleton']);
    expect(catalog.find('FMA0')).toBeNull();
  });
});

describe('layer files', () => {
  let io: NodeIO;
  beforeAll(async () => {
    await MeshoptDecoder.ready;
    io = new NodeIO()
      .registerExtensions([EXTMeshoptCompression, KHRMeshQuantization])
      .registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
  });

  it.each(index.layers.map((l) => [l.id, l] as const))('%s matches the index', async (_id, layer) => {
    const bytes = readFileSync(join(dataDir, layer.file));
    expect(bytes.byteLength).toBe(layer.bytes);
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(layer.sha256);
    const doc = await io.readBinary(new Uint8Array(bytes));
    const nodes = doc.getRoot().listNodes().filter((n) => n.getMesh());
    const expected = index.parts.filter((p) => p.layer === layer.id);
    expect(nodes.map((n) => n.getName()).sort()).toEqual(expected.map((p) => p.id).sort());
    let triangles = 0;
    for (const node of nodes) {
      const primitive = node.getMesh()!.listPrimitives()[0]!;
      expect(primitive.getAttribute('NORMAL'), node.getName()).not.toBeNull();
      triangles += primitive.getIndices()!.getCount() / 3;
    }
    expect(triangles).toBe(layer.triangles);
  });
});
