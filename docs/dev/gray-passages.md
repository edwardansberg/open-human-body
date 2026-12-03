# Passages of the reference, read for the tables

What Gray, "Anatomy of the Human Body", 20th edition, 1918 (public domain; full text on the Internet Archive, item `anatomyofhumanbo1918gray`) says on the movements of each joint, as read on 2026-12-02. Notes for writing `src/content/movements/*.json`; the tables cite heading and page. Spelling is the book's, with errors of the scan corrected. Elbow and knee are in the tables already.

## Ankle: Syndesmology, Talocrural Articulation, Movements, p. 352

- "Extension of the foot upon the tibia and fibula is produced by the Gastrocnemius, Soleus, Plantaris, Tibialis posterior, Peronæi longus and brevis, Flexor digitorum longus, and Flexor hallucis longus; dorsiflexion, by the Tibialis anterior, Peronæus tertius, Extensor digitorum longus, and Extensor hallucis proprius." Gray's "extension of the foot" is today's plantar flexion.
- Deltoid ligament: "Its anterior and posterior fibers limit extension and flexion of the foot respectively".
- "The anterior talofibular is a security against the displacement of the foot forward, and limits extension of the joint."

## Wrist: Syndesmology, Intercarpal Articulations, Movements, p. 330

- "The movement of flexion is performed by the Flexor carpi radialis, the Flexor carpi ulnaris, and the Palmaris longus; extension by the Extensores carpi radiales longus and brevis and the Extensor carpi ulnaris".
- The same sentence goes on: "adduction (ulnar flexion) by the Flexor carpi ulnaris and the Extensor carpi ulnaris; and abduction (radial flexion) by the Abductor pollicis longus, the Extensors of the thumb, and the Extensores carpi radiales longus and brevis and the Flexor carpi radialis." Abduction is "soon limited by the contact of the styloid process of the radius with the greater multangular". These two movements were added to the app by the sub-agent that tried `docs/dev/add-a-movement.md`.
- With the fingers flexed, flexion is "aided by the Flexores digitorum sublimis and profundus"; with the fingers extended, extension "is aided by the Extensor digitorum communis".
- No ligament is named for flexion or extension. Ranges: the CDC's study has no wrist; "set by eye".

## Forearm: Syndesmology, Radioulnar Articulations, Movements, p. 325

- "Supination is performed by the Biceps brachii and Supinator, assisted to a slight extent by the Extensor muscles of the thumb. Pronation is performed by the Pronator teres and Pronator quadratus."
- Ranges from the CDC: pronation 76.9, supination 85.0 degrees (males 20 to 44).

## Jaw: Syndesmology, Articulation of the Mandible, Movements, p. 299

- "The mandible is depressed by its own weight, assisted by the Platysma, the Digastricus, the Mylohyoideus, and the Geniohyoideus. It is elevated by the Masseter, Pterygoideus internus, and the anterior part of the Temporalis."
- Today differs: textbooks of today name the lateral pterygoid for opening the mouth (OpenStax, Anatomy and Physiology 2e, Table 11.4); Gray gives it the drawing forward of the jaw.
- Range: "set by eye".

## Hip: Syndesmology, Coxal Articulation, Movements, p. 339

- Flexion: "the Psoas major, Iliacus, Rectus femoris, Sartorius, Pectineus, Adductores longus and brevis, and the anterior fibers of the Glutæi medius and minimus".
- "Extension is mainly performed by the Glutæus maximus, assisted by the hamstring muscles and the ischial head of the Adductor magnus."
- Adducted "by the Adductores magnus, longus, and brevis, the Pectineus, the Gracilis, and lower part of the Glutæus maximus"; abducted "by the Glutæi medius and minimus, and the upper part of the Glutæus maximus".
- Rotated inward by "the Glutæus minimus and the anterior fibers of the Glutæus medius, the Tensor fasciæ latæ and the Iliacus and Psoas major"; outward by "the posterior fibers of the Glutæus medius, the Piriformis, Obturatores externus and internus, Gemelli superior and inferior, Quadratus femoris, Glutæus maximus, the Adductores longus, brevis, and magnus, the Pectineus, and the Sartorius".
- Ligaments: "extension is checked by the tension of the iliofemoral ligament; ... abduction by the medial band of the iliofemoral ligament and the pubocapsular ligament; rotation outward by the lateral band of the iliofemoral ligament; and rotation inward by the ischiocapsular ligament and the hinder part of the capsule." Flexion with the knee extended is checked "by the action of the hamstring muscles"; adduction by the thighs meeting.
- Ranges from the CDC: flexion 130.4, extension 17.4 degrees; abduction, adduction and rotation "set by eye".

