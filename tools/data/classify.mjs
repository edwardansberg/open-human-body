// Classifies a BodyParts3D part into a layer and a group, from the names of
// its concept and of that concept's ancestors in the FMA is-a tree.
//
// The rules are data: a table of exact class names and an ordered list of
// name patterns. A later source of body data adds rows; the build script
// does not change.

/** Layers in the order the app lists them. */
export const LAYERS = [
  { id: 'skeleton', name: 'Skeleton' },
  { id: 'muscles', name: 'Muscles' },
  { id: 'nervous', name: 'Nervous system' },
  { id: 'vessels', name: 'Vessels' },
  { id: 'organs', name: 'Organs' },
  { id: 'skin', name: 'Skin' },
];

/**
 * Groups: a finer class inside a layer. `color` is the base colour of the
 * group's parts as sRGB hex. A group with `hiddenAtFirst` covers what lies
 * under it (a fascia over its muscles, the dura over the brain): it is in
 * the model, and the app shows it only when the user switches it on or
 * selects one of its parts.
 */
export const GROUPS = {
  bone: { layer: 'skeleton', name: 'Bones', color: '#e8dcc0' },
  tooth: { layer: 'skeleton', name: 'Teeth', color: '#f5f2e8' },
  cartilage: { layer: 'skeleton', name: 'Cartilage', color: '#b9d3d6' },
  ligament: { layer: 'skeleton', name: 'Joints, ligaments and membranes', color: '#8fa9bd' },
  capsule: { layer: 'skeleton', name: 'Joint capsules', color: '#a9bccb', hiddenAtFirst: true },
  muscle: { layer: 'muscles', name: 'Muscles', color: '#a8443c' },
  fascia: { layer: 'muscles', name: 'Fasciae, bursae and tendon sheaths', color: '#d8cdb8', hiddenAtFirst: true },
  brain: { layer: 'nervous', name: 'Brain', color: '#e3b9a8' },
  nerve: { layer: 'nervous', name: 'Nerves', color: '#e8c93a' },
  cord: { layer: 'nervous', name: 'Spinal cord and roots', color: '#f0dc9a' },
  meninges: { layer: 'nervous', name: 'Coverings of brain and spinal cord', color: '#c9c3d6', hiddenAtFirst: true },
  artery: { layer: 'vessels', name: 'Arteries', color: '#c8242b' },
  vein: { layer: 'vessels', name: 'Veins', color: '#2f55a8' },
  lymph: { layer: 'vessels', name: 'Lymph nodes and ducts', color: '#7fae5a' },
  heart: { layer: 'organs', name: 'Heart', color: '#b03a48' },
  respiratory: { layer: 'organs', name: 'Airways and lungs', color: '#d9a3a8' },
  digestive: { layer: 'organs', name: 'Digestive organs', color: '#c98a5e' },
  urogenital: { layer: 'organs', name: 'Urinary and genital organs', color: '#b0764e' },
  eye: { layer: 'organs', name: 'Eyes', color: '#dfe6ea' },
  gland: { layer: 'organs', name: 'Glands', color: '#c9a25a' },
  ear: { layer: 'organs', name: 'Ear, middle and inner', color: '#d9b45f' },
  covering: { layer: 'organs', name: 'Coverings of the organs', color: '#d6c9c0', hiddenAtFirst: true },
  otherOrgan: { layer: 'organs', name: 'Other organs', color: '#b99a8a' },
  skin: { layer: 'skin', name: 'Skin', color: '#e0b79a' },
  hair: { layer: 'skin', name: 'Hair', color: '#3b2a20' },
};

/**
 * Pass 1. Exact names of FMA classes. The chain is walked from the part's own
 * name to its farthest ancestor, and the first name found here decides.
 */
