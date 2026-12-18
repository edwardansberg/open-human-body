// Checks the committed model in public/data/: the index agrees with the
// layer files, and the things the product promises are really in the data.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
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
const audit = JSON.parse(readFileSync(join(__dirname, '..', 'docs', 'audit', 'summary.json'), 'utf8')) as {
  modelRevision: string;
  takenIds: string[];
  standardList: { structures: number; missing: number };
};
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
    expect(index.sources['z-anatomy']?.licence).toBe('CC BY-SA 4.0');
    expect(index.sources['z-anatomy']?.attribution).toContain('Z-Anatomy');
    expect(index.sources['z-anatomy']?.attribution).toContain('BodyParts3D');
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
      expect(p.id).toMatch(/^(FMA\d+|(OHB|ZA)-[a-z0-9-]+)$/);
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
    'common crus of semicircular canals',
  ];

  it('has all eleven parts on both sides, as mirror images', () => {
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

  it('has an eardrum whose middle closes the bony canal, by the measurement of the build', () => {
    // The model's canal is narrower than a real eardrum, so the rim lies in
    // the bone; if all of it did, the eardrum would be in the wrong place.
    const inside = index.reports.ear.eardrumPointsInsideBone!;
    expect(inside).toBeGreaterThan(0.2);
    expect(inside).toBeLessThan(0.8);
  });

  it('joins the anterior and the posterior canal in the common crus', () => {
    for (const side of ['left', 'right']) {
      const crus = part(`${side} common crus of semicircular canals`)!;
      for (const name of ['anterior semicircular canal', 'posterior semicircular canal', 'vestibule of ear']) {
        const other = part(`${side} ${name}`)!;
        // The boxes touch or overlap on every axis.
        for (let k = 0; k < 3; k++) {
          expect(crus.min[k]! <= other.max[k]! + 0.0005 && other.min[k]! <= crus.max[k]! + 0.0005, `${side} ${name}`).toBe(true);
        }
      }
    }
  });

  it('is found by search, as parts and as sets', () => {
    const found = (text: string) => catalog.search(text).map((hit) => catalog.nameOf({ type: hit.type, index: hit.index }));
    expect(found('eardrum')).toContain('left tympanic membrane (eardrum)');
    expect(found('cochlea')).toEqual(expect.arrayContaining(['left cochlea', 'right cochlea']));
    expect(found('inner ear')[0]).toBe('inner ear');
    expect(catalog.partsOf(catalog.find('OHB-left-ear')!)).toHaveLength(11);
  });
});

