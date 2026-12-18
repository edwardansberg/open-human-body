// The audit: what does the model have, structure by structure, of what
// Z-Anatomy has and of what the standard list of anatomy names?
//
//   node tools/audit/audit.mjs --plan   decide what to take from Z-Anatomy;
//                                       writes tools/data/zanatomy/take.json
//   node tools/audit/audit.mjs          report on the built model;
//                                       writes docs/audit/
//
// Inputs: .cache/z-anatomy/inventory.json (every object of Z-Anatomy, from
// tools/data/zanatomy/inspect.py), .cache/z-anatomy/TA2.csv (Terminologia
// Anatomica 2 as Z-Anatomy ships it) and public/data/index.json.
//
// "In the model" is decided for a Z-Anatomy object in this order:
//   1. by name: its name and a part's name have the same key (names.mjs);
//   2. by shape: after the move onto this body, its box lies on the box of a
//      part, with an overlap of at least half of their union, and the names
//      share a word that says what it is; or the boxes are nearly equal
//      (85 %) and both are of the same kind;
//   3. cut differently: one lies inside the other, and one name is the other
//      with words added ("long head of biceps brachii", "biceps brachii").
// Two names that say different types (a fascia and its muscle, a gland and a
// cartilage) never match. Pairs that no rule finds are in same-as.json.
// The rules lean towards "not in the model": a structure taken twice shows
// up in the build's report on overlaps; a gap passed over shows up nowhere.
// Everything else the model lacks. It is taken, unless a stated reason
// forbids it.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { baseName, distinctiveWords, keyOf, namesAPieceOf, sameCore, sameQualifiers, sameType, sideOfName } from './names.mjs';
import { classifyTaken, identityOf } from '../data/zanatomy/parts.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const cache = join(root, '.cache', 'z-anatomy');
const planOnly = process.argv.includes('--plan');
const takePath = join(root, 'tools', 'data', 'zanatomy', 'take.json');
const outDir = join(root, 'docs', 'audit');

function fail(message) {
  console.error(`audit failed: ${message}`);
  process.exit(1);
}
for (const file of ['inventory.json', 'TA2.csv']) {
  if (!existsSync(join(cache, file))) fail(`${join(cache, file)} is missing. Run "npm run data:fetch" and "npm run data:inventory" first.`);
}

const inventory = JSON.parse(readFileSync(join(cache, 'inventory.json'), 'utf8'));
/** Pairs that no rule finds: name in Z-Anatomy (without side) -> name in the model (without side). Each was looked at. */
const SAME_AS = JSON.parse(readFileSync(join(root, 'tools', 'audit', 'same-as.json'), 'utf8')).pairs;
const OTHER_NAMES = JSON.parse(readFileSync(join(root, 'tools', 'data', 'other-names.json'), 'utf8'));
/** Structures that are drawn as a stretch of another part: key of the name -> [name, the part that holds it]. */
const INSIDE = new Map(Object.entries(OTHER_NAMES.inside).map(([name, holder]) => [keyOf(name), { name, holder }]));
/** Other names of parts and sets: key of the name -> the model's name. */
const ALSO = new Map(Object.entries(OTHER_NAMES.also).map(([name, target]) => [keyOf(name), target]));
const WHOLES = new Map(Object.entries(OTHER_NAMES.sets).map(([name, members]) => [keyOf(name), members]));
const NOT_DRAWN = new Map(Object.entries(OTHER_NAMES.notDrawn).map(([name, reason]) => [keyOf(name), reason]));
const index = JSON.parse(readFileSync(join(root, 'public', 'data', 'index.json'), 'utf8'));

// ---- Z-Anatomy's objects ----------------------------------------------------

/** Systems of Z-Anatomy, by its numbered top collections. */
const SYSTEMS = {
  1: { id: 'bones', name: 'Bones and cartilages', kind: 'skeleton' },
  3: { id: 'joints', name: 'Joints and ligaments', kind: 'ligament' },
  4: { id: 'muscles', name: 'Muscles, fasciae, bursae and tendon sheaths', kind: 'muscle' },
  5: { id: 'cardiovascular', name: 'Heart and vessels', kind: 'vessel' },
  6: { id: 'lymphoid', name: 'Lymphoid organs and lymph nodes', kind: 'lymph' },
  7: { id: 'nervous', name: 'Nervous system and sense organs', kind: 'nervous' },
  8: { id: 'viscera', name: 'Organs of digestion, breathing, urine, reproduction and the glands', kind: 'organ' },
  9: { id: 'integument', name: 'Skin, hair and nails', kind: 'skin' },
};
/** The atlas keeps these with its regions of the surface; they are structures. */
const OF_THE_SKIN = /^(nail plate|eyelashes|hairs of|pubic hairs)/i;
/** What kind of thing a model part is, for the shape test. */
const KIND_OF_GROUP = {
  bone: 'skeleton', tooth: 'skeleton', cartilage: 'skeleton', ligament: 'ligament', capsule: 'ligament', muscle: 'muscle', fascia: 'muscle',
  artery: 'vessel', vein: 'vessel', heart: 'vessel', lymph: 'lymph', brain: 'nervous', nerve: 'nervous', cord: 'nervous', meninges: 'nervous',
  respiratory: 'organ', digestive: 'organ', urogenital: 'organ', eye: 'organ', ear: 'organ', gland: 'organ', otherOrgan: 'organ', covering: 'organ',
  skin: 'skin', hair: 'skin',
};
/** Kinds that may be the same thing under another name. */
const COMPATIBLE = {
  skeleton: ['skeleton', 'ligament', 'organ'],
  ligament: ['ligament', 'skeleton', 'muscle'],
  muscle: ['muscle', 'ligament'],
  vessel: ['vessel'],
  lymph: ['lymph', 'organ'],
  nervous: ['nervous', 'organ'],
  organ: ['organ', 'skeleton', 'nervous', 'vessel', 'muscle'],
};

/** Labels, lines, areas of muscle attachment and groups of the atlas: not structures. */
const HELPER = /\.(j|i|t|g|o\d*[lr]?|e\d*[lr]?)$/;
/** Why some objects are not taken although the model lacks them. */
const NOT_TAKEN = [
  [/kidney|renal (pelvis|pyramid|column|cortex|medulla|sinus|papilla|calyx|calix)|calices/i,
    'not taken: Z-Anatomy adapted its kidney from a model that allows no commercial use'],
  // Tried on 2026-12-01: moved onto this body by the bones, the nails lie under its skin.
  [/^(nail plate|eyelashes)/i, 'not taken: it lies on the skin of the atlas, and this body has another skin; moved by the bones it ends up under it'],
];
/** The atlas's collections of the ear and of the nerves that end in it. */
const EAR_COLLECTIONS = ['Cochlea', 'Vestibule', 'Tympanic membrane', 'Auditory ossicles', 'Vestibulocochlear nerve (VIII)', 'Vestibular nerve', 'Cochlear nerve', 'Chorda tympani'];
const EAR_REASON =
  'not taken: it belongs to the ear, and Z-Anatomy adapted its ear from a model that allows no commercial use without saying which objects come from it; this model draws the ear by hand';
