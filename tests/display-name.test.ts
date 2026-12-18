import { describe, expect, it } from 'vitest';
import { displayName } from '../src/model/catalog';

describe('displayName', () => {
  it('begins with a capital', () => {
    expect(displayName('left femur')).toBe('Left femur');
  });

  it('writes the Roman numerals of the liver\'s segments in capitals', () => {
    expect(displayName('hepatovenous segment iv')).toBe('Hepatovenous segment IV');
    expect(displayName('hepatovenous segment viii')).toBe('Hepatovenous segment VIII');
    expect(displayName('hepatovenous segment ix')).toBe('Hepatovenous segment IX');
  });

  it('leaves a word that only holds such letters alone', () => {
    expect(displayName('vein of the liver')).toBe('Vein of the liver');
    expect(displayName('vastus lateralis')).toBe('Vastus lateralis');
  });
});
