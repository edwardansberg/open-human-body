# Plan-1: one runner's matched pelvis and legs in running

For the owner session, acting for the human. Nothing is drawn in the app before its approval. Version 0.13.0 at the release.

What his file holds, and the early test with its figures: [sources](sources.md). The two scripts that make every figure here: [survey13.mjs](trial/survey13.mjs) and [floor13.mjs](trial/floor13.mjs).

## What a user will see

The running body's legs are one man's: subject 01 of Hamner and Delp (2013), the runner whose arms, pelvis lean and trunk the app already plays. His pelvis drops on the side of the swinging leg and turns, and his trunk turns against the room about 13 degrees each way. The legs pass close to each other, as his did. The stride's landing and leaving are his. The 39 runners stay in the repository and in the words as a comparison. The stride plays at least 12 poses a second on screen.

## Before anything: the early test

Before writing this plan, the builder turned this model's leg and foot bones in node by his mean angles under his pelvis, the way the app turns them, at every per cent of the stride. Nothing was drawn in the app. Full figures are in [sources](sources.md#the-early-test-this-model-under-his-angles).

What it says:

- Every angle moves the model in the direction its name says.
- **The gate as worded is not met under any count of his angles tried.** The pivot of the standing foot stays above 4 degrees: 6.7 to 7.3 while the heel is down, 8 to 16.3 over the whole stance. Over the whole stance the slide is 16 to 33 mm.
- **His own foot does not meet it either**, by his model's markers on the treadmill: 37.1 mm and 15.7 degrees over the whole stance, 23.9 mm and 1.6 degrees while the heel is down.
- **Two likely causes, not yet proven.** This model's foot stands turned 24.8 degrees outward at rest, where his pointed 3 to 7. Its ankle axis lies 30 degrees back from the side-to-side line and level, where his lies 6 back and 10 down. From the middle of stance to the foot leaving, his heel-to-toe line turns about 16 degrees inward, and the drawn one about 12 outward. With the ankle held still the drawn pivot falls to 6.3 degrees over the whole stance, so the ankle's axis is part of it.
- **The feet do not cross.** Their least gap falls from 0.12.0's 125 mm to 32 to 36 mm, about as close as his own heels pass (36 to 60 mm apart, centre to centre).
- **The body's rise and fall depends on how the hip is counted:** 45 to 86 mm, against his 80 to 91 and 0.12.0's 23.2.

So the gate's measure has to be settled before slice 1, or slice 1 will stop at once. That is question 1. The builder has not chosen a fallback.

## 1. The legs

### The columns

From his inverse kinematics at 3 and at 4 m/s, both sides:
- `hip_flexion`, `hip_adduction`, `hip_rotation`;
- `knee_angle`;
- `ankle_angle`.

His model locks the subtalar and toe joints at 0, so the file has nothing for this model's sole or toes. The sole stays at rest. The toes keep the builder's rule of 0.12.0 (they bend up as the foot leaves), timed to his leaving at 35.

### How they map

The signs below are read from his model's axes and checked by direction on this model (sources, "Directions"):

- **Hip flexion:** his `hip_flexion`, the same sign.
- **Hip abduction:** his `hip_adduction` with the sign changed.
- **Hip medial rotation:** his `hip_rotation`, the same sign.
- **Knee flexion:** his `knee_angle` with the sign changed.
- **Ankle dorsiflexion:** his `ankle_angle`, the same sign. The two ankles turn about different axes; see question 2.

**The order of turns.** This model turns the hip about the thigh first, then sideways, then forward, each about the axes at rest. That is the same pose as his model's flexion, then adduction, then rotation about the moved axes. The pelvis's order, tilt then list then rotation, is the same in both models. So the pelvis's list and rotation go on as his file has them (TD-015).

### The count

Which zero his angles are counted from decides where the legs stand. This is question 2. The recommendation: his model's own zero, with the hip's flexion carrying a measured count of 6.94 degrees. That count keeps his thigh's angle in the room: his model's pelvis leans 13.44 forward while running, and the drawn pelvis leans 6.5.

### The two halves

Each leg is taken from its own landing, both legs as one curve, the mean at each speed and then of the two speeds. The left leg plays it half a stride later, as the 39 runners' mean of two legs was played. The pelvis's list and rotation keep goal 12's symmetric shapes. His two halves differ: his left foot slides more than his right. This is question 4.

