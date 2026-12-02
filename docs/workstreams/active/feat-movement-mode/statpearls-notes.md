# StatPearls, read to compare (2026-12-02)

Allowed by the owner session on 2026-12-02 as a second textbook of today: to compare, never a source of rows. The NCBI Bookshelf and the publisher's site refuse automated readers; the texts were read through Europe PMC's public interface (`https://www.ebi.ac.uk/europepmc/webservices/rest/<NBK id>/bookXML`), by the builder itself. Paraphrased; nothing of the text is stored.

## What the articles say

- Pectoralis major, "Anatomy, Thorax, Pectoralis Major Major", NBK525991, Structure and Function: the muscle flexes, adducts and medially rotates the arm; the clavicular head flexes the extended arm; the sternocostal head (printed there as "sternoclavicular head") extends the flexed arm. Agrees with the owner's sample and the reviewer.
- Posterior cruciate ligament, "Knee Posterior Cruciate Ligament", NBK535416: in general lax when the knee is fully extended and taut in flexion; its larger anterolateral bundle is taut in flexion, the posteromedial bundle in extension. So Gray's "tight in extension" for both cruciate ligaments differs for the posterior one.
- Adductors, "Thigh Adductor Magnus Muscle", NBK534842: one part of the adductor magnus flexes and medially rotates the thigh, another extends and laterally rotates it; a cited study gives adductor brevis and longus a slight medial rotation in standing. "Medial Thigh Muscles", NBK534775, says nothing on rotation. No article on the pectineus or the adductor longus was found. So Gray's lateral rotation by the adductors differs; the pectineus was not compared.
- Plantar flexion, "Tibialis Posterior Muscle", NBK539913: gastrocnemius and soleus are the primary plantar flexors; plantaris and tibialis posterior secondary; flexor digitorum longus and flexor hallucis longus flex the toes "with some plantar flexion"; the lateral compartment assists. "Calf Peroneus Longus Muscle", NBK546650, calls plantar flexion and eversion that muscle's primary functions: StatPearls does not agree with itself here.
- Pronator teres, "Anatomy, Shoulder and Upper Limb, Pronator Teres", NBK580564: a small role in bending the elbow, beside biceps brachii, brachioradialis and brachialis as the primary flexors. Gray speaks of "the muscles arising from the medial condyle" as helpers without naming them.

## Half done: the rows are not changed yet

To do, rows and their tests only, then tell the owner session the commit:

1. Shoulder flexion: keep the clavicular part of pectoralis major as it is; make the sternocostal and abdominal parts a row of their own with `today.differs` (today: extends the flexed arm).
2. Knee extension: split "cruciate ligaments"; the posterior cruciate ligament gets `today.differs` (today: lax in full extension).
3. Hip lateral rotation: take the three adductors out of "adductors, pectineus and sartorius" into a row with `today.differs`; say in the handover that the pectineus was not compared.
4. Ankle plantar flexion: tibialis posterior, the fibulares and the long toe flexors from `main` to rows with `today.differs` or a note; StatPearls contradicts itself on the fibularis longus, so say that.
5. Elbow flexion: a row for the pronator teres, `assists`, `today.differs`, source "Gray 1918, p. 323: does not name it for this movement; ...".
6. Update the list of differing rows in `tests/movement.test.ts`, the count of rows without a passage, and "fourteen" in the README; `npm run check`; one commit.
