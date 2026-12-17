# Evidence: goal 12, a living trunk in running

Measures taken for plan-1. Nothing in the app was changed for them.

## What a moving trunk costs now

Measured by the builder on 2026-12-18, in the builder's preview of `32a6e22`, with trial tracks added in the page's memory by [trial/speed12.js](trial/speed12.js): `time` for the poses, `frame` for whole frames (`frame` was written into the file after the measures, as the same lines run in the page). The trial's angles are round numbers near this runner's ranges: a turn of 10 degrees each way, a side bend of 7, a bend forward and back of 1 to 7. They load the clock; they are not the plan's angles.

Time to work out a pose (`setStride`), median of 40 places, page 1024 by 768:
- Running as released (the lean held, the arms swinging): 39.7 ms. 1,299 parts are bent, 640,498 points.
- Running with the trunk turning only: 64.4 ms.
- Running with the trunk turning, bending sideways and forward and back: 64.7 ms. 2,890 parts, 1,767,296 points.
- The same with the neck turned against it: 64.5 ms.
- Walking as released: 31.0 ms. With the trunk turning and rocking: 59.6 ms. With the neck against it as well: 69.0 ms.

So the cost is in moving the trunk at all, not in how many ways it moves: every part that the spine carries is bent again at every pose. That is 1,591 parts and 1.13 million points more than running as released.

A whole frame, page at 380 by 719, device pixel ratio 2. Each frame is the pose, the drawing, and a read of one pixel that waits until the graphics card has finished. Medians of 24 frames:
- Running as released: pose 43.5 ms, drawing with the upload 19.8 ms, frame 63.0 ms. If nothing else ran, about 15.9 poses a second.
- Running with the trunk moving: 69.1, 33.0, 101.4 ms; about 9.9 poses a second.
- Walking as released: 29.3, 19.1, 48.4 ms; about 20.7.
- Walking with the trunk turning and rocking: 60.5, 32.7, 93.1 ms; about 10.7.

The extra drawing time is the upload of the extra points to the graphics card.

Limits of these numbers:
- This session's window was not on screen, so the pane drew about one or two frames a second on its own. No poses-a-second figure drawn on screen was taken. The figures above are frame times in the page, turned into an estimate. W8 on screen is Pending.
- Frame times are not poses a second on screen. In goal 10 the owner session counted walking at 15.4 on screen at `f1bfa47`; this method gives 20.7 for walking today, which changed little since. In goal 11 the owner expected about 14 for running at `b7cdccc`. So the frame figures are a comparison between cases, not a count on screen.

## The runner's angles, read again against the markers

Scripts in the builder's scratchpad, outside the repository, run with `python -I` on the copy outside the repository. They read `Run_30002.mot`, `Run_40002.mot` (the study's joint angles), the ground force files, `Run_300 02.trc`, `Run_400 02.trc` and `Static_FJC.trc` (markers).

The order of the pelvis's three turns:
- The model's file names the axes: tilt about the sideways axis, list about the forward axis, rotation about the upright, in that order. Whether each turn is made about the turned axes or about the room's was not read from the file.
- So the builder put the model's four pelvis markers through both readings, at every fifth frame, and compared them with the markers as measured.
- 3 m/s: the turns about turned axes put the line across the pelvis 2.95 degrees from the measured line on average, and the line from back to front 1.64. The turns about the room's axes give 3.24 and 1.92.
- 4 m/s: 2.09 and 2.28, against 2.43 and 2.52.
- The two readings differ by 0.34 degrees or less, because the angles are small. The plan takes the turns about turned axes: the builder's reading, not the file's word.