describe('the parts from Z-Anatomy', () => {
  const zParts = index.parts.filter((p) => p.source === 'z-anatomy');
  const box = (parts: PartInfo[]) => catalog.boundsOf(parts.map((p) => index.parts.indexOf(p)));
  const inside = (p: PartInfo, outer: ReturnType<typeof box>, slack: number) =>
    [0, 1, 2].every((k) => p.min[k]! >= outer.min[k]! - slack && p.max[k]! <= outer.max[k]! + slack);

  it('are exactly what the audit says was taken, with ids of their own and no name the model had', () => {
    // Nothing may be lost between the audit's list, the export and the build.
    expect(zParts.map((p) => p.id).sort()).toEqual(audit.takenIds);
    const others = new Set(index.parts.filter((p) => p.source !== 'z-anatomy').map((p) => p.name));
    for (const p of zParts) {
      expect(p.id.startsWith('ZA-'), p.name).toBe(true);
      expect(p.schematic, p.name).toBeUndefined();
      expect(others.has(p.name), p.name).toBe(false);
    }
  });

  it('have no part whose name points to the ear or the kidney', () => {
    // The words that the audit excludes. This reads names only: it cannot
    // prove where Z-Anatomy took an object from.
    for (const p of zParts) expect(p.name, p.name).not.toMatch(/cochlea|vestibul|semicircular|saccul|utric|labyrinth|incus|malleus|stapes|tympan|kidney|renal pelvis/);
  });

  it('give the face its muscles and its nerves', () => {
    for (const name of [
      'left superficial part of masseter',
      'left temporalis muscle',
      'left medial pterygoid muscle',
      'left buccinator',
      'left orbicularis oris muscle',
      'left orbital part of orbicularis oculi',
      'left zygomaticus major muscle',
      'left frontalis muscle',
    ]) {
      expect(part(name)?.group, name).toBe('muscle');
      expect(part(name.replace('left', 'right'))?.group, name).toBe('muscle');
    }
    for (const name of ['left facial nerve', 'left maxillary nerve', 'left inferior alveolar nerve', 'left lingual nerve', 'left buccal nerve']) {
      expect(part(name)?.group, name).toBe('nerve');
    }
    // The head of the model: everything of the face lies above the shoulders.
    expect(part('left superficial part of masseter')!.min[1]).toBeGreaterThan(1.45);
    expect(catalog.search('buccinator').length).toBeGreaterThan(0);
  });

  it('fill gaps nobody had listed: back, belly, joints, glands, nodes, coverings', () => {
    expect(part('left latissimus dorsi muscle')?.group).toBe('muscle');
    expect(part('left rectus abdominis muscle')?.group).toBe('muscle');
    expect(part('coccyx')?.group).toBe('bone');
    expect(part('left anterior cruciate ligament')?.group).toBe('ligament');
    expect(part('left medial meniscus')?.group).toBe('ligament');
    expect(part('thyroid gland')?.group).toBe('gland');
    expect(part('left parotid gland')?.group).toBe('gland');
    expect(part('falx cerebri')?.group).toBe('meninges');
    expect(part('pleura')?.group).toBe('covering');
    expect(zParts.filter((p) => p.group === 'lymph').length).toBeGreaterThan(100);
    expect(zParts.filter((p) => p.group === 'ligament').length).toBeGreaterThan(250);
    expect(part('left articular capsule of knee joint')?.group).toBe('capsule');
    expect(part('left inguinal ligament')?.group).toBe('ligament');
  });

  it('keep what covers other things switched off at first', () => {
    for (const group of ['fascia', 'meninges', 'covering', 'capsule']) expect(index.groups[group]?.hiddenAtFirst, group).toBe(true);
    for (const group of ['muscle', 'nerve', 'ligament', 'lymph', 'bone']) expect(index.groups[group]?.hiddenAtFirst, group).toBeUndefined();
  });

  it('are not taken twice, by the measurement of the build', () => {
    // A part that lies mostly inside one BodyParts3D part of the same kind may be that part under another
    // name. A few are right as they are (a duct inside its gland); many would mean the audit's rules fail.
    expect(index.reports.takenTwice.length).toBeLessThan(10);
  });

  it('say on which side they lie, in the name and in the data', () => {
    for (const p of zParts) {
      if (p.side) {
        expect(p.name, p.name).toContain(p.side);
        // No part lies wholly on the other side than its name says. The heart
        // is the exception: its right side reaches left of the middle.
        const wrongSide = p.side === 'left' ? p.max[0] < -0.004 : p.min[0] > 0.004;
        if (wrongSide) expect(p.name, p.name).toMatch(/coronary|ventric|atri|cardiac/);
      } else {
        // A part without a side is a single structure, even if it lies off
        // the middle as the bile duct does: it has no twin under a side's name.
        expect(part(`left ${p.name}`), p.name).toBeUndefined();
        expect(part(`right ${p.name}`), p.name).toBeUndefined();
      }
    }
    // The atlas names these without the ".r" of their side, or with the wrong one.
    expect(part('right common plantar digital branches of medial plantar nerve')?.side).toBe('right');
    expect(part('left lateral temporomandibular ligament')!.min[0]).toBeGreaterThan(0);
    expect(part('bile duct')?.side).toBeUndefined();
  });

  it('fit this body, by the measurements of the build', () => {
    const fit = index.reports.zAnatomyFit as Record<string, number>;
    expect(fit.anchors).toBeGreaterThan(200);
    expect(fit.apartAfterMedianMm).toBeLessThan(5);
    expect(fit.apartAfterMedianMm).toBeLessThan(fit.apartBeforeMedianMm! / 3);
    // Some nerve points lie inside bone in Z-Anatomy itself (the sacrum is
    // solid there). The fit may add a little to that, not much.
    expect(fit.nervePointsInsideBone).toBeLessThan(fit.nervePointsInsideBoneInZAnatomy! + 0.03);
    expect(fit.lungPointsInsideBone).toBeLessThan(0.02);
    expect(fit.lungPointsInsideHeartWall).toBeLessThan(0.05);
  });

  it('have the five lobes of the lungs inside the rib cage', () => {
    const lobes = zParts.filter((p) => p.kind === 'lobe of lung');
    expect(lobes.map((p) => p.name).sort()).toEqual([
      'inferior lobe of left lung',
      'inferior lobe of right lung',
      'middle lobe of right lung',
      'superior lobe of left lung',
      'superior lobe of right lung',
    ]);
    const ribCage = box(index.parts.filter((p) => /\brib$|thoracic vertebra$|^sternum$|^manubrium$|^body of sternum$/.test(p.name)));
    for (const lobe of lobes) {
      expect(inside(lobe, ribCage, 0.02), lobe.name).toBe(true);
      expect(lobe.side, lobe.name).toBe(lobe.name.includes('left') ? 'left' : 'right');
      expect((lobe.min[0] + lobe.max[0]) / 2 > 0, lobe.name).toBe(lobe.side === 'left');
    }
    expect(catalog.partsOf(catalog.find('ZA-set-lungs')!)).toHaveLength(5);
  });

  it('have the spinal cord inside the column of vertebrae', () => {
    const cord = part('white matter of spinal cord')!;
    const column = box(index.parts.filter((p) => / vertebra$|^atlas$|^axis$|^sacrum$/.test(p.name)));
    expect(inside(cord, column, 0.005)).toBe(true);
    expect(cord.max[1] - cord.min[1]).toBeGreaterThan(0.4);
    expect(Math.abs((cord.min[0] + cord.max[0]) / 2)).toBeLessThan(0.005);
    expect(catalog.search('spinal cord').map((hit) => catalog.nameOf({ type: hit.type, index: hit.index }))).toContain('white matter of spinal cord');
    expect(catalog.search('spinal cord and roots')[0]?.type).toBe('set');
  });

  it('have the great nerves of the limbs on the side their name says', () => {
    for (const name of ['median nerve', 'ulnar nerve', 'radial nerve', 'sciatic nerve', 'femoral nerve', 'tibial nerve']) {
      const left = part(`left ${name}`);
      const right = part(`right ${name}`);
      expect(left?.group, name).toBe('nerve');
      expect(right?.group, name).toBe('nerve');
      expect((left!.min[0] + left!.max[0]) / 2, name).toBeGreaterThan(0);
      expect((right!.min[0] + right!.max[0]) / 2, name).toBeLessThan(0);
    }
    // The sciatic nerve runs down the back of the thigh, beside the femur.
    const sciatic = part('left sciatic nerve')!;
    const femur = part('left femur')!;
    expect(sciatic.min[1]).toBeLessThan(femur.max[1]);
    expect(sciatic.max[1]).toBeGreaterThan(femur.min[1]);
    expect(Math.abs((sciatic.min[0] + sciatic.max[0]) / 2 - (femur.min[0] + femur.max[0]) / 2)).toBeLessThan(0.06);
  });
});

