import { describe, expect, it } from 'vitest';
import { SearchIndex, normalize, notDrawnFor, scoreName } from '../src/model/search';

const parts = [
  { id: 'FMA24474', name: 'right femur' },
  { id: 'FMA24475', name: 'left femur' },
  { id: 'FMA43881', name: 'nutrient artery of left femur' },
  { id: 'FMA7163', name: 'skin' },
  { id: 'FMA52781', name: 'supra-orbital nerve' },
];
const sets = [{ id: 'FMA9611', name: 'femur' }];
const index = new SearchIndex(parts, sets);
const names = (text: string) =>
  index.search(text).map((hit) => (hit.type === 'part' ? parts : sets)[hit.index]!.name);

describe('normalize', () => {
  it('lowers case, joins hyphenated words and turns other punctuation into spaces', () => {
    expect(normalize('  Supra-Orbital  NERVE ')).toBe('supraorbital nerve');
    expect(normalize('Tympanic membrane (eardrum)')).toBe('tympanic membrane eardrum');
  });

  it('reads British and American spelling alike', () => {
    expect(normalize('Caecum')).toBe(normalize('cecum'));
    expect(normalize('oesophagus')).toBe(normalize('esophagus'));
  });
});

describe('scoreName', () => {
  it('ranks exact above prefix above word start above inside', () => {
    const exact = scoreName('femur', 'femur');
    const prefix = scoreName('femur of left leg', 'femur');
    const word = scoreName('left femur', 'femur');
    const inside = scoreName('left femurish', 'emur');
    expect(exact).toBeGreaterThan(prefix);
    expect(prefix).toBeGreaterThan(word);
    expect(word).toBeGreaterThan(inside);
    expect(inside).toBeGreaterThan(0);
  });

  it('needs every query word', () => {
    expect(scoreName('left femur', 'left tibia')).toBe(0);
    expect(scoreName('left femur', 'fem le')).toBeGreaterThan(0);
  });

  it('does not match two letters inside a word', () => {
    expect(scoreName('left femur', 'em')).toBe(0);
  });
});

describe('SearchIndex', () => {
  it('lists the set first, then its parts, then longer names', () => {
    expect(names('femur')).toEqual(['femur', 'left femur', 'right femur', 'nutrient artery of left femur']);
  });

  it('finds hyphenated names with or without the hyphen', () => {
    expect(names('supraorbital')).toEqual(['supra-orbital nerve']);
    expect(names('supra orbital')).toEqual(['supra-orbital nerve']);
    expect(names('supra-orbital')).toEqual(['supra-orbital nerve']);
  });

  it('finds a part by its FMA id, with or without the prefix', () => {
    expect(names('FMA7163')[0]).toBe('skin');
    expect(names('7163')[0]).toBe('skin');
  });

  it('returns nothing for an empty query and respects the limit', () => {
    expect(index.search('   ')).toEqual([]);
    expect(index.search('femur', 2)).toHaveLength(2);
  });

  it('finds a part under another name, and says so', () => {
    const withNames = new SearchIndex(parts, sets, [
      { name: 'thigh bone', type: 'set', index: 0, inside: false },
      { name: 'head of femur', type: 'part', index: 0, inside: true },
    ]);
    const [hit] = withNames.search('thigh bone');
    expect(hit).toMatchObject({ type: 'set', index: 0, alias: { name: 'thigh bone', inside: false } });
    expect(withNames.search('head of femur')[0]).toMatchObject({ type: 'part', index: 0, alias: { inside: true } });
    // Its own name wins where both match, and the part is listed once.
    const own = withNames.search('femur');
    expect(own.filter((h) => h.type === 'set' && h.index === 0)).toHaveLength(1);
    expect(own[0]!.alias).toBeUndefined();
  });
});

describe('notDrawnFor, the structures the model does not have', () => {
  const names = ['chorda tympani', 'cranial arachnoid', 'spinal arachnoid', 'ischiocavernosus muscle', 'lateral cord of brachial plexus'];

  it('answers a name that nothing of the model matches', () => {
    expect(notDrawnFor(names, 'chorda', false)).toEqual([0]);
    expect(notDrawnFor(names, 'arachnoid', false).map((i) => names[i])).toEqual(['cranial arachnoid', 'spinal arachnoid']);
    // "muscle" is left out of the query, as for the model's own names.
    expect(notDrawnFor(names, 'ischiocavernosus muscle', false)).toEqual([3]);
  });

  it('when the model has matches, answers only a name that begins with the text', () => {
    expect(notDrawnFor(names, 'brachial plexus', true)).toEqual([]);
    expect(notDrawnFor(names, 'lateral cord', true)).toEqual([4]);
  });

  it('answers nothing for an empty text or one that matches no name', () => {
    expect(notDrawnFor(names, '  ', false)).toEqual([]);
    expect(notDrawnFor(names, 'zzqx', false)).toEqual([]);
  });
});
