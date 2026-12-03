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

## Still to check when the tables are written

- The model's names for each muscle and ligament, on both sides.
- Where today's teaching differs, row by row, against OpenStax sections 9.6, 11.3, 11.5 and 11.6.
