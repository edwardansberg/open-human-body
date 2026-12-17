# Plan-1: a living trunk in running

For the owner session, acting for the human. Draw nothing in the app before its approval. Version 0.12.0 at the release.

Data, measures and how they were taken: [sources](sources.md) and [evidence](evidence.md). Two readers reviewed a draft; how their findings were answered: [review](review.md).

## What a user will see

The runner's pelvis tilts, drops on the side of the swinging leg and turns. The trunk turns against it, the shoulders against the hips, and bends a little to the side and forward and back. The runner leans forward as this runner did. The head stays level and looks ahead. The legs move as the 39 runners' do. The stride plays at least 12 poses a second on screen.

Walking's trunk turns and rocks as goal 10 found it, if the speed holds there too.

## 1. The pelvis

Today there is no pelvis joint (TD-012). The legs hang on a pelvis that never moves, and the hip's angles are counted against the model itself.

### The way proposed: the pelvis as a turn of the whole body

- The pelvis's tilt, list and rotation turn the whole body, as one piece, about the middle point between the two hip joints. The legs, the trunk and the head all go with it. The study's own model is built this way: the pelvis is set in the room, and everything else hangs on it.
- The turn is made on the model's root in the scene, where the body's lift is made today. It costs no time per point.
- The hip's angles are then counted against the pelvis, as the 39 runners' are, with no change to how the legs bend. The trunk's angles are counted against the pelvis, as the study's lumbar angles are.
- Order of the turns: tilt, then list, then rotation, each about the turned axes. This is the builder's reading. The file names the order but not the kind of turn, and the markers fit this reading by 0.3 degrees at 3 m/s and 0.34 at 4 m/s better than the other.

### How the turn gets from the file to the body

- `pelvis` becomes a known track joint with three axes: tilt, list and rotation. The stride code sorts it apart from the mover's joints.
- One pure function in `src/model/` turns the pelvis's three angles into a turn about the hips. The app gives it to the viewer's root. The tests apply the same function to the points, so W5, W12 and the floor are checked in the tests as on screen.
- Every reader of the model's own points that must see the room learns the turn:
  - the feet, for the lift and the floats;
  - the framing of a chosen part;
  - the viewer's near-plane box, made from the rest bounds and widened by the turn.
- Feet bones that were never bent are read today from their bounds at rest. Through a turn they need their points, so pose buffers are made for them once.

### What the pelvis is given

- Its list and rotation: this runner's, made symmetric.
- Its tilt: 6.5 degrees front down, the difference between his running and his standing by his markers, plus his own wobble of 2.5 degrees, twice a stride. This model at rest is a standing body, so the difference from standing is what is drawn.
- The early test of that choice: this model's line from the back points to the front points of the hip bones at rest, against his standing 14.95 degrees. It is reported, and it is not used to set anything.

### The legs under a moving pelvis

- The thigh's mean bending in the room stays what goal 9 accepted: the 39 runners' mean less 14 degrees.
- Of those 14, 6.5 are now the pelvis's measured tilt, so the hip's keys become the mean less 7.5. The tilt's wobble of 1.25 each way passes on to the thigh, as in a runner. So the thigh's angle in the room changes by up to 1.25 degrees through the stride.
- The 7.5 that remain stay a number of the builder, named so in the file.
- TD-003 does not shrink in substance. Its 14 is split: 6.5 measured, but on another person, and 7.5 still the builder's. The floor's misfit it records is unchanged.
- The builder's guess, untested: the 7.5 is how the data set counts its zero. The paper does not say whether the standing angles were taken off.
- The tool and its test follow:
  - With 7.5, the hip no longer passes its own limit of 17 back: its least mean, 6.53 back, less 7.5, is 14.0 back. So the hip's `beyond` line goes away. `tools/running/keys.mjs`, which today insists the hip passes it, is changed.
  - So are the file's words that the pelvis "stands upright", and the test that holds the count at 14.
- The floor and the floats are measured again at every per cent and reported beside goal 9's figures.
- Not proposed:
  - Tilting the pelvis by the full 14 would put a number of the builder on a measured part.
  - Dropping the count would bring back heights that goal 9 measured as wrong.

### The hip's sideways and turning angles: a question