const BRAIN_INSIDE = /gyrus|gyri|sulcus|sulci|nucleus|nuclei|tract|fascicul|lobule|lobe\b|commissure|capsule|peduncle|colliculus|vermis|substance|matter|horn of spinal|canal|fissure|operculum|insula|cuneus|uncus|thalam|striat|pallid|putamen|caudate|amygdal|hippocamp|cerebell|pons|medulla oblongata|midbrain|ventricle|aqueduct|callosum|fornix|septum pellucidum|septal|pineal|mamillary|infundibulum|chiasm|pyramid|olive|tonsil of cerebellum|flocculus|radiation|lemniscus|corona|claustrum|hypophysis|plexus\.|choroid plexus|body\b|area\b|part\)|\(.*part/i;

const allNames = new Set(inventory.objects.map((o) => o.name));
function describe(object) {
  const top = object.collections.map((c) => /^(\d): /.exec(c)).find(Boolean);
  const system = top ? SYSTEMS[top[1]] : null;
  // Paired: the atlas has this name with a suffix of a side as well.
  const paired = allNames.has(`${object.name}.l`) || allNames.has(`${object.name}.r`);
  const identity = identityOf({ ...object, paired });
  // The side by the object's place where the atlas's suffix contradicts it.
  return { ...object, paired, identity, system, base: baseName(object.name), side: identity.side ?? sideOfName(object.name), key: keyOf(object.name) };
}

const real = inventory.objects
  .filter((o) => (o.type === 'MESH' || o.type === 'CURVE') && o.polygons > 0)
  .filter((o) => !HELPER.test(o.name))
  .map(describe);
const helpers = inventory.objects.filter((o) => HELPER.test(o.name) || o.type === 'FONT').length;

// ---- the model ---------------------------------------------------------------

const ownParts = index.parts.filter((p) => p.source !== 'z-anatomy');
const takenIds = new Set(index.parts.filter((p) => p.source === 'z-anatomy').map((p) => p.id));
const byKey = new Map();
for (const part of ownParts) {
  const key = `${keyOf(part.name)}|${part.side ?? ''}`;
  if (!byKey.has(key)) byKey.set(key, part);
}
for (const set of index.sets) {
  const members = set.parts.map((i) => index.parts[i]).filter((p) => p.source !== 'z-anatomy');
  if (members.length === 0) continue;
  // A set named for one side stands for that side only.
  const key = `${keyOf(set.name)}|${sideOfName(set.name) ?? ''}`;
  if (!byKey.has(key)) byKey.set(key, { name: set.name, set: true, members, source: members[0].source, schematic: members.every((p) => p.schematic) });
}

// ---- the move onto this body, from boxes alone --------------------------------
// Enough for comparing boxes: the bones that both have, by name; each gives
// the shift of its middle; a point takes the average shift of the bones
// nearest to it.

const axes = (p) => [p[0], p[2], -p[1]];
function modelBox(object) {
  const a = axes(object.min);
  const b = axes(object.max);
  return { min: a.map((v, k) => Math.min(v, b[k])), max: a.map((v, k) => Math.max(v, b[k])) };
}
const middle = (box) => box.min.map((v, k) => (v + box.max[k]) / 2);
const landmarks = [];
for (const object of real) {
  if (object.system?.id !== 'bones') continue;
  const own = byKey.get(`${object.key}|${object.side ?? ''}`);
  if (!own || own.set || own.layer !== 'skeleton') continue;
  const from = middle(modelBox(object));
  const to = middle(own);
  landmarks.push({ from, shift: to.map((v, k) => v - from[k]) });
}
function shiftAt(p) {
  const near = landmarks
    .map((l) => [(l.from[0] - p[0]) ** 2 + (l.from[1] - p[1]) ** 2 + (l.from[2] - p[2]) ** 2, l])
    .sort((a, b) => a[0] - b[0])
    .slice(0, 6);
  let total = 0;
  const shift = [0, 0, 0];
  for (const [d2, l] of near) {
    const w = 1 / (d2 + 1e-5);
    total += w;
    for (let k = 0; k < 3; k++) shift[k] += w * l.shift[k];
  }
  return shift.map((v) => v / total);
}
function fittedBox(object) {
  const box = modelBox(object);
  const shift = shiftAt(middle(box));
  return { min: box.min.map((v, k) => v + shift[k]), max: box.max.map((v, k) => v + shift[k]) };
}
const volume = (box) => box.max.reduce((v, m, k) => v * Math.max(1e-4, m - box.min[k]), 1);
function overlap(a, b) {
  let v = 1;
  for (let k = 0; k < 3; k++) {
    // Thin things (a membrane, a curve in a plane) get a millimetre of thickness.
    const lo = Math.max(a.min[k], b.min[k]);
    const hi = Math.min(Math.max(a.max[k], a.min[k] + 1e-3), Math.max(b.max[k], b.min[k] + 1e-3));
    if (hi <= lo) return 0;
    v *= hi - lo;
  }
  return v;
}

// ---- decide each object --------------------------------------------------------

const ownByKind = new Map();
for (const part of ownParts) {
  const kind = KIND_OF_GROUP[part.group];
  if (!ownByKind.has(kind)) ownByKind.set(kind, []);
  ownByKind.get(kind).push(part);
}

function decide(object) {
  if (!/[a-z]{3}/i.test(object.name) || /segment of eyeball/i.test(object.name)) {
    return { status: 'not a structure', basis: 'an object of the atlas without a name of its own, or a division whose parts are listed' };
  }
  if (/-(curve|path|profile)(\.[lr])?$/i.test(object.name)) {
    return { status: 'not a structure', basis: 'a line that the atlas uses to build another object' };
  }
  if (/^bifurcation of/i.test(object.name)) {
    return { status: 'not a structure', basis: 'the place where a vessel divides, not a part of its own' };
  }
  if (!object.system || (object.system.id === 'integument' && !OF_THE_SKIN.test(object.name))) {
    return { status: 'not a structure', basis: 'a region of the surface, a reference line or a term of movement in the atlas' };
  }
  // A person has looked at these and said what they are in the model.
  // A key with its side suffix holds for that side only: BodyParts3D has the longus colli on the left alone, so the right one is taken.
  const told = SAME_AS[object.name] ?? SAME_AS[object.base];
  if (told) {
    const own =
      ownParts.find((p) => p.name === (object.side ? `${object.side} ${told}` : told)) ??
      ownParts.find((p) => p.name === told) ??
      ownParts.find((p) => p.name.endsWith(` ${told}`) && (!object.side || p.side === object.side)) ??
      // The side may stand inside the model's name: "white matter of left cerebral hemisphere".
      ownParts.find((p) => p.name.replace(/\b(left|right) /g, '') === told && (!object.side || !p.side || p.side === object.side)) ??
      index.sets.find((x) => x.name === told);
    if (!own) fail(`tools/audit/same-as.json names "${told}" for "${object.base}", but the model has no such part or set`);
    return { status: 'in the model', basis: 'same structure under another name, by the reviewed list', as: own.name, source: own.source ?? 'bodyparts3d' };
  }
  if (INSIDE.has(object.key)) {
    return { status: 'in the model', basis: 'drawn inside another part', as: INSIDE.get(object.key).holder, source: 'bodyparts3d' };
  }
  let byName = byKey.get(`${object.key}|${object.side ?? ''}`) ?? byKey.get(`${object.key}|`);
  // A set of BodyParts3D under this name proves the structure only if one of
  // its parts is named after it. "Lower lobe of left lung" is a set of
  // airways and vessels there, with no lung tissue in it.
  if (byName?.set) {
    // All its words: "deep femoral artery" is not in "lateral circumflex femoral artery".
    const words = object.key.split(' ');
    const named = byName.members.some((member) => {
      const other = new Set(keyOf(member.name).split(' '));
      return words.every((w) => other.has(w));
    });
    if (!named) byName = null;
  }
  if (byName) {
    return { status: 'in the model', basis: byName.set ? 'same name as a set of parts' : 'same name', as: byName.name, source: byName.source, schematic: Boolean(byName.schematic) };
  }
  const box = fittedBox(object);
  // A sinus is a hollow in a bone: a part of its own, not a piece of the bone.
  const hollow = /^sinus of|cells of ethmoid/i.test(object.name);
  const sameSide = (part) => !object.side || !part.side || object.side === part.side;
  const candidates = hollow ? [] : (COMPATIBLE[object.system.kind] ?? []).flatMap((kind) => ownByKind.get(kind) ?? []).filter(sameSide);
  // By shape: the boxes lie on each other, and the names agree in everything
  // but their vocabulary: the same type of thing, the same words of place
  // and kind, the same words for the structure itself. "Internal oblique" on
  // "external oblique" is no match, nor is a nerve on one of its branches.
  let best = null;
  for (const part of candidates) {
    const shared = overlap(box, part);
    if (shared === 0) continue;
    const score = shared / (volume(box) + volume(part) - shared);
    const accepted = score >= 0.5 && sameType(object.name, part.name) && sameQualifiers(object.name, part.name) && sameCore(object.name, part.name);
    if (accepted && (!best || score > best.score)) best = { part, score };
  }
  if (best) return { status: 'in the model', basis: 'same place and size', as: best.part.name, source: best.part.source, score: best.score };
  // The same thing cut differently. Either the object is a piece of a part
  // of the model and lies in it: a head of a muscle the model has whole.
  for (const part of candidates) {
    const shared = overlap(box, part);
    if (shared === 0) continue;
    if (shared / volume(box) >= 0.7 && sameType(object.name, part.name) && namesAPieceOf(object.name, part.name)) {
      return { status: 'in the model', basis: 'same thing, cut differently', as: part.name, source: part.source, score: shared / volume(box) };
    }
  }
  // Or the object is a whole of which the model has the pieces, and the
  // pieces together cover it. A nerve of which the model has two end
  // branches only is not covered, and is taken.
  const pieces = candidates.filter((part) => overlap(box, part) > 0 && sameType(object.name, part.name) && namesAPieceOf(part.name, object.name));
  if (pieces.length > 0) {
    const union = {
      min: [0, 1, 2].map((k) => Math.min(...pieces.map((p) => p.min[k]))),
      max: [0, 1, 2].map((k) => Math.max(...pieces.map((p) => p.max[k]))),
    };
    const covered = overlap(box, union) / volume(box);
    if (covered >= 0.7) {
      return { status: 'in the model', basis: 'same thing, cut differently', as: pieces[0].name, source: pieces[0].source, score: covered };
    }
  }
  for (const [pattern, reason] of NOT_TAKEN) {
    if (pattern.test(object.name)) return { status: 'missing', basis: reason };
  }
  if (EAR_COLLECTIONS.some((c) => object.collections.includes(c)) || /^auditory tube/i.test(object.name)) return { status: 'missing', basis: EAR_REASON };
  const where = classifyTaken(object);
  if (where?.group === 'cord') return { status: 'taken', basis: 'the model has nothing of this name, place or kind', ...where };
  const collections = new Set(object.collections);
  const inBrain = ['Brain', 'Cerebrum', 'Cerebellum', 'Brainstem', 'Telencephalon', 'Diencephalon', 'Neo-cortex'].some((c) => collections.has(c));
  if (object.system.id === 'nervous' && !collections.has('Meninges') && !collections.has('Sense organs') && (inBrain || (BRAIN_INSIDE.test(object.name) && !collections.has('Nerves')))) {
    return {
      status: 'missing',
      basis: 'not taken: Z-Anatomy built the inside of its brain on two models whose licence it does not state ("Brainder", "White matter")',
    };
  }
  if (!where) return { status: 'missing', basis: 'not taken: the audit has no layer for it' };
  return { status: 'taken', basis: 'the model has nothing of this name, place or kind', ...where };
}

const decided = real.map((object) => ({ object, ...decide(object) }));
// A reviewed pair that no object uses is a spelling mistake or a leftover.
{
  const bases = new Set(real.flatMap((object) => [object.base, object.name]));
  const unused = Object.keys(SAME_AS).filter((name) => !bases.has(name));
  if (unused.length > 0) fail(`tools/audit/same-as.json has pairs for names that no object of Z-Anatomy has: ${unused.join('; ')}`);
}

// Two objects of the atlas that would become the same part: keep the first.
const seenIdentity = new Set();
for (const d of decided) {
  if (d.status !== 'taken') continue;
  const identity = d.object.identity.id;
  if (seenIdentity.has(identity)) {
    d.status = 'not a structure';
    d.basis = 'a second object of the atlas for a structure that is taken already';
    continue;
  }
  seenIdentity.add(identity);
  d.id = identity;
}

const count = (status) => decided.filter((d) => d.status === status).length;

// For a person who looks for parts taken twice: every object to be taken
// whose box lies on the box of a part the model has. It goes into the
// documents; OHB_TWICE=<file> writes it at the time of the plan as well.
const samePlace = [];
{
  const lines = samePlace;
  for (const d of decided.filter((x) => x.status === 'taken')) {
    const box = fittedBox(d.object);
    const kinds = COMPATIBLE[d.object.system.kind] ?? [];
    let best = null;
    for (const part of kinds.flatMap((kind) => ownByKind.get(kind) ?? [])) {
      if (d.object.side && part.side && d.object.side !== part.side) continue;
      const shared = overlap(box, part);
      if (shared === 0) continue;
      const score = shared / (volume(box) + volume(part) - shared);
      if (!best || score > best.score) best = { part, score };
    }
    if (best && best.score >= 0.35) lines.push(`${best.score.toFixed(2)} | ${d.object.name} | ${best.part.name}`);
  }
  lines.sort().reverse();
  if (process.env.OHB_TWICE) writeFileSync(process.env.OHB_TWICE, `${lines.join('\n')}\n`);
}
// For a person who reads the pairs: OHB_PAIRS=<file> writes every match made by shape.
if (process.env.OHB_PAIRS) {
  const lines = decided
    .filter((d) => d.status === 'in the model' && /place and size|cut differently/.test(d.basis))
    .map((d) => `${d.basis === 'same place and size' ? 'S' : 'C'} ${d.score.toFixed(2)} | ${d.object.name} | ${d.as}`)
    .sort();
  writeFileSync(process.env.OHB_PAIRS, `${lines.join('\n')}\n`);
}
// To ask why: OHB_WHY="thyroid|pleura" node tools/audit/audit.mjs --plan
if (process.env.OHB_WHY) {
  const pattern = new RegExp(process.env.OHB_WHY, 'i');
  for (const d of decided) {
    if (pattern.test(d.object.name)) console.log(`why: ${d.object.name} [${d.object.system?.id ?? 'no system'}] -> ${d.status}; ${d.basis}${d.as ? `; as "${d.as}"` : ''}`);
  }
}
console.log(
  `Z-Anatomy: ${inventory.objects.length} objects, ${helpers} labels and helpers, ${real.length} with a shape of their own: ` +
    `${count('in the model')} in the model, ${count('taken')} to take, ${count('missing')} not taken, ${count('not a structure')} not structures`,
);

if (planOnly) {
  const take = decided
    .filter((d) => d.status === 'taken')
    .map((d) => ({ name: d.object.name, id: d.id, part: d.object.identity.name, side: d.object.identity.side, layer: d.layer, group: d.group }))
    .sort((a, b) => (a.name < b.name ? -1 : 1));
  writeFileSync(takePath, JSON.stringify(take, null, 1) + '\n');
  // The atlas's name of every structure the model has under another name,
  // for the search; and who belongs to each collection of the atlas, taken
  // or not, so that a set made from a collection is whole.
  const otherNames = [];
  const seenNames = new Set();
  const plain = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  for (const d of decided) {
    if (d.status !== 'in the model' || d.basis === 'drawn inside another part') continue;
    const name = d.object.identity.name;
    if (plain(name) === plain(d.as) || seenNames.has(name)) continue;
    seenNames.add(name);
    otherNames.push({ name, target: d.as });
  }
  const collections = {};
  for (const d of decided) {
    if (d.status !== 'in the model' && d.status !== 'taken') continue;
    for (const collection of d.object.collections) {
      const entry = (collections[collection] ??= { taken: [], model: [] });
      if (d.status === 'taken') entry.taken.push(d.id);
      else if (!entry.model.includes(d.as)) entry.model.push(d.as);
    }
  }
  writeFileSync(join(root, 'tools', 'data', 'zanatomy', 'names.json'), JSON.stringify({ otherNames: otherNames.sort((a, b) => (a.name < b.name ? -1 : 1)), collections }, null, 1) + '\n');
  const perGroup = {};
  for (const t of take) perGroup[t.group] = (perGroup[t.group] ?? 0) + 1;
  console.log(`take.json: ${take.length} objects`, perGroup);
  process.exit(0);
}

// ---- the standard list ---------------------------------------------------------

const CHAPTERS = [
  [1, 'general', 'General terms, parts and regions of the body'],
  [352, 'bones', 'Bones'],
  [1515, 'joints', 'Joints'],
  [1974, 'muscles', 'Muscular system'],
  [2773, 'digestive', 'Digestive system'],
  [3133, 'respiratory', 'Respiratory system and thoracic cavity'],
  [3357, 'urinary', 'Urinary system'],
  [3467, 'genital', 'Genital systems'],
  [3699, 'abdominopelvic', 'Abdominopelvic cavity'],
  [3852, 'endocrine', 'Endocrine glands'],
  [3891, 'cardiovascular', 'Cardiovascular system'],
  [5149, 'lymphoid', 'Lymphoid system'],
  [5363, 'nervous', 'Nervous system'],
  [6734, 'eye', 'Eye'],
  [6861, 'ear', 'Ear'],
  [7040, 'integument', 'The integument'],
  [7135, 'atlas', "Headings of Z-Anatomy's own collections"],
];
const chapterOf = (id) => [...CHAPTERS].reverse().find(([from]) => id >= from);

/** Words that mark a term as a feature, layer, part or space of something, not a structure of its own. */
const FEATURE =
  /\b(surface|surfaces|border|margin|angle|fossa|fossae|fovea|foramen|foramina|groove|sulcus|sulci|notch|incisure|tubercle|tuberosity|process|processes|crest|line|lines|spine|head|neck|body|base|apex|shaft|layer|layers|tunica|tela|mucosa|submucosa|serosa|subserosa|adventitia|part|parts|zone|zones|region|regions|branch|branches|tributary|tributaries|lobule|lobules|segment|segments|wall|floor|roof|cavity|cavities|space|spaces|recess|recesses|canal|canals|opening|orifice|hiatus|aperture|fissure|cortex|medulla|hilum|pole|extremity|end|crypts|pits|papilla|papillae|fibres|nucleus|nuclei|tract|tracts|fasciculus|fasciculi|gyrus|gyri|column|columns|horn|limb|crus|crura|root|roots|fold|folds|area|areas|eminence|impression|facet|condyle|epicondyle|trochanter|malleolus|ramus|arch|lamina|pedicle|isthmus|fundus|curvature|flexure|ampulla|vestibule|septum|trabeculae|pulp|plexus of|villi|glands of|ridge|ridges|plane|planes|axis|pupil|chamber|radii|corona|fornix|pillar|tegmentum|tectum|velum|stria|striae|genu|splenium|rostrum|operculum|pyramid|decussation|lemniscus|commissure|peduncle|raphe|zona|stratum|substance|matter|lobe|lobes|cusp|leaflet|valve|ostium|sinus of|trigone|triangle|ring|sheath of|capsule of|fat body|fat pad)\b/i;
/** Words that mark a term as a structure a body model shows as a part. */
const STRUCTURE =
  /\b(muscle|muscles|bone|bones|vertebra|rib|cartilage|cartilages|tooth|ligament|ligaments|joint|joints|meniscus|labrum|disc|membrane|artery|arteries|vein|veins|nerve|nerves|ganglion|ganglia|trunk|duct|ducts|gland|glands|node|nodes|tonsil|tonsils|tendon|bursa|bursae|fascia|aponeurosis|retinaculum|omentum|mesentery|mesocolon|peritoneum|pleura|pericardium|dura|arachnoid|pia|falx|tentorium|nail|breast|heart|lung|liver|stomach|oesophagus|duodenum|jejunum|ileum|caecum|colon|rectum|pancreas|gallbladder|spleen|thymus|kidney|ureter|bladder|urethra|prostate|testis|epididymis|penis|scrotum|ovary|uterus|vagina|clitoris|tongue|pharynx|larynx|trachea|bronchus|eyeball|lens|cornea|sclera|iris|retina|cochlea|malleus|incus|stapes|skin|hair)\b/i;
/** Terms that are headings, kinds of things or inconstant: not one structure. */
const GENERAL =
  /^(\(.*\)|.* (system|systems)|.*\(.*(system|part of).*\)|skeletal muscle|.*pennate muscle|.*fusiform muscle|.*-headed muscle|.*-bellied muscle|striated .*|smooth .*|joint|ligament|nerve|artery|vein|bone|muscle|gland|lymph node|(joints|muscles|bones|ligaments|lymph nodes|nodes|nerves|arteries|veins|glands|fasciae|bursae|tendon sheaths|regions|parts|vessels|organs|cartilages|teeth) of .*|.* (joints|muscles|bones|glands|organs|regions)|(cranial|spinal|cervical|thoracic|lumbar|sacral|coccygeal|regional|deep|superficial|autonomic|systemic|pulmonary|visceral|parietal) (nerves|veins|arteries|nodes|lymph nodes|ganglia|plexuses)|.*lymph nodes|veins of .*|arteries of .*|branch of artery|communicating artery|(venous|arterial|lymphatic|articular vascular|visceral|perivascular|peri-arterial) plexus|.* branch of nerve|.* (branch|ramus) of spinal nerve|.* of posterior ramus of spinal nerve|peripheral nervous system nerves|openings? of .*|subendocardial branches|bifurcation of .*|sinuses of .*|interleaflet .*|vortex of heart|fibrous skeleton of heart|conducting system of heart|(membranous|endochondral|pneumatised|compact|spongy|cortical|trabecular|long|short|flat|irregular|sesamoid) bone|.*bone marrow|(articular|epiphysial) cartilage|intermediate tendon|nutrient artery|nerve fascicle|nerve plexuses|capsular ligament|(extra|intra)capsular ligament|extraperitoneal ligament|(fibrous|cartilaginous|synovial|bony|pivot|hinge|plane|saddle|condylar|ball and socket|cylindrical|bicondylar|ellipsoid|simple|complex) joint|(triangular|quadrate|orbicular|dilator|sphincter|cutaneous|flat|long|short|broad) muscle|belly of muscle|muscle fascicle|head of muscle|(synovial|submuscular|subfascial|subcutaneous|subtendinous) bursa|fascia of (individual muscle|abdominal organ|pelvic organ)|(parietal|visceral|extraperitoneal) fascia|(cutaneous|nutrient|deep|superficial) vein|(mixed|autonomic|motor|sensory|cranial|spinal) nerve|rootlet of nerve|trunk of spinal nerve|spinal nerve plexus|(sensory|autonomic|sympathetic|parasympathetic|visceral|terminal|craniospinal sensory) (ganglion|ganglia)|sensory ganglion of cranial nerve|synovial membrane of articular capsule|articular (labrum|disc|meniscus|capsule)|.* (fibres|fibers))$/i;

const ta2 = readFileSync(join(cache, 'TA2.csv'), 'utf8')
  .replace(/^﻿/, '')
  .split(/\r?\n/)
  .map((line) => line.trim().replace(/^"|"$/g, '').split(';'))
  .filter((fields) => /^\d+$/.test(fields[0]))
  .map(([id, english]) => ({ id: Number(id), term: (english ?? '').trim() }))
  .filter((t) => t.id >= 1 && t.term.length > 0);

const objectsByKey = new Map();
for (const d of decided) {
  if (!objectsByKey.has(d.object.key)) objectsByKey.set(d.object.key, []);
  objectsByKey.get(d.object.key).push(d);
}
const labelKeys = new Set(inventory.objects.filter((o) => HELPER.test(o.name)).map((o) => keyOf(o.name.replace(/\.[a-z0-9]+$/, ''))));

/** The model's sets, with the parts that belong to each: a whole that the model has as its parts. */
const setsByKey = new Map();
for (const set of index.sets) {
  const key = keyOf(set.name);
  if (!setsByKey.has(key)) setsByKey.set(key, { name: set.name, members: set.parts.map((i) => index.parts[i]) });
}
const allParts = index.parts;
/** "Facial bones" is not "facial muscles", though the audit's key drops both words. */
const clash = (a, b) => (/\bbones?\b/i.test(a) && /\bmuscles?\b/i.test(b)) || (/\bmuscles?\b/i.test(a) && /\bbones?\b/i.test(b)) || (/\b(tooth|teeth)\b/i.test(a) !== /\b(tooth|teeth|incisor|canine|molar|premolar)\b/i.test(b) && /\b(tooth|teeth)\b/i.test(a));
/** Words that make a name the name of a piece. */
const PIECE = /\b(part|parts|head|heads|belly|bellies|branch|branches|division|divisions|segment|segments|root|roots|trunk|trunks|cord|cords|fascicle|slip|lobe|lobes|layer|portion)\b/i;
/** Branch words that the rule on features must not catch for a vessel or a nerve. */
const BRANCH = /\b(branch|branches|tributary|tributaries|ramus|rami|root|roots|trunk|arch|plexus)\b/i;
const OTHER_FEATURE = new RegExp(FEATURE.source.replace(/\|branch\|branches\|tributary\|tributaries/, '').replace(/\|root\|roots/, '').replace(/\|ramus\|arch/, '').replace(/\|plexus of/, ''), 'i');
const FEMALE = /\b(female|uterus|uterine|uterosacral\w*|vagina|vaginal|\w*vaginal\w*|ovary|ovarian|clitoris|breast|mammary|labium|labia|lactiferous|cardinal ligament|pubocervical|epoophoron|greater vestibular)\b/i;
const MALE_ONLY = 'the model is one male body; a female body needs a variant of the model';

function decideTerm({ id, term }) {
  const [, chapter] = chapterOf(id);
  const key = keyOf(term);
  if (chapter === 'general' || chapter === 'atlas') return { level: 'not a structure', status: 'not counted', basis: 'a general term, a part or a region of the body' };
  // 1. The atlas has it as an object: what became of that object.
  const objects = (objectsByKey.get(key) ?? []).filter((d) => !clash(term, d.object.name));
  if (objects.length > 0) {
    const statuses = new Set(objects.map((o) => o.status));
    const status = statuses.has('taken') ? 'taken' : statuses.has('in the model') ? 'in the model' : statuses.has('missing') ? 'missing' : 'not counted';
    const first = objects.find((o) => o.status === status);
    if (first && first.basis === 'drawn inside another part') return { level: 'structure', status: 'drawn inside', basis: 'drawn inside another part', as: first.as };
    if (first) return { level: 'structure', status, basis: `Z-Anatomy has it as an object: ${first.basis}`, as: first.as };
  }
  // 2. A person has said where it is.
  if (INSIDE.has(key)) return { level: 'structure', status: 'drawn inside', basis: 'drawn inside another part', as: INSIDE.get(key).holder };
  if (ALSO.has(key)) return { level: 'structure', status: 'in the model', basis: 'under another name', as: ALSO.get(key) };
  if (WHOLES.has(key)) return { level: 'structure', status: 'in the model', basis: 'the model has it as its parts', as: WHOLES.get(key).join(', ') };
  // 3. A part of the model has its name.
  const own = allParts.find((part) => keyOf(part.name) === key && !clash(term, part.name));
  if (own) {
    const basis = own.schematic ? 'drawn by hand, schematic' : 'same name';
    return { level: 'structure', status: own.source === 'z-anatomy' ? 'taken' : 'in the model', basis, as: own.name };
  }
  // A structure that was considered for drawing by hand and not drawn is
  // listed with its reason, whatever the rules below make of its name.
  if (NOT_DRAWN.has(key)) return { level: 'structure', status: 'missing', basis: NOT_DRAWN.get(key) };
  // 4. Headings and kinds of things.
  if (GENERAL.test(term)) return { level: 'not a structure', status: 'not counted', basis: 'a heading, a kind of thing, or a structure that only some bodies have' };
  if (labelKeys.has(key)) return { level: 'feature', status: 'not counted', basis: 'Z-Anatomy labels it on a part; it is no part of its own' };
  // 5. Is it a structure at all? A named nerve, artery or vein is, also as a branch.
  const ofVesselsOrNerves = chapter === 'cardiovascular' || chapter === 'lymphoid' || (chapter === 'nervous' && id >= 6129);
  const named = ofVesselsOrNerves && (/\b(nerve|nerves|artery|arteries|vein|veins|ganglion|ganglia|duct|trunk)\b/i.test(term) || BRANCH.test(term)) && !OTHER_FEATURE.test(term);
  if (!named && (FEATURE.test(term) || !STRUCTURE.test(term))) {
    return { level: 'feature', status: 'not counted', basis: 'by its name a feature, layer, part or space of a structure, or finer than a part' };
  }
  // 6. A whole that the model has as its parts: a set under its name with a
  // member named after it, or parts whose names are the term's with a word
  // of a piece added. Every word counts: "internal anal sphincter" is not
  // in "external anal sphincter".
  const set = setsByKey.get(key);
  if (set && !clash(term, set.name)) {
    const words = key.split(' ');
    const members = set.members.filter((member) => {
      const other = new Set(keyOf(member.name).split(' '));
      return words.every((w) => other.has(w));
    });
    if (members.length > 0) {
      const taken = members.every((m) => m.source === 'z-anatomy');
      return { level: 'structure', status: taken ? 'taken' : 'in the model', basis: 'the model has it as its parts', as: set.name };
    }
  }
  const piece = allParts.find((part) => PIECE.test(part.name) && namesAPieceOf(part.name, term) && sameType(term, part.name) && !clash(term, part.name));
  if (piece) return { level: 'structure', status: piece.source === 'z-anatomy' ? 'taken' : 'in the model', basis: 'the model has it as its parts', as: piece.name };
  // 7. Missing, with its reason.
  if ((chapter === 'genital' && id >= 3468 && id < 3574) || FEMALE.test(term)) return { level: 'structure', status: 'missing', basis: MALE_ONLY };
  if (NOT_DRAWN.has(key)) return { level: 'structure', status: 'missing', basis: NOT_DRAWN.get(key) };
  return { level: 'structure', status: 'missing', basis: 'neither BodyParts3D nor Z-Anatomy has it as a part' };
}
const terms = ta2.map((t) => ({ ...t, chapter: chapterOf(t.id)[1], ...decideTerm(t) }));

// ---- the documents ---------------------------------------------------------------

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
// The side is added to the name unless the name says it already: "Superior lobe of left lung", not "…, left".
const saysSide = (base, side) => new RegExp(`\\b${side}\\b`, 'i').test(base);
const shown = (d) => (d.object.side && !saysSide(d.object.base, d.object.side) ? `${cap(d.object.base)}, ${d.object.side}` : cap(d.object.base));

// Check: what the plan took must be in the built model.
const notBuilt = decided.filter((d) => d.status === 'taken' && !takenIds.has(d.id));
if (notBuilt.length > 0) {
  fail(`${notBuilt.length} objects are to be taken but are not in the built model, for example "${notBuilt[0].object.name}". Run the plan, the export and the build first.`);
}
// Only now, with nothing left that can fail, the old documents go.
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const systemFiles = [];
for (const system of Object.values(SYSTEMS)) {
  const mine = decided.filter((d) => d.object.system === system);
  const group = (status) => mine.filter((d) => d.status === status).sort((a, b) => (shown(a) < shown(b) ? -1 : 1));
  const lines = [
    `# Audit: ${system.name}`,
    '',
    `What Z-Anatomy has in this system, object by object, and what became of each. Generated by \`npm run data:audit\` from the model with revision \`${index.partsRevision}\`; do not edit. The rules are in the [audit's overview](README.md).`,
    '',
    `Objects with a shape of their own: ${mine.length}. In the model before: ${group('in the model').length}. Taken now: ${group('taken').length}. Not taken: ${group('missing').length}. Not structures: ${group('not a structure').length}.`,
    '',
    '## Taken now from Z-Anatomy',
    '',
    ...(group('taken').length ? group('taken').map((d) => `- ${shown(d)}`) : ['None.']),
    '',
    '## Not taken, and not in the model',
    '',
    ...(group('missing').length ? group('missing').map((d) => `- ${shown(d)}: ${d.basis}`) : ['None.']),
    '',
    '## In the model before',
    '',
    'Each line: the object of Z-Anatomy, the part of the model that is the same structure, and how that was decided.',
    '',
    ...group('in the model').filter((d) => d.basis !== 'drawn inside another part').map((d) => `- ${shown(d)}: "${d.as}" (${d.basis})`),
    '',
    '## Drawn inside another part',
    '',
    'The model has no part of this name. The structure is a stretch of the part named here, with no border drawn between them. The search of the app finds it under its own name.',
    '',
    ...(group('in the model').some((d) => d.basis === 'drawn inside another part')
      ? group('in the model').filter((d) => d.basis === 'drawn inside another part').map((d) => `- ${shown(d)}: inside "${d.as}"`)
      : ['None.']),
    '',
  ];
  writeFileSync(join(outDir, `${system.id}.md`), lines.join('\n'));
  systemFiles.push(system);
}

// By region, for the acceptance walk.
const REGIONS = [
  ['Head', 'Head and face'],
  ['Neck', 'Neck'],
  ['Thorax', 'Chest'],
  ['Abdomen', 'Abdomen'],
  ['Pelvis', 'Pelvis'],
  ['Back', 'Back'],
  ['Trunk', 'Trunk, where Z-Anatomy names no narrower region'],
  ['Left upper limb', 'Left upper limb'],
  ['Right upper limb', 'Right upper limb'],
  ['Left lower limb', 'Left lower limb'],
  ['Right lower limb', 'Right lower limb'],
];
{
  const lines = [
    '# Audit: what was taken, region by region',
    '',
    `For the walk through the app. Each region lists the structures taken now from Z-Anatomy, by system. Z-Anatomy files an object under the regions it lies in; an object with no region is listed at the end. Generated by \`npm run data:audit\` from the model with revision \`${index.partsRevision}\`; do not edit.`,
    '',
  ];
  const listed = new Set();
  const narrow = new Set(['Thorax', 'Abdomen', 'Pelvis', 'Back', 'Head', 'Neck']);
  for (const [collection, title] of REGIONS) {
    const mine = decided.filter(
      (d) => d.status === 'taken' && d.object.collections.includes(collection) && !(collection === 'Trunk' && d.object.collections.some((c) => narrow.has(c))),
    );
    lines.push(`## ${title}`, '', `Taken: ${mine.length}.`, '');
    for (const system of Object.values(SYSTEMS)) {
      const part = mine.filter((d) => d.object.system === system).sort((a, b) => (shown(a) < shown(b) ? -1 : 1));
      if (part.length === 0) continue;
      lines.push(`${system.name} (${part.length}):`, '', ...part.map((d) => `- ${shown(d)}`), '');
      for (const d of part) listed.add(d);
    }
  }
  const rest = decided.filter((d) => d.status === 'taken' && !listed.has(d)).sort((a, b) => (shown(a) < shown(b) ? -1 : 1));
  lines.push('## No region named by Z-Anatomy', '', `Taken: ${rest.length}.`, '', ...rest.map((d) => `- ${shown(d)} (${d.object.system.name})`), '');
  writeFileSync(join(outDir, 'by-region.md'), lines.join('\n'));
}

// The standard list.
{
  const lines = [
    '# Audit: the standard list',
    '',
    `Terminologia Anatomica, second edition, as Z-Anatomy ships it (${ta2.length} terms), compared with the model. The list names everything, down to the layers of a wall and the grooves of a bone. Only terms for a structure that a body model shows as a part of its own are counted; the [overview](README.md) says how that is decided. Generated by \`npm run data:audit\` from the model with revision \`${index.partsRevision}\`; do not edit.`,
    '',
  ];
  for (const [, id, title] of CHAPTERS) {
    const mine = terms.filter((t) => t.chapter === id);
    const structures = mine.filter((t) => t.level === 'structure');
    const n = (status) => structures.filter((t) => t.status === status).length;
    lines.push(`## ${title}`, '');
    lines.push(
      `Terms: ${mine.length}. Structures: ${structures.length}: in the model before ${n('in the model')}, taken now ${n('taken')}, drawn inside another part ${n('drawn inside')}, missing ${n('missing')}. Not counted: ${mine.length - structures.length} (features, layers, parts, spaces, headings).`,
      '',
    );
    const inside = structures.filter((t) => t.status === 'drawn inside');
    if (inside.length > 0) {
      lines.push(`Drawn inside another part: ${inside.map((t) => `${t.term} [${t.id}] in "${t.as}"`).join('; ')}.`, '');
    }
    const missing = structures.filter((t) => t.status === 'missing');
    if (missing.length > 0) {
      lines.push('Missing:', '');
      const byReason = new Map();
      for (const t of missing) {
        const reason = t.basis.replace(/^Z-Anatomy has it as an object: /, '');
        if (!byReason.has(reason)) byReason.set(reason, []);
        byReason.get(reason).push(t);
      }
      for (const [reason, list] of byReason) {
        lines.push(`- ${cap(reason)} (${list.length}): ${list.map((t) => `${t.term} [${t.id}]`).join('; ')}.`);
      }
      lines.push('');
    }
  }
  writeFileSync(join(outDir, 'standard-list.md'), lines.join('\n'));
}

// Taken parts that lie on a part of the model: read by a person, judged to be other structures.
writeFileSync(
  join(outDir, 'same-place.md'),
  [
    '# Audit: taken parts that lie where the model had a part',
    '',
    `Every object taken from Z-Anatomy whose box, moved onto this body, overlaps the box of one part of the same kind that the model had by more than a third of their union. Such a pair can be one structure under two names, and then the part is in the model twice. Each pair here was read on 2026-12-01 and judged to be two structures: a fascia on its muscle, two muscles of one layer, a membrane beside another. Pairs judged to be one structure are in \`tools/audit/same-as.json\` and are not taken. Nobody with anatomical training has read this list. Generated by \`npm run data:audit\` from the model with revision \`${index.partsRevision}\`.`,
    '',
    'Each line: share of overlap, the object of Z-Anatomy, the part of the model.',
    '',
    ...samePlace.map((line) => `- ${line.replace(/ \| /g, '; ')}`),
    '',
  ].join('\n'),
);

// The overview and the machine-readable summary.
const perSystem = Object.values(SYSTEMS).map((system) => {
  const mine = decided.filter((d) => d.object.system === system);
  const n = (status) => mine.filter((d) => d.status === status).length;
  return { id: system.id, name: system.name, objects: mine.length, inTheModel: n('in the model'), taken: n('taken'), missing: n('missing'), notStructures: n('not a structure') };
});
const structureTerms = terms.filter((t) => t.level === 'structure');
const summary = {
  modelRevision: index.partsRevision,
  zAnatomy: {
    objects: inventory.objects.length,
    labelsAndHelpers: helpers,
    withShape: real.length,
    inTheModel: count('in the model'),
    taken: count('taken'),
    missing: count('missing'),
    notStructures: count('not a structure'),
    perSystem,
  },
  standardList: {
    terms: ta2.length,
    structures: structureTerms.length,
    inTheModel: structureTerms.filter((t) => t.status === 'in the model').length,
    taken: structureTerms.filter((t) => t.status === 'taken').length,
    drawnInside: structureTerms.filter((t) => t.status === 'drawn inside').length,
    missing: structureTerms.filter((t) => t.status === 'missing').length,
  },
  takenIds: decided.filter((d) => d.status === 'taken').map((d) => d.id).sort(),
};
writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 1) + '\n');

