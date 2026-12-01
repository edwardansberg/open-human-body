// Brings anatomical names from different vocabularies to one comparable
// form. BodyParts3D uses names of the Foundational Model of Anatomy ("left
// fifth costal cartilage", "distal phalanx of right little toe"); Z-Anatomy
// and the standard list use Terminologia Anatomica 2 ("Costal cartilage of
// fifth rib.l", "Distal phalanx of fifth finger of foot.r"). Two names are
// taken to mean the same structure when their keys are equal.

const ORDINALS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
const REGION = { c: 'cervical', t: 'thoracic', l: 'lumbar' };

/** Phrases that differ between the vocabularies: [pattern, replacement], applied in order. */
const PHRASES = [
  // digits
  [/\bfirst finger of hand\b/g, 'thumb'],
  [/\bsecond finger of hand\b/g, 'index finger'],
  [/\bthird finger of hand\b/g, 'middle finger'],
  [/\bfourth finger of hand\b/g, 'ring finger'],
  [/\bfifth finger of hand\b/g, 'little finger'],
  [/\b(first finger of foot|great toe|hallux)\b/g, 'big toe'],
  [/\bsecond finger of foot\b/g, 'second toe'],
  [/\bthird finger of foot\b/g, 'third toe'],
  [/\bfourth finger of foot\b/g, 'fourth toe'],
  [/\bfifth finger of foot\b/g, 'little toe'],
  // spine
  [/\bvertebra ([ctl])(\d+)\b/g, (_, r, n) => `${ORDINALS[Number(n) - 1]} ${REGION[r]} vertebra`],
  [/\bintervertebral dis[ck] ([ctl])(\d+)-[ctls]\d+\b/g, (_, r, n) => `intervertebral disk of ${ORDINALS[Number(n) - 1]} ${REGION[r]} vertebra`],
  [/\bcostal cartilage of (\w+) rib\b/g, '$1 costal cartilage'],
  // teeth: BodyParts3D says "upper lateral secondary incisor tooth"
  [/\b(medial|central) incisor\b/g, 'central incisor'],
  [/\bsecondary\b/g, ''],
  [/\btooth\b/g, ''],
  // the lungs: "posterior basal segmental artery of right lung" and "right posterior basal segmental artery"
  [/\b(segmental|lobar) (artery|bronchus) of (left|right) lung\b/g, '$1 $2'],
  [/\bsegmental bronchus\b/g, 'segmental bronchial tree'],
  // "medial vein of right lung" and "medial segmental vein"
  [/\blingular vein of left lung\b/g, 'lingular vein'],
  [/\b(apical|anterior|posterior|medial|lateral|superior|apicoposterior) vein of (left|right) lung\b/g, '$1 segmental vein'],
  [/\bupper (lobar|lobe)\b/g, 'superior $1'],
  [/\blower (lobar|lobe)\b/g, 'inferior $1'],
  // the model is one male body
  [/\bmale urethra\b/g, 'urethra'],
  // spelling and word choice
  [/\bcoeliac\b/g, 'celiac'],
  [/\bhemi-azygos\b/g, 'hemiazygos'],
  [/\bdisc\b/g, 'disk'],
  [/\bbucinator\b/g, 'buccinator'],
  [/\boesophag/g, 'esophag'],
  [/\bcaec/g, 'cec'],
  [/\bfibularis\b/g, 'peroneus'],
  [/\bfibular\b/g, 'peroneal'],
  [/\bductus deferens\b/g, 'deferent duct'],
  [/\bsuprarenal gland\b/g, 'adrenal gland'],
  [/\bhypophysis\b/g, 'pituitary gland'],
  [/\bvermiform appendix\b/g, 'appendix'],
  [/\bbile duct\b/g, 'common bile duct'],
  [/\bcrico-arytenoid\b/g, 'cricoarytenoid'],
  [/\bcrico-thyroid\b/g, 'cricothyroid'],
  [/\bgastro-?omental\b/g, 'gastroepiploic'],
  [/\bseminal gland\b/g, 'seminal vesicle'],
  [/\banorectal\b/g, 'rectal'],
  [/\bcolli\b/g, 'cervicis'],
  // Latin plurals: "interspinales" and "interspinalis", "levatores" and "levator"
  [/([a-z])ales\b/g, '$1alis'],
  [/([a-z])ores\b/g, '$1or'],
  [/\binterosse(i|us|ous)\b/g, 'interosseous'],
  [/\bintertransversari(i|us)\b/g, 'intertransversarius'],
  // "meso-appendix" and "mesoappendix"
  [/([a-z])-([a-z])/g, '$1$2'],
];