describe('the hand-made parts of the trunk', () => {
  it('are in the model, marked as schematic, each in its layer', () => {
    for (const [name, group] of [
      ['tracheal cartilages', 'cartilage'],
      ['pericardium', 'covering'],
      ['thoracic duct', 'lymph'],
      ['cisterna chyli', 'lymph'],
      ['left vestibulocochlear nerve', 'nerve'],
      ['right patellar ligament', 'ligament'],
      ['left phrenic nerve', 'nerve'],
      ['right phrenic nerve', 'nerve'],
    ] as const) {
      expect(part(name)?.group, name).toBe(group);
      expect(part(name)?.schematic, name).toBe(true);
      expect(part(name)?.source, name).toBe('schematic');
    }
  });

  it('lie where the model has their neighbours', () => {
    const inside = (inner: string, outer: string, slack: number) => {
      const a = part(inner)!;
      const b = part(outer)!;
      for (const k of [0, 1, 2]) {
        expect(a.min[k]!, `${inner} in ${outer}`).toBeGreaterThan(b.min[k]! - slack);
        expect(a.max[k]!, `${inner} in ${outer}`).toBeLessThan(b.max[k]! + slack);
      }
    };
    // The rings lie around the trachea; the sac lies around the heart.
    inside('tracheal cartilages', 'trachea', 0.003);
    inside('cavity of left ventricle', 'pericardium', 0.001);
    // The sac lies before the first lumbar vertebrae; the duct runs from it to the root of the neck.
    const duct = part('thoracic duct')!;
    const sac = part('cisterna chyli')!;
    expect(sac.min[1]).toBeLessThan(part('first lumbar vertebra')!.max[1]);
    expect(sac.max[1]).toBeGreaterThan(duct.min[1] - 0.002);
    expect(duct.max[1]).toBeGreaterThan(part('first thoracic vertebra')!.min[1]);
    // The first ring lies below the cricoid cartilage, not in it.
    expect(part('tracheal cartilages')!.max[1]).toBeLessThan(part('cricoid cartilage')!.min[1]);
    // Both phrenic nerves run from the neck down onto the diaphragm, each on its side.
    for (const side of ['left', 'right']) {
      const nerve = part(`${side} phrenic nerve`)!;
      expect(nerve.max[1], side).toBeGreaterThan(part('fifth cervical vertebra')!.min[1]);
      expect(nerve.min[1], side).toBeLessThan(part('diaphragm')!.max[1]);
      expect(nerve.min[1], side).toBeGreaterThan(part('diaphragm')!.min[1]);
      expect(side === 'left' ? nerve.min[0] : -nerve.max[0], side).toBeGreaterThan(0.015);
    }
    // The patellar ligament hangs from the kneecap and ends on the tibia.
    for (const side of ['left', 'right']) {
      const ligament = part(`${side} patellar ligament`)!;
      const patella = part(`${side} patella`)!;
      expect(ligament.group).toBe('ligament');
      expect(ligament.schematic).toBe(true);
      expect(ligament.max[1]).toBeGreaterThan(patella.min[1] - 0.002);
      expect(ligament.max[1]).toBeLessThan(patella.max[1]);
      expect(ligament.min[1]).toBeLessThan(part(`${side} tibia`)!.max[1]);
    }
    expect(index.reports.handMade.patellarLigamentMm).toBeGreaterThan(30);
    expect(index.reports.handMade.patellarLigamentMm).toBeLessThan(70);
    // The eighth cranial nerve runs from the hand-made inner ear to the pons.
    for (const side of ['left', 'right']) {
      const nerve = part(`${side} vestibulocochlear nerve`)!;
      const cochlea = part(`${side} cochlea`)!;
      const pons = part('pons')!;
      expect(nerve.schematic).toBe(true);
      for (const k of [0, 1, 2]) {
        expect(nerve.min[k]!, side).toBeLessThan(Math.max(cochlea.max[k]!, pons.max[k]!) + 0.002);
        expect(nerve.max[k]!, side).toBeGreaterThan(Math.min(cochlea.min[k]!, pons.min[k]!) - 0.002);
      }
      expect(Math.abs(nerve.max[0] - nerve.min[0]), side).toBeGreaterThan(0.008);
    }
    const report = index.reports.handMade;
    expect(report.trachealRings).toBeGreaterThanOrEqual(16);
    expect(report.trachealRings).toBeLessThanOrEqual(20);
    expect(report.thoracicDuctPointsInsideBone).toBeLessThan(0.02);
    expect(report.phrenicNervePointsInsideBone).toBeLessThan(0.03);
  });
});