## Shoulder: Syndesmology, Humeral Articulation, Movements, pp. 319-320

- "The humerus is flexed (drawn forward) by the Pectoralis major, anterior fibers of the Deltoideus, Coracobrachialis, and when the forearm is flexed, by the Biceps brachii; extended (drawn backward) by the Latissimus dorsi, Teres major, posterior fibers of the Deltoideus, and, when the forearm is extended, by the Triceps brachii; it is abducted by the Deltoideus and Supraspinatus; it is adducted by the Subscapularis, Pectoralis major, Latissimus dorsi, and Teres major, and by the weight of the limb; it is rotated outward by the Infraspinatus and Teres minor; and it is rotated inward by the Subscapularis, Latissimus dorsi, Teres major, Pectoralis major, and the anterior fibers of the Deltoideus."
- p. 320: "in raising the arm from the side, the Deltoideus and Supraspinatus can only lift it to a right angle with the trunk, the further elevation of the limb being effected by the Trapezius and Serratus anterior moving the scapula". The shoulder blade does not move in this goal: limit abduction and flexion at the joint accordingly and say so.
- Range from the CDC: shoulder flexion 168.8 degrees, which includes the shoulder blade's part.

## Collarbone: Syndesmology, Sternoclavicular Articulation, Movements, pp. 314-315

Read on 2026-12-03.

- p. 314: "This articulation admits of a limited amount of motion in nearly every direction: upward, downward, backward, forward, as well as circumduction. When these movements take place in the joint, the clavicle in its motion carries the scapula with it, this bone gliding on the outer surface of the chest."
- The axes: for elevation and depression "an axis drawn from before backward through its own articular facet"; forward and backward "around an axis drawn nearly vertically through the sternum". The build measures the two axes so.
- p. 315: "Elevation of the shoulder is limited principally by the costoclavicular ligament; depression, by the interclavicular ligament and articular disk. The muscles which raise the shoulder are the upper fibers of the Trapezius, the Levator scapulae, and the clavicular head of the Sternocleidomastoideus, assisted to a certain extent by the Rhomboidei, which pull the vertebral border of the scapula backward and upward and so raise the shoulder. The depression of the shoulder is principally effected by gravity assisted by the Subclavius, Pectoralis minor and lower fibers of the Trapezius. The shoulder is drawn backward by the Rhomboidei and the middle and lower fibers of the Trapezius, and forward by the Serratus anterior and Pectoralis minor."
- p. 320 says nearly the same of the scapula and adds: forward "assisted, when the arm is fixed, by the Pectoralis major". Not marked.
- Today: OpenStax, Table 11.8, has the trapezius elevate, retract and depress the scapula, the rhomboids retract it, the serratus anterior protract it, the pectoralis minor depress it and the subclavius depress the collarbone; StatPearls ("Anatomy, Back, Trapezius", summary) gives the upper fibres raising and the lower fibres lowering; ("Levator Scapulae Muscles", summary) raising. No row differs. Not found in either: the clavicular head of the sternocleidomastoid and the rhomboids in raising; the three ligaments.
- Ranges: "set by eye". The text of 38 CFR 4.71 names shoulder, forearm, thumb and fingers; its plates are drawings and were not read.

## Shoulder blade: Humeral Articulation, Movements, p. 320; Myology, actions, pp. 435 and 439

Read on 2026-12-03.

