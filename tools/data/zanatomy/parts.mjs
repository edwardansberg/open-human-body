// Turns objects of Z-Anatomy into parts of this model: names in this
// model's style, ids, layers, groups and sets. Used by the audit, which
// decides what is taken, and by the build, which reads the export.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseObj } from '../obj.mjs';

/** Collections of the atlas that say where something is, not what it is. */
const NOT_A_SET =
  /^(\d+: .*|bonus collection|nerves|peripheral nervous system|central nervous system|meninges|spinal dura|respiratory system|head|neck|trunk|thorax|abdomen|pelvis|back|(left|right) (upper|lower) limb|cranial nerves|cervical nerves|muscles|bones|joints|ligaments|systemic arteries|systemic veins|right side|left side|sense organs|appendicular (skeleton|insertions)|axial skeleton)$/;

/** What to call a part's kind when the atlas gives no narrower collection. */
const KIND_OF_GROUP = {
  ligament: 'joint or ligament', fascia: 'fascia, bursa or tendon sheath', lymph: 'lymph node', meninges: 'covering of brain or spinal cord',
  covering: 'covering of an organ', respiratory: 'airway', digestive: 'digestive organ', urogenital: 'urinary or genital organ',
};

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** "Median nerve.l" -> { name: "left median nerve", side: "left" } */
export function nameOf(zName) {
  const match = /^(.*?)(?:\.([lr]))?$/.exec(zName);
  const side = match[2] === 'l' ? 'left' : match[2] === 'r' ? 'right' : null;
  const base = match[1]
    .replace(/\s*\((?:[IVX]+|[A-Z]{1,2}\d*(?:\+[A-Z]{1,2}\d*)?)\)/g, '') // "(X)", "(L4)", "(BI+BII)"
    .replace(/[()'*]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
    // Terminologia Anatomica writes "bucinator"; people search for "buccinator".
    .replace(/\bbucinator\b/, 'buccinator');
  return { name: side ? `${side} ${base}` : base, side };
}

/**
 * Name, side and id of the part that an object of Z-Anatomy becomes. The
 * audit's plan calls this once and writes the result into take.json; the
 * export and the build carry it on, so that no later step names a part anew.
 * A few objects of the atlas lack the ".l" or ".r" of their side: if such a
 * one has a twin with a suffix, lies wholly on one side and its name says no
 * side, the side is added. A single structure off the middle, such as the
 * bile duct, gets none. A few carry the suffix of the other side: then the
 * place decides.
 * @param {{ name: string, min: number[], max: number[], paired?: boolean }} object with its box in Z-Anatomy's
 *   coordinates; `paired`: the atlas has an object of this name with ".l" or ".r"
 */
export function identityOf(object) {
  let { name, side } = nameOf(object.name);
  const place = object.min[0] > 0.004 ? 'left' : object.max[0] < -0.004 ? 'right' : null;
  if (!side && !/\b(left|right)\b/.test(name)) {
    if (object.paired && place) {
      side = place;
      name = `${side} ${name}`;
    }
  } else if (side && place && place !== side && name.startsWith(`${side} `)) {
    // A few pairs of the atlas carry each other's suffix: the place decides.
    name = `${place} ${name.slice(side.length + 1)}`;
    side = place;
  }
  return { id: `ZA-${slug(name)}`, name, side };
}

/**
 * The layer and group of an object that is taken, from the atlas's own
 * collections and from its name. Null: the model has no place for it.
 * @param {{ name: string, type: string, collections: string[] }} object
 */
export function classifyTaken(object) {
  const name = object.name.toLowerCase();
  const collections = new Set(object.collections);
  const has = (...names) => names.some((n) => collections.has(n));
  const top = object.collections.map((c) => /^(\d): /.exec(c)).find(Boolean)?.[1];
  const at = (layer, group) => ({ layer, group });
  switch (top) {
    case '1':
      if (/sinus|cells of ethmoid/.test(name)) return at('organs', 'respiratory');
      if (/tooth|incisor|canine|premolar|molar/.test(name)) return at('skeleton', 'tooth');
      if (/cartilage/.test(name)) return at('skeleton', 'cartilage');
      return at('skeleton', 'bone');
    case '3':
      return at('skeleton', 'ligament');
    case '4':
      if (/fascia|aponeurosis|retinaculum|septum|sheath|bursa|membrane|tract\b|band|expansion|ligament|arch\b|raphe|ring|linea|trochlea|vincul|chiasm/.test(name)) return at('muscles', 'fascia');
      return at('muscles', 'muscle');
    case '5':
      if (has('Heart') || /ventricle|atrium|valve|leaflet|papillary|septum/.test(name)) return at('organs', 'heart');
      if (/\bvein|\bveins|venous|sinus|vena\b/.test(name) || [...collections].some((c) => /vein|venous/i.test(c))) return at('vessels', 'vein');
      return at('vessels', 'artery');
    case '6':
      if (/tonsil|thymus|spleen|appendix/.test(name)) return at('organs', 'gland');
      return at('vessels', 'lymph');
    case '7':
      if (/white matter of spinal cord|spinal ganglion|root of spinal nerve|cauda equina/.test(name)) return at('nervous', 'cord');
      if (has('Meninges', 'Spinal dura') && object.type === 'MESH' && !/ganglion|root|nerve/.test(name)) return at('nervous', 'meninges');
      if (/dura|arachnoid|pia mater|falx|tentorium|diaphragma sellae/.test(name)) return at('nervous', 'meninges');
      if (has('Eye*', 'Eye', 'Lacrimal apparatus') || /eyeball|eyelid|lacrimal|conjunctiv|cornea|lens|retina|iris|tarsus|orbital/.test(name)) return at('organs', 'eye');
      if (has('Nerves', 'Peripheral nervous system') || /nerve|ganglion|plexus|root|ramus|rami|trunk/.test(name)) return at('nervous', 'nerve');
      return null;
    case '8':
      if (/pleura|pericardium|peritoneum|omentum|mesocolon|mesentery|meso-|mucosa/.test(name)) return at('organs', 'covering');
      if (has('Respiratory system') || /bronch|lung|trachea|larynx|laryn|nasal|nose|pharynx$|epiglott|vocal|arytenoid|cricoid|thyroid cartilage/.test(name)) return at('organs', 'respiratory');
      if (/gland|thyroid|hypophysis|pineal|thymus/.test(name) && !/prostate|seminal|bulbo/.test(name)) return at('organs', 'gland');
      if (/ureter|bladder|urethra|prostate|testis|epididymis|penis|seminal|deferens|ejaculatory|scrotum|spermatic|bulbo/.test(name)) return at('organs', 'urogenital');
      return at('organs', 'digestive');
    default:
      return null;
  }
}

/**
 * Reads the export of tools/data/zanatomy/export.py.
 * @param {string} exportDir
 * @param {Set<string>} takenNames names the model already has; such parts are left out
 * @returns {{ parts: object[], sets: object[], anchors: object[], leftOut: string[] }} `parts[].load()` reads the mesh
 */
export function readZAnatomy(exportDir, takenNames) {
  const manifestPath = join(exportDir, 'manifest.json');
  if (!existsSync(manifestPath)) {
    throw new Error(`${manifestPath} is missing. Run "npm run data:fetch", "npm run data:inventory", "npm run data:plan" and "npm run data:export" first; the export needs Blender.`);
  }
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  const parts = [];
  const leftOut = [...(manifest.empty ?? []).map((n) => `${n} (no geometry)`), ...(manifest.absent ?? []).map((n) => `${n} (not in the file)`)];
  const setMembers = new Map();
  const seen = new Set();
  for (const entry of manifest.parts) {
    // As the audit's plan named it.
    const { id, part: name, side } = entry;
    if (takenNames.has(name) || seen.has(name)) {
      leftOut.push(`${entry.name} (the model has "${name}" already)`);
      continue;
    }
    seen.add(name);
    const collections = entry.collections.filter((c) => !NOT_A_SET.test(c.toLowerCase()));
    parts.push({
      id,
      name,
      side,
      layer: entry.layer,
      group: entry.group,
      kind:
        entry.group === 'cord'
          ? 'spinal cord'
          : /lobe of (left|right) lung/.test(name)
            ? 'lobe of lung'
            : (collections.find((c) => /nerve|plexus|trunk|muscle|joint|ligament|nodes|artery|vein/i.test(c)) ?? KIND_OF_GROUP[entry.group] ?? entry.group).replace(/'/g, '').toLowerCase(),
      load: () => parseObj(readFileSync(join(exportDir, entry.file), 'utf8')),
    });
    for (const collection of collections) {
      const key = nameOf(collection).name;
      if (!setMembers.has(key)) setMembers.set(key, []);
      setMembers.get(key).push(id);
    }
    if (entry.group === 'cord') {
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