The lumbar joint's three angles:
- The model's torso markers were put through the pelvis and then the lumbar joint.
- With the lumbar angles, the line between the two acromion markers lies 2.12 to 2.29 degrees from the measured line, and the line from C7 to the top of the breastbone 5.79 to 5.85.
- With the lumbar angles left out, those figures are 6.55 to 7.48, and 9.87 to 10.26.
- So the lumbar angles bring the line across the shoulders about three times closer to the markers, and the line from C7 to the breastbone about 1.7 times closer. That line still misses by almost 6 degrees, so the plan's check of the thorax uses the markers, not the study's model.
- The signs and axes of the lumbar angles are read as the plan reads them.

Running against standing, from the markers alone:
- The pelvis's line from the back points to the front points (PSIS to ASIS): 14.95 degrees, front down, when standing; 21.22 at 3 m/s and 21.68 at 4 m/s. That is 6.27 and 6.72 more.
- The line from the back point of the sacrum region (the middle of the two PSIS markers) to C7, against the upright: 1.22 back when standing. Running, it is 10.65 forward at 3 m/s and 11.09 at 4 m/s.
- The line from C7 to the top of the breastbone (CLAV) is tilted 6.79 and 7.73 more than when standing. Against the pelvis's own line that is only 0.52 and 1.01 more. The thorax as a piece turns with the pelvis, and the lower back bends forward, carrying C7 ahead.
- The line across the shoulders turns through 19.85 degrees at 3 m/s and 23.24 at 4 m/s, against the room. The line across the pelvis turns through 11.50 and 12.82. The shoulders' line turns against the pelvis's through 10.73 and 12.64.

## The 39 runners' files hold the sideways and turning angles of the hip

From the first line of one of the 39 runners' files in the repository's ignored folder, read by a script kept elsewhere: each file has `hipAngX`, `hipAngY` and `hipAngZ` for each side at 2.5, 3.5 and 4.5 m/s. Today only `hipAngZ`, the bending, is used. The data set has no column for the pelvis itself.

## Slice 1: the spine's bend on the graphics card

Measured by the builder on 2026-12-18 on the slice's own code, uncommitted on top of `d7fad53` and committed as it was measured. The graphics card now bends every part that the spine carries as it draws it ([column-card.ts](/src/viewer/column-card.ts)); the main processor bends the limbs alone. The app's call `setColumnOnCard(false)` gives the old way back in the same page, so each check below draws or reads the same pose both ways.

Points and directions, by test ([column-card.test.ts](/tests/column-card.test.ts)):
- The card's arithmetic, copied in single precision, against `alongColumn`, at every stop of the spine, between them and beyond both ends, with the trunk and the neck bent every way: points differ by at most 0.0002 mm, directions by at most 0.00002 degrees. The bounds of the test: 0.05 mm and 0.1 degree.
- The mover with the card against the mover without it, on the real skeleton and muscles, at 12 places of running and of walking with trial trunk and neck tracks: the card's points, put through the column, are the old points exactly; directions differ by at most 0.000002 degrees.

Pictures, in the builder's preview, page at the pane's own size (464 by 693 pixels drawn), running with the trial trunk and neck tracks, the same pose drawn with the card and without it at 12 places of the stride:
- Pixels that differ at all: 1,012 to 5,147 of 321,552, of about 74,000 lit by the body. Pixels that differ by more than 8 of 255 in a channel: 0 to 19. The largest difference: 7 to 22 of 255.
- For scale, at 41.7 per cent: the same pose drawn twice the same way differs in 901 pixels (card) and 1,063 (main processor), by up to 11; the card against the main processor in 4,081, by up to 12; a step of a tenth of a per cent of the stride in 27,691, by up to 88. So the two ways differ by about what drawing the same pose twice does, and far less than the smallest step of the play.
- Two pictures of that pose, card and main processor, at 380 by 719, were saved in the owner session's notes folder; by eye they are the same.

Picking, hover and the Move mode's marks:
- 192 points over the body at 10, 41.7 and 75 per cent: the same part under every point both ways, at the same distance to 0.01 mm. A click and the hover use the same pick. One pick took 10.5 to 11.2 ms with the card, 10.2 to 10.9 without.
- The trunk turned 25 and bent 30 degrees by hand: the same 27 marked parts, the same state, and the same change of length in each of 400 parts that the spine carries, both ways.