- p. 320: "in raising the arm from the side, the Deltoideus and Supraspinatus can only lift it to a right angle with the trunk, the further elevation of the limb being effected by the Trapezius and Serratus anterior moving the scapula on the wall of the chest." After Cathcart: the scapula rotates through nearly the whole of the movement, and the clavicle moves with it.
- p. 435, Trapezius: "The middle and lower fibers of the muscle rotate the scapula, causing elevation of the acromion."
- p. 435: "The Rhomboidei carry the inferior angle backward and upward, thus producing a slight rotation of the scapula upon the side of the chest". "If the head be fixed, the Levator scapulae raises the medial angle of the scapula".
- p. 439: "The Pectoralis minor depresses the point of the shoulder, drawing the scapula downward and medialward toward the thorax, and throwing the inferior angle backward." A tilt that the app does not have; not marked. Of the Serratus anterior: "Its lower and stronger fibers move forward the lower angle and assist the Trapezius in rotating the bone".
- p. 316, Acromioclavicular Articulation: "rotation of the scapula forward and backward upon the clavicle ... the trapezoid limiting rotation forward, and the conoid backward." Another turn than the app's; not marked.
- Today differs: StatPearls, "Anatomy, Back, Trapezius", summary: the upper fibres elevate and upwardly rotate the scapula, the middle fibres retract it, the lower fibres depress it and assist the upper fibres in the upward rotation. So Gray's middle fibres are marked as differing, and the upper fibres are a row that today's book has and Gray does not name.
- Seen and not followed: OpenStax, Table 11.8, says of the trapezius that it rotates the scapula "inferiorly". StatPearls and Gray both say upwards, and OpenStax names no muscle for the turn upwards; the lower fibres stand as a fact.
- Today agrees on the turn downwards: OpenStax has the rhomboids rotate the scapula inferiorly; StatPearls has the levator scapulae turn the socket downwards. The serratus anterior in the turn upwards was not compared: neither text read says which muscle makes it besides the trapezius.

## Trunk: Syndesmology, Articulations of the Vertebral Column, Movements, pp. 291-292; Myology, actions, pp. 402, 417-418, 420, 467

Read on 2026-12-03.

- p. 291, flexion: "the anterior longitudinal ligament is relaxed", while "the posterior longitudinal ligament, the ligamenta flava, and the inter- and supraspinal ligaments are stretched". Extension: "an exactly opposite disposition of the parts takes place", limited "by the anterior longitudinal ligament, and by the approximation of the spinous processes".
- p. 291, where the column moves: flexion "is freest in the lumbar region", extension "in the cervical region", lateral movement "in the cervical and lumbar regions"; rotation "occurs to a slight extent in the cervical region, is freer in the upper part of the thoracic region, and absent in the lumbar region". In the neck "lateral flexion and rotation are free", and "they are, however, always combined". The shares of the pins in `SPINE` follow this, by eye; the book gives no degrees, and the app leaves the lumbar pins a small share of the turn.
- p. 292, the muscles. Flexion: "the Sternocleidomastoideus, Longus capitis, and Longus colli; the Scaleni; the abdominal muscles and the Psoas major". Extension: "the intrinsic muscles of the back, assisted in the neck by the Splenius, Semispinales dorsi and cervicis, and the Multifidus". Lateral motion: "the intrinsic muscles of the back, by the Splenius, the Scaleni, the Quadratus lumborum, and the Psoas major, the muscles of one side only acting". Rotation: "the following muscles of one side only, viz., the Sternocleidomastoideus, the Longus capitis, the Scaleni, the Multifidus, the Semispinalis capitis, and the abdominal muscles".
- p. 402: the Sacrospinalis and its upward continuations and the Spinales "serve to bend the trunk backward when it is required to counterbalance the influence of any weight at the front of the body"; "if the Iliocostalis lumborum and Longissimus dorsi of one side act, they serve to draw down the chest and vertebral column to the corresponding side"; "the Multifidus also serves to rotate the column, so that the front of the trunk is turned to the side opposite to that from which the muscle acts".
- p. 417, the abdominal muscles: "if the pelvis alone be fixed, the thorax is bent directly forward, when the muscles of both sides act"; "when the muscles of only one side contract, the trunk is bent toward that side and rotated toward the opposite side". p. 418: "the Recti, acting from below, depress the thorax, and consequently flex the vertebral column".
- p. 467, Psoas major: "acting from below, with the femur fixed, it bends the lumbar portion of the vertebral column forward and to its own side".
- Not marked: the internal oblique in turning. Gray's one rule for "the muscles of only one side" turns the trunk to the opposite side, which holds for the external oblique. The builder expects textbooks of today to say that the internal oblique turns the trunk to its own side, but has no text to cite: none that could be read on 2026-12-03 says which side. OpenStax, Table 11.6, has "twisting at waist; also bending to the side" for both obliques, and StatPearls' summaries are silent. The row is left out with a note, and the reading stays open.
- Today agrees, as far as it speaks (OpenStax, Tables 11.5 and 11.6, read by a sub-agent): rectus abdominis flexes; the obliques twist and bend to the side; the quadratus lumborum bends to the side; the erector spinae extends and bends to the side; the multifidus "helps extend and laterally flex". Not compared, because neither text read speaks of it: the psoas major on the spine, the multifidus' side in turning, all rows of ligaments.