### Before and after

In this model's counts, with the recommended count.

- **Hip flexion:** the 39 runners -14 at 39 to 45 at 83 (their mean less the builder's 7.5), against his -15.45 at 39 to 44.1 at 79.
- **Hip abduction:** not drawn in 0.12.0; his from -11.35 at 15 to 5.37 at 66.
- **Hip medial rotation:** not drawn in 0.12.0; his from -4.85 at 35 to 4.27 at 95.
- **Knee flexion:** 10.6 to 106.5 at 68, against his 9.3 to 104.9 at 66.
- **Ankle dorsiflexion:** -21.6 at 41 to 23.5 at 21, against his -23.9 at 39 to 24.2 at 18. Both are beyond this model's slider of 13; the file says so, as it does now.
- **The foot leaves the ground:** 36, against his 35.
- **The stride:** 0.7 s, against his 0.705 s.
- **The speed:** 3.5 m/s, the mean of his 3 and 4.

Every figure is within this model's slider limits except the ankle's lift, as before. The hip's furthest back, 15.45, is within its limit of 17.

## 2. The floor: the first slice and its gate

Measured in the page on the drawn bones, at every per cent, the way goal 12 measured it (its `pelvis12.js`):

- the standing foot's slide across (the heel bone's middle) and its pivot (the heading from the heel bone's middle to the metatarsals' middle);
- three windows, all reported:
  - the whole stance, as goal 12 measured;
  - while the heel bone is within 10 mm of the floor;
  - his own foot over the same windows, by his markers;
- the feet never cross: the least gap across where they overlap fore and aft;
- leg against leg, through `tests/watcher.test.ts`, every per cent;
- the landing width, beside 0.12.0's 78 mm right of the middle and his 14.8 mm outward of his pelvis's line;
- the heel's height in mid-stance, beside 0.12.0's 16.5 to 17.9 mm and his heel resting on the ground;
- TD-003's misfit: the rise and fall while a foot is down, against his own force (84.3 and 80 mm), his pelvis (90.7 and 84.4) and 0.12.0's 23.2; the landing lower than the leaving; the stray through stance.

The gate is the owner's, by question 1. If it fails, the builder stops and reports with pictures from the side, the front and above. No fallback is chosen by the builder.

## 3. The hip's count and TD-003

