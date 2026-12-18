# Plan-1: one runner's matched pelvis and legs in running

For the owner session, acting for the human. Nothing is drawn in the app before its approval. Version 0.13.0 at the release, never 1.0.

What his file holds, and the early test with its figures: [sources](sources.md). The two scripts that print the figures: [survey13.mjs](trial/survey13.mjs) (his file) and [floor13.mjs](trial/floor13.mjs) (this model under his angles). The hip's before-and-after figures with the count are those printed figures less the count, worked by hand. The review of this plan by two readers and the builder's answers: [review](review.md).

## What a user will see

The running body's legs are one man's: subject 01 of Hamner and Delp (2013), the runner whose arms, pelvis lean and trunk the app already plays. His pelvis drops on the side of the swinging leg and turns. His trunk turns against the room about 13 degrees each way, by the study's angles. The feet pass closer to each other than in 0.12.0. The stride's leaving is his. The 39 runners stay in the repository and in the words as a comparison. The stride plays at least 12 poses a second on screen.

## The early test

Before writing this plan, the builder turned this model's leg and foot bones in node by his mean angles under his pelvis, the way the app turns them, at every per cent of the stride. Nothing was drawn in the app.

The test works on the bones' boxes, not their meshes. To show how far that carries, 0.12.0 was measured the same way, beside goal 12's figures from the page:
- slide 10.6 mm (page 9);
- landing 75.4 mm right of the middle (78);
- the feet's least gap 115.8 mm (125);
- rise and fall 25.2 mm (23.2);
- the heel bone 7.9 to 9.2 mm above the floor in mid-stance (16.5 to 17.9).

So the test's figures are rough by a few millimetres, and its heel heights by about 8.