## Neck: Articulation of the Atlas with the Axis, p. 295, and with the Occipital Bone, p. 296; Myology, actions, pp. 391, 396, 397, 402

Read on 2026-12-03.

- p. 295, turning the head on the axis: "the principal muscles by which these movements are produced are the Sternocleidomastoideus and Semispinalis capitis of one side, acting with the Longus capitis, Splenius, Longissimus capitis, Rectus capitis posterior major, and Obliqui capitis superior and inferior of the other side".
- p. 296, nodding on the atlas: "flexion is produced mainly by the action of the Longi capitis and Recti capitis anteriores; extension by the Recti capitis posteriores major and minor, the Obliquus superior, the Semispinalis capitis, Splenius capitis, Sternocleidomastoideus, and upper fibers of the Trapezius". "The Recti laterales are concerned in the lateral movement, assisted by the Trapezius, Splenius capitis, Semispinalis capitis, and the Sternocleidomastoideus of the same side".
- p. 391, Sternocleidomastoideus: "when only one Sternocleidomastoideus acts, it draws the head toward the shoulder of the same side", and "it rotates the head so as to carry the face toward the opposite side"; "acting together from their sternoclavicular attachments the muscles will flex the cervical part of the vertebral column".
- p. 396, Scaleni: "acting from below, they bend the vertebral column to one or other side"; "if the muscles of both sides act, the vertebral column is slightly flexed". "The Rectus lateralis, acting on one side, bends the head laterally".
- p. 397, Splenii: "the Splenii of the two sides, acting together, draw the head directly backward"; "acting separately, they draw the head to one side, and slightly rotate it, turning the face to the same side".
- p. 402: "when both Longissimi cervicis act from below, they bend the neck backward; when both Longissimi capitis act from below, they bend the head backward", and "if only one muscle acts, the face is turned to the side on which the muscle is acting"; of the Iliocostalis cervicis, "both muscles help to extend the neck; while one muscle bends the neck to its own side"; "the Rectus capitis posterior major, owing to its obliquity, rotates the skull, with the atlas, around the odontoid process, turning the face to the same side".
- p. 435, Levator scapulae: "if the shoulder be fixed, the muscle inclines the neck to the corresponding side and rotates it in the same direction". Added as a helper in both movements after the review of 2026-12-03; not compared with a book of today.
- Today differs: OpenStax, Table 11.5, Muscles That Move the Head, says of the semispinalis capitis "individually, laterally flexes and rotates head to same side". Gray, p. 295, has it work with the sternocleidomastoid of its own side, which carries the face to the other side. Marked as differing in both turns.
- Today agrees: OpenStax has the sternocleidomastoid turn the head to the opposite side and flex it with both sides, the splenius capitis and the longissimus capitis turn it to their own side, the scalenes flex and bend to the side. StatPearls, "Anatomy, Head and Neck: Sternocleidomastoid Muscle", summary: "lateral neck flexion, contralateral head rotation, and bilateral cervical flexion or extension".
- Not compared, because neither text read speaks of it: the longus capitis, the recti capitis anterior and lateralis, the short muscles under the skull, the upper fibres of the trapezius for the head, the semispinalis cervicis and the multifidus of the neck, the iliocostalis cervicis, all rows of ligaments.
- Doubted by the reviewer of 2026-12-03, from memory and without a source: that books of today turn the head to the same side with the semispinalis capitis (other texts are remembered to say the opposite side, as Gray implies), and that the obliquus capitis superior turns the head at all (Gray names it on p. 295 and gives it no turn on p. 402). Both stay as they are until a text is read.
- The model has a longus colli on the left side only; the row names the longus capitis alone and says so.

## Ranges of the spine: 38 CFR 4.71a, General Rating Formula for Diseases and Injuries of the Spine, Note (2)

Read as text at govinfo.gov on 2026-12-03, edition of 2023.

