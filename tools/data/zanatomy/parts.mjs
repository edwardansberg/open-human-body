// Turns the Z-Anatomy export (tools/data/zanatomy/export.py) into parts of
// this model: names in this model's style, ids, layers, groups and sets.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseObj } from '../obj.mjs';

const CATEGORY = {
  nerve: { layer: 'nervous', group: 'nerve' },
  cord: { layer: 'nervous', group: 'cord' },
  lung: { layer: 'organs', group: 'respiratory' },
};

/** Collections of the atlas that say where something is, not what it is. */
const NOT_A_SET =
  /^(\d+: .*|bonus collection|nerves|peripheral nervous system|central nervous system|meninges|spinal dura|respiratory system|head|neck|trunk|thorax|abdomen|pelvis|back|(left|right) (upper|lower) limb|cranial nerves|cervical nerves)$/;

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** "Median nerve.l" -> { name: "left median nerve", side: "left" } */
export function nameOf(zName) {
  const match = /^(.*?)(?:\.([lr]))?$/.exec(zName);
  const side = match[2] === 'l' ? 'left' : match[2] === 'r' ? 'right' : null;
  const base = match[1]
    .replace(/\s*\((?:[IVX]+|[A-Z]{1,2}\d*)\)/g, '') // "(X)", "(L4)"
    .replace(/[()']/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
  return { name: side ? `${side} ${base}` : base, side };
}

/**
 * @param {string} exportDir the directory export.py wrote
 * @param {Set<string>} takenNames names the model already has; such parts are left out
 * @returns {{ parts: object[], sets: object[], anchors: object[], leftOut: string[] }} `parts[].load()` reads the mesh
 */
export function readZAnatomy(exportDir, takenNames) {
  const manifestPath = join(exportDir, 'manifest.json');
  if (!existsSync(manifestPath)) {
    throw new Error(`${manifestPath} is missing. Run "npm run data:fetch" and "npm run data:export" first; the export needs Blender.`);
  }
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  const parts = [];
  const leftOut = [...(manifest.empty ?? []).map((n) => `${n} (no geometry)`)];
  const setMembers = new Map();
  const seen = new Set();
  for (const entry of manifest.parts) {
    let { name, side } = nameOf(entry.name);
    // A few objects of the atlas lack the ".l" or ".r" of their side. If such
    // a part lies wholly on one side and its name says no side, add it.
    if (!side && !/\b(left|right)\b/.test(name)) {
      if (entry.min[0] > 0.004) side = 'left';
      else if (entry.max[0] < -0.004) side = 'right';
      if (side) name = `${side} ${name}`;
    }
    if (takenNames.has(name) || seen.has(name)) {
      leftOut.push(`${entry.name} (the model has "${name}" already)`);
      continue;
    }
    seen.add(name);
    const collections = entry.collections.filter((c) => !NOT_A_SET.test(c.toLowerCase()));
    const id = `ZA-${slug(name)}`;
    parts.push({
      id,
      name,
      side,
      ...CATEGORY[entry.category],
      kind: entry.category === 'lung' ? 'lobe of lung' : entry.category === 'cord' ? 'spinal cord' : (collections.find((c) => /nerve|plexus|trunk/i.test(c)) ?? 'nerve').toLowerCase(),
      load: () => parseObj(readFileSync(join(exportDir, entry.file), 'utf8')),
    });
    for (const collection of collections) {
      const key = nameOf(collection).name;
      if (!setMembers.has(key)) setMembers.set(key, []);
      setMembers.get(key).push(id);
    }
    if (entry.category === 'cord') {
      if (!setMembers.has('spinal cord and roots')) setMembers.set('spinal cord and roots', []);
      setMembers.get('spinal cord and roots').push(id);
    }
  }
  const names = new Set(parts.map((p) => p.name));
  const sets = [];
  for (const [name, ids] of setMembers) {
    if (ids.length < 2 || names.has(name) || takenNames.has(name)) continue;
    sets.push({ id: `ZA-set-${slug(name)}`, name, parts: ids });
  }
  const anchors = manifest.anchors.map((a) => ({
    name: a.name,
    kind: a.kind,
    load: () => parseObj(readFileSync(join(exportDir, a.file), 'utf8')),
  }));
  return { parts, sets, anchors, leftOut };
}
