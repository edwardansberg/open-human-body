// Text search over part and set names. Pure functions, no DOM.

export interface Searchable {
  id: string;
  name: string;
}

export interface SearchHit {
  type: 'part' | 'set';
  /** Index into the list the hit came from. */
  index: number;
  score: number;
}

/** Lower case, punctuation to spaces, single spaces. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/**
 * Scores one name against a normalized query. 0 means no match.
 * Every query word must start a word of the name, or be contained in one.
 * Higher is better: exact name, then prefix, then word starts, then inside.
 */
export function scoreName(name: string, query: string): number {
  if (query.length === 0) return 0;
  if (name === query) return 1000;
  const words = name.split(' ');
  const queryWords = query.split(' ');
  let score = name.startsWith(query) ? 600 : 300;
  for (const q of queryWords) {
    let best = 0;
    for (const w of words) {
      if (w === q) best = Math.max(best, 30);
      else if (w.startsWith(q)) best = Math.max(best, 20);
      else if (q.length >= 3 && w.includes(q)) best = Math.max(best, 8);
    }
    if (best === 0) return 0;
    score += best;
  }
  // Prefer short names: "femur" before "nutrient artery of femur".
  return score - Math.min(words.length, 20);
}

export class SearchIndex {
  private readonly partNames: string[];
  private readonly setNames: string[];

  constructor(
    private readonly parts: readonly Searchable[],
    private readonly sets: readonly Searchable[],
  ) {
    this.partNames = parts.map((p) => normalize(p.name));
    this.setNames = sets.map((s) => normalize(s.name));
  }

  search(text: string, limit = 30): SearchHit[] {
    const query = normalize(text);
    if (query.length === 0) return [];
    const hits: SearchHit[] = [];
    const idQuery = /^(fma)? ?\d+$/.test(query) ? 'FMA' + query.replace(/\D/g, '') : null;
    const collect = (type: 'part' | 'set', names: string[], items: readonly Searchable[]) => {
      for (let index = 0; index < names.length; index++) {
        let score = scoreName(names[index]!, query);
        if (idQuery && items[index]!.id === idQuery) score = 2000;
        // A set ranks just above the parts of the same name quality, so that
        // "femur" lists the pair before "left femur" and "right femur".
        if (score > 0) hits.push({ type, index, score: type === 'set' ? score + 1 : score });
      }
    };
    collect('set', this.setNames, this.sets);
    collect('part', this.partNames, this.parts);
    hits.sort((a, b) => b.score - a.score || this.nameOf(a).localeCompare(this.nameOf(b), 'en'));
    return hits.slice(0, limit);
  }

  private nameOf(hit: SearchHit): string {
    return (hit.type === 'part' ? this.parts : this.sets)[hit.index]!.name;
  }
}
