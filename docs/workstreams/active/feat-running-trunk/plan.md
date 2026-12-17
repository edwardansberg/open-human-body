# Plan-1: a living trunk in running

For the owner session, acting for the human. Draw nothing in the app before its approval. Version 0.12.0 at the release.

Data, measures and how they were taken: [sources](sources.md) and [evidence](evidence.md).

## What a user will see

The runner's pelvis tilts, drops on the side of the swinging leg and turns. The trunk turns against it, the shoulders against the hips, and bends a little to the side and forward and back. The runner leans forward by this runner's own lean. The head stays level and looks ahead. The legs move as the 39 runners' do, now also sideways and turning at the hip. The stride plays at least 12 poses a second.

Walking's trunk turns and rocks as goal 10 found it, if the speed holds there too.

## 1. The pelvis

Today there is no pelvis joint (TD-012). The legs hang on a pelvis that never moves, and the hip's angles are counted against the model itself.

The way proposed: the pelvis as a turn of the whole body.
- The pelvis's tilt, list and rotation turn the whole body, as one piece, about the middle point between the two hip joints. The legs, the trunk and the head all go with it.
- This is how the study's own model is built: the pelvis is set in the room, and everything else hangs on it.
- The turn is made on the model's root in the scene, where the body's lift is made today. It costs no time per point.
- Then the hip's angles are counted against the pelvis, as the 39 runners' are, with no change to how the legs bend. The trunk's angles are counted against the pelvis, as the study's lumbar angles are.
- The order of the three turns is the study's: tilt, then list, then rotation, each about the turned axes. The markers fit that reading 0.3 degrees better than the other, which is a small difference ([evidence](evidence.md)).

What the pelvis is given:
- Its list and rotation: this runner's, made symmetric.
- Its tilt: 6.5 degrees front down, the difference between his running and his standing by his markers. On top of that comes his own wobble of 2.5 degrees, twice a stride. The model's rest is a standing body, so the difference from standing is what is drawn.
- Writing "against standing" is the builder's choice. It assumes that this model at rest stands as he stood.

The legs under a moving pelvis:
- The thigh's bending stays what was accepted in goal 9, in the room: the 39 runners' mean less 14 degrees.
- Of those 14 degrees, 6.5 are now the pelvis's measured tilt. The hip's keys become the mean less 7.5.
- The 7.5 that remain stay a number of the builder, named as such in the file, and TD-003 stays open, smaller.
- The builder's inference, not tested: the remainder is how the data set counts its zero. The paper does not say whether the standing angles were taken off.
- The alternatives were weighed and are not proposed:
  - Tilting the pelvis by the full 14 would put a number of the builder on a measured part.
  - Dropping the count would bring back the heights that goal 9 measured as wrong.
- The wobble of the tilt passes to the thigh, as it does in a runner.

The hip's sideways and turning angles:
- With the pelvis dropping 3.7 degrees each way and turning 5.8, a leg held straight would swing its foot sideways by several centimetres.
- So the hip is also given the 39 runners' sideways and turning angles. Their files, already on this machine, hold `hipAngX` and `hipAngY` beside the bending (no download).
- Which column is which way, and its sign, is read from the data set's paper and checked with a picture before any key is written.
- Their mean at 3.5 m/s is written as the hip's two other tracks, through the existing tool, `tools/running/measures.mjs` and `keys.mjs`. The model's limits for the hip apply; passing one needs the owner's yes.

One runner's pelvis over 39 runners' hips:
- In a person, the pelvis and the hip are measured together. Here they come from different people.
- The check: the stance foot lands under the body, the feet never cross into each other, and no leg passes through the other.
- If that check fails and no fair setting of the same data mends it, the remedy is this runner's own hip, knee and ankle angles from the same file. That is a move of the legs to this runner, which the human's yes did not cover.
- The builder does not ask for it now. It is to be asked only if the check fails, with the pictures.

The floor:
- Today the body is lifted so the lower foot stands on the floor. The feet are found in the body's own measure.
- With the pelvis turned, the feet's points are read through the same turn, so the lift and the float stay right. Bones never bent are read from their points at rest.
- The study's own height of the pelvis is not used: the floor decides, as now.

Nothing passes through:
- A turn of the whole body moves nothing against anything else.
- What is new is the hip's sideways and turning angles. The watcher test (W3) is widened from the arm against the trunk to the leg against the other leg, every per cent of the stride.

## 2. The trunk against the pelvis

- The study's lumbar joint carries the whole torso as one piece. This model's trunk joint shares each angle out over 17 pins, from the disc under the fifth lumbar vertebra to the one under the first thoracic. The shares were set by eye in goal 10:
  - Bending forward and back: 59 per cent in the five lumbar pins.
  - Side bend: 45 per cent there.
  - Turning: 86 per cent in the eleven thoracic pins.