/** Words that carry no meaning for the comparison. */
const DROP = new Set(['left', 'right', 'muscle', 'muscles', 'bone', 'bones', 'of', 'the', 'and', 'proper', 'set', 'sets']);

/** "left" | "right" | null, from a Z-Anatomy suffix or from the words. */
export function sideOfName(name) {
  const suffix = /\.([lr])$/.exec(name);
  if (suffix) return suffix[1] === 'l' ? 'left' : 'right';
  if (/\bleft\b/i.test(name)) return 'left';
  if (/\bright\b/i.test(name)) return 'right';
  return null;
}

/** The name without Z-Anatomy's side suffix, optional-structure brackets and numerals in brackets. */
export function baseName(name) {
  return name
    .replace(/\.[lr]$/, '')
    .replace(/\s*\((?:[IVX]+|B[IVX]+(?:\+B[IVX]+)?|[A-Z]{1,2}\d*(?:\+[A-Z]{1,2}\d*)?)\)/g, '')
    .replace(/[()'*]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** The comparison key of a name: its meaningful words, in the vocabularies' common form, sorted. */
export function keyOf(name) {
  let text = baseName(name).toLowerCase();
  // The liver's segments carry their number in brackets in one vocabulary
  // and in the name in the other.
  const liver = /segment of liver \(([ivx]+)\)/i.exec(name);
  if (liver) text = `hepatovenous segment ${liver[1].toLowerCase()}`;
  for (const [pattern, replacement] of PHRASES) text = text.replace(pattern, replacement);
  const words = text
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !DROP.has(w))
    .map((w) => (w.length > 4 ? w.replace(/(ies)$/, 'y').replace(/(ch|sh|x|ss)es$/, '$1').replace(/([^s])s$/, '$1') : w));
  return words.sort().join(' ');
}

/** Words of a name that say what it is, for the looser "same thing, cut differently" test. */
export function distinctiveWords(name) {
  const generic = new Set([
    'anterior', 'posterior', 'superior', 'inferior', 'medial', 'lateral', 'deep', 'superficial', 'part', 'head', 'branch', 'branches',
    'long', 'short', 'major', 'minor', 'internal', 'external', 'common', 'artery', 'vein', 'nerve', 'ligament', 'joint', 'upper', 'lower',
    'middle', 'first', 'second', 'third', 'fourth', 'fifth', 'hand', 'foot', 'finger', 'toe', 'node', 'nodes',
  ]);
  return keyOf(name)
    .split(' ')
    .filter((w) => w.length > 3 && !generic.has(w));
}

/** Words that say what type of thing a name is. Two names of different types are not the same structure. */
const TYPES = [
  'gland', 'cartilage', 'nerve', 'artery', 'vein', 'ligament', 'node', 'duct', 'joint', 'membrane', 'tendon', 'bursa', 'fascia', 'sinus',
  'ganglion', 'plexus', 'bronchus', 'lobe', 'vertebra', 'rib', 'phalanx', 'tonsil', 'septum', 'retinaculum', 'capsule', 'meniscus', 'disk',
];
export function typeWords(name) {
  const words = new Set(keyOf(name).split(' '));
  return TYPES.filter((t) => words.has(t));
}

/**
 * Do two names say the same type? A fascia of a muscle is not that muscle,
 * and a gland is not a cartilage: if either name says a type, the other
 * must say the same one.
 */
export function sameType(a, b) {
  const ta = typeWords(a);
  const tb = typeWords(b);
  if (ta.length === 0 && tb.length === 0) return true;
  return ta.some((t) => tb.includes(t));
}

/** Is one name the other with words added? "Long head of biceps brachii" and "biceps brachii". */
export function oneNameInsideTheOther(a, b) {
  const wa = distinctiveWords(a);
  const wb = distinctiveWords(b);
  if (wa.length === 0 || wb.length === 0) return false;
  const [small, large] = wa.length <= wb.length ? [wa, new Set(wb)] : [wb, new Set(wa)];
  return small.every((w) => large.has(w));
}


/**
 * Words that place or qualify a structure. Two names that differ in a word
 * of one of these groups name two structures: the internal and the external
 * oblique, a superior and an inferior artery, a branch and its trunk.
 */
const QUALIFIERS = [
  ['internal', 'external', 'interior', 'exterior'],
  ['superior', 'inferior', 'middle', 'supreme', 'highest', 'lowest'],
  ['anterior', 'posterior', 'lateral', 'medial', 'intermediate', 'median', 'central'],
  ['superficial', 'deep'],
  ['short', 'long', 'brevis', 'longus', 'longissimus'],
  ['major', 'minor', 'greater', 'lesser', 'great', 'small', 'magnus', 'minimus', 'maximus', 'medius', 'least', 'accessory'],
  ['proximal', 'distal'],
  ['dorsal', 'plantar', 'palmar', 'ventral'],
  ['ascending', 'descending', 'transverse', 'oblique', 'horizontal', 'vertical', 'straight', 'circumflex', 'recurrent'],
  ['hand', 'foot', 'finger', 'toe', 'thumb', 'hallux'],
  ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'],
  ['cervical', 'thoracic', 'lumbar', 'sacral', 'coccygeal', 'capitis', 'cervicis', 'thoracis', 'lumborum'],
  ['branch', 'branches', 'division', 'head', 'part', 'belly', 'root', 'trunk', 'segment', 'tributary', 'origin', 'tendon', 'cord'],
  ['common', 'proper', 'communicating'],
];
const QUALIFIER_OF = new Map(QUALIFIERS.flatMap((group, i) => group.map((word) => [word, i])));
const FILLER = new Set(['of', 'the', 'and', 'to', 'for', 'with', 'in']);

/** The words of a name in the audit's common form, with the side dropped. */
function wordsOf(name) {
  return keyOf(name).split(' ').filter((w) => w && !FILLER.has(w));
}

/** The qualifying words of a name, by group. */
function qualifiersOf(name) {
  const groups = new Map();
  for (const word of wordsOf(name)) {
    const group = QUALIFIER_OF.get(word);
    if (group === undefined) continue;
    if (!groups.has(group)) groups.set(group, new Set());
    groups.get(group).add(word);
  }
  return groups;
}

/** The words that say which structure it is: neither qualifier nor type. */
export function coreWords(name) {
  return wordsOf(name).filter((w) => !QUALIFIER_OF.has(w) && !TYPES.includes(w) && !/^(nodes|arteries|veins|nerves|ligaments|glands|ducts)$/.test(w));
}

/** Do two names place and qualify their structure with the same words? */
export function sameQualifiers(a, b) {
  const qa = qualifiersOf(a);
  const qb = qualifiersOf(b);
  for (const group of new Set([...qa.keys(), ...qb.keys()])) {
    const wa = [...(qa.get(group) ?? [])].sort().join(' ');
    const wb = [...(qb.get(group) ?? [])].sort().join(' ');
    if (wa !== wb) return false;
  }
  return true;
}

/** Do two names say the same structure, apart from qualifiers and type? */
export function sameCore(a, b) {
  const ca = [...new Set(coreWords(a))].sort().join(' ');
  const cb = [...new Set(coreWords(b))].sort().join(' ');
  return ca === cb;
}

/**
 * Is `whole` the name of something of which `piece` names a piece? Every
 * word of the whole, qualifiers included, is in the piece's name, and the
 * piece's name says more: "biceps brachii" and "long head of biceps
 * brachii"; not "external oblique" and "internal abdominal oblique".
 */
export function namesAPieceOf(piece, whole) {
  const large = new Set(wordsOf(piece).filter((w) => !TYPES.includes(w)));
  const small = wordsOf(whole).filter((w) => !TYPES.includes(w));
  if (small.length === 0 || coreWords(whole).length === 0) return false;
  return small.every((w) => large.has(w)) && large.size > new Set(small).size;
}