describe('the head, as the owner asked for it', () => {
  it('has all twelve cranial nerves on both sides', () => {
    for (const name of ['olfactory', 'optic', 'oculomotor', 'trochlear', 'trigeminal', 'abducens', 'facial', 'vestibulocochlear', 'glossopharyngeal', 'vagus', 'accessory', 'hypoglossal']) {
      for (const side of ['left', 'right']) expect(part(`${side} ${name} nerve`)?.layer, `${side} ${name} nerve`).toBe('nervous');
    }
    // The oculomotor nerve is its trunk from the midbrain, not only its branches in the orbit.
    const trunk = part('left oculomotor nerve')!;
    expect(trunk.max[2] - trunk.min[2]).toBeGreaterThan(0.05);
  });

  it('has what an early audit took for something else', () => {
    for (const name of [
      'left internal abdominal oblique muscle',
      'left multifidus thoracis muscle',
      'left superficial temporal artery',
      'left deep femoral artery',
      'left quadrangular membrane',
      'left plantar calcaneocuboid ligament',
      'sinus of frontal bone',
    ]) {
      expect(part(name)?.source, name).toBe('z-anatomy');
    }
  });

  it('has no part from Z-Anatomy that the model had under another name', () => {
    // Pairs that were taken twice until a person read them; see tools/audit/same-as.json.
    for (const name of ['sigmoid colon', 'left quadratus plantae muscle', 'left seminal gland', 'uvula of palate', 'left superior tarsus', 'meso-appendix', 'left gastro-omental vein']) {
      expect(part(name), name).toBeUndefined();
    }
  });
});

