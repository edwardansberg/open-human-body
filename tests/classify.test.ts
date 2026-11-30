import { describe, expect, it } from 'vitest';
import { GROUPS, LAYERS, classify, sideOf } from '../tools/data/classify.mjs';

// Each case is a real chain from BodyParts3D: the part's name, then its
// ancestors in the FMA is-a tree from near to far.
const cases: [string[], string][] = [
  [['right femur', 'femur', 'long bone', 'bone organ'], 'bone'],
  [['right lacrimal bone', 'lacrimal bone', 'irregular bone', 'bone organ'], 'bone'],
  [['manubrium', 'zone of sternum', 'zone of bone organ', 'organ zone'], 'bone'],
  [['xiphoid process', 'process of organ', 'organ segment', 'organ region'], 'bone'],
  [['right second costal cartilage', 'second costal cartilage', 'costal cartilage', 'cartilage organ component'], 'cartilage'],
  [['flexor retinaculum of right wrist', 'flexor retinaculum of wrist', 'retinaculum', 'membranous layer'], 'ligament'],
  [['left biceps femoris', 'biceps femoris', 'muscle of thigh', 'muscle organ'], 'muscle'],
  [['ascending part of right trapezius', 'ascending part of trapezius', 'organ zone', 'organ region'], 'muscle'],
  [['anterior papillary muscle of right ventricle', 'region of papillary muscle', 'region of organ component'], 'heart'],
  [['cavity of left ventricle', 'cavity of ventricle', 'cavity of cardiac chamber', 'cavity of organ part'], 'heart'],
  [['third ventricle', 'region of ventricular system of brain', 'region of ventricular system of neuraxis'], 'brain'],
  [['right amygdala', 'amygdala', 'basal ganglion', 'gray matter of neuraxis', 'cell part cluster of neuraxis'], 'brain'],
  [['pineal body', 'circumventricular organ of neuraxis', 'region of organ component'], 'brain'],
  [['right lacrimal nerve', 'lacrimal nerve', 'branch of ophthalmic nerve', 'nerve', 'segment of neural tree organ'], 'nerve'],
  [['short ciliary nerve', 'branch of ciliary ganglion', 'subdivision of parasympathetic nervous system'], 'nerve'],
  [['right anterior choroidal artery', 'anterior choroidal artery', 'artery', 'segment of arterial tree organ'], 'artery'],
  [['first posterior ventricular branch of right coronary artery', 'branch of right coronary artery', 'coronary artery', 'artery', 'segment of arterial tree organ'], 'artery'],
  [['posterior vein of left ventricle', 'cardiac vein', 'systemic vein', 'vein', 'segment of venous tree organ'], 'vein'],
  [['right choroid', 'choroid', 'region of vascular layer of eyeball', 'region of organ component'], 'eye'],
  [['caudate lobe of liver', 'segment of liver', 'lobular segment', 'lobular organ component'], 'digestive'],
  [['stomach', 'organ with organ cavity', 'cavitated organ', 'organ'], 'digestive'],
  [['trachea', 'segment of tracheobronchial tree', 'organ segment'], 'respiratory'],
  [['left kidney', 'kidney', 'corticomedullary organ', 'parenchymatous organ'], 'urogenital'],
  [['spleen', 'corticomedullary organ', 'parenchymatous organ', 'solid organ'], 'gland'],
  [['skin', 'nonparenchymatous organ', 'solid organ', 'organ'], 'skin'],
  [['hair of head', 'hair', 'skin appendage', 'subdivision of epidermis'], 'hair'],
  [['eyebrow', 'set of facial hairs', 'set of hairs', 'set of organ regions'], 'hair'],
  [['something nobody has named', 'anatomical structure'], 'otherOrgan'],
];

describe('classify', () => {
  it.each(cases)('%j -> %s', (chain, group) => {
    const result = classify(chain);
    expect(result.group).toBe(group);
    expect(result.layer).toBe((GROUPS as Record<string, { layer: string }>)[group]!.layer);
  });

  it('every group belongs to a known layer and has a colour', () => {
    const layers = new Set(LAYERS.map((l: { id: string }) => l.id));
    for (const group of Object.values(GROUPS) as { layer: string; color: string }[]) {
      expect(layers.has(group.layer)).toBe(true);
      expect(group.color).toMatch(/^#[0-9a-f]{6}$/);
    }
  });
});

describe('sideOf', () => {
  it('reads the side from the name', () => {
    expect(sideOf('left femur')).toBe('left');
    expect(sideOf('proximal phalanx of right thumb')).toBe('right');
    expect(sideOf('sternum')).toBeNull();
    expect(sideOf('upright thing')).toBeNull();
  });
});