With his own pelvis and hips the builder's 7.5 goes away. What replaces it is worked out from his file: his model's forward lean of the pelvis while running, 13.44 (13.33 at 3 m/s, 13.55 at 4), less the drawn lean of 6.5 (his markers' change from standing, as accepted in goal 12). That gives 6.94. It rests on one assumption, said in the plan's assumptions: at his model's zero and at this model's rest, the thigh stands at the same angle to the pelvis.

So TD-003's number is no longer the builder's. TD-003 is rewritten after slice 1:
- what is left of the height's misfit, measured;
- the marker files of the 39 runners no longer needed for the drawn legs.

The early test gives 45 mm of rise and fall with this count (sources). If that is what slice 1 measures, what is left is named. The likely part, an inference to be checked, is the shank: his is 478 mm from knee to ankle, this model's 392.

## 4. The pelvis, the trunk and the head

- **Tilt:** as released, his markers' 6.5 with its shape.
- **List:** his drop, 3.74 degrees each way, lowest on the swinging side at 17 and 67.
- **Rotation:** his turn, 5.8 each way, the right side furthest forward at 60.
- **The trunk against the room:** with the trunk's 9.2 against the pelvis, it comes to about 13 each way, as goal 12's W13 reckoned. It is measured on the drawn shoulders.
- **The neck:** its tool (`tools/running/keys.mjs`) is given the pelvis's list and rotation, so the head stays level and looks ahead (W5, within 2 degrees).
- **His pelvis's way across the room is not drawn.** It is 2.6 mm each way at the middle of his hip joints. Question 3.

## 5. What follows the change

### The stride's events

- The foot leaves at 35 (his 34.97), so each float lasts 15 per cent.
- The stride lasts 0.705 s.
- The phases:
  - stance from 0 to 17.5 and from 17.5 to 35;
  - swing from 35 to 66, where his knee is bent most;
  - then from 66 to 100, with the thigh coming back from 79.

Question 5.

### The muscles' rows

`src/content/animations/running.json` holds 15 rows. Rows 0 to 10 are the legs' and the trunk's, and their edges are tied to 0.12.0's events: the foot leaving at 36, half the time on the ground at 18, the knee bent most at 68. Moved to his events (leaving at 35, half stance at 17.5, the knee bent most at 66):

- **Row 0, quadriceps:** 87 to 18 becomes 87 to 17.5. The 87 is the paper's own number and stays.
- **Row 1, rectus femoris:** 57 to 79, the middle third off the ground, becomes 57 to 78.
- **Row 2, hamstrings:** 68 to 18 becomes 66 to 17.5.
- **Row 3, gluteus maximus:** 68 to 18 becomes 66 to 17.5.
- **Row 4, calf:** 87 to 18 becomes 87 to 17.5.
- **Row 5, tibialis anterior in the swing:** 36 to 100 becomes 35 to 100.
- **Row 6, tibialis anterior as the forefoot comes down:** 0 to 6. The forefoot's reaching the floor is measured again on the drawn foot.
- **Row 7, psoas and iliacus:** 18 to 68 becomes 17.5 to 66.
- **Row 8, gluteus medius:** 0 to 36 becomes 0 to 35.
- **Row 9, erector spinae:** 0 to 18 and 52 to 84 (the first half on the ground, the middle half of the swing) become 0 to 17.5 and 51 to 84.
- **Row 10, the belly:** 0 to 36 and 50 to 86 become 0 to 35 and 50 to 85.

The arms' rows, 11 to 14, are his already and stay. The rows' notes that name these per cents change with them.

### The words

**In the app:**
- **running.json:** "about", the sources and every key's source. The Hamner credit grows to the legs. The Fukuchi credit stays for the comparison in `tools/running/measures.json`.
- **"Not shown":**
  - the 7.5 entry and the pelvis entry go;
  - new entries say:
    - this model's foot stands turned out about 25 degrees, where his pointed 3 to 7;
    - the ankle turns about another axis;
    - the sole and the toes are not in his file;
  - one man at two speeds, not a mean of many, and the 39 runners' figures beside his where they differ;
  - the arms' entry on the 8 per cent is measured again.
- **The help text** (`index.html`, Running): "The angles of hip, knee and ankle are the mean of 39 measured runners", the hip "drawn 7.5 degrees further back against the pelvis than it was measured", and the pelvis that "does not drop or turn".
- **The About dialog:** the Hamner item names the legs.

**In the repository:**
- the README, whose running section names the 39 runners and the pelvis that does not drop or turn;
- DATA-LICENSE.md and docs/data-sources.md, which name the 7.5 degrees, with the new small file of means;
- docs/dev/add-an-animation.md, whose examples quote the ankle's words ("the mean of 39 measured runners") and the hip's count of 7.5, and whose running summary names 39 runners' legs;
- docs/dev/architecture.md.

**The tests that pin these words** change with them. TD-003, TD-012 and TD-015 are updated.

### W1 to W13 again

The yardstick below. Walking is untouched: its file and its tool are not changed, and its checks run as before.

## 6. Smoothness

The pelvis's list and rotation go through the same function as its tilt does now (`src/model/pelvis.ts`). The hip gains two played axes on a leg that is bent every frame already. Whether that costs time is measured, not assumed.

The gate in the page comes before slice 1's floor: running's frame takes no longer than 0.12.0's on this machine, measured first as the baseline. Then the owner's count on screen, at least 12 poses a second. A hidden pane gives no times, so the frame is measured with the pane on screen.

## 7. A fresh reader

Before the handover, a reader given no other words looks at pictures of running from the side, the front and above at eight places, and at the play. Their words go into the evidence.

## The yardstick

Goal 10's W1 to W11 and goal 12's W12 and W13, at 380 by 719 and the wide size, with:

- **W1:** the arm and the opposite thigh furthest forward within 5 per cent. In 0.12.0 it is 8 against the 39 runners' legs; with his own legs it is measured again.
- **W3:** nothing passes through, now with his legs passing close: leg against leg, bones and muscles, every per cent.
- **W5:** the head level and ahead within 2 degrees.
- **W7:** the lean, the drawn line from the sacrum to C7 beside his 10.9.
- **W8:** the speed gate in the page, then at least 12 poses a second on screen.
- **W10:** the fresh reader.
- **W12:** the pelvis drops 3.74 on the swinging side at 17 and 67 and turns 5.8 each way, measured on the drawn hip bones within 0.5 degrees and 2 per cent.
- **W13:** the trunk against the room about 13 each way, measured on the drawn shoulders, and visible from the front (W11).
- **The floor:** the gate of question 1, and the figures of section 2.

## The work, after approval

1. The legs and the floor.
   - A tool, `tools/running/legs.mjs`, reads his file as `trunk.mjs` does. It writes a small file of means, `tools/running/leg-measures.json`, holding:
     - his leg curves at 100 places;
     - his events;
     - his standing pose and the inputs of the count.

     It has `--write` and `--check` modes, its test, and none of the study's rows.
   - `keys.mjs` writes:
     - the hip's three axes, the knee and the ankle;
     - the pelvis's list and rotation;
     - the toes against his leaving.
   - The tests of direction and sign.
   - The speed baseline and gate, then the floor measured in the page and the leg-against-leg check. If the gate fails: stop, report with pictures.
2. The pelvis's turn and the head: the neck's tool; W5, W12, W13.
3. The events and the muscles' rows; their tests.
4. The words: running.json, "Not shown", help, About, README, DATA-LICENSE, data-sources, the guide, architecture; TD-003, TD-012, TD-015.
5. The yardstick, the fresh reader, two readers of the change, full checks (`npm run check`, `npm run smoke`, every tool's `--check`), the handover. Version 0.13.0 is set at the close.

Each slice is committed and pushed on this branch, and the draft pull request is updated.

## Assumptions and early tests

- **At his model's zero and at this model's rest, the thigh stands at the same angle to the pelvis.** The count of 6.94 rests on it. Test: slice 1 reports the drawn thigh's angle in the room beside his model's at the landing, mid-stance and the leaving.
- **This model's hip order is his model's.** Read in the code. Test: the direction checks (done in node) and a test in slice 1 that turns a point by both ways.
- **The floor behaves in the page as in node.** The node test holds bones' boxes. Test: slice 1 measures the drawn meshes.
- **His angles fit this model's limits, except the ankle's lift, as before.** Test: the tool fails on any other beyond.
- **The speed holds with two more hip axes.** Test: the gate before slice 1's floor.
- **The arms' timing is his already, so W1 improves.** Test: W1 in slice 2.

## Questions for the owner session

1. **The floor gate's measure.** The early test and his own foot do not meet 20 mm and 4 degrees over the whole stance. Options:
   - a. As worded, over the whole stance, as goal 12 measured. The early test predicts a fail.
   - b. As worded, only while the drawn heel bone is within 10 mm of the floor. The early test predicts a fail on the pivot (6.9 to 7.3). His own foot fails on the slide (23.9 mm).
   - c. **Recommended:** against his own foot, by the same measure over the whole stance. The drawn foot may slide and pivot no more than his did by his markers (37.1 mm, 15.7 degrees), plus a margin the owner sets. The early test with the recommended count: 31.6 mm and 16.3 degrees.

   In each case the feet never cross and nothing passes through, and every window's figures are reported.
2. **The count of his angles.**
   - a. **Recommended:** his model's own zero, with the hip's flexion carrying the measured 6.94, so his thigh's angle in the room is kept. A variant draws the pelvis at his model's lean of 13.44 instead of 6.5, with no count and the trunk against the pelvis lowered by 6.94. It gives the same legs in the room but a pelvis that leans more than accepted in goal 12. Not recommended.
   - b. His model's own zero, no count. The thighs stand 6.94 further forward than his. The early test fits the height better (86 mm), but by a thigh that is not his.
   - c. Each angle from his standing pose. The heel lands 26 mm across the middle line.

   If the pivot then fails the gate, may the builder try the foot by the arms' method? That is, this model's ankle and sole angles worked out from the foot's direction against the shank. A first, rough share of his ankle onto the two axes made the pivot worse (17.8), so the outcome is uncertain.
3. **His pelvis's way across the room, 2.6 mm each way.** Not drawn (recommended): it is too small to see, and drawing it would mainly move the slide figure. Or drawn as a small shift of the body.
4. **His two halves made symmetric by the builder's rule, as before** (recommended), or his own unequal halves.
5. **The stride's events his** (recommended): leaving at 35, 0.705 s, the speed 3.5 as the mean of his two. Or 0.12.0's 36 and 0.7.
