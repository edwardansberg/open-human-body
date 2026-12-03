# Movement: the two sub-agents' reports and what was done

Two sub-agents worked on the commit `413d19d`, each in its own copy of the repository, with no other context. Their reports are another agent's word; what the builder checked itself says so. Commits `48c763c` to `5db2348` hold the fixes.

## The trial of the document

Task: add a movement by following `docs/dev/add-a-movement.md` and nothing else.

Result: it added the wrist's sideways movements, an axis `abduction` at the wrist, a second pair in `src/content/movements/wrist.json` and two lines in the test, and saw them work in the app. Taken into the branch in `8f94b3a`.

What it found unclear, fixed in the document in `8f94b3a`: which of the two ways applies to a given movement; where the passages already read are kept; what to do when the book or a textbook of today cannot be read; how to choose a range set by eye; how axis, movement and slider title hang together; how to find part names without the app; that the README's count follows a new row.

Not done by it: the comparison of the new rows with a textbook of today. The builder did it afterwards: the extensors of the thumb in tilting the hand are Gray's alone, and the row is marked as differing.

## The review

Task: review everything since `ebe5f59`, find faults, change nothing. It had no browser; what it says about looks is from the code.

### Fixed

1. Skin and thigh. Thigh skin went with the arm: fixed in `48c763c`, measured by the builder in the browser (603 points before, none after). A part in several limbs kept only the last limb's bend: fixed in `e597def`, test "keeps the bend of one limb when another limb moves". The first press on the skin froze the page for seconds, and a drag on skin turned the camera: a drag now goes by the place grabbed, and membership is computed once per limb (`e597def`).
2. The same in default layers: vessels drawn as one part for hands and feet, and a nerve of the thigh in the arm's list. Fixed with 1.
3. Opening the mouth moved a band of the colon ("taenia omentalis" matched "mentalis") and two nodes of the neck. Fixed in `e597def`; a test holds that the jaw carries only what lies at the mandible. Below the chin the jaw now lets go, so the platysma on the chest stays.
4. The same slider values gave different poses, by which slider was touched first, and a link did not restore the pose. The turns of one joint now have a fixed order: around the limb itself, then sideways, then the rest (`e597def`). Tests, and two links in the browser.
5. A drag turned another joint than the one grabbed. It goes by the grabbed place now (`e597def`).
6. The knee's axis: the two knees were 8 degrees apart. Now measured through the outermost points of the femur's end; they mirror within 4 degrees (`6bc8275`). At a right angle the heels went 11 and 6 cm outwards, now 4 and 2.5.
7. The rest position is not the anatomical position: the elbows are bent 14 and 15 degrees. `joints.json` says so and the ranges count from there (`6bc8275`).
12. The drag: a hinge seen from the front bends when pulled up the screen, the same on both sides; small steps add up; nothing behind the viewer; a value that is no number is refused (`6bc8275`, `e597def`).
13. In part: the joints load once; the mode stays off if switched off while loading; dead code removed (`5db2348`).
14. In part: tests for the mover (several limbs, order of turns, the grabbed place), the jaw's list, the knees' mirror image, the bent elbow.
15. The document: what it said that cannot happen, and the places it did not name (`5db2348`).

From 10 and 11, fixed in `5db2348`: a joint back at rest is no longer marked while another is turned; lengths under a fifth of a millimetre a step are not reported; README and help say "compared with one textbook of today" and where ranges come from; the panel shows how the chosen joint was measured; sliders tell a screen reader the movement; only the movement's name is announced; the chooser follows a drag (`b45c2a0`); the list of what cannot be moved names the bent knee's turning and the collarbone.

### Answered, not changed

9. Rows that today's teaching contradicts. Added as differing, from OpenStax: tensor fasciae latae in hip flexion and abduction, the sartorius in abduction, the hinder deltoid in lateral rotation of the arm, the pubofemoral and ischiofemoral ligaments in hip extension (`b45c2a0`). Not added, because the textbook compared with does not say it and the rule is to add nothing from memory: pectoralis major in shoulder flexion (clavicular part only), the posterior cruciate ligament in knee extension, the adductors in lateral rotation of the hip, the weak plantar flexors of the ankle, pronator teres in elbow flexion. The pectoralis major is open for the owner: whether a second textbook of today may be read to compare.

The reviewer doubted that Gray's p. 320 is about raising the arm forwards. It is right: the passage is about raising the arm from the side. The range of raising it forwards now reads "set by eye at a right angle, as for raising the arm sideways", with the passage beside it.

### Open, on the roadmap as the second part of movement

8. Muscles between trunk and limb are cut and stretched: latissimus dorsi at shoulder abduction, the hamstrings and the fascia lata at hip flexion. Help and README now say so.
10. A muscle in both directions of a pair shows "works" only; "front fibres" rows colour the whole muscle; rows with a condition ("when the fingers are bent") are marked always, now more faintly as helpers; 42 of 248 length lines ran against the role, most from 8; a ligament's "tightening" goes by the last step; only the joint turned last is marked.
11. Two pairs of colours have the same brightness (gives way and slack; they differ in hue and kind); in the view colour is the only cue; on a narrow window the panel is in the drawer; a row's button selects its first part only.
3. The muscles under the tongue are carried whole and leave the hyoid.

### Open, small

13. Pose buffers are never freed (about 34 MB with all limbs and the skin). A joint id with a digit would be dropped from a link. The wrist's pin lies in the end of the radius, 1.5 cm above the capitate.
14. No test for `setJointAngle`, `grabLimb` and the panel; "lie in or at the bones" is a box test.

### Found right by the review

The sense of every axis on both sides; far joints first; the ball joints' centres within 24 mm of the ball's surface; the elbow's axis within 6 degrees of the epicondyles; the jaw's pivot; the CDC figures; fly mode and taps beside the grab; a layer that loads after joints moved is bent; addresses with hostile input are safe.