The gate, page at 380 by 719, device pixel ratio 2, `frame` of [trial/speed12.js](trial/speed12.js), medians of 24 frames, same page and build, card against main processor:
- Running as released: pose 35.6 ms, drawing 19.9, frame 55.5; without the card 61.4.
- Running with the trial trunk moving and the neck against it: 35.6, 20.1, frame 55.8; without the card 97.8.
- Walking as released: frame 48.1; without the card 48.0.
- Walking with the trial trunk turning and rocking and the neck against it: 28.6, 20.1, frame 48.5; without the card 90.1.
- The gate was 63 ms, running as released before this goal. Running and walking with a moving trunk now take 55.8 and 48.5: Passed in the page. A moving trunk costs nothing more a frame. The owner's count on screen, the final word on W8, is Pending.

Checks of the slice: typecheck, every test in two shards (488 tests), the build and the smoke check passed on 2026-12-18.

The fresh reader of slice 1, 2026-12-18, one reader on the uncommitted code: no defect that draws a wrong picture, misses a pick or leaves out a visible part. Two small findings. A misplaced comment in `src/app.ts`, mended in slice 2. And picking costs something of its own while a moving trunk plays: after each pose the drawn points of a part are worked out again when a ray's sphere test lets it through, which the measure above, taken in a still pose, does not show. A third finding, about a process on a bent trunk, cannot happen: the joints cannot be turned while a process is chosen.

## Slice 2: the pelvis, and where it stopped

Measured by the builder on 2026-12-18, on top of `a53c8b7`.

This runner's means, in the repository: [trunk-measures.json](/tools/running/trunk-measures.json), written by [trunk.mjs](/tools/running/trunk.mjs) from the study's archive outside it, the study named in the file. 11 strides of the right foot and 12 of the left at 3 m/s and 4 m/s together. The tool gives again the figures of plan-1 to the hundredth.

What the builder's rule of symmetric halves takes away, as the owner session asked, the mean of 3 and 4 m/s, before and after:
- The pelvis's turn: from 5.78 to the right at 10 per cent and 5.83 to the left at 60, range 11.61; after, 5.80 each way at 10 and 60, range 11.61. The rule takes away a mean of 0.50 to one side.
- The lumbar turn: from 12.04 at 26 to 6.95 the other way at 90, range 18.99; after, 9.19 each way at 26 and 76, range 18.38. It takes away a mean of 2.26 to one side.
- The pelvis's drop: from 3.08 at 10 to 4.68 at 68, range 7.76; after, 3.74 each way at 17 and 67, range 7.48.
- The tilt's wobble: from its least at 87 to its most at 50, range 3.71; after, range 2.51, 1.25 each way, its least at 37 and 87, its most at 0 and 50. Its mean, 13.51, does not change.
- The owner session's own cruder cut gave 5.8, about 9.7, about 4.0 and 1.85 each way.

Drawn in the app, at the slice's code:
- The pelvis turns the whole body about the middle of the hips (`src/model/pelvis.ts`); the feet, the near plane and the framing of a chosen part read the body as the turn puts it.
- The hip's keys are the 39 runners' mean less 7.5. The thigh in the room is where it was, but for the tilt's wobble. The hip's least is 14.0 degrees behind upright, so it no longer passes its slider's 17, and its "beyond" line is gone.
- The toes' bend now takes the pelvis's tilt off the foot's tilt. They bend up by 49.5 degrees at most, within their 50.

