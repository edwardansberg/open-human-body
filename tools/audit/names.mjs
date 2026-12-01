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
];

/** Words that carry no meaning for the comparison. */
const DROP = new Set(['left', 'right', 'muscle', 'muscles', 'bone', 'bones', 'of', 'the', 'and', 'proper']);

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
    .replace(/\s*\((?:[IVX]+|[A-Z]{1,2}\d*(?:\+[A-Z]{1,2}\d*)?)\)/g, '')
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
    .map((w) => (w.length > 4 ? w.replace(/(ies)$/, 'y').replace(/([^s])s$/, '$1') : w));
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