- With the pelvis dropping 3.7 degrees each way and turning 5.8, a leg held as today would swing its foot sideways and turn it.
- The 39 runners' files on this machine hold the hip's sideways and turning columns, `hipAngX` and `hipAngY`, beside the bending that is used today. No download.
- Taking them is a new use of that data set, so it is question 6.
- If yes:
  - Which column is which way, and its sign, is read from the data set's paper.
  - The left side's sign is checked against the right's, runner by runner, before the two are averaged, because a lab-signed left side would average toward zero.
  - The runners and legs that count stay the ones counted today. A gap in a new column does not drop a leg from the bending's mean.
- If no: the feet move with the pelvis, and the measures say by how much.

### One runner's pelvis over 39 runners' hips

- The check: the stance foot lands under the body, the feet never cross into each other, and no leg passes through the other.
- If it fails and no fair reading of the same data mends it, the remedy is this runner's own hip, knee and ankle angles. That is a move of the legs to this runner, which the human's yes did not cover.
- The builder does not ask for it now; it would be asked then, with pictures.

### Nothing passes through

A turn of the whole body moves nothing against anything else. What is new is the hip's sideways and turning angles. The watcher test (W3) is widened from the arm against the trunk to the leg against the other leg, every per cent of the stride.

TD-005, walking's landing foot, waits for walking's pelvis, which stays still in this goal.

## 2. The trunk against the pelvis

The study's lumbar joint carries the whole torso as one piece. This model's trunk joint shares each angle out over 17 pins, from the disc under the fifth lumbar vertebra to the one under the first thoracic. The shares were set by eye in goal 10, and they stay the builder's:
- Bending forward and back: 59 per cent in the five lumbar pins.
- Side bend: 45 per cent there.
- Turning: 90 per cent in the twelve pins from under the twelfth thoracic to under the first.

Where each part gets its turn:
- For each axis the shares add up to one, so C7 and the head turn by the whole angle.
- The shoulder girdle and the arms hang at the level of the collarbone's inner end, between the 15th and 16th pins. They take about 85 per cent of the turn, 91 of the side bend and 94 of the bend.
- So the drawn shoulders turn against the hips by about 85 per cent of the study's lumbar turn.
- The arms' angles of goal 11, counted against the study's whole torso, ride on a frame turned that much. This is named in the notes.

How the lumbar columns become the trunk joint's three tracks:
- Extension becomes bending forward, with the sign changed.
- Bending becomes side bend: the study's is positive to the right, this model's to the left.
- Rotation becomes turning: both are positive to the left.

The checks:
- An early test turns each axis alone and checks its direction against the runner: the right shoulder forward against the pelvis at 26.
- This model turns its axes in its own order. The difference from the study's order is measured on the model and stated.

## 3. The lean

Today the trunk is bent 3.1 degrees, so that this model's line from the sacrum to C7 leans 4.9. That is Carson's figure for runners asked to run as upright as they could; their habitual lean was not measured.

The builder recommends this runner's own lean, drawn as his changes from standing, with no number set to meet a line:
- The pelvis: 6.5 degrees front down, as in section 1.
- The trunk against the pelvis:
  - By his markers, his thorax (C7 to the top of the breastbone) against his pelvis is 0.52 degrees more forward than when standing at 3 m/s, and 1.01 at 4 m/s.
  - So the trunk's mean bend is 0.8 forward. His lumbar extension curve moves about that mean.
  - The study's own mean, 1.9 back, is counted from the study model's neutral, not from his standing, and is not used. It is set aside, not adjusted.
- The line from the sacrum to C7 then comes out at about 10.1 degrees on this model, by the builder's arithmetic: 3.12 at rest, plus 6.5, plus 0.570 times 0.8. His own line leans 10.9.
- The two lines are not quite the same line:
  - His lower point is the middle of his two back hip markers.
  - Carson's is a sacral marker.
  - This model's is the back point of the sacrum.
  - So W7 reports the drawn line beside his and Carson's; it is not a target.
- The check: the drawn thorax, from C7 to the top of the breastbone, turns about 7.3 degrees more forward than at rest. His turned 6.8 and 7.7.

The other way: keep Carson's 4.9. On a pelvis tilted 6.5 forward, that needs the trunk bent back by about 8 degrees, where his thorax moved forward against his pelvis by about 1.

## 4. The head in running

