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
});
