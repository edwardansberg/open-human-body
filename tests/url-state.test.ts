import { describe, expect, it } from 'vitest';
import { decodeState, encodeState, type UrlState } from '../src/url-state';

describe('url state', () => {
  it('survives a round trip', () => {
    const state: UrlState = {
      layers: ['skeleton', 'organs'],
      opacity: { skin: 0.3 },
      select: 'OHB-left-cochlea',
      view: { position: [0.1, 1.5, 0.4], target: [0, 1.5, 0.1] },
      mode: 'fly',
      ghost: true,
    };
    expect(decodeState('#' + encodeState(state))).toEqual(state);
  });

  it('leaves out defaults', () => {
    expect(encodeState({ layers: ['skeleton'], opacity: { skeleton: 1 }, mode: 'orbit' })).toBe('layers=skeleton');
  });

  it('keeps an empty layer list, which means "nothing visible"', () => {
    expect(decodeState('#layers=')).toEqual({ layers: [] });
    expect(decodeState('')).toEqual({});
  });

  it('ignores broken or hostile values', () => {
    expect(decodeState('#select=<script>&view=1,2,3&opacity=skin:7,x:abc&layers=ok,<b>&mode=walk')).toEqual({
      layers: ['ok'],
      opacity: {},
    });
    expect(decodeState('#view=1,2,3,4,5,1e9')).toEqual({});
  });

  it('keeps the Move mode and the degrees of the moved joints', () => {
    const hash = encodeState({ move: { 'left-elbow flexion': 90, 'left-shoulder medial rotation': -30.25, 'jaw opening': 20 } });
    expect(hash).toBe('move=left-elbow.flexion:90,left-shoulder.medial_rotation:-30.3,jaw.opening:20');
    expect(decodeState(`#${hash}`)).toEqual({ move: { 'left-elbow flexion': 90, 'left-shoulder medial rotation': -30.3, 'jaw opening': 20 } });
    // The mode on with every joint at rest.
    // A joint whose name has two hyphens: the big toe.
    const toe = encodeState({ move: { 'left-big-toe flexion': -30, 'right-sole inversion': 20 } });
    expect(toe).toBe('move=left-big-toe.flexion:-30,right-sole.inversion:20');
    expect(decodeState(`#${toe}`)).toEqual({ move: { 'left-big-toe flexion': -30, 'right-sole inversion': 20 } });
    expect(encodeState({ move: {} })).toBe('move=rest');
    expect(decodeState('#move=rest')).toEqual({ move: {} });
    expect(encodeState({})).toBe('');
    // Broken entries are passed over.
    expect(decodeState('#move=left-elbow.flexion:abc,<x>.y:3,left-knee.flexion:9999,right-knee.flexion:45')).toEqual({ move: { 'right-knee flexion': 45 } });
  });
});