describe('other names', () => {
  const found = (text: string) => catalog.search(text);
  const nameOfHit = (text: string) => {
    const [hit] = found(text);
    return hit ? { name: catalog.nameOf({ type: hit.type, index: hit.index }), alias: hit.alias } : null;
  };

  it('point to parts and sets that exist', () => {
    expect(index.aliases.length).toBeGreaterThan(500);
    const names = new Set([...index.parts.map((p) => p.name), ...index.sets.map((s) => s.name)]);
    for (const alias of index.aliases) {
      expect(catalog.find(alias.id), alias.name).not.toBeNull();
      expect(names.has(alias.name), alias.name).toBe(false);
    }
  });

  it('find a structure that is drawn inside another part, and say so', () => {
    expect(nameOfHit('caecum')).toEqual({ name: 'ascending colon', alias: { name: 'caecum', inside: true } });
    expect(nameOfHit('cecum')?.name).toBe('ascending colon');
    expect(nameOfHit('anal canal')?.name).toBe('rectum');
    expect(nameOfHit('left infraorbital nerve')).toEqual({ name: 'left maxillary nerve', alias: { name: 'left infra-orbital nerve', inside: true } });
  });

  it('find a part under the name of the other vocabulary', () => {
    expect(nameOfHit('ductus deferens')?.alias?.inside).toBe(false);
    expect(nameOfHit('external abdominal oblique')?.name).toMatch(/external oblique/);
    expect(nameOfHit('frontal sinus')?.name).toBe('sinus of frontal bone');
    expect(nameOfHit('quadratus plantae')?.name).toMatch(/flexor accessorius/);
    expect(nameOfHit('kneecap')?.name).toBe('patella');
  });

  it('find what the owner looked for in vain', () => {
    for (const text of ['patellar ligament', 'caecum', 'pharynx', 'ductus deferens', 'frontal sinus', 'deep femoral artery', 'coracoacromial ligament', 'internal oblique', 'vestibulocochlear nerve']) {
      expect(found(text).length, text).toBeGreaterThan(0);
    }
  });
});

