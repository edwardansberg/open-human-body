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
  /** Set when the hit was found under another name than the part's or set's own. */
  alias?: { name: string; inside: boolean };
}

/** Another name of a part or set: `type` and `index` say whose. */
export interface SearchAlias {
  name: string;
  type: 'part' | 'set';
  index: number;
  inside: boolean;
}

/** Lower case, punctuation to spaces, single spaces. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    // "coraco-acromial" and "coracoacromial", "oesophagus" and "esophagus", "caecum" and "cecum"
    .replace(/([a-z])-([a-z])/g, '$1$2')
    .replace(/oe/g, 'e')
    .replace(/ae/g, 'e')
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

/** The query as names are matched: normalized, and without "muscle" and "bone". */
function queryOf(text: string): string {
  const query = normalize(text);
  // "masseter muscle", "frontal bone": the names of one vocabulary carry
  // these words and those of the other do not.
  const telling = query.split(' ').filter((word) => !/^(muscle|muscles|bone|bones)$/.test(word));
  return telling.length > 0 ? telling.join(' ') : query;
}

/**
 * The names of structures that the model does not have, among `names`, that
 * a search for `text` answers: each that matches when nothing of the model
 * does, and otherwise each whose name begins with the text. Best first.
 */
export function notDrawnFor(names: readonly string[], text: string, modelFound: boolean, limit = 3): number[] {
  const query = queryOf(text);
  if (query.length === 0) return [];
  return names
    .map((name, index) => ({ index, name: normalize(name), score: scoreName(normalize(name), query) }))
    .filter((n) => n.score > 0 && (!modelFound || n.name.startsWith(query)))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, 'en'))
    .slice(0, limit)
    .map((n) => n.index);
}

export class SearchIndex {
  private readonly partNames: string[];
  private readonly setNames: string[];
  private readonly aliasNames: string[];

  constructor(
    private readonly parts: readonly Searchable[],
    private readonly sets: readonly Searchable[],
    private readonly aliases: readonly SearchAlias[] = [],
  ) {
    this.partNames = parts.map((p) => normalize(p.name));
    this.setNames = sets.map((s) => normalize(s.name));
    this.aliasNames = aliases.map((a) => normalize(a.name));
  }

  search(text: string, limit = 30): SearchHit[] {
    const query = queryOf(text);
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
    // Other names: a part or set that its own name did not find, or found worse.
    const found = new Map(hits.map((hit) => [`${hit.type} ${hit.index}`, hit]));
    for (let i = 0; i < this.aliasNames.length; i++) {
      const score = scoreName(this.aliasNames[i]!, query);
      if (score === 0) continue;
      const alias = this.aliases[i]!;
      const key = `${alias.type} ${alias.index}`;
      const earlier = found.get(key);
      if (earlier && earlier.score >= score) continue;
      const hit: SearchHit = { type: alias.type, index: alias.index, score, alias: { name: alias.name, inside: alias.inside } };
      if (earlier) hits.splice(hits.indexOf(earlier), 1);
      hits.push(hit);
      found.set(key, hit);
    }
    hits.sort((a, b) => b.score - a.score || this.nameOf(a).localeCompare(this.nameOf(b), 'en'));
    return hits.slice(0, limit);
  }

  private nameOf(hit: SearchHit): string {
    return (hit.type === 'part' ? this.parts : this.sets)[hit.index]!.name;
  }
}