const basisCount = (basis) => decided.filter((d) => d.status === 'in the model' && d.basis === basis).length;
const overview = [
  '# Audit of the model',
  '',
  `What the model has, structure by structure, of what Z-Anatomy has and of what the standard list of anatomy names. Generated by \`npm run data:audit\` from the model with revision \`${index.partsRevision}\`; do not edit these files, run the command.`,
  '',
  'Nobody with anatomical training made or checked this audit. It compares names and boxes by rule; where a rule is wrong, the audit is wrong.',
  '',
  '## Result',
  '',
  `Z-Anatomy has ${inventory.objects.length} objects. ${helpers} are labels, lines and areas where muscles attach. ${real.length} have a shape of their own:`,
  '',
  `- ${count('in the model')} the model had already: ${basisCount('same name') + basisCount('same name as a set of parts')} under the same name, ${basisCount('same structure under another name, by the reviewed list')} under another name that a person has checked, ${basisCount('same place and size')} under another name in the same place, ${basisCount('same thing, cut differently')} cut differently, ${basisCount('drawn inside another part')} drawn inside another part.`,
  `- ${count('taken')} are taken now.`,
  `- ${count('missing')} are not taken although the model lacks them; each has its reason.`,
  `- ${count('not a structure')} are not structures: regions of the surface, reference lines, terms of movement, or a second object for the same structure.`,
  '',
  'By system:',
  '',
  ...perSystem.map((s) => `- [${s.name}](${s.id}.md): ${s.objects} objects; in the model before ${s.inTheModel}, taken now ${s.taken}, not taken ${s.missing}.`),
  '',
  `The standard list has ${ta2.length} terms. ${structureTerms.length} of them name a structure that a model shows as a part of its own: ${summary.standardList.inTheModel} the model had, ${summary.standardList.taken} are taken now, ${summary.standardList.drawnInside} are drawn inside another part, ${summary.standardList.missing} are missing. The missing ones, with their reasons: [standard list](standard-list.md).`,
  '',
  'For the walk through the app: [what was taken, region by region](by-region.md).',
  '',
  '## How "in the model" is decided',
  '',
  'For an object of Z-Anatomy, in this order:',
  '',
  '1. By name. BodyParts3D uses the names of the Foundational Model of Anatomy, Z-Anatomy those of Terminologia Anatomica. `tools/audit/names.mjs` brings both to one form: sides and filler words dropped, digits and vertebrae and teeth renamed, spellings aligned. Equal forms mean the same structure.',
  '2. By the reviewed list, `tools/audit/same-as.json`: pairs that a person has looked at. On 2026-12-01 every pair that an earlier, looser rule had made by shape was read; those that hold are in the list.',
  '3. By shape. The object is moved onto this body by the bones both models have. If its box then lies on the box of a part of the same kind, with an overlap of at least half of their union, and the two names agree in their type, in every word of place and kind (internal, superior, deep, branch) and in the words for the structure itself, it is that part under another spelling.',
  '4. Cut differently. The object is a piece of a part of the model and lies in it: a head of a muscle the model has whole. Or it is a whole whose pieces the model has, and the pieces cover it. The names must say so: every word of the whole is in the name of the piece.',
  '5. Drawn inside another part: `tools/data/other-names.json` names the structures that are a stretch of another part of the model, such as the caecum in the ascending colon.',
  '',
  'Anything else the model lacks. It is taken, unless:',
  '',
  '- Z-Anatomy adapted it from a model that allows no commercial use: its ear and its kidney. Z-Anatomy does not say which objects come from those models, so everything in its collections of the ear is left, the nerves that end in the ear among them. The model draws the ear and its nerve by hand; the kidney it has from BodyParts3D.',
  '- It lies on the skin of the atlas: nails and eyelashes.',
  '- It is the inside of the brain. Z-Anatomy built it on two models whose licence it does not state. The model has the brain of BodyParts3D.',
  '',
  '## How the standard list is read',
  '',
  'Terminologia Anatomica names every surface, border, layer and opening. A term counts as a structure when Z-Anatomy or the model has it as an object, or when its name is that of a muscle, bone, joint, ligament, vessel, nerve, gland, node, covering or organ and holds no word of a feature (surface, part, layer, and the like). A named nerve, artery, vein, ganglion or lymph trunk counts also when it is a branch. Headings, kinds of things and structures in brackets, which only some bodies have, are not counted; a name in the plural that starts with the kind ("Muscles of the head") is a heading. A term is in the model when a part has its name, when a set of parts has its name and one member is named after it, or when parts are named as its pieces ("orbital part of orbicularis oculi"); every word of the term must be there. The rule is in `tools/audit/audit.mjs`. It errs both ways: a real structure with a feature word in its name is not counted, and a term that only names a class may be counted as missing.',
  '',
  '## Limits',
  '',
  '- The shape test compares boxes, not surfaces. Two different things in the same place can be taken for one, and then a structure the model lacks is reported as present.',
  '- The standard list, as Z-Anatomy ships it, has typing errors and headings of Z-Anatomy among its terms; a misspelt term is reported as missing.',
  '- Terminologia Anatomica is the work of the Federative International Programme for Anatomical Terminology (FIPAT), which publishes it at https://fipat.library.dal.ca/ta2/ under the licence CC BY-ND 4.0. This audit cites its English terms with the running numbers of Z-Anatomy\'s file, not FIPAT\'s own identifiers.',
  '- Terminologia Anatomica is the work of the Federative International Programme for Anatomical Terminology. This audit cites its terms and numbers as Z-Anatomy ships them.',
  '',
];
writeFileSync(join(outDir, 'README.md'), overview.join('\n'));
// The README's own account of what the model has and lacks, between two marks.
{
  const readmePath = join(root, 'README.md');
  const readme = readFileSync(readmePath, 'utf8');
  const start = '<!-- audit:start -->';
  const end = '<!-- audit:end -->';
  if (!readme.includes(start) || !readme.includes(end)) fail('README.md has lost its audit marks');
  const bySource = (id) => index.parts.filter((p) => p.source === id).length;
  const missingBranches = terms.filter((t) => t.level === 'structure' && t.status === 'missing' && BRANCH.test(t.term)).length;
  const missingByChapter = CHAPTERS.map(([, id, title]) => [title, terms.filter((t) => t.chapter === id && t.level === 'structure' && t.status === 'missing').length]).filter(
    ([, n]) => n > 0,
  );
  const block = [
    start,
    `${index.parts.length.toLocaleString('en')} named parts in six layers: skeleton, muscles, nervous system, vessels, organs and skin. ${bySource('bodyparts3d').toLocaleString('en')} are from [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html) 4.0, a model of one adult male. ${bySource('z-anatomy').toLocaleString('en')} are from [Z-Anatomy](https://github.com/Z-Anatomy/Models-of-human-anatomy): what it has and BodyParts3D lacks, moved to fit that body: the muscles of the face and of chewing, nerves, joints and ligaments, lymph nodes, the lobes of the lungs, the spinal cord, coverings and more. Not taken from it: its ear and kidney, the inside of its brain, nails and eyelashes; the audit says why. ${bySource('schematic')} are drawn by hand.`,
    '',
    `**The model is not complete.** An [audit](docs/audit/README.md) compares it, structure by structure, with all of Z-Anatomy and with the standard list of anatomy, Terminologia Anatomica. Of the ${summary.standardList.structures.toLocaleString('en')} structures that the list names and a model could show as a part, ${summary.standardList.missing} are missing; ${missingBranches} of these are named branches of nerves and vessels, which neither source has in full. ${summary.standardList.drawnInside} more are in the model as a stretch of another part, such as the caecum in the ascending colon; the search finds them. Missing, by chapter of the list:`,
    '',
    ...missingByChapter.map(([title, n]) => `- ${title}: ${n}`),
    '',
    'Among them: anything of a female body; the finer parts of the brain; most of the small nerves of the head and neck; the muscles of the perineum; nails and the glands of the skin; the lining of the belly; and many smaller vessels, nerves and ligaments. Each one is named, with its reason, in the [standard list](docs/audit/standard-list.md). Coverings that hide what lies under them, such as fasciae, joint capsules and the pleura, are in the model and switched off at first.',
    '',
    `These figures are for the parts of the model with revision \`${index.partsRevision}\`.`,
    end,
  ].join('\n');
  writeFileSync(readmePath, readme.slice(0, readme.indexOf(start)) + block + readme.slice(readme.indexOf(end) + end.length));
}
console.log(`docs/audit: ${systemFiles.length} systems, by-region, standard list; standard list: ${summary.standardList.structures} structures, ${summary.standardList.missing} missing`);
