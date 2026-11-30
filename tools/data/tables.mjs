// Reads the BodyParts3D tables and derives the named parts of the model.
//
// BodyParts3D ships one mesh file per "element" (FJ id) and lists, for every
// anatomical concept (FMA id), the element files that make it up. A part of
// this app is the smallest concept that contains a file: files that share
// that concept are merged into one part.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

function readTsv(path) {
  const lines = readFileSync(path, 'utf8').split(/\r?\n/).filter((l) => l.length > 0);
  return lines.slice(1).map((l) => l.split('\t'));
}

/**
 * @param {string} dir directory with the BodyParts3D text tables
 */
export function readTables(dir) {
  /** @type {Map<string, string>} concept id -> name */
  const names = new Map();
  /** @type {Map<string, string>} concept id -> is-a parent id */
  const isaParent = new Map();
  /** @type {Map<string, Set<string>>} concept id -> element file ids */
  const filesOf = new Map();
  /** @type {Map<string, 'isa' | 'partof'>} tree a concept was first seen in */
  const treeOf = new Map();

  for (const tree of ['isa', 'partof']) {
    for (const [id, , name] of readTsv(join(dir, `${tree}_parts_list_e.txt`))) {
      if (!names.has(id)) names.set(id, name);
    }
    for (const [id, name, file] of readTsv(join(dir, `${tree}_element_parts.txt`))) {
      if (!names.has(id)) names.set(id, name);
      // The same concept can list different files in the two trees. The is-a
      // tree is read first and wins, so that a concept has one definition.
      if (treeOf.get(id) && treeOf.get(id) !== tree) continue;
      treeOf.set(id, tree);
      let set = filesOf.get(id);
      if (!set) filesOf.set(id, (set = new Set()));
      set.add(file);
    }
  }
  for (const [parent, , child] of readTsv(join(dir, 'isa_inclusion_relation_list.txt'))) {
    isaParent.set(child, parent);
  }
  /** @type {Map<string, string>} */
  const partofParent = new Map();
  for (const [parent, , child] of readTsv(join(dir, 'partof_inclusion_relation_list.txt'))) {
    partofParent.set(child, parent);
  }
  return { names, isaParent, partofParent, filesOf, treeOf };
}

/** Ancestors of a concept in one tree, from near to far. */
export function ancestors(id, parentMap) {
  const out = [];
  const seen = new Set([id]);
  let current = parentMap.get(id);
  while (current && !seen.has(current)) {
    out.push(current);
    seen.add(current);
    current = parentMap.get(current);
  }
  return out;
}

/**
 * Derives the parts: every element file goes to the smallest is-a concept that
 * contains it; on a tie the deeper concept wins, then the lower id.
 * @returns {Map<string, string[]>} concept id -> sorted element file ids
 */
export function deriveParts(tables) {
  const { filesOf, treeOf, isaParent } = tables;
  /** @type {Map<string, { size: number, depth: number, id: string }>} */
  const best = new Map();
  for (const [id, files] of filesOf) {
    if (treeOf.get(id) !== 'isa') continue;
    const candidate = { size: files.size, depth: ancestors(id, isaParent).length, id };
    for (const file of files) {
      const current = best.get(file);
      if (
        !current ||
        candidate.size < current.size ||
        (candidate.size === current.size && candidate.depth > current.depth) ||
        (candidate.size === current.size && candidate.depth === current.depth && candidate.id < current.id)
      ) {
        best.set(file, candidate);
      }
    }
  }
  /** @type {Map<string, string[]>} */
  const parts = new Map();
  for (const [file, { id }] of best) {
    let list = parts.get(id);
    if (!list) parts.set(id, (list = []));
    list.push(file);
  }
  for (const list of parts.values()) list.sort();
  return new Map([...parts].sort((a, b) => (a[0] < b[0] ? -1 : 1)));
}
