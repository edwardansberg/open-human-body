// The part of the app state that lives in the address bar, so that a view
// can be shared as a link:  #layers=skeleton,organs&select=FMA7088&view=...
import type { Vec3 } from './model/types';
import type { NavigationMode, View } from './viewer/navigation';

export interface UrlState {
  /** Visible layer ids. */
  layers?: string[];
  /** Layer opacities that differ from 1. */
  opacity?: Record<string, number>;
  /** Id of the selected part or set, for example "FMA7088" or "OHB-left-cochlea". */
  select?: string;
  view?: View;
  mode?: NavigationMode;
  /** See-through mode. */
  ghost?: boolean;
  /** The Move mode is on; degrees of the joints that are not at rest, by "joint axis". */
  move?: Record<string, number>;
  /** A predefined movement is chosen: its id and the place in its stride, in per cent. */
  stride?: { id: string; at: number };
}

const round = (n: number): string => String(Number(n.toFixed(4)));

export function encodeState(state: UrlState): string {
  const pairs: string[] = [];
  if (state.layers) pairs.push(`layers=${state.layers.join(',')}`);
  const opacity = Object.entries(state.opacity ?? {}).filter(([, value]) => value < 1);
  if (opacity.length > 0) pairs.push(`opacity=${opacity.map(([id, value]) => `${id}:${round(value)}`).join(',')}`);
  if (state.select) pairs.push(`select=${state.select}`);
  if (state.view) pairs.push(`view=${[...state.view.position, ...state.view.target].map(round).join(',')}`);
  if (state.mode === 'fly') pairs.push('mode=fly');
  if (state.ghost) pairs.push('ghost=1');
  if (state.move) {
    // "left-shoulder medial rotation" 30 becomes left-shoulder.medial_rotation:30
    const joints = Object.entries(state.move).map(([key, degrees]) => `${key.replace(' ', '.').replace(/ /g, '_')}:${Number(degrees.toFixed(1))}`);
    pairs.push(`move=${joints.length > 0 ? joints.join(',') : 'rest'}`);
  }
  // "walking" at 35 per cent of its stride becomes stride=walking:35
  if (state.stride) pairs.push(`stride=${state.stride.id}:${Number(state.stride.at.toFixed(1))}`);
  return pairs.join('&');
}

/** Reads a hash such as "#layers=skeleton". Unknown or broken fields are ignored. */
export function decodeState(hash: string): UrlState {
  const state: UrlState = {};
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  const layers = params.get('layers');
  if (layers !== null) state.layers = layers.split(',').filter((id) => /^[a-z]+$/.test(id));
  const opacity = params.get('opacity');
  if (opacity) {
    state.opacity = {};
    for (const pair of opacity.split(',')) {
      const [id, value] = pair.split(':');
      const number = Number(value);
      if (id && /^[a-z]+$/.test(id) && Number.isFinite(number) && number > 0 && number <= 1) state.opacity[id] = number;
    }
  }
  const select = params.get('select');
  if (select && /^[A-Za-z][A-Za-z0-9-]{1,80}$/.test(select)) state.select = select;
  const view = params.get('view');
  if (view) {
    const numbers = view.split(',').map(Number);
    if (numbers.length === 6 && numbers.every((n) => Number.isFinite(n) && Math.abs(n) < 100)) {
      state.view = { position: numbers.slice(0, 3) as Vec3, target: numbers.slice(3, 6) as Vec3 };
    }
  }
  if (params.get('mode') === 'fly') state.mode = 'fly';
  if (params.get('ghost') === '1') state.ghost = true;
  const move = params.get('move');
  if (move) {
    state.move = {};
    for (const pair of move === 'rest' ? [] : move.split(',')) {
      const match = /^([a-z]+(?:-[a-z]+)*)\.([a-z_]+):(-?\d+(?:\.\d+)?)$/.exec(pair);
      if (match && Math.abs(Number(match[3])) <= 360) state.move[`${match[1]} ${match[2]!.replace(/_/g, ' ')}`] = Number(match[3]);
    }
  }
  const stride = /^([a-z]+(?:-[a-z]+)*):(\d+(?:\.\d+)?)$/.exec(params.get('stride') ?? '');
  if (stride && Number(stride[2]) <= 100) state.stride = { id: stride[1]!, at: Number(stride[2]) };
  return state;
}