- Cervical spine: forward flexion 0 to 45 degrees, extension 0 to 45, left and right lateral flexion 0 to 45, left and right lateral rotation 0 to 80.
- Thoracolumbar spine: forward flexion 0 to 90 degrees, extension 0 to 30, left and right lateral flexion 0 to 30, left and right lateral rotation 0 to 30.
- Plate V, which draws these ranges, is a picture in the regulation and was not read.
- These are measured on a standing person, whose pelvis tips with the trunk. The app's pelvis stands still, so its spine makes the whole angle.

## Fingers and thumb: Syndesmology, pp. 330-333; Myology, actions, pp. 450-451, 456, 462-465

Read on 2026-12-03 for the tables `fingers.json` and `thumb.json`. Each row of a table carries its own passage.

- p. 330, Carpometacarpal Articulation of the Thumb: "the movements permitted are flexion and extension in the plane of the palm of the hand, abduction and adduction in a plane at right angles to the palm, circumduction, and opposition." "Flexion of this joint is produced by the Flexores pollicis longus and brevis, assisted by the Opponens pollicis and the Adductor pollicis. Extension is effected mainly by the abductor pollicis longus, assisted by the Extensores pollicis longus and brevis. Adduction is carried out by the Adductor; abduction mainly by the Abductores pollicis longus and brevis, assisted by the Extensors."
- p. 333, Metacarpophalangeal Articulations: "The movements which occur in these joints are flexion, extension, adduction, abduction, and circumduction; the movements of abduction and adduction are very limited, and cannot be performed when the fingers are flexed."
- p. 333, Articulations of the Digits: "The only movements permitted in the interphalangeal joints are flexion and extension; these movements are more extensive between the first and second phalanges than between the second and third. The amount of flexion is very considerable, but extension is limited by the volar and collateral ligaments."
- p. 333, Muscles Acting on the Joints of the Digits: "Flexion of the metacarpophalangeal joints of the fingers is effected by the Flexores digitorum sublimis and profundus, Lumbricales, and Interossei, assisted in the case of the little finger by the Flexor digiti quinti brevis. Extension is produced by the Extensor digitorum communis, Extensor indicis proprius, and Extensor digiti quinti proprius." "Flexion of the interphalangeal joints of the fingers is accomplished by the Flexor digitorum profundus acting on the proximal and distal joints and by the Flexor digitorum sublimis acting on the proximal joints. Extension is effected mainly by the Lumbricales and Interossei, the long Extensors having little or no action upon these joints." "Flexion of the metacarpophalangeal joint of the thumb is effected by the Flexores pollicis longus and brevis; extension by the Extensores pollicis longus and brevis. Flexion of the interphalangeal joint is accomplished by the Flexor pollicis longus, and extension by the Extensor pollicis longus."
- p. 462, the short muscles of the thumb: "The Abductor pollicis brevis draws the thumb forward in a plane at right angles to that of the palm of the hand. The Adductor pollicis is the opponent of this muscle, and approximates the thumb to the palm. The Opponens pollicis flexes the metacarpal bone, i. e., draws it medialward over the palm; the Flexor pollicis brevis flexes and adducts the proximal phalanx."
- p. 465, Interossei and Lumbricales: "The Interossei volares adduct the fingers to an imaginary line drawn longitudinally through the center of the middle finger; and the Interossei dorsales abduct the fingers from that line. In addition to this the Interossei, in conjunction with the Lumbricales, flex the first phalanges at the metacarpophalangeal joints, and extend the second and third phalanges".
- p. 464: "The Abductor and Flexor digiti quinti brevis abduct the little finger from the ring finger and assist in flexing the proximal phalanx".
- pp. 450-451, the long benders: the Flexor digitorum sublimis and profundus and the Flexor pollicis longus, each named for the phalanx it bends. p. 456, the stretchers: of the Extensor digitorum communis, "It tends to separate the fingers as it extends them"; the Abductor pollicis longus, the two extensors of the thumb and the Extensor indicis proprius.
- Compared with today on 2026-12-03: OpenStax section 11.5, Table 11.9 "Intrinsic Muscles of the Hand", and the description of Figure 11.27 for the muscles of the forearm; StatPearls "Hand Intrinsic Muscles", "Hand Adductor Pollicis" and "Hand Extensor Pollicis Longus Muscle". The two books agree with Gray on the long and short benders and stretchers, the lumbricals, the interossei and the abductors. Six rows differ and are marked: the abductor of the little finger as a helper in bending; the short flexor of the little finger in spreading; the adductor of the thumb as a helper in bending the thumb; the extensors of the thumb as helpers in lifting it off the palm; the short flexor of the thumb in bringing it to the palm; and, in the foot, the transverse head of the adductor hallucis in bringing the toes together.
- Not compared, because no text of today was found that speaks of it: the rows for the volar and collateral ligaments of the finger joints, which Gray has limit the stretching (p. 333).
- Ranges: 38 CFR 4.71a, "Evaluation of Ankylosis or Limitation of Motion of Single or Multiple Digits of the Hand", Note (1), read on 2026-12-03: the knuckle of a finger bends from zero to 90 degrees, its middle joint to 100 and its end joint to 70 or 80, and zero is the finger in a straight line with the hand. It gives no degrees for the thumb and none for spreading. Every other limit of fingers and thumb is set by eye.