- For each axis the shares add up to one. So the top of the trunk, the shoulders and the head, turns by the whole angle, as the study's torso does, and the spread below is how this model bends.
- The share-out is the builder's and stays as it is.
- The three lumbar columns become the trunk joint's three tracks:
  - Extension becomes bending forward, with the sign changed.
  - Bending becomes side bend: the study's is positive to the right, this model's to the left.
  - Rotation becomes turning: both are positive to the left.
- An early test turns each one alone on the model and checks the direction against the markers' story: the right shoulder forward at 26.
- This model turns its axes in its own order, the study in another. At these angles the difference is expected to be small. It is measured on the model, the shoulders' line against the study's, and stated.

## 3. The lean

Today the trunk is bent 3.1 degrees, so that the line from the sacrum to C7 leans 4.9 degrees. That is Carson's figure for runners asked to run as upright as they could.

This runner leans by more. On his own markers, the same line leans 10.9 degrees forward when he runs, and 1.2 back when he stands.

The builder recommends this runner's own lean: the line at 10.9 degrees on average.
- It belongs with this runner's pelvis. Kept at 4.9 on a pelvis tilted 6.5 forward, the back would have to bend backwards by about 8 degrees. His thorax against his pelvis moves by less than 1 degree from standing.
- Carson's 4.9 is a least lean on instruction. Carson did not measure the runners' habitual lean.
- How it is drawn: the pelvis's tilt, plus the trunk's mean bend set so that this model's line from the sacrum to C7 leans 10.9 degrees on average, measured on the model. The runner's own extension curve moves about that mean.
- The builder's arithmetic, with goal 10's measure of 0.570 for each degree of the trunk: the line leans 3.12 at rest; 6.5 of tilt brings it to 9.6; a mean bend of about 2.2 brings it to 10.9.
- The check of the result: the thorax itself, from C7 to the top of the breastbone, should come out within 2 degrees of his: 6.8 to 7.7 more than at rest. The arithmetic gives 8.7.
- Carson's figure is named in the note beside it.

The other way: keep Carson's 4.9 and bend the back against the tilted pelvis.

## 4. The head

Today the head goes with the trunk; the neck is held at rest (TD-010). With the trunk turning about 13 degrees each way against the room, bending to the side and leaning 10.9 degrees, an unheld head would swing with it.

The builder recommends that the neck holds the head level and looking ahead.
- At every pose the neck's three angles are worked out so that the head keeps its direction at rest in the room: turn, side bend and bend forward and back.
- That is the builder's rule, not a number: the data set has no neck column. Every neck angle that comes of it is the builder's and is said so in the file.
- It meets the watcher's sample "head level" and W5 as worded, with no subtraction of the trunk's bend. TD-010 would close.
- Pontzer's head turn, 6.1 ± 1.6 degrees, stays under "Not shown". The text gives no timing, so drawing it would need the builder's timing.

The other way: the neck turns the head by Pontzer's 6.1 degrees, with a timing set by the builder.

## 5. Smoothness, the first slice

Measured on 2026-12-18, in the page at 380 by 719, as frame time: pose plus drawing, waiting for the graphics card ([evidence](evidence.md)):
- Running as released: 63 ms, about 16 poses a second.
- Running with the trunk moving: 101 ms, about 10 poses a second, under the aim of 12.
- Walking as released: about 21 poses a second. With its turn and rock: about 11.

Why it is slow: every part the spine carries is bent again on the main processor at every pose, then sent again to the graphics card: 1.13 million points more.

The speed work proposed, before anything is drawn: the spine's bend made on the graphics card.
- The spine's bend is already a table of 151 placements, worked out once a pose from the pins. Each point takes a blend of two placements by its level.
- The same table and the same blend can run on the graphics card, as each point is drawn. The main processor then bends only what the limbs turn, as in running today, and sends 151 placements instead of the points.
- It changes no picture. It is the same arithmetic, in single precision. The test: every point of every part at 12 places of each stride, against today's way, within 0.05 mm.
- What must follow it, because it reads the points on the main processor:
  - Picking a part while the trunk is turned: the hit is tested on the points bent the old way, worked out only when a click comes.
  - The parts' bounds.
  - The handles of Move mode.
  - The watcher tests, which keep today's way as the reference.
- The estimate, not measured: running with the trunk moving would come back to about the frame time of running as released today, about 16 poses a second. Walking likewise.
- The gate: in the page, the frame time of running and of walking, both with the trunk moving, at most 83 ms, which is 12 a second. Then the owner session's count on screen at 380 by 719, at least 12.