export const CLASS_RULES = {
  // skeleton
  'bone organ': 'bone',
  'zone of bone organ': 'bone',
  tooth: 'tooth',
  'cartilage organ': 'cartilage',
  'cartilage organ component': 'cartilage',
  'ligament organ': 'ligament',
  'ligament organ component': 'ligament',
  'membrane organ': 'ligament',
  'membrane organ component': 'ligament',
  retinaculum: 'ligament',
  'zone of investing fascia of thigh': 'ligament',
  // muscles
  'muscle organ': 'muscle',
  'head of muscle organ': 'muscle',
  'zone of muscle organ': 'muscle',
  musculature: 'muscle',
  tendon: 'muscle',
  // vessels
  'segment of arterial tree organ': 'artery',
  'arterial tree organ': 'artery',
  'arterial anastomosis': 'artery',
  'zone of artery': 'artery',
  'set of arteries': 'artery',
  'segment of venous tree organ': 'vein',
  'venous tree organ': 'vein',
  'venous anastomosis': 'vein',
  'set of veins': 'vein',
  // nervous system
  'segment of neural tree organ': 'nerve',
  'neural tree organ': 'nerve',
  'subdivision of parasympathetic nervous system': 'nerve',
  'segment of neuraxis': 'brain',
  'cell part cluster of neuraxis': 'brain',
  'organ component of neuraxis': 'brain',
  'region of ventricular system of neuraxis': 'brain',
  'region of wall of ventricular system of neuraxis': 'brain',
  'circumventricular organ of neuraxis': 'brain',
  'region of cerebral cortex': 'brain',
  'region of dura mater': 'brain',
  'subdivision of subarachnoid space': 'brain',
  // heart
  'cavity of cardiac chamber': 'heart',
  'wall of cardiac chamber': 'heart',
  'region of wall of heart': 'heart',
  'leaf of cardiac valve': 'heart',
  'cusp of cardiac valve': 'heart',
  'region of papillary muscle': 'heart',
  'region of papillary muscle of left ventricle': 'heart',
  // eye
  'chamber of eyeball': 'eye',
  'region of vascular layer of eyeball': 'eye',
  'layer of wall of eyeball': 'eye',
  'region of layer of wall of eyeball': 'eye',
  'segment of lacrimal duct': 'eye',
  'lacrimal gland': 'eye',
  'lacrimal lake': 'eye',
  lens: 'eye',
  'vitreous body': 'eye',
  'suspensory ligament of lens': 'eye',
  'tarsal plate of eyelid': 'eye',
  // organs
  'segment of tracheobronchial tree': 'respiratory',
  'segment of biliary tree': 'digestive',
  'segment of large intestine': 'digestive',
  'zone of small intestine': 'digestive',
  'peritoneal mesentery': 'digestive',
  'taenia coli': 'digestive',
  'hepatovenous subsector': 'digestive',
  'segment of liver': 'digestive',
  'salivary gland': 'digestive',
  gingiva: 'digestive',
  // skin
  hair: 'hair',
  'set of hairs': 'hair',
};

/**
 * Pass 2 and 3. Ordered tests on a name: first on the part's own name, then,
 * if nothing matched, on each ancestor's name from near to far.
 */
export const NAME_RULES = [
  ['skin', /^(skin|external ear|lip)$/],
  ['heart', /\b(heart|atrium|cardiac|mitral|tricuspid)\b/],
  ['digestive', /\b(stomach|intestine|ileum|jejunum|duodenum|colon|cecum|ileocecal|rectum|appendix|mesoappendix|esophagus|pharynx|pharyngeal|tongue|liver|hepatic|gallbladder|bile|biliary|cystic|pancreas|pancreatic|pterygomandibular)\b/],
  ['urogenital', /\b(kidney|renal|ureter|bladder|urethra|prostate|testis|epididymis|penis|seminal|deferent)\b/],
  ['respiratory', /\b(lung|bronchus|bronchial|trachea|larynx|epiglottis)\b/],
  ['gland', /\b(gland|thymus|spleen)\b/],
  ['brain', /\b(brain|cerebral|cerebelli|thalamus|hypothalamus|hippocampus|pineal|interventricular foramen|spinal cord)\b/],
  ['nerve', /\b(nerve|ganglion)\b/],
  ['bone', /\b(sternum|manubrium|xiphoid)\b/],
  ['muscle', /\b(trapezius|tendinous|tendon|linea alba|muscle)\b/],
];

/**
 * @param {string[]} chain the part's name, then its ancestors' names from near to far
 * @returns {{ group: string, layer: string }}
 */
export function classify(chain) {
  const found = (group) => ({ group, layer: GROUPS[group].layer });
  for (const name of chain) {
    const group = CLASS_RULES[name];
    if (group) return found(group);
  }
  for (const name of chain) {
    for (const [group, pattern] of NAME_RULES) {
      if (pattern.test(name)) return found(group);
    }
  }
  return found('otherOrgan');
}

/** "left femur" -> "left"; a name without a side -> null. */
export function sideOf(name) {
  if (/\bleft\b/.test(name)) return 'left';
  if (/\bright\b/.test(name)) return 'right';
  return null;
}