## Toes: Syndesmology, pp. 352, 359-360; Myology, actions, pp. 482, 486, 490, 495-496

Read on 2026-12-03 for the tables `toes.json` and `big-toe.json`. Each row of a table carries its own passage.

- p. 359: "The movements permitted in the metatarsophalangeal articulations are flexion, extension, abduction, and adduction." p. 360, Articulations of the Digits: "The only movements permitted in the joints of the digits are flexion and extension; these movements are more extensive between the first and second phalanges than between the second and third. The amount of flexion is very considerable, but extension is limited by the plantar and collateral ligaments."
- p. 352, footnote: "the Extensor digitorum longus and Extensor hallucis proprius are extensors of the toes, but flexors of the ankle; and that the Flexor digitorum longus and Flexor hallucis longus are flexors of the toes, but extensors of the ankle."
- pp. 495-496, the muscles of the foot: "The abductors are the Interossei dorsales, the Abductor hallucis, and the Abductor digiti quinti. The Interossei dorsales are abductors from an imaginary line passing through the axis of the second toe". "The Abductor hallucis abducts the great toe from the second, and also flexes its proximal phalanx." "The adductors are the Interossei plantares and the Adductor hallucis." "The flexors are the Flexor digitorum brevis, the Quadratus plantae, the Flexor hallucis brevis, the Flexor digiti quinti brevis, and the Lumbricales. The Flexor digitorum brevis flexes the second phalanges upon the first, and, continuing its action, flexes the first phalanges also, and brings the toes together."
- p. 482, the long extensors of the toes; p. 486, the long flexors, "direct flexors of the phalanges"; pp. 490 and 496, the Extensor digitorum brevis, which "gives to the toes a lateral direction when they are extended".
- The model has every phalanx of every finger and toe as a bone of its own, on both sides. It has no Quadratus plantae, which Gray names among the flexors; the table says so.
- Compared with today on 2026-12-03: OpenStax section 11.6, Figure 11.33 "Muscles That Move the Feet and Toes" and Figure 11.35 "Intrinsic Muscles in the Foot", of which only the descriptions of the pictures could be read; StatPearls "Foot Muscles". They agree with Gray on the long and short benders and stretchers, the lumbricals, the interossei and the abductors. One row differs and is marked: the transverse head of the adductor hallucis, which Gray has draw all the toes together and today's books name for the big toe alone.
- Seen and not followed: the description of OpenStax Figure 11.35 has the plantar interossei abduct the third to fifth toes. StatPearls ("Adduction and flexion of digits") and Gray say they adduct, and the row stands unmarked.
- Not compared: the share of the Extensor digitorum brevis in lifting the big toe. OpenStax has no entry for its slip to the big toe; StatPearls names the extensor hallucis brevis for it, as the table does.
- Ranges: 38 CFR 4.71a has no degrees for the toes. Every limit of the toes is set by eye.

## Two rows the owner session asked about, looked up on 2026-12-03

- The Longus colli in bending the head and neck forwards: Gray names it (pp. 292, 396). The model has it on the left side only, so the row is left out, and the table of the neck says so. No change.
- The rotator muscles in turning the trunk: Gray, p. 402: "The Rotatores assist the Multifidus to rotate the vertebral column, so that the front of the trunk is turned to the side opposite to that from which the muscles act". The model has the rotators of the chest as one part without a side, so one side cannot be marked alone; the row is left out, and both turns of the trunk say so since slice 4. StatPearls "Anatomy, Back, Muscles" says of the deep muscles only that they steady the column and help its movements.
- Still open: what a textbook of today says about the side to which the internal oblique turns the trunk. No text was found on 2026-12-03 either.