The check that one runner's pelvis fits 39 runners' hips. Feet in the room at every whole per cent of running ([trial/pelvis12.js](trial/pelvis12.js)), the stride with all three of the pelvis's angles against the stride as released ([trial/running-before-12.json](trial/running-before-12.json)):
- The feet never cross. The least gap across between them, where they overlap front to back, is 127 mm; as released, 126.
- The standing foot does not stay under the body. The right heel lands 117 mm right of the middle, where it landed at 76. Through the time on the ground it moves sideways over 63 mm, from 133 to 70 mm right of the middle; as released, over 7 mm. Against the stride as released, its heading changes by 6.3 degrees one way to 4.8 the other while it stands. So the foot slides sideways and pivots on the floor.
- The cause: the pelvis drops and turns, and the leg hangs from it as it hung from an upright pelvis, because the hip's sideways and turning angles are not drawn.
- With the tilt alone, list and rotation held at 0: the heel moves sideways over 9 mm in stance and lands 78 mm right of the middle; its heading stays within 1.0 degree of the stride as released; the least gap is 125 mm.
- Three pictures of 10 per cent from the front, at 380 by 719, all three angles, the tilt alone and as released, were saved in the owner session's notes folder.

The hip's sideways and turning angles of the 39 runners (question 6). The paper's page refused the builder's reader: HTTP 403, Forbidden. A second route, the same paper through Europe PMC's service, was refused by the builder's permission check: "Permission for this action was denied by the Claude Code auto mode classifier. Reason: [Unauthorized Access]." By the human's rule of 2026-12-08 no other route was tried. The builder stopped and asked.

The owner session's choice, 2026-12-18 ([approval](approval.md)): read the columns from the data, let the floor decide the signs, and hold a gate. The standing foot slides no more than 20 mm and pivots no more than 4 degrees, the feet never cross, and no leg passes through the other. Else take the tilt alone.
- The reading, with the left leg against the right of all 39 runners: [sources](sources.md), "The 39 runners' hip columns X and Y". X has the sideways angle's shape and Y the turn's. Each runner's left curve correlates positively with his right one, so the left is signed like the right, as the body counts it.
- The means are in `tools/running/measures.json`, as `hipSideways` and `hipTurn`, over the same 39 runners and both legs as the bending. They are not drawn.
- The four choices of sign, each drawn under the pelvis's three angles ([trial/pelvis12.js](trial/pelvis12.js), `signs`): the slide in stance was 86 to 225 mm and the pivot 6.4 to 24.8 degrees. The least was the reading by shape, 86 mm and 6.4 degrees. Each slid further than with neither angle, 63 mm. The figures for each are in the sources. No choice met the gate.
- So the owner's option 2 was taken without asking again. Running plays the pelvis's tilt alone (`tools/running/keys.mjs`). The drop and the turn are under "Not shown", and the hip's columns are in the [debt register](../../../../techdebt.md), TD-015.

Measured on the file as it now is, the tilt alone, at every whole per cent, 2026-12-18:
- The feet: the right heel slides across over 9 mm in stance and lands 78 mm right of the middle; as released, 7 mm and 76. Its heading stays within 0.8 degrees of the stride as released. The least gap between the feet is 125 mm; as released, 126. The feet never cross.
- W3, leg against leg (`tests/watcher.test.ts`): at every per cent of walking and running, no point of a leg's bones or muscles lies inside the other leg's, as at rest. The count was shown to catch crossed thighs: with both hips drawn in by 10 degrees it found 361 points of bone and 899 of muscle, in a test copy then removed.
- The floor against goal 9's figures, the stride as released in brackets, measured the same way: the body lands 15.4 mm lower than it left, where the force says 14.3 (16.4); through stance the drawn height strays from the force's by up to 39.0 mm, at the landing (35.3); in a stride it rises and falls 23.2 mm, where the force says 79.7 (29.5); in the middle of stance, 12 to 18 per cent, the heel is 16.5 to 17.9 mm off the floor (17.1 to 18.3). The tilt makes the rise and fall smaller and the misfit in stance a little larger.
- The floats: just after the right foot leaves, from 37 to 42 per cent, it stays 0 to 3.9 mm above the floor, touching it at 41 per cent; as released, 1.1 to 3.2 mm from 37 to 41. The running file's words say so.
- The hip bones' line at rest, the plan's early test: this model's line from the back spine to the front spine of each hip bone points 5.2 degrees front down on the right and 5.6 on the left, where this runner's markers stood at 14.95. The builder's rule for the spines: the hip bone's most forward and most backward points above the hips' middle. It is reported and not used.

