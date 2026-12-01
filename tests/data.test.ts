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
import type { ModelIndex, PartInfo } from '../src/model/types';

const dataDir = join(__dirname, '..', 'public', 'data');
const index = JSON.parse(readFileSync(join(dataDir, 'index.json'), 'utf8')) as ModelIndex;
const catalog = new Catalog(index);
const part = (name: string): PartInfo | undefined => index.parts.find((p) => p.name === name);

describe('index.json', () => {
  it('has the six layers in order', () => {
    expect(index.layers.map((l) => l.id)).toEqual(['skeleton', 'muscles', 'nervous', 'vessels', 'organs', 'skin']);
  });

  it('names every source with its licence and credit', () => {
    expect(index.sources.bodyparts3d?.name).toBe('BodyParts3D');
    expect(index.sources.bodyparts3d?.licence).toBe('CC BY 4.0');
    expect(index.sources.bodyparts3d?.attribution).toContain('The Database Center for Life Science');
    expect(index.sources.schematic?.licence).toBe('MIT');
    for (const source of Object.values(index.sources)) {
      for (const field of ['name', 'url', 'licence', 'licenceUrl', 'attribution', 'note'] as const) {
        expect(source[field].length, `${source.name}: ${field}`).toBeGreaterThan(0);
      }
    }
  });

  it('has unique part ids, known layers, groups and sources, and sane bounds', () => {
    const ids = new Set<string>();
    const layers = new Set(index.layers.map((l) => l.id));
    for (const p of index.parts) {
      expect(ids.has(p.id), p.id).toBe(false);
      ids.add(p.id);
      expect(p.id).toMatch(/^(FMA\d+|OHB-[a-z-]+)$/);
      expect(layers.has(p.layer), p.name).toBe(true);
      expect(index.groups[p.group]?.layer, p.name).toBe(p.layer);
      expect(index.sources[p.source], p.name).toBeDefined();
      expect(p.triangles).toBeGreaterThan(0);
      for (let k = 0; k < 3; k++) {
        expect(p.min[k]!).toBeLessThanOrEqual(p.max[k]!);
        expect(p.min[k]!).toBeGreaterThan(-0.5);
        expect(p.max[k]!).toBeLessThan(2);
      }
    }
    expect(index.parts.length).toBeGreaterThan(1500);
  });

  it('marks hand-made parts, and only those, as schematic', () => {
    for (const p of index.parts) {
      expect(Boolean(p.schematic), p.name).toBe(p.source === 'schematic');
      expect(p.id.startsWith('OHB-'), p.name).toBe(p.source === 'schematic');
    }
  });

  it('counts parts per layer and per file correctly', () => {
    for (const layer of index.layers) {
      expect(index.parts.filter((p) => p.layer === layer.id).length, layer.id).toBe(layer.parts);
      for (const file of layer.files) {
        expect(file.file.startsWith(`${file.source}/`), file.file).toBe(true);
        expect(index.parts.filter((p) => p.layer === layer.id && p.source === file.source).length, file.file).toBe(file.parts);
      }
    }
  });

  it('stands on the floor, faces the front and keeps left on +x', () => {
    const body = catalog.bodyBounds();
    expect(body.min[1]).toBeCloseTo(0, 2);
    expect(body.max[1]).toBeGreaterThan(1.6);
    const centerX = (name: string) => (part(name)!.min[0] + part(name)!.max[0]) / 2;
    expect(centerX('left femur')).toBeGreaterThan(0);
    expect(centerX('right femur')).toBeLessThan(0);
    expect(centerX('spleen')).toBeGreaterThan(0);
    // The toes point to the front: +z.
    expect(part('distal phalanx of left big toe')!.max[2]).toBeGreaterThan(part('left calcaneus')!.max[2]);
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
    expect(part('left femur')?.layer).toBe('skeleton');
    expect(part('right biceps brachii')).toBeUndefined(); // the source splits it into heads
    expect(part('long head of right biceps brachii')?.layer).toBe('muscles');
    expect(part('right optic nerve')?.layer).toBe('nervous');
    expect(part('abdominal aorta')?.layer).toBe('vessels');
    expect(part('stomach')?.layer).toBe('organs');
    expect(part('skin')?.layer).toBe('skin');
    // For the flights into the nose and the ear.
    expect(part('right inferior nasal concha')?.layer).toBe('skeleton');
    expect(part('left temporal bone')?.layer).toBe('skeleton');
    expect(part('external ear')?.layer).toBe('skin');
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

describe('the hand-made ear', () => {
  const names = [
    'tympanic membrane (eardrum)',
    'malleus',
    'incus',
    'stapes',
    'auditory tube',
    'vestibule of ear',
    'cochlea',
    'anterior semicircular canal',
    'posterior semicircular canal',
    'lateral semicircular canal',
  ];

  it('has every part on both sides, as mirror images', () => {
    for (const name of names) {
      const left = part(`left ${name}`);
      const right = part(`right ${name}`);
      expect(left?.schematic, name).toBe(true);
      expect(right?.schematic, name).toBe(true);
      expect(left!.min[0]).toBeGreaterThan(0);
      expect(right!.max[0]).toBeLessThan(0);
      expect(right!.min[0]).toBeCloseTo(-left!.max[0], 3);
      expect(right!.max[1]).toBeCloseTo(left!.max[1], 3);
    }
  });

  it('puts the ossicles with the bones and the rest with the organs', () => {
    for (const name of ['malleus', 'incus', 'stapes']) expect(part(`left ${name}`)?.group).toBe('bone');
    expect(part('left cochlea')?.group).toBe('ear');
    expect(index.groups.ear?.layer).toBe('organs');
  });

  it('lies inside the temporal bone of its side, apart from the tube to the throat', () => {
    for (const side of ['left', 'right']) {
      const bone = part(`${side} temporal bone`)!;
      for (const name of names.filter((n) => n !== 'auditory tube')) {
        const p = part(`${side} ${name}`)!;
        for (let k = 0; k < 3; k++) {
          expect(p.min[k]!, `${side} ${name}`).toBeGreaterThanOrEqual(bone.min[k]! - 0.002);
          expect(p.max[k]!, `${side} ${name}`).toBeLessThanOrEqual(bone.max[k]! + 0.002);
        }
      }
    }
  });

  it('keeps its real size: a cochlea is about a centimetre, a stapes a few millimetres', () => {
    const size = (name: string) => Math.max(...part(name)!.max.map((v, k) => v - part(name)!.min[k]!));
    expect(size('left cochlea')).toBeGreaterThan(0.006);
    expect(size('left cochlea')).toBeLessThan(0.012);
    expect(size('left stapes')).toBeGreaterThan(0.002);
    expect(size('left stapes')).toBeLessThan(0.005);
  });

  it('is found by search, as parts and as sets', () => {
    const found = (text: string) => catalog.search(text).map((hit) => catalog.nameOf({ type: hit.type, index: hit.index }));
    expect(found('eardrum')).toContain('left tympanic membrane (eardrum)');
    expect(found('cochlea').slice(0, 2)).toEqual(['left cochlea', 'right cochlea']);
    expect(found('inner ear')[0]).toBe('inner ear');
    expect(catalog.partsOf(catalog.find('OHB-left-ear')!)).toHaveLength(10);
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

  const files = index.layers.flatMap((layer) => layer.files.map((file) => [file.file, layer.id, file] as const));

  it.each(files)('%s matches the index', async (_name, layerId, file) => {
    const bytes = readFileSync(join(dataDir, file.file));
    expect(bytes.byteLength).toBe(file.bytes);
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(file.sha256);
    const doc = await io.readBinary(new Uint8Array(bytes));
    const nodes = doc.getRoot().listNodes().filter((n) => n.getMesh());
    const expected = index.parts.filter((p) => p.layer === layerId && p.source === file.source);
    expect(nodes.map((n) => n.getName()).sort()).toEqual(expected.map((p) => p.id).sort());
    let triangles = 0;
    for (const node of nodes) {
      const primitive = node.getMesh()!.listPrimitives()[0]!;
      expect(primitive.getAttribute('NORMAL'), node.getName()).not.toBeNull();
      triangles += primitive.getIndices()!.getCount() / 3;
    }
    expect(triangles).toBe(file.triangles);
  });
});
