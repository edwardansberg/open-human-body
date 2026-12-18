// The catalog: the model index plus lookups. It knows the name and bounding
// box of every part before any geometry is loaded.
import { SearchIndex, notDrawnFor, type SearchAlias, type SearchHit } from './search';
import type { LayerInfo, ModelIndex, NotDrawnInfo, PartInfo, Selection, SetInfo, Vec3 } from './types';

export const SUPPORTED_FORMAT = 2;

export interface Bounds {
  min: Vec3;
  max: Vec3;
}

export class Catalog {
  readonly parts: readonly PartInfo[];
  readonly sets: readonly SetInfo[];
  readonly layers: readonly LayerInfo[];
  private readonly partIndexById = new Map<string, number>();
  private readonly setIndexById = new Map<string, number>();
  private readonly searchIndex: SearchIndex;

  constructor(readonly index: ModelIndex) {
    if (index.formatVersion !== SUPPORTED_FORMAT) {
      throw new Error(`The model data has format ${index.formatVersion}; this app reads format ${SUPPORTED_FORMAT}.`);
    }
    this.parts = index.parts;
    this.sets = index.sets;
    this.layers = index.layers;
    index.parts.forEach((part, i) => this.partIndexById.set(part.id, i));
    index.sets.forEach((set, i) => this.setIndexById.set(set.id, i));
    const aliases: SearchAlias[] = [];
    for (const alias of index.aliases ?? []) {
      const target = this.find(alias.id);
      if (target) aliases.push({ name: alias.name, type: target.type, index: target.index, inside: alias.inside === true });
    }
    this.searchIndex = new SearchIndex(index.parts, index.sets, aliases);
  }

  search(text: string, limit?: number): SearchHit[] {
    return this.searchIndex.search(text, limit);
  }

  /** The structures that the model does not have that a search for `text` names; `modelFound` when the model had hits. */
  notDrawn(text: string, modelFound: boolean): NotDrawnInfo[] {
    const all = this.index.notDrawn ?? [];
    return notDrawnFor(all.map((n) => n.name), text, modelFound).map((i) => all[i]!);
  }

  /** Finds a part or a set by its FMA id. */
  find(id: string): Selection | null {
    const part = this.partIndexById.get(id);
    if (part !== undefined) return { type: 'part', index: part };
    const set = this.setIndexById.get(id);
    if (set !== undefined) return { type: 'set', index: set };
    return null;
  }

  idOf(selection: Selection): string {
    return selection.type === 'part' ? this.parts[selection.index]!.id : this.sets[selection.index]!.id;
  }

  nameOf(selection: Selection): string {
    return selection.type === 'part' ? this.parts[selection.index]!.name : this.sets[selection.index]!.name;
  }

  /** Part indices of a selection: one for a part, the members for a set. */
  partsOf(selection: Selection): number[] {
    return selection.type === 'part' ? [selection.index] : this.sets[selection.index]!.parts;
  }

  /** Layers that a selection's parts belong to. */
  layersOf(selection: Selection): string[] {
    return [...new Set(this.partsOf(selection).map((i) => this.parts[i]!.layer))];
  }

  boundsOf(partIndices: readonly number[]): Bounds {
    const min: Vec3 = [Infinity, Infinity, Infinity];
    const max: Vec3 = [-Infinity, -Infinity, -Infinity];
    for (const i of partIndices) {
      const part = this.parts[i]!;
      for (let k = 0; k < 3; k++) {
        min[k] = Math.min(min[k]!, part.min[k]!);
        max[k] = Math.max(max[k]!, part.max[k]!);
      }
    }
    return { min, max };
  }

  /** Bounds of the whole body. */
  bodyBounds(): Bounds {
    return this.boundsOf(this.parts.map((_, i) => i));
  }
}

/** "left femur" -> "Left femur"; "hepatovenous segment iv" -> "Hepatovenous segment IV". The data keeps its own spelling. */
export function displayName(name: string): string {
  const roman = name.replace(/\b(?:i{1,3}|iv|vi{0,3}|ix|xi{0,3})\b/g, (numeral) => numeral.toUpperCase());
  return roman.charAt(0).toUpperCase() + roman.slice(1);
}

export async function loadCatalog(dataUrl: string): Promise<Catalog> {
  const response = await fetch(`${dataUrl}index.json`, { cache: 'no-cache' });
  if (!response.ok) throw new Error(`The model index could not be loaded (HTTP ${response.status}).`);
  return new Catalog((await response.json()) as ModelIndex);
}