Checks at the stop, 2026-12-18: typecheck, every test in two shards (489 tests) and the build passed.

## Slice 3: the trunk against the pelvis, and the head

Drawn in the app, at the slice's code, 2026-12-18:
- The trunk joint plays this runner's lumbar joint (`tools/running/keys.mjs`, `trunkTracksOf`):
  - the bend forward: his thorax's change against his pelvis from standing, 0.77 degrees, plus the study's extension about its mean, the sign changed;
  - the side bend: the study's bending, the sign changed;
  - the turn: the study's rotation.
  - Each curve lies within 0.12 to 0.23 degrees of its symmetric mean. The keys are rounded half away from nought, so that each half mirrors the other exactly.
- The carson track, the trunk bent by 3.1 throughout, is gone. Carson's 4.9 stands beside the drawn lean under "Not shown".
- The neck holds the head (`neckTracksOf`). At each of 36 places where a key of the pelvis or the trunk stands, the neck's three angles are solved to bring the head back to its rest in the room, within 0.01 degrees. The solve uses the app's own `columnTable`, `inOrder` and `pelvisTurn`, loaded from the TypeScript sources by Node 24. The neck's keys run from 9.3 to 5.7 degrees back, 7.6 each way to the side and 9.1 each way in turn.
- This model turns each pin's axes in its own order: the turn, then the bend, then the side bend. The study turns the extension, then the bending, then the rotation. On the whole angles of running's trunk, the two orders differ by 0.40 degrees at most, at 16 per cent (the builder's script, outside the repository).

Measured in the page on the drawn meshes, every whole per cent, in the room ([trial/trunk12.js](trial/trunk12.js)):
- W7, the lean: the line from the sacrum's back point to C7's leans 3.1 degrees at rest, as goal 10 measured (3.12). In running it averages 10.1, from 9.0 to 11.5, against his markers' 10.9 and Carson's 4.9. The plan's arithmetic gave 10.1.
- The thorax, C7 to the top of the breastbone, turns 7.0 degrees more forward than at rest on average, from 5.4 to 9.1. His turned 6.8 and 7.7 more than standing. Passed.
- W13, seen from above: the line across the collarbones' outer ends turns 7.5 degrees each way, the right end furthest forward from 26 to 42 per cent (7.4 to 7.5), the left from 76 to 92. That is 81 per cent of the trunk's 9.2. The plan reckoned 85 per cent, about 7.8. His markers' line turned 5.4 to 6.3 each way against his pelvis. The hip bones do not turn, so against the room it is the same 7.5. His trunk turned 13.4 each way against the room, by the study's angles with his pelvis's turn.
- The trunk's line, the sacrum's back point to C7's, sways 4.0 degrees each way: to the right at 17 and to the left at 67. His trunk against the room, his pelvis's drop added to the lumbar bending, swayed 3.6 degrees each way, at 12 and 62. The two are not the same line.
- W5, the head: within 0.1 degrees of rest in turn, bend and tilt, at every per cent, in the room. Passed.

In the tests:
- `tests/running-keys.test.ts`: the trunk's keys against the means, their signs and mirrors. The neck holds the head within 0.25 degrees at each key and within 0.5 between them, by the app's own column and pelvis. Without the neck the head would turn by more than 9 degrees.
- `tests/watcher.test.ts`: each of the trunk's axes turned alone moves the drawn bones the runner's way. The right collarbone goes forward with the turn to the left, C7 to the right with the side bend to the right, and C7 forward with the bend. W5 for a file with a neck's tracks is now counted in the room with the pelvis's turn, with no subtraction. Walking keeps goal 10's subtraction until slice 4.
- `tests/stride.test.ts`: the turn is furthest at 26 and 76, the side bend at 16 and 66, the bend's mean 0.77 within 0.1, and the halves mirror.

The speed with the final tracks: not measured. The page was hidden and the session not open in a window, so no time was taken (the handbook's rule). Slice 1's load of a moving trunk and neck, 55.8 ms a frame, is the nearest figure. Pending: the owner's count on screen.

Pictures: running at 26 per cent from the front, at 380 by 719, saved in the owner session's notes folder; the wide size was looked at.

Checks, 2026-12-18: typecheck, every test in two shards (493 tests), the build and the smoke check passed.

## Slice 4: walking's trunk turns and rocks, and the neck holds the head's turn

Drawn in the app, at the slice's code, 2026-12-18 ([tools/walking/trunk.mjs](/tools/walking/trunk.mjs), which writes the tracks and checks them):
- The turn: the trunk against the still pelvis, 3 degrees each way, half of Prins's 6.0 from one side to the other. The right shoulder is forward at 42 per cent and the left at 97, where Ceccato's turn reverses (its 63 and 18, less its heel's contact at 21.2), as goal 10's plan-2 placed them.
- The rock: Ceccato's 3 degrees, peak to peak, on his thorax line from T3 to the breastbone. It is most forward at 46 and 97 and least at 24 and 73, about the upright rest.
  - On this model a degree of the trunk's bend turns that line by 0.945 degrees. The builder measured this on the drawn bones at 1.5, 3 and -3 degrees, and the watcher test checks it again.
  - So the file's angle is 1.5 / 0.945, which is 1.6.
- The neck's turn holds the head's heading against the trunk's turn. It is solved with the app's own column at the five places where a trunk key stands, from 3 degrees one way to 3 the other. The head rocks with the trunk, as the plan leaves it.
- The walking file's lines "The trunk is held upright" and "The trunk turns against the pelvis" leave "Not shown". The head's line now says what is drawn. The side bend stays under "Not shown": its size is in a figure only. The pelvis stays still (TD-005).

Measured in the page on the drawn meshes, every whole per cent ([trial/trunk12.js](trial/trunk12.js), walking):
- The shoulders' line, seen from above, turns 2.5 degrees each way: the right end forward most at 42 per cent, the left at 97.
- The lean, from the sacrum to C7, averages 3.1 degrees, the rest's 3.1, from 2.2 to 4.0. Walking stays upright on the mean.
- The thorax, from C7 to the breastbone, rocks 1.6 degrees each way. Seen from the front, the trunk's line sways by 0.2 degrees at most.
- W5, the head: it turns 0.3 degrees at most and tilts by nothing. It bends 1.6 degrees each way with the trunk, within W5's 2. De Blasiis's walking head moves through about 4 degrees. Passed.

In the tests:
- `tests/walking-trunk.test.ts`: the file's tracks are what the tool gives, and the head's heading stays within 0.5 degrees at every half per cent, by the app's column.
- `tests/stride.test.ts`: the turn is furthest at 42 and 97, the rock is at plus and minus 1.6 at its four moments with a mean within 0.2 of upright, the neck turns against the trunk, the sources are named, and the two lines are gone from "Not shown".
- `tests/watcher.test.ts`:
  - W5 for walking is now counted in the room with no subtraction, since walking has a neck track.
  - W3 holds at every per cent of walking with the moving trunk: nothing passes through, arm against trunk or leg against leg.
  - The thorax line's factor is checked on the meshes.

The speed: not timed. The page was hidden, the same limit as slice 3. Slice 1 measured walking with a trial trunk turning and rocking and the neck against it at 48.5 ms a frame, against 48.1 as released. Pending: the owner's count on screen, at least 12 poses a second.

Pictures: walking at 42 per cent from the front, at 380 by 719, saved in the owner session's notes folder; the wide size was looked at.

Checks, 2026-12-18:
- Passed: typecheck, all 495 tests in two shards, the build, the smoke check, and both tools' `--check`.

## Slice 5: the guide, the debt register, a fresh reader, the handover

The guide, `docs/dev/add-an-animation.md`, brought up to goal 12, 2026-12-18:
- The watcher's checks: leg against leg, the head in the room for a file with a neck track, and each trunk axis alone.
- A file can turn the pelvis: a track of `pelvis` with `tilt`, `list` or `rotation`, a turn of the whole body about the hip joints. It is set apart from the list of joints, which `tests/docs.test.ts` holds to the joints with a table.
- The trunk's factor example is now walking's thorax line, 0.945. The head is held by a neck track that the tools work out, on the owner's word; a moving trunk no longer costs a pose's time twice.
- One track passes a limit now, running's ankle. The hip's count is 7.5 and it stays inside its limit; the text keeps why it was not a pattern to copy. The "Not shown" lists of both movements are told as they now stand.

The debt register, 2026-12-18:
- TD-010, the head bending with running's lean, and TD-013, the study's trunk and pelvis columns, are Promoted into this goal and remedied. They become Resolved at the owner's acceptance.
- TD-003 is brought up to the count of 7.5 and the floor's figures of slice 2. TD-012 says what goal 12 gave and what stays: no pelvis in the Move mode, walking's pelvis still, and no drop or turn in running (TD-015).
- TD-005 waits for walking's pelvis. TD-015's links point into this folder until the close moves it.

Checks after these changes, 2026-12-18:
- Passed: typecheck, all 495 tests in two shards, the build and the smoke check.

### W10: a fresh reader's look

On 2026-12-18 a reader who knew neither the plan nor the repository looked at six sheets. Each held eight places of a stride, 0 to 87.5 per cent, from one view: walking and running, each from the side, the front and above. The sheets were drawn at 1280 by 800 by [trial/w10-12.js](trial/w10-12.js) and kept outside the repository, under names that do not say what they show. The reader was told only that a body repeats a movement. It is a model of the builder's kind, not a person. The builder looked at all six sheets too.

It named every sheet's movement and view correctly. It found nothing plainly passing through. Among what it found believable:
- "Arms and legs work in opposition in every sheet."
- "The head stays steady and faces forward in every picture."
- "The pelvis and shoulders move a little without jerking between pictures."

Goal 11's reader's first fault, a trunk "square to the front", was not raised.

Its faults, in its order, each answered:
1. Running from the side, pictures 4 and 8, "plainly wrong for a run": "both feet are on the floor at once", and "Across all eight pictures I found none with both feet in the air"; "It reads as a fast walk with running arms more than a run." Goal 11's reader said the same. Pictures 4 and 8 are at 37.5 and 87.5 per cent, inside the two floats, where the foot stays 0 to 3.9 mm above the floor (slice 2). The floats and the body's small rise and fall are under "Not shown" and in TD-003.
2. Running from the side: "the trunk is upright to slightly leaning back." Not so by the bones. Measured in the page at the same eight places (`posture` in [trial/trunk12.js](trial/trunk12.js)):
   - The line from the sacrum to C7 leans 9.0 to 11.0 degrees forward. In the stride as released, version 0.11.0's file in memory, it leaned 4.9.
   - C7 stands 82 to 100 mm ahead of the sacrum's back point, against 45 as released. The skull's middle stands 149 to 170 mm ahead, against 114.
   - Why it reads as upright is not established. Walking's side sheet drew the next fault's "sway-back" too, with no pelvis tilt.
3. Walking from the side, pictures 1, 3 and 4, and running from the side, pictures 1 and 2: "the belly bulges well forward and the chest sits slightly back of the hips, giving a slight sway-back posture." Walking's pelvis does not move, and its trunk is upright on average. The model's own shape and the marked belly muscles were not looked into further.
4. Running from above, pictures 1, 2, 5 and 6: "a short bare white bone end sticks up beside the skull", "the elbow of the arm swung back". It is the point of the elbow, seen from above. The arms are goal 11's, not changed.
5. Running from above: "the elbows flare far out to the sides". These are the one runner's arms of goal 11, as measured, not changed. "Not shown" says how they are counted.
6. The deltoid "sticks out as a flat curved flap", and on walking's front sheet "thin yellow straps cross the front of one thigh". These are the shapes of the model's muscles, from Z-Anatomy. They were not looked into in this goal.
7. "a small dark green-brown bit pokes out at the front of the hip or groin", from the side in both movements. It was not looked into. TD-014 holds a like case, a nerve at the back of the thigh.
8. Feet turned outward, walking from the front, pictures 1 and 5, and running from the front, picture 3. This is the model's stance at rest, as goal 11's reader also saw.
9. Possible, not confirmed by the reader:
   - a hand merging into the belly's edge, running from the front, pictures 1 and 7;
   - an arm across the belly, walking from the side, pictures 4 and 8.
   W3 holds at every per cent of both movements: no bone or muscle of an arm lies further inside the trunk than at rest. The skin was not measured.

### The review of the change

On 2026-12-18 two readers read slices 2 to 5, `a53c8b7..4ade40d`, read only. One read the numbers and the code, the other the words.

The first recomputed the keys from the measure files and found no wrong number and no broken mirror:
- the trunk's bend, 0.77 less the extension's change about its mean;
- the pelvis's tilt, 6.5 less the tilt's change about its mean;
- walking's 1.6 and its moments;
- the hip's least, 6.53 + 7.5 = 14.0 behind;
- the head's matrices against the mover's.

Its two findings, both answered:
- A test's name in `tests/running-keys.test.ts` still said that tracks after the tool's were the file's own. The name now says what it checks.
- The hip's `beyond` words in `tools/running/keys.mjs` still said this model's pelvis stands upright. They run only if the hip passes its limit again; they now name the tilted pelvis.

The second found lines that still told the old state. All are corrected:
- running's note on the toes, now 49.5 degrees at most;
- DATA-LICENSE.md and README.md's licences, now giving the lean to Hamner and Delp's subject 01 with Carson's reported beside it;
- the guide's account of `running.json`, now one joint past its limit, every track by the tools, and walking's tool;
- the guide's line on the hip, now the hip's least angle against the tilted pelvis, the thigh in the room about as before;
- the guide's floor check, now that running's pelvis tilts;
- `docs/dev/architecture.md`, now the tools, the pelvis's turn of the whole body, and the spine's bend on the graphics card, which slice 1 had not written there;
- walking's pelvis note, now "This app does not move walking's pelvis yet";
- the About text: walking's two trunk studies named, and running's credits' lead-in now naming the pelvis and the trunk.

Its last finding, that the briefing called his shoulders' turn 13 each way where 13.4 is his trunk's by the study, is corrected in the handover's briefing.

## The owner's acceptance

The owner session accepted goal 12 at `53c5329` for version 0.12.0 on 2026-12-18 ([approval](approval.md)). Its own checks, reported by it, on a clean copy of that commit:
- typecheck, the 495 tests in 23 files, the build and the smoke check: Passed;
- W8 on screen at 380 by 719, with the session shown in a window: running 19.5 poses a second, walking 23.0, against the bar of 12. Passed, 2026-12-18, the owner session's count;
- pictures of walking from the side, running from the front and from above: nothing through, the head level, no error in the console.

The accepted exceptions: the pelvis's drop and turn in running are not drawn (TD-015), the hip's other columns read from the data and not the paper; the trunk turns 9.2 degrees each way against the room, where the runner's turned about 13; the fresh reader read the lean as upright (TD-016, an open question); no moment with both feet off the ground (TD-003); the hip's count of 7.5 is the builder's number.

Version 0.12.0 is set in `package.json` and `package-lock.json` at the closeout, on the owner's "for 0.12.0"; the accepted tree is otherwise unchanged by it.