Today the head goes with the trunk, because the neck is held at rest (TD-010). With the pelvis and trunk turning about 13 degrees each way against the room, bending to the side and leaning, an unheld head swings with them.

The builder recommends that the neck holds the head level and looking ahead:
- A tool writes the neck's three tracks into the file. At each key, it solves for the neck's angles that bring the head's direction back to its direction at rest in the room. It uses the app's own pelvis function and spine table, by small corrections repeated until the head is within 0.1 degree.
- The keys stand where the trunk's and the pelvis's do.
- It is the builder's rule, not a measure: the data set has no neck column. Every neck key says so in its source.
- It meets the watcher's sample "head level" and W5 as worded: against the room, with no subtraction of the trunk's bend. TD-010 would close.
- Pontzer's head turn, 6.1 ± 1.6 degrees, stays under "Not shown". The text gives no timing, so drawing it would need the builder's timing.

The other way: the neck turns the head by Pontzer's 6.1 degrees, with a timing set by the builder.

## 5. Smoothness, the first slice

Measured on 2026-12-18 in the page at 380 by 719: the pose, the drawing, and a read that waits for the graphics card ([evidence](evidence.md)):
- Running as released: 63 ms a frame.
- Running with the trunk moving: 101 ms.
- Walking as released: 48 ms. Walking with its turn and rock: 93 ms.
- A moving trunk costs about 60 per cent more in both.

These frame times are not poses a second on screen. Walking measured 15.4 on screen in goal 10, where this method gives 20.7 today. Other work runs in each frame, such as the panel drawn again each time. So the gate below is set against running as released, and the final word is the owner session's count on screen.

Why it is slow: every part the spine carries is bent again on the main processor at every pose, then sent again to the graphics card: 1.13 million points more.

### The speed work proposed, before anything is drawn: the spine's bend made on the graphics card

- How the bend is made today: it is a table of 151 placements, worked out once a pose from the pins. Each point takes a blend of two neighbouring placements, by its level on the spine.
- What moves to the graphics card:
  - The same table and blend run there, as each point is drawn: the table as a small texture of floats, each point's level as one more number per point, made once.
  - The points and their normals are both carried.
  - The main processor bends only what the limbs turn, as in running today, and sends 151 placements instead of the points.
- It is meant to change no picture: the same arithmetic, in single precision. The test compares every point and every normal of every part, at 12 places of each stride, with today's way: points within 0.05 mm, normals within 0.1 degree.

What reads the points on the main processor and must follow:
- Picking by click: the parts under the pointer are bent the old way when a click comes, and the click is tested on those.
- Hover, which picks at every frame while the pointer is over the body: during play it tests a ray turned back by each part's own placement at its middle level. That is exact for parts with one level and approximate for soft parts that span pins. The error is measured and reported.
- The navigation's distances to the surface: likewise.
- Move mode's length marks, which read the muscles' points to say longer or shorter: they bend the old way the parts they mark.
- The parts' bounds, for what is drawn and for framing.
- The watcher tests, which keep today's way as the reference.

The gate:
- In the page, at 380 by 719, running and walking with trial trunk tracks take no longer a frame than running as released takes today, 63 ms.
- Then the owner session's count on screen, at least 12 poses a second.

The estimate, not measured: a moving trunk would then cost about what a held one costs today.

A second, small item: the panel is drawn again at every frame of the play. Drawing it a few times a second, if measured to help, would be added to the slice.

If the work fails its gate, or picking or hover cannot be kept, the builder stops and reports with the measures.

The fallback is the owner's example: the upper body above the lumbar pins moved as one piece. That changes the picture. The thoracic spine would no longer share the turn, and 90 per cent of the turn sits there today. It would be shown in pictures before it is chosen.

## 6. Walking

With the spine's bend on the graphics card, walking's trunk turn and rock cost what they cost in running. The builder recommends both in this goal, if walking's gate holds:
- The turn: 6.0 degrees from one side to the other against the pelvis, 3 each way (Prins). It reverses at 97 and 42 per cent, Ceccato's timing as goal 10 placed it.
- The rock: 3 degrees from front to back, twice a stride (Ceccato), the trunk upright on average, as walking's W7 has it.
- The head:
  - The neck holds the head's turn against the trunk's turn, by the same rule.
  - The head's rock is left to the trunk's: walking's file cites De Blasiis, that a walking person's head moves through about 4 degrees seen from the side.
  - The neck's keys are the builder's. This is question 3's second part.