Full figures are in [sources](sources.md#the-early-test-this-model-under-his-angles). What it says:

- **Directions.** Every angle moves both legs in the direction its name says, the left as the mirror of the right.
- **The floor gate, measured as goal 12 measured it.**
  - Goal 12 took the slide as the heel bone's range across while the foot is on the ground, and the pivot as the foot's heading against 0.12.0's at the same per cent.
  - With the recommended count, the slide comes to 33.2 mm and the pivot to 4.1 degrees over the time on the ground. While the heel bone is within 10 mm of the floor they come to 21.6 mm and 3.2 degrees.
  - So the gate's 20 mm fails over the time on the ground and is at the edge while the heel is down. The pivot is at the edge over the time on the ground and within 4 degrees while the heel is down.
  - The foot's own heading in that window changes by 16.4 degrees, where 0.12.0's changes by 12.7: much of the pivot was there before.
- **His own foot**, by his model's markers on the treadmill, slides 37.1 mm and turns 15.7 degrees over the time on the ground. While his heel is down it slides 23.9 mm and turns 1.6 degrees. These are not the same landmarks as the drawn bones.
- **A likely part of the pivot, not proven.**
  - This model's ankle turns about an axis that lies 30 degrees back from the side-to-side line and level, where his lies 6 back and 10 down.
  - From the middle of stance to the foot leaving, the drawn foot turns about 12 degrees outward, and his heel-to-toe line about 16 inward.
  - With the ankle held still, the drawn heading's own range over the time on the ground falls from 11.6 to 6.3 degrees (count b of question 2).
- **The feet do not cross.** Their least gap across, edge to edge of the feet's boxes, falls from 115.8 mm to 35.8.
- **TD-003's misfit.** The rise and fall over the whole stride, the floats drawn as the app draws them, comes to 47.3 mm with the recommended count, against 25.2 for 0.12.0 measured the same way. His force gives 84.3 and 80 mm. The heel bone sits 2.9 to 4.9 mm above the floor in mid-stance, against 7.9 to 9.2 for 0.12.0 measured the same way. Both come closer and neither closes.

So the gate's measure needs the owner's word before slice 1: question 1. The builder has chosen no fallback.

## 1. The legs

### The columns

From his inverse kinematics at 3 and at 4 m/s, both sides:
- `hip_flexion`, `hip_adduction`, `hip_rotation`;
- `knee_angle`;
- `ankle_angle`.

His model locks the subtalar and toe joints at 0, so the file has nothing for this model's sole or toes. The sole stays at rest. The toes keep 0.12.0's rule of the builder's (they lie on the floor while the heel is off it), timed to his leaving.

### How they map

The signs are read from his model's axes and checked by direction on both legs of this model (sources, "Directions"):

- **Hip flexion:** his `hip_flexion`, the same sign, less the count of question 2.
- **Hip abduction:** his `hip_adduction` with the sign changed.
- **Hip medial rotation:** his `hip_rotation`, the same sign.
- **Knee flexion:** his `knee_angle` with the sign changed.
- **Ankle dorsiflexion:** his `ankle_angle`, the same sign. The two ankles turn about different axes.

**The order of turns.** This model turns the hip about the thigh first, then sideways, then forward, each about the axes at rest (`src/model/movement.ts`). That is the same pose as his model's flexion, then adduction, then rotation about the moved axes. The pelvis's order, tilt then list then rotation, is the same in both models (`src/model/pelvis.ts`). So the pelvis's list and rotation go on as his file has them (TD-015).

### The count

This model's rest and his model's zero are not the same pose, and the drawn pelvis leans less than his model's.

- The drawn tilt is his markers' change from standing, 6.5 degrees, plus the shape of his tilt column, as accepted in goal 12.
- His model's tilt column has a mean of 13.51 degrees front down.
- Both pelvises turn in the same order.
- So his pelvis leans further forward than the drawn one by 7.01 at every per cent.

Taking 7.01 off his hip's flexion keeps his thigh's line, from the hip's centre to the knee's, at its angle in the room. His knee's centre lies 0.6 degrees behind his femur's axis, and this model's 0.5 degrees behind upright at rest, so the line is kept within about a degree.

The hip's angle against the drawn pelvis is then his less 7.01. This is question 2.

### The two halves

Each leg is taken from its own landing, both legs as one curve, the mean at each speed and then of the two speeds. The left leg plays it half a stride later, as 0.12.0's legs were played. That is the builder's rule, as the task asks. The pelvis's list and rotation keep goal 12's symmetric shapes.

His halves are not equal: while running, his right foot points 12 to 13.7 degrees inward of his pelvis's facing and his left 1.2 to 2.9 (sources). Slice 1 reports his left and right curves beside the symmetric one.

### Before and after

In this model's counts, with the recommended count. Before is 0.12.0, after is his.

- **Hip flexion:** from -14 at 39 to 45 at 83 (the 39 runners' mean less 7.5), becomes -15.52 at 39 to 44.03 at 79.
- **Hip abduction:** not drawn in 0.12.0; his runs from -11.35 at 15 to 5.37 at 66.
- **Hip medial rotation:** not drawn in 0.12.0; his runs from -4.85 at 35 to 4.27 at 95.
- **Knee flexion:** 10.6 to 106.5 at 68, becomes 9.3 to 104.9 at 66.
- **Ankle dorsiflexion:** -21.6 at 41 to 23.5 at 21, becomes -23.9 at 39 to 24.2 at 18. Both pass this model's slider of 13, and the file says so, as it does now.
- **The foot leaves the ground:** 36 becomes 35, his mean of 36.38 and 33.55.
  - His leaving is the first sample at or under 50 N.
  - The 39 runners' is the first whole per cent with no force at 20 N.
  - So part of the 1.5 between them lies in the measure.
- **The stride:** 0.7 s becomes 0.705 s.
- **The speed:** 3.5 m/s, here the mean of his 3 and 4.

Every angle is within this model's sliders except the ankle's lift, as before. The hip's furthest back, 15.52, is within its 17.

## 2. The floor: the first slice and its gate

Measured in the page on the drawn meshes at every per cent, as goal 12 measured (its `trial/pelvis12.js`), against 0.12.0 measured again the same way:

- **The standing foot:**
  - its slide, the heel bone's middle's range across;
  - its pivot, the heading from the heel bone's middle to the metatarsals' middle, against 0.12.0's at the same per cent;
  - the heading's own range;
  - each over the time on the ground and while the heel bone is within 10 mm of the floor.
- **His own foot** over the same windows, by his markers, reported beside it.
- **The feet never cross:** the least gap across where they overlap fore and aft, from the meshes.
- **Nothing passes through, leg against leg:** `tests/watcher.test.ts` at every per cent.
- **The landing width,** beside 0.12.0's 78 mm right of the middle and his heel marker's 14.8 mm outward of his pelvis's line.
- **The heel's height** in the middle of stance, beside 0.12.0's 16.5 to 17.9 mm and his heel marker's 91.6 to 98.6 mm in the first quarter of stance, against 97.2 standing.
- **TD-003's misfit,** as goal 12 measured it, beside 0.12.0's:
  - the rise and fall over the whole stride, against his own force (84.3 and 80 mm) and the 39 runners' (79.7);
  - how much lower the body lands than it left;
  - how far the drawn height strays from the force's through stance.

  If his legs bring the height closer, the evidence says so. If not, it says what is left.

The gate is the owner's, by question 1. If it fails, the builder stops and reports with pictures from the side, the front and above. The builder chooses no fallback.

## 3. The hip's count and TD-003

With his own hips the builder's 7.5 goes away. It is replaced by 7.01, worked out as above from two figures, his tilt column and the drawn tilt. It is a count that follows from goal 12's accepted tilt, not a number chosen to fit.

TD-003 is rewritten after slice 1, from the measured rise and fall and heel height.

What is left of the misfit is named then. A likely part, an inference to be checked, is the shank: his is 478 mm from knee to ankle, this model's 392.

## 4. The pelvis, the trunk and the head

- **Tilt:** as released, his markers' 6.5 with its shape.
- **List:** his drop, 3.74 degrees each way, lowest on the swinging side at 17 and 67.
- **Rotation:** his turn, 5.8 each way, the right side furthest forward at 60.
- **The trunk against the room:** the pelvis's turn and the trunk's 9.2 against it come to 13.4 each way at 40, by the study's angles. Measured on the drawn collarbones, which take about 81 per cent of the trunk's turn (goal 12's evidence), it should come to about 11.7. That is W13's figure.
- **The neck:** its tool (`tools/running/keys.mjs`) is given the pelvis's list and rotation, so the head stays level and looks ahead (W5, within 2 degrees).
- **His pelvis's way across the room is not drawn.** At the middle of his hip joints it is 2.6 mm each way. Question 3.

## 5. What follows the change

### The stride's events

Question 4. With his events:
- The foot leaves at 35, and each float lasts 15 per cent, about a tenth of a second.
- The stride lasts 0.705 s.
- The four phases keep the file's rule of halves by plain arithmetic: stance from 0 to 17.5 and from 17.5 to 35, swing from 35 to 67.5 and from 67.5 to 100.
- The phases' words that name the knee's most bend and the thigh's way back take his per cents, 66 and 79.

### The muscles' rows

`src/content/animations/running.json` holds 15 rows. Rows 0 to 10 are the legs' and the trunk's. Their edges are 0.12.0's events and their halves, thirds and quarters by plain arithmetic: the leaving at 36, half the stance at 18, half the swing at 68. With his leaving at 35:

- **Row 0, quadriceps:** 87 to 18 becomes 87 to 17.5. The 87 is the paper's own number and stays.
- **Row 1, rectus femoris:** 57 to 79, the middle third off the ground, becomes 57 to 78.
- **Row 2, hamstrings:** 68 to 18 becomes 67.5 to 17.5.
- **Row 3, gluteus maximus:** 68 to 18 becomes 67.5 to 17.5.
- **Row 4, calf:** 87 to 18 becomes 87 to 17.5.
- **Row 5, tibialis anterior in the swing:** 36 to 100 becomes 35 to 100.
- **Row 6, tibialis anterior as the forefoot comes down:** 0 to 6, measured again on the drawn foot.
- **Row 7, psoas and iliacus:** 18 to 68 becomes 17.5 to 67.5.
- **Row 8, gluteus medius:** 0 to 36 becomes 0 to 35.
- **Row 9, erector spinae:** 0 to 18 and 52 to 84 (the first half on the ground, the middle half of the swing) become 0 to 17.5 and 51 to 84.
- **Row 10, the belly:** 0 to 36 and 50 to 86 become 0 to 35 and 50 to 85.

The arms' rows, 11 to 14, are his already and stay. The rows' notes that name these per cents change with them.

### The words

**In the app, `running.json`:**
- "about", the sources, and every key's source;
- `strideSeconds`, `ground` and the phases, whose sources cite the 39 runners;
- the Hamner credit grows to the legs. The Fukuchi credit stays for the comparison in `tools/running/measures.json`.

**"Not shown"**, each entry that his legs make untrue:
- 0, the hip's 7.5, goes.
- 1, the floats of 14 per cent and the touch at 41, is measured again.
- 2, the pelvis that does not drop or turn, goes.
- 3, the toes and "the drawn foot is their mean", is reworded.
- 11, the trunk's turn against the room, becomes his figure.
- 14, "the legs are the mean of 39 runners", becomes one man at two speeds, with the 39 runners' figures beside his where they differ.
- 16, 0.7 seconds and 36 per cent, takes his.
- New entries:
  - the ankle turns about another axis;
  - the sole and the toes are not in his file;
  - this model's foot stands turned outward at rest, with the figure only after slice 1 compares like landmarks. The 24.8 degrees of the bones and his markers' 3 to 7 are not measured alike.
- The arms' entry on W1's 8 per cent is measured again.

**The help text** (`index.html`, Running):
- "The angles of hip, knee and ankle are the mean of 39 measured runners";
- the hip "drawn 7.5 degrees further back against the pelvis than it was measured";
- the pelvis that "does not drop or turn".

**The About dialog:** the Hamner item names the legs. The Fukuchi item, which says the drawn angles are the mean of 39 runners and that 7.5 degrees were taken off the hip, is reworded as the comparison.

**In the repository:**
- **README.md:**
  - the 7.5 paragraph and TD-003;
  - the stride of 0.7 seconds;
  - "drawn over the 39 runners' legs" and the pelvis that does not drop or turn;
  - the licence note that credits running's leg angles to Fukuchi.
- **DATA-LICENSE.md:**
  - the leg angles and stride time credited to Fukuchi;
  - the Hamner section's heading and its list, "The arms…", which grows to the legs;
  - the new small file of means.
- **docs/data-sources.md:**
  - the 39 runners' entry, which names the 7.5 and the keys written from their means;
  - the Hamner entry, which lists the arms' keys only.
- **docs/dev/add-an-animation.md:** the examples that quote the ankle's words ("the mean of 39 measured runners") and the hip's count of 7.5, and the running summary that names 39 runners' legs.
- **docs/dev/architecture.md**, where it names running's sources.

**The tests that pin these words** change with them. TD-003, TD-012 and TD-015 are updated.

### Walking

Walking is untouched: its file and its tool are not changed, and its checks run as before.

## 6. Smoothness

The pelvis's list and rotation go through the same function as its tilt does now (`src/model/pelvis.ts`). The hip gains two played axes on a leg that is bent every frame already. Whether that costs time is measured, not assumed.

The speed gate in the page comes before slice 1's floor: running's frame on this machine takes no longer than 0.12.0's, measured first as the baseline with the pane on screen. A hidden pane gives no times. Then comes the owner's count on screen, at least 12 poses a second.

## 7. A fresh reader

Before the handover, a reader given no other words looks at:
- pictures of running from the side, the front and above, at eight places of the stride, at 380 by 719;
- a run of frames of the play.

Their words go into the evidence, each answered.

## The yardstick

Goal 10's W1 to W11 and goal 12's W12 and W13 (the archived plans), at 380 by 719 and the wide size, with:

- **W1:** the arm and the opposite thigh furthest forward within 5 per cent. In 0.12.0 it is 8 against the 39 runners' legs. With his own legs it is measured again.
- **W3:** nothing passes through, now with the feet passing closer: leg against leg, bones and muscles, every per cent.
- **W5:** the head level and ahead within 2 degrees.
- **W7:** the lean, the drawn line from the sacrum to C7, beside his 10.9 and Carson's 4.9.
- **W8:** the speed gate in the page, then at least 12 poses a second on screen, counted by the owner.
- **W10:** the fresh reader.
- **W12:** the pelvis drops 3.74 on the swinging side at 17 and 67 and turns 5.8 each way. It is measured on the drawn hip bones within 0.5 degrees and 2 per cent.
- **W13:** the trunk against the room, 13.4 each way by the angles and about 11.7 on the drawn collarbones, seen from the front at 380 wide (W11).
- **The floor:** the gate of question 1, and the figures of section 2.

## Limits

- Only this runner's file, already on the builder's disk outside the repository, and the texts already read.
- No new download. No sign-in. No way around a bot check. No route that a permission check refused.
- A further text may be read in one bounded round only.
- The repository gets a small file of means and none of the study's rows.
- The study is named wherever its figures are used.

## The work, after approval

1. **The legs and the floor.**
   - A tool, `tools/running/legs.mjs`, reads his file as `tools/running/trunk.mjs` does. It writes a small file of means, `tools/running/leg-measures.json`, holding:
     - his leg curves at 100 places;
     - his events;
     - the inputs of the count.

     It has `--write` and `--check` modes and a test.
   - `keys.mjs` writes:
     - the hip's three axes, the knee and the ankle;
     - the pelvis's list and rotation;
     - the toes against his leaving.
   - The tests of direction and sign on both legs.
   - The speed baseline and gate.
   - Then the floor, measured in the page, and the leg-against-leg check. If the gate fails: stop and report with pictures.
2. **The pelvis's turn and the head:** the neck's tool; W5, W12, W13.
3. **The events and the muscles' rows,** with their tests.
4. **The words:** running.json, "Not shown", help, About, README, DATA-LICENSE, data-sources, the guide and architecture; TD-003, TD-012, TD-015.
5. **The handover:**
   - the yardstick and the fresh reader;
   - two readers of the change;
   - full checks: `npm run check`, `npm run smoke`, every tool's `--check`.

   Version 0.13.0 is set at the close.

Each slice is committed and pushed on this branch, and the draft pull request is updated.

## Assumptions and early tests

- **The page measures as the node test does, within a few millimetres.**
  - Done: 0.12.0 measured both ways (above).
  - Test: slice 1 measures the meshes.
- **The count keeps the thigh's line in the room.**
  - Done: his knee's place in his femur, 0.6 degrees behind its axis, and this model's 0.5 behind upright.
  - Test: slice 1 reports the drawn thigh's angle in the room beside his at the landing, mid-stance and the leaving.
- **This model's hip order is his model's.**
  - Read in the code; directions checked in node on both legs.
  - Test: a test in slice 1.
- **His angles fit this model's limits, except the ankle's lift, as before.** Test: the tool fails on any other angle beyond its limit.
- **The speed holds with two more hip axes.** Test: the gate before slice 1's floor.

## Questions for the owner session

1. **The floor gate's measure.** The gate is 20 mm and 4 degrees; goal 12's measures are kept: the slide as the heel bone's range across, the pivot against 0.12.0's heading. The window is not settled. Options:
   - a. Over the time on the ground, as goal 12 measured. The test predicts 33.2 mm and 4.1 degrees: a fail on the slide, the pivot at the edge.
   - b. **Recommended:** only while the drawn heel bone is within 10 mm of the floor. After that the foot rolls on its ball and the heel rises and swings, as his own heel marker swings 27 mm outward then. The test predicts 21.6 mm (19.3 with question 3's sway drawn) and 3.2 degrees: the slide at the edge, by a test that is rough by a few millimetres.
   - c. Against his own foot, by his markers over the time on the ground: 37.1 mm and a heading's range of 15.7 degrees. The test predicts 33.2 mm and 16.4 degrees, a fail on the heading by 0.7. The landmarks differ.

   In every case the feet never cross and nothing passes through, and every window's figures are reported. If the page then fails the chosen gate, the builder stops and reports with pictures.
2. **The count of his hip's flexion.**
   - a. **Recommended:** 7.01, so his thigh's line stands in the room as his did. The hip's angle against the drawn pelvis is then his less 7.01.
   - b. None: his hip's angle against the drawn pelvis as his. His thighs then stand 7 degrees further forward in the room than his did. The test predicts:
     - slide 22.1 mm, both over the time on the ground and while the heel is down;
     - pivot 4.3 and 3.5 degrees;
     - rise and fall 85.8 mm;
     - the heel bone on the floor in mid-stance.
   - c. Each angle counted from his standing pose: the right heel lands 25 mm across the middle line, and the pivot comes to 7.3 and 3.0 degrees.

   And if the gate then fails on the pivot: may the builder try the foot by the arms' method, this model's ankle and sole angles worked out from the foot's direction against the shank, before stopping? A first rough share of his ankle onto the two axes made the heading's range worse, 17.8 degrees, so the outcome is uncertain.
3. **His pelvis's way across the room, 2.6 mm each way.**
   - **Recommended:** not drawn. It is too small to see, and drawn it would mainly move the slide figure.
   - Or drawn as a small shift of the body.
4. **The stride's events.**
   - **Recommended:** his, as section 5 gives them: the leaving at 35, a stride of 0.705 s, 3.5 m/s as the mean of his two speeds.
   - Or 0.12.0's 36 and 0.7.