describe('sets made from collections of Z-Anatomy', () => {
  const zSets = index.sets.filter((s) => s.id.startsWith('ZA-set-'));

  it('hold parts of one layer, and the part they are named after', () => {
    expect(zSets.length).toBeGreaterThan(100);
    for (const set of zSets) {
      expect(new Set(set.parts.map((i) => index.parts[i]!.layer)).size, set.name).toBe(1);
      for (const side of ['', 'left ', 'right ']) {
        const namesake = index.parts.findIndex((p) => p.name === side + set.name);
        if (namesake >= 0) expect(set.parts, set.name).toContain(namesake);
      }
    }
  });

  it('do not fill a nerve with the muscles it supplies, nor a set of BodyParts3D with other parts', () => {
    const facial = index.sets.find((s) => s.name === 'facial nerve')!;
    expect(facial.parts.map((i) => index.parts[i]!.group)).toEqual(['nerve', 'nerve']);
    expect(index.sets.find((s) => s.name === 'common carotid artery')!.parts).toHaveLength(2);
    expect(index.sets.find((s) => s.name === 'facial muscles')!.parts.every((i) => index.parts[i]!.layer === 'muscles')).toBe(true);
  });
});

describe('the audit', () => {
  it('was made from this very model', () => {
    // Regenerate with "npm run data:audit" after every change of the data.
    // The audit describes the parts and the sets; the joints of the Move mode do not touch it.
    expect(audit.modelRevision).toBe(index.partsRevision);
  });

  it('prints the reason for every structure that was considered for drawing by hand and not drawn', () => {
    const names = JSON.parse(readFileSync(join(__dirname, '..', 'tools', 'data', 'other-names.json'), 'utf8')) as { notDrawn: Record<string, string>; inside: Record<string, string> };
    const list = readFileSync(join(__dirname, '..', 'docs', 'audit', 'standard-list.md'), 'utf8').toLowerCase();
    for (const name of Object.keys(names.notDrawn)) expect(list, name).toContain(`${name.toLowerCase()} [`);
    // What is drawn inside another part is findable in the app under its own name.
    for (const name of Object.keys(names.inside)) expect(catalog.search(name).length, name).toBeGreaterThan(0);    // What is not drawn is answered by the search, with its reason, and is no name of the model.
    expect(index.notDrawn).toEqual(Object.entries(names.notDrawn).map(([name, reason]) => ({ name, reason })));
    for (const name of Object.keys(names.notDrawn)) {
      expect(catalog.notDrawn(name, catalog.search(name).length > 0).map((n) => n.name), name).toContain(name);
      expect(index.parts.some((p) => p.name === name), name).toBe(false);
    }
  });

  it('is what the README reports', () => {
    const readme = readFileSync(join(__dirname, '..', 'README.md'), 'utf8');
    const block = readme.slice(readme.indexOf('<!-- audit:start -->'), readme.indexOf('<!-- audit:end -->'));
    expect(block).toContain(`revision \`${index.partsRevision}\``);
    expect(block).toContain(`${audit.standardList.missing} are missing`);
    expect(block).toContain(index.parts.length.toLocaleString('en'));
  });
});

describe('licences of the data', () => {
  it('lie beside the files of each source', () => {
    for (const [id, source] of Object.entries(index.sources)) {
      const path = join(dataDir, id, 'LICENSE.md');
      expect(existsSync(path), path).toBe(true);
      const text = readFileSync(path, 'utf8');
      expect(text).toContain(source.licence);
      expect(text).toContain(source.attribution);
    }
  });

  it('include the licence text of Z-Anatomy word for word', () => {
    const text = readFileSync(join(dataDir, 'z-anatomy', 'LICENSE-Z-Anatomy.txt'));
    expect(createHash('sha256').update(text).digest('hex')).toBe('196b66b56551a862e59872f7cdb70e6d9a6ad84e9105962fca8ec28c14e97520');
    expect(text.toString('utf8')).toContain('Creative Commons Attribution-ShareAlike 4.0 International');
  });

  it('say in the index itself how the licences apply to it', () => {
    expect(index.licenceNote).toContain('Each part names its source');
    expect(readFileSync(join(dataDir, 'LICENSE.md'), 'utf8')).toContain('z-anatomy/');
  });

  it('never mix sources in one file', () => {
    for (const layer of index.layers) {
      expect(new Set(layer.files.map((f) => f.source)).size).toBe(layer.files.length);
      for (const file of layer.files) expect(file.file).toBe(`${file.source}/${layer.id}.glb`);
    }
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