If the work fails its gate, or picking cannot be kept, the builder stops and reports, with the measures. The fallback is the owner's example: the upper body above the lumbar pins as one piece, moved as a whole by the graphics card. That changes the picture: the thoracic spine would no longer share the turn, and 86 per cent of the turn sits there today. It would be shown in pictures before it is chosen.

A third way, not proposed: a still trunk with only the pelvis moving. It costs nothing, but it leaves the complaint.

## 6. Walking

With the spine's bend on the graphics card, walking's trunk turn and rock cost about what they cost in running. The builder recommends both in this goal, if walking's gate holds:
- The turn: 6.0 degrees against the pelvis (Prins), reversing at 97 and 42 per cent (Ceccato's timing, as goal 10 placed it).
- The rock: Ceccato's 3 degrees, twice a stride, with the trunk upright on average.
- The head held by the same rule as in running.
- Walking's pelvis stays still. Its drop, turn and tilt, about 4 degrees each in its file, are not in this goal's yes. They would be a later goal.
- The two lines under "Not shown" come out. Their cost, measured: 93 ms a frame today, against 48 ms for walking as released.

## 7. The yardstick

Goal 10's W1 to W11 again, at 380 by 719 and at the earlier sizes, plus:
- W12, the pelvis: it drops on the side of the swinging leg, by 3.7 degrees at its most, at 17 and 67. It turns 5.8 degrees each way, the right side most forward at 60. Measured on the drawn hip bones, within 0.5 degrees and 2 per cent of the stride.
- W13, shoulders against hips: the line of the shoulders turns against the line of the hips by about 9 degrees each way, the right shoulder most forward at 26. Measured on the drawn acromions and hip bones from above. Seen from the front at 380 wide, it is a visible turn (W11).
- W7, the lean: the line from the sacrum to C7 on the drawn body at 10.9 degrees on average, within 0.5 (or 4.9, if Carson's is chosen).
- W5, the head: level and ahead, within 2 degrees in all three ways, against the room, not after taking off the trunk.
- W3, nothing passes through: arm against trunk and legs as before, and now leg against leg, at every per cent.
- The floor: the standing foot on the floor and no foot under it, at every per cent, as in goal 9's measures. The figures are reported beside today's.
- W8: at least 12 poses a second, running and walking, by the gate above.
- W10: a fresh reader, given no other words, looks at pictures from the side, the front and above, and at the play. Their words go into the evidence before the handover.

## The work, after approval

1. Speed: the spine's bend on the graphics card, the pelvis's turn on the model's root, and the feet read through it. Nothing new is drawn. Running and walking look exactly as released, as the point test and pictures show. Then the gate, measured with trial tracks in the page's memory.
2. The pelvis:
   - a small file of this runner's means in the repository, the study named, written by a tool;
   - the pelvis tracks;
   - the hip's sideways and turning tracks from the 39 runners;
   - the hip's count down to 7.5;
   - the leg-against-leg check;
   - the early test of the mixed legs. If it fails, the builder stops and asks.
3. The trunk and the head: the lumbar tracks, the lean, and the neck's rule. The direction tests; W5, W7, W13.
4. Walking's turn and rock, and its gate.
5. Notes, "Not shown", README and the help text; TD-003, TD-010, TD-012 and TD-013 updated; the fresh reader; full checks; handover.

Each slice is committed and pushed on this branch, with the draft pull request updated.

## Assumptions and early tests

- The model at rest stands as this runner stood. Test: this model's line from the sacrum to C7 at rest (3.12 forward) against his standing (1.22 back). They differ by 4.3 degrees, and drawing the lean as a line, not as a difference, takes that out. The pelvis's tilt is drawn as a difference; if its rest differs, the hip's remainder absorbs it.
- The 39 runners' sideways and turning hip columns mean what their names suggest. Test: their paper, then one picture per column before any key.
- The shader change keeps every picture. Test: the point test at 12 places, before the gate.
- One runner's pelvis fits 39 runners' hips. Test: slice 2's foot and leg check.

## Questions for the owner session

1. The lean: this runner's 10.9 degrees on Carson's line (recommended), or Carson's 4.9.
2. The head: held level and looking ahead by the neck, by the builder's rule (recommended), or turned by Pontzer's 6.1 degrees with the builder's timing.
3. Walking's trunk turn and rock in this goal, if its gate holds (recommended), or left for later.
4. The hip's count split into this runner's measured 6.5 and a remaining 7.5 of the builder's (recommended).
5. The runner's halves made symmetric by the builder's rule, as for the arms (recommended), or his own unequal halves.