- Walking's pelvis stays still. Its drop, turn and tilt are not in this goal's yes. TD-005 waits for that later goal.
- Two lines leave "Not shown". Measured today: 93 ms a frame with the turn and the rock, against 48 ms as released.

## 7. The yardstick

Goal 10's W1 to W11 again, at 380 by 719 and the earlier sizes, plus or instead:

- W12, the pelvis:
  - It drops on the swinging leg's side by 3.7 degrees at most, at 17 and 67.
  - It turns 5.8 degrees each way, the right side furthest forward at 60.
  - Measured on the drawn hip bones in the tests, within 0.5 degrees and 2 per cent of the stride.
- W13, shoulders against hips:
  - The trunk joint turns 9.2 degrees each way against the pelvis, the right shoulder forward at 26, as the study's lumbar turn.
  - The drawn acromions turn against the hip bones by about 85 per cent of it, about 7.8, seen from above. The figure is reported beside his markers' own line across the shoulders: 5.4 to 6.3 each way against his pelvis.
  - Why his markers turn less than the study's torso was not found.
  - Against the room, the trunk turns about 13 each way by the study's angles, peaking at 40 and 90. His markers turn 10 to 11.6 each way.
  - Seen from the front at 380 wide, the turn is visible (W11).
- W7, the lean: the drawn line from the sacrum to C7 reported beside his 10.9 and Carson's 4.9. The thorax check of section 3.
- W5, the head in running: level and ahead within 2 degrees in all three ways, against the room.
- W3, nothing passes through: as before, and now leg against leg, every per cent.
- The floor: no foot under the floor, and the standing foot on it, every per cent. Reported beside goal 9's figures.
- W8: the gate of section 5, then at least 12 poses a second on screen, running and walking.
- W10: a fresh reader, given no other words, looks at pictures from the side, the front and above, and at the play. Their words go into the evidence before the handover.

## The work, after approval

1. Speed:
   - the spine's bend on the graphics card, with its readers;
   - the pelvis's function and track kind, with the readers that must see the room.
   - Nothing new is drawn; running and walking look as released, by the point and normal test and by pictures.
   - Then the gate.
2. The pelvis:
   - a small file of this runner's means in the repository, the study named, written by a tool from the copy outside it;
   - the pelvis tracks;
   - the hip's count at 7.5, with the tool and its test;
   - the hip's sideways and turning tracks if question 6 is yes;
   - the leg-against-leg check, the floor measured again, and the early test of the mixed legs. If that fails, the builder stops and asks.
3. The trunk and the head: the lumbar tracks, the lean, the neck's tool; the direction tests; W5, W7, W13.
4. Walking's turn and rock, its head, its gate.
5. Notes, "Not shown", README and the help text; TD-003, TD-010, TD-012 and TD-013 updated; the fresh reader; full checks; the handover.

Each slice is committed and pushed on this branch, and the draft pull request is updated.

## Assumptions and early tests

- This model at rest stands as this runner stood. Test: the hip bones' line at rest against his 14.95, in slice 2. It is reported, not used.
- The 39 runners' sideways and turning columns mean what their names suggest. Test: their paper, and the left-against-right sign check.
- The graphics-card bend keeps every picture. Test: points and normals at 12 places.
- Hover's approximate turn-back is close enough. Test: the measured error on soft parts.
- One runner's pelvis fits 39 runners' hips. Test: slice 2's foot and leg check.

## Questions for the owner session

1. The lean: this runner's own changes from standing (recommended; the line comes out about 10.1), or Carson's 4.9.
2. The head in running: held level and looking ahead by the neck, by the builder's rule (recommended), or turned by Pontzer's 6.1 degrees with the builder's timing.
3. Walking in this goal, if its gate holds:
   - its trunk's turn and rock (recommended);
   - its head's turn held by the neck while it rocks with the trunk (recommended).
4. The hip's count split into this runner's measured 6.5 and a remaining 7.5 of the builder's (recommended).
5. The runner's halves made symmetric by the builder's rule, as for the arms (recommended), or his own unequal halves.
6. The 39 runners' sideways and turning columns of the hip, from the files already on this machine, for the legs under the moving pelvis (recommended), or the legs without them.
