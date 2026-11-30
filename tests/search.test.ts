import { describe, expect, it } from 'vitest';
import { SearchIndex, normalize, scoreName } from '../src/model/search';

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
  it('lowers case and turns punctuation into spaces', () => {
    expect(normalize('  Supra-Orbital  NERVE ')).toBe('supra orbital nerve');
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
    expect(names('supraorbital')).toEqual([]);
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
});
