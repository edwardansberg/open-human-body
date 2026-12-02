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

## Still to check when the tables are written

- The model's names for each muscle and ligament, on both sides.
- Where today's teaching differs, row by row, against OpenStax sections 9.6, 11.3, 11.5 and 11.6.
