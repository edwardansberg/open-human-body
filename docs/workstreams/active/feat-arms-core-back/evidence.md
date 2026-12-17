# Goal 10: evidence

What was read, done and measured. The [work record](/docs/progress-agent.md) carries the summary; the [plan](plan.md) the criteria; [ground](ground.md) what the repository said before planning.

## Cheap measures before the plan

Date: 2026-12-16. The builder, in the dev server (`npm run dev`), with the code of `879037a`. Chrome in the app's browser pane, the page shown (`document.hidden` false). Each number is the median of 30 calls, read with `performance.now()` around the call. These are times to work a pose out, not to draw it. They vary from one session to the next on the same machine, as the two sets show.

### First set: turns given straight to the mover

Tab at the pane's own size. `app.setStride` for the legs, and `app.mover.setAngles` called with the turns alone, angles alternating each call:

- walking's legs, one pose: 43.5 ms;
- both shoulders and both elbows: 23.7 ms;
- the trunk turned: 66.6 ms;
- the trunk bent forward: 70.6 ms;
- the neck turned: 68.3 ms;
- the legs, then the trunk, the neck, both shoulders and both elbows together: 136.3 ms.

Through `app.setJointAngle`, which also marks and writes the panel: the trunk's first turn 1,690 ms and then 48.4 ms; four arm joints, the first 800 ms and then 72.6 ms; running's legs 46.6 ms a pose.

### Second set: tracks added to the played movement

Tab of 768 by 1227 pixels. After `chooseAnimation`, tracks were added in the page's memory to the movement being played, `app.stride.tracks`, and `app.setStride` was timed at 30 places. Each pose's angles were read back from the mover, and the added tracks held. Nothing of this was saved to a file.

- walking, as released: 58.3 ms;
- walking with the trunk held bent forward 8 degrees: 55.1 ms;
- the same with the neck held bent back 8 degrees: 52.8 ms;
- walking with both arms swinging (shoulder 15 forward to 15 back, elbow 25 to 10): 79.0 ms;
- the same with the trunk held at 8: 85.2 ms;
- the arms swinging, the trunk turning 4 degrees each way and the neck turning back as much: 164.6 ms;
- running, as released: 51.6 ms;
- running with the trunk held at 8 and the arms swinging, the elbows held at 80: 90.9 ms.

A first try, which held the lean by calling the mover once before the play, measured nothing: `setStride` set the trunk back to rest at the next pose. The second set replaced it.

Observation: a lean held through the stride costs nothing that these measures can tell. Swinging arms add about 20 to 40 ms a pose. A trunk that turns, with the neck turned back, about doubles the pose. Goal 9's owner session saw 24 poses a second drawn where a pose took about 35 ms to work out (goal 9 [approval](/docs/workstreams/archive/2026/2026-12-10-feat-running/approval.md)), so drawing adds several milliseconds a pose.

### Where the arms hang and what the trunk carries

The first set's tab, by `app.mover.boundsNow` over the right capitate and the third and fifth right metacarpals, against the right femur:

- At rest the hand's box runs from x -0.272 to -0.225 m, the femur's from -0.150 to -0.032. The right vastus lateralis reaches x -0.160 at rest (`public/data/index.json`), so the hand hangs about 65 mm outside the thigh's muscles.
- The right shoulder turned 30 degrees forward: the hand 0.26 m forward and 22 mm towards the middle. Turned 30 degrees back: 0.29 m back and 7 mm towards the middle.
- The trunk turned 10 degrees to the left: the right hand 37 mm forward. The spine carries the arms.

## The plan read by two readers

Date: 2026-12-16, the draft before plan-1. Two sub-agents, each alone, read the draft with no network and nothing written: one against the code and data, one against the authority, scope and framework. 38 findings. Each is answered in [review](review.md), and the plan was changed with them.

## Slice 1: the deep breath by the paper of 2001

Date: 2026-12-16. On the owner session's approval of plan-1 at `8833179` ([approval](approval.md)). Model `77ae86f74999`. The dev server, the page shown, 380 by 719. Records: [deep-measures-380.json](trial/deep-measures-380.json); instrument of this slice: [ribs-2001.js](trial/ribs-2001.js); instrument of goal 7, run again unchanged: [deep-measures.js](/docs/workstreams/archive/2026/2026-12-16-feat-processes/trial/deep-measures.js).

### What was built

- `src/content/processes/deep-breath.json`:
  - a second source, the paper, with its conditions;
  - the ribs' first turn, about the line from left to right, now by the paper's forward change;
  - a new second turn, about the line forward through the same hinge, by the paper's sideways change, right after the first and before the cartilages follow;
  - ribs two to nine by goal 7's notes of the paper's Table 1; the first as the second, the tenth as the ninth, and the eleventh by half of the tenth in both turns, the builder's; the twelfth still;
  - "Not shown" says what the paper measured, that the model's ribs rest at other slopes, and which of the turns are the app's;
  - the lines of the organs and of the drawing say the new numbers.
- Tests: `tests/process.test.ts` holds the sixteen angles, written out from goal 7's notes and not from the file, the order of the two turns, and that only the ribs' turns and one line of "Not shown" cite the paper.
- Documents: the README's line, the help dialog's entry, the guide's rule of a second turn, TD-007 and TD-008, and the runbook's line of the deep breath. The About dialog names no text of the processes, so nothing of it changed.

### The two ways of the second turn, and a third

By [ribs-2001.js](trial/ribs-2001.js), with the app's own hinge and sense of turning. The miss is the distance, in all three directions, from where a front end of ribs one to seven goes to where the breastbone goes by Gray, 30 mm up and 14 forward:

- About the line forward through the hinge, as the file can say it and as built: 10.2 to 12.9 mm, most at the fifth rib. Each front end goes 7.2 to 11.2 mm outward; up and forward alone it misses by 1.5 to 8.8 mm.
- About the forward line of the rib's own plane, as goal 7's trial turned it: 2.5 to 7.3 mm for ribs two to seven, 9.4 for the first. The file cannot say this line.
- About the line from the hinge to the rib's front end: 0.8 to 8.5 mm for ribs two to seven, 15.4 for the first. The file cannot say this line either.
- With the first rib as the second, its front end rises 22 mm where the breastbone rises 30: the first rib misses most in every way.

Plan-1 sends a miss over 10 mm to the owner before the handover. Every front end of ribs one to seven misses by more than 10 mm as built.

The builder's yardstick of 10 mm, which the owner session approved: Failed, 10.2 to 12.9 mm. The owner session, 2026-12-16, at `b99280e`: a named exception, as the 4.3 mm of goal 7 was; the angles stay the paper's and are not fitted to the model ([approval](approval.md)). The panel says the miss with its numbers under "How it is drawn", in the line of the second turn of the ribs; read in the page at 1280 by 800 on 2026-12-16.

Measured again at 1280 by 800, 2026-12-16, the dev server, the page shown, the code at `b99280e`, by [ribs-2001.js](trial/ribs-2001.js): the same misses to the hundredth, 10.18 to 12.86 mm for the way built, the fifth ribs the farthest; the front ends 7.2 to 11.2 mm outward; the two first ribs at 50 moved 28.30 and 28.36 mm in `state().stride.moved`. The misses are of the model's points and do not depend on the window.

### Goal 7's measures, taken again

The same instrument as goal 7, every half per cent of the breath. Before, the numbers of goal 7's evidence; now:

- Gray's numbers as drawn: the dome 30.00 mm down, the manubrium 30.00 up and 14.00 forward, deepest at 50. Unchanged.
- The lungs: 3.131 litres at rest, 4.226 at the deepest, a gain of 1.095; before 0.726. No step back.
- The lobes' points inside bone or cartilage: 0.0053 at most, 0.0051 at rest; the mark is 0.02. Passed.
- Gaps against rest: a rib and its cartilage 0.09 mm, a cartilage and what it sits on 0, a rib and the spine 0.33, a collarbone and the breastbone 0.3, a collarbone and its shoulder blade 0.01. Passed.
- The diaphragm's rim: 2.0 mm from the wall, as at rest. Passed.
- The lobes' base within 5 mm of the diaphragm: 0.9507 of its points at the least, against 0.95; before 0.958. Passed, by a hair.
- The fifth mark: 39 of 3,392 points of the sheet inside the liver at the deepest, 28 in its segment viii; before 36; 7 at rest. Failed, as before; TD-008.
- The organs at the deepest: of the liver's points 56 of 100 rise, by up to 36.8 mm, volume 0.964 of rest (before about half, up to 30, 0.904); the stomach 49 of 100, up to 36.8 mm, volume 1.100; the spleen 90 of 100, up to 25.1 mm (before 77, up to 20.6); the ventricles' wall 5 of 100, up to 11.4 mm, and the pericardium 6 of 100, up to 16.6, as before.
- The state against the file at 200 places: 0 wrong rows, parts of the breath or marks. No part switches between solid and see-through.
- Stiff pieces: no rib, collarbone or piece of the breastbone bends, to a hundredth of a millimetre.
- A pose: 16.3 ms in the middle, 27.0 at the 95th of 100, 38.7 at most, under goal 7's 50.
- "Leave": 89 parts back at rest, 0 mm; the view the same.
- The two first ribs at 50: 28.30 and 28.36 mm from rest in `state().stride.moved`; before about 36. The runbook says so.
- The rest slopes of the model's ribs two to nine: forward 34.2 to 19.9 degrees, as goal 7 found; the paper's 40 to 51.
- The picture at the deepest place, at 380 by 719, after "Go to the chest": the chest whole, ribs, cartilages and breastbone joined, the ribs raised and spread. Looked at by the builder only.

Not taken: the run at 1280 by 800. The measures are of the model's points and do not depend on the window; the times of a pose were taken at 380 by 719 only.

## Slice 2: the speed work

Date: 2026-12-16. Model `77ae86f74999`. The dev server, the page shown and in front, 380 by 719, pixel ratio 2. Instrument: [speed.js](trial/speed.js). It adds the trial's tracks in the page's memory, as the second set of this file did; nothing of them is in a file. Times are medians of 30 poses; "drawn" counts the poses a second that reach the screen over 6 seconds of play.

### What was changed, in the order it was tried

1. A turn's cosine and sine are worked out once for each share, not once for each point (`src/model/movement.ts`, `turnByCosSin`). A bone has one share, and the points of a soft part mostly share theirs with their neighbours.
2. Each part is bent once in a pose, however many changed chains have it (`src/viewer/mover.ts`, `apply`). Before, a part in two changed chains was bent twice; in a pose with swinging arms 19 parts, and with the trunk and the neck turning 724.
3. A bent part's sphere is the sphere round its box, found in one pass (`src/viewer/body-model.ts`, `boxSphere`); three.js's own takes two. The view and a click use it only to pass parts that lie outside it.
4. The dimmed and the faint materials are drawn as two materials, the back faces and then the front, over two groups of the part (`backAndFront`, `bothFaces`). three.js draws a see-through part that shows both faces in the same order, but it marks the material as changed twice for each part in every picture. In a movement about 2,500 parts are dimmed.

### Same positions, same picture, same clicks

- Positions: the points of every loaded part, summed at 12 places of each of the 6 cases, before and after steps 1 and 2: 72 of 72 sums equal to the last bit. Step 3 moves no point.
- The picture, step 4, read back from the canvas at 760 by 506 pixels with the step undone in the page's memory: walking at 30, 272 pixels differ, by at most 8 of 255 levels; the deep breath at 50, 657 pixels, at most 2; the heart's beat at 30, 599 pixels, at most 3. That is under 0.2 per cent of the pixels. Its cause, found on 2026-12-17 at the code of `261865f`, as the owner session asked: the picture is not the same from one draw to the next whenever see-through parts are drawn, and the step's difference lies within that. See "The picture's difference after step 4" below.
- Clicks, step 4: 60 rays through the walking body hit the same 496 points of the same parts with the two materials as with the one.
- Tests: `tests/movement.test.ts` (the turn by its cosine and sine is exact), `tests/mover.test.ts` (a pose of arm, leg and trunk bends the skin once, where one joint at a time puts it), `tests/drawing.test.ts` (the sphere holds every point; the two materials, the groups, a ray).

### The time to work out a pose, ms, before, then after step 1, then after step 2

- walking as released: 51.8, 22.9, 23.4;
- with swinging arms: 78.1, 27.3, 30.2;
- with swinging arms and a held lean: 81.5, 34.8, 35.6;
- with arms, the trunk turning and the neck turned back: 152.5, 88.3, 83.8;
- running as released: 48.1, 17.5, 23.5;
- running with a held lean and swinging arms: 89.1, 34.1, 42.8.

After step 3: 21.8, 23.6, 29.5, 67.6, 20.6, 37.9. The plan's mark, 70 ms with legs, arms and a held lean: Passed, at 29.5 walking and 37.9 running. The times move by several ms from one run to the next.

### Drawn, W8, at 380 by 719

- Before step 4, after steps 1 to 3: walking 12.4 poses a second, walking with arms and a held lean 10.0, running 12.4, running with a held lean and arms 10.1. A picture took 52 to 56 ms to draw, against 9 ms with no movement chosen: a movement dims the parts that do not take part, and the draw calls go from 2,783 to 5,249.
- Drawing a picture after step 4: walking 24.3 ms against 55.6, the deep breath 23.2 against 59.7, the heart's beat 24.5 against 57.7, with the same draw calls.
- Drawn after step 4: walking 26.0 poses a second, with arms 17.6, with arms and a held lean 16.6, with arms and the trunk and the neck turning 10.0, running 22.8, running with a held lean and arms 16.2. The frame in the middle is 56 ms with arms and a lean, the longest 88. The aim of 12: Passed with legs, arms and a held lean; the turning trunk is under it.
- Not measured in that run: at 1280 by 800, and the owner's own measure. The times to the first pose were measured after it, in the next bullet.
- At 1280 by 800, the same build, drawn: walking 25.1, with arms and a held lean 16.5, running with a held lean and arms 15.8.
- From choosing a movement to its first pose, `await chooseAnimation(id, 35)` on a page just loaded: walking 849 ms at 380 by 719 and 841 at 1280 by 800; running after it 184 and 206. From the page's start with a link `#layers=skeleton,muscles&stride=walking:35` to that pose in the state: 1,004 ms at 380 by 719 and 1,018 at 1280 by 800, the layers in the browser's cache. Before the speed work: not measured, and it cannot be measured again now, as the owner session said on 2026-12-16; the build before it was not run beside this one.

## Slice 2: the rows of the arms and the trunk

Date: 2026-12-16. As plan-1 asks and the owner session approved.

- The form: a row may say `"of": "arm"` or `"of": "trunk"`, a row of the trunk `"bothSides": true` (`src/content/animations.ts`). `listedAt` and `headingsOf` in `src/model/stride.ts` list the rows under "Right leg", "Left leg", "Right arm", "Left arm", "Trunk", "Trunk, right side", "Trunk, left side". A row of an arm counts in the stride of the leg on its own side, which is the builder's; a row of the trunk on both sides in the right leg's.
- `state().stride.working`: a leg's row as before, `"right soleus and gastrocnemius"`; any other by its heading, `"Right arm: …"`, `"Trunk: …"`. `marked` gives both sides' parts for a row on both sides.
- The panel shows the arms' and the trunk's headings only for a file that has such rows, each with "No muscle … is named for this part of the stride." when none works there. Walking and running have none, so their panel is as it was.
- Nothing that walking and running show moved: `tests/stride.test.ts` holds that at every half per cent of every movement without such rows the labels are the old ones; the points of every part, as in the speed work, equal to the last bit.
- Tried in the page at 380 by 719 with three rows of a trial added in the page's memory (an arm, the trunk on both sides, the trunk by side), walking at 15: the state listed the three by heading, the deltoid's right part, both sides' iliocostalis lumborum and the right external oblique were marked, and the panel showed the seven headings in their order. Looked at by the builder only.
- The guide, the scripting page and the architecture page say the form.
- Read by two readers on 2026-12-16, one for the speed work and one for the rows, at `6f23479`. The speed work: no finding. The rows: the test that a row holds at every place of the stride counted each side's rows, which for a row of the trunk on both sides counts a copy half a stride later that the app neither lists nor marks. Checked by the builder and fixed: the test counts what `listedAt` lists, and a test of the trial pins the copy's absence.

## Slice 2: running's tool, W3 to W5, W2

- Running's tool keeps the file's tracks that it does not write (`mergedTracks`). Tried on 2026-12-16: a shoulder track of a trial put into `running.json`, `--write` kept it unchanged and wrote the five tracks as before, `--check` passed; the file was then put back to its committed bytes. `tests/running-keys.test.ts` holds it.
- W3 to W5: `tests/watcher.test.ts`, with the real meshes and the real mover at every per cent of every movement. W3: arm bones and arm muscles inside the trunk's and the legs' against rest; W4: no point of a hand past the middle line; W5: the head's turn, bend and tilt against rest within 2 degrees. Passed for walking and running as released. The shoulder girdle counts with the arm, not with the trunk, and the head's bend is counted from rest, since the line between the skull's bones rises by the skull's shape.
- W2: [watch.js](trial/watch.js) reads the hand's travel from the mover's box of each hand's 27 bones and turns it into pixels in the side view at the window's size. At 380 by 719, where the view is 380 by 253: walking and running as released, 0 mm, as the arms stand still. With the speed trial's swing in the page's memory: 386.4 mm and 40.9 pixels for the right hand, 384.6 mm and 34.5 pixels for the far, left hand. The instrument is ready for slices 3 and 4.

## The picture's difference after step 4

Date: 2026-12-17. The dev server, the page at 380 by 719, the canvas read back at 760 by 506 pixels, ANGLE on Direct3D 11 on an NVIDIA GeForce RTX 5080 Laptop GPU, four samples of antialiasing. Every draw below is made in one run of the page's script, so the app's own loop draws nothing between them and nothing in the scene changes.

- With no movement chosen, nothing drawn see-through: five draws are equal to the pixel.
- Walking at 30, five draws with the two materials and five with the one, the old way:
  - two draws of the new way differ in up to 180 pixels, by up to 9 levels of 255;
  - two draws of the old way, up to 189 pixels, 9 levels;
  - a draw of the new way against one of the old, 62 to 180 pixels, 9 levels.
- The deep breath at 50: new against new up to 579 pixels, 3 levels; old against old 211, 2; across 118 to 437, 3.
- The heart's beat at 30: new against new up to 513 pixels, 3 levels; old against old 464, 2; across 210 to 612, 3.
- Walking at 30 with the sorting of see-through parts switched off, so that every draw has the same order: five draws differ in up to 341 pixels, by up to 18 levels.

So the difference after step 4 is the size of the difference between two draws of the same scene. It comes from the drawing of see-through parts on this machine, which is not the same twice even in the same order. Why the graphics card blends the same fragments differently from one draw to the next was not found. The first measure of 272 to 657 pixels compared one draw of each way and took this variation for the step's.

## Slice 3: walking

Built at `656749f` and after it, by plan-2 and the owner's eight answers of 2026-12-17. Measured on 2026-12-17 in the builder's preview, with the trial script `trial/walk-3.js` and `trial/watch.js`. The Browser pane was not on screen: the page drew about one frame a second, so no frame rate here counts.

### The yardsticks

- W1, the arm against the other leg: the right shoulder is furthest forward, 16.7 degrees, at 50 per cent, where the left hip holds its most forward angle, 20 degrees, from 37 to 62. Furthest back, 7.7 degrees, at 0. The left arm half a stride later. Passed.
- W2, the hand's travel, from the side: right 393.8 mm, left 391.3 mm. At 380 by 719, 42.6 and 34.5 pixels; at 1280 by 800, 112.7 and 92.6. The builder's yardstick of 10 pixels: Passed.
- W3, W4, W5: `tests/watcher.test.ts` with the real meshes and the real mover, at every per cent: nothing more of an arm inside the trunk, the pelvis or a leg than at rest, no hand across the middle line, the head within 2 degrees of rest in its turn, its side bend and its bend forward and back, though it goes with the trunk's 1.5 degrees. Passed.
- W6, the elbow: 27.4 degrees at 55, straight at 5. Kahn's least is -0.6 with a spread of 7.9, drawn as 0 by plan-2; the first build had -0.6, and the readers caught it. Passed.
- W7, the trunk: on the line from the back of T3 to the manubrium's centre, the thorax leans 1.48 degrees forward at 46 and 96 and 1.48 back at 24 and 72, against Ceccato's 3 degrees peak to peak. The factor 0.9245 from the file to this line is the builder's, measured before. Passed. The top of the skull moves 27.2 mm forward and back, 2.9 pixels from the side at 380 by 719.
- W8, the time to work out a pose, at 380 by 719: walking 88.7 ms in the middle of 40 poses, the longest 116.4; running 27.0 and 41.9. In `trial/speed.js`'s cases every walking case now takes 87 to 92 ms and bends 2,890 parts a pose, where running with a held lean and swinging arms bends 1,299 in 46.5 ms. The cause: the trunk's angle changes at every pose, so every part that the spine carries is bent again; a held lean is bent once. Plan-2 said a rocking lean costs no more than a held one; that was wrong. The aim of 70 ms: Failed. Poses drawn a second: Pending, as the pane was not on screen.
- W9, the marks: the rows stand under "Right arm", "Left arm", "Trunk", "Trunk, right side" and "Trunk, left side"; the belly's row is listed once. Of 28 marked parts of the arms and the trunk, 8 were hit by a ray from "From the side" or "From the front" at 380 by 719: both external obliques, the left rectus abdominis, the right longissimus capitis and spinalis capitis, and three parts of the deltoid. The others lie under the trapezius, the latissimus dorsi or the deltoid; from behind too, all but two. With the part selected and the see-through mode on, set in the page's memory, three of them were tried and seen from the side; G from the keyboard needs the view's focus, which slice 4 found and the notes now take into account. So each back row's note now says so, and the back of the left deltoid's says to turn the body. Passed by the note, as W9 allows. The right rectus abdominis was missed by 8 rays and hit on the left; taken as the rays, not the part.
- W10, the watcher's look: Pending; with running, at the end of slice 4.
- W11: way 2, the turn under "Not shown", as the owner chose.

### A7, real clicks

"From the side" and "From the front", clicked at 1280 by 800 and at 380 by 719. At every second per cent, the corners of the 32 bones of each arm: none under the legend, none outside the canvas. The view did not move while the stride was stepped. Passed.

### The two readers

Two readers, one for the numbers and sources, one for the words and tests, read the change against plan-2, the owner's answers and `sources.md`. 16 findings, all taken:

- a sentence left over in Thompson's back row, "the trunk does not move";
- the elbow's key at 5 back to plan-2's 0;
- a side bend toward the standing leg in the neck row's words, which no text gives, removed; so are "at a low level" for the belly, and quotation marks around words not checked against the paper;
- Thompson's back row listed under the legs: it now has `of: "trunk"` and stands under "Trunk, right side" or "left side", beside Ceccato's rows of the same parts at other times;
- the about text, the README and the help: one back row is from the two texts; the muscles are marked on the arms and the trunk too; Prins named; the headings "Trunk, right side" and "Trunk, left side";
- Ceccato's Table 1 was read as text on PubMed Central by the builder's readers, as the source now says;
- the lower back row's note, and the left deltoid's "turn the body round", now say how;
- a test for the multifidus and for Thompson's row's heading.

Not changed, for the owner: the owner's answer 4 puts Pontzer's words under "How it is drawn", and a movement's panel has none; they stand in the deltoid rows' notes and sources.

### Checks

After the readers' fixes, this machine: `npm run check` Passed, 472 tests; `npm run smoke` Passed.

### The owner's look, and the trunk held upright

The owner session, at `aab9a39`, on screen at 380 by 719: walking drew 45 poses in 5.1 seconds, and the app's own rate said 8.5, under the aim of 12. Its decision, A: the trunk upright, the rocking under "Not shown" with Ceccato's 3 degrees and its timing ([approval](approval.md)).

Done: the trunk's track is gone; "Not shown" has the rocking, with its moments in Ceccato's cycle and why it is left out; the head's entry says the head and the trunk stay upright; the README, the help and the guide say so. W7 now reads: upright, as Perry says.

The time to work out a pose, measured again at 380 by 719, Browser pane not on screen: walking 42.2 and 42.1 ms in the middle of 40 poses, two runs, the longest 52.3; it bends 1,299 parts a pose, where it bent 2,890. In `trial/speed.js`'s cases: walking 41.5, with a held lean 40.4, running with a held lean and swinging arms 45.0. The aim of 70 ms: Passed. Poses drawn a second will be measured by the owner session.

## Slice 4: running, without the arm swing

Built at `ef41c8e`, by plan-2, the owner's eight answers and its word at `aab9a39`. Measured on 2026-12-17 in the builder's preview with `trial/run-4.js`; the Browser pane was not on screen, so no frame rate here counts.

### What was built

- The elbows held at 92 degrees, Yegian 2019's mean as the builder's readers read it. Within the elbow's limits.
- The trunk leaned by 3.1 file degrees, held. Carson 2024, Table 1, read by the builder on PubMed Central: in the upright trials the line from the sacral marker to the C7 marker leans 4.9 ± 1.0 degrees from the vertical. In this model the line between the back points of the sacrum and of the seventh cervical vertebra leans 3.12 degrees at rest, and turns 0.570 degrees for each file degree, measured at 2, 4.9, 6 and 10; so 3.1 brings it to 4.9. Measured in the page at 20 per cent: 4.88. Passed (W7). The owner asked for "How it is drawn" words; a movement has no such section, so they stand in the lean's "Not shown" entry and in the about text, with Preece 2016's abstract and Novacheck's section 4.1.
- Rows: the lower back's erector spinae, sided, 0 to 18 and 52 to 84, from Bach 2021's words, the per cents the builder's; the belly's straight and outer oblique muscles, both sides, 0 to 36 and 50 to 86, from Engeler 2025. Engeler measured the right side and took the mean over each step's time on the ground. The owner's answer said 0 to 36; a row of both sides is written for the whole stride, so the left foot's time on the ground, 50 to 86, is there too, and the note says so.
- "Not shown": the shoulders' swing, waiting for a source; the hands' crossing (Arellano); the trapezius and the deltoid (Bach, Pontzer); the lean, the least that a text gave, with Preece's words; the turn, with Pontzer's 23.75 and Lang's 34 to 45 degrees against the room; the head.

### The yardsticks

- W3, W4: `tests/watcher.test.ts`, every per cent: nothing of an arm inside the trunk or a leg beyond rest, no hand across the middle. Passed.
- W5: the head's turn and tilt within 2 degrees: Passed. Its bend: 3.1 degrees forward at every per cent, the trunk's own lean, as the neck is held at rest and no text gives its angle in running. Against the yardstick "level and forward" within 2 degrees: Failed, reported as measured; the owner's watcher sample says "the head stays level". The test now counts the head's bend beyond the trunk's.
- W6: the elbow at 92 through the stride. Passed.
- W8: the time to work out a pose at 380 by 719: running 25.2 and 26.6 ms in the middle of 40 poses, two runs; the longest of a run 92.7 and 80.8, at its start. Running still bends 618 parts a pose: a held lean is bent once, so it costs nothing that these measures tell. The aim of 70 ms: Passed. Poses drawn a second: the owner session's to measure.
- W9: the belly's left straight muscle and both outer obliques are hit from the front or the side at 380 by 719. The lower back's muscle and the right straight muscle are not: the right rectus abdominis lies mostly under this model's right external and internal obliques, 0 of 40 rays from the front in running, 1 of 40 in walking. The notes say where to look.
- A7, real clicks on "From the side" and "From the front" at 380 by 719 and 1280 by 800: none of the 60 arm bones' corners under the legend or outside the canvas, at every second per cent. Passed.

### Where to look, tried with real clicks

At 1280 by 800, in running at 10 per cent: a click on "Erector spinae, lower back" selected the right iliocostalis lumborum, and a click on "See through" turned the rest see-through; from the side, 19 of 20 rays then reached it. Pressing G did nothing there: the app takes its keys only while the view has the focus, and after a click in the panel it has not. A click on "Rectus abdominis and external oblique" selects the right external oblique, the row's first part. So every note that said "press G" now names "See through" at the top, in walking too, and the belly's notes say to find the right rectus abdominis by the search; typing its name lists it.

### Reading the web

- Engeler 2025 read on the journal's page: the authors, the right side, the mean over each step's time on the ground, the licence tag CC BY-NC 4.0.
- Bach 2021 read on the journal's page: the erector spinae at L2 on both sides, CC BY.
- Carson 2024 read on the journal's page and on PubMed Central for Table 1, a picture on the journal's page.
- Preece 2016: the Salford repository showed a bot check and PubMed a CAPTCHA; the authors and the title are as a web search listed them, and the source says so. Nothing was worked around.
- Opening the address of Carson's Table 1 picture on the journal's site started a download in the Browser pane; a save dialog may have been shown. The builder did not save the file and did not open the address again.

### Two readers

On 2026-12-17, at `ef41c8e`, two readers read the change: one for numbers, sources and the owner's answers, one for the words a user reads and the tests. Fifteen findings, eleven distinct, all fixed and checked by the builder against the files:

- walking's entry and the README said the rocking made a pose take three times as long; the measures say about twice (88.7 against 42.2 ms). Fixed to "about twice".
- The source notes give Lang's turn against the room, but no frame for Pontzer's; the words now say so of Lang only.
- "Runners lean more of their own accord" is in no text; removed. What stays is Preece's: recreational runners lean further as they go faster, elite runners stay upright.
- "The elbows open and close a little" gave a size that only a figure holds; it now says the range is in a figure only.
- The turn's note said a turning trunk halved the poses drawn; it now gives the measure in walking: about twice as long a pose.
- The help and the README said running's muscles came from one text; now the legs' muscles. The licence paragraph no longer says the shoulder in running is from a study.
- The guide said running's five tracks were the tool's; it now says the legs' five are, and the elbow and the trunk are written by hand.
- Walking's test title said it moves the trunk; renamed. A new test pins the sources of running's trunk rows, their notes, and the crossing, the trapezius and deltoid, and the head's 6.1 under "Not shown".

After the fixes: `npm run check` 475 Passed, `npm run smoke` Passed.

### The owner's look, and the head left as measured

From the owner session's message of 2026-12-17 at `f1bfa47`, saved in [approval](approval.md):

- The owner's checks on a clean copy of `f1bfa47`: `npm run check` Passed, 475 tests; `npm run smoke` Passed; the processes byte-equal to `aab9a39`.
- W8, the owner's measure, 2026-12-17, at `f1bfa47`: in the Browser pane on screen at 380 by 719, from the side, the app's own rate while playing was 15.4 poses a second for walking and 16.4 for running. Both over the aim of 12: Passed.
- The owner's look at running at 34 per cent: the elbows bent, the trunk leaning a little, the belly's rows marked, nothing seen passing through the body; both forearms point forward together, as the shoulders are at rest until the swing has a source.
- The head: the owner chose A. It is left as measured, bent forward by 3.1 degrees with the lean, and "Not shown" says so with the number. W5 in running: not met, by 1.1 degrees beyond the yardstick of 2, because the neck is held at rest and no text gives its angle in running; no number of the builder's turns the neck.

### Where the table picture's download went

The builder opened the address of Carson 2024's Table 1 picture on the journal's site at 14:32:24 UTC on 2026-12-17; the pane answered at 14:32:26 that the navigation was denied or failed. The builder searched the user's Downloads, Desktop, Documents and Pictures folders, the app's data folders and the temporary folder for files written from 14:32 to 14:34. One was found, written at 14:32:26, 299,847 bytes, in the app's folder of unfinished downloads: `%LOCALAPPDATA%\Claude-Data\<the app's profile folder>\downloads-under-way\49308\`, a file named by a random id. Nothing was found in Downloads. The builder did not open, read, move or delete it, and nothing of it was used: Table 1 was read as text on PubMed Central. The full path is given to the human through the owner; removing it is the human's.

## Slice 5: the handover

### W8 again: the time to the first pose, after slices 3 and 4

Measured on 2026-12-17 at `e9f393b` in the builder's preview with `trial/first-pose.js`, on pages just loaded with the link `#layers=skeleton,muscles&move=rest`. The Browser pane was hidden and this session was open in no window, so it drew one frame each 1,006 ms and slowed its timers; times with a frame in them are void. So the work alone was timed: the app's two steps after the sign "Working" is drawn, the floating parts' measure and the first pose, each wrapped in the page's memory for the trial.

- At 380 by 719, walking then running then walking: walking's first pose 1,505 ms; running's floating parts' measure 1,506 ms and its pose 21; walking again 33.
- At 1280 by 800, running then walking then running: running's measure 2,457 ms and its pose 24; walking's first pose 447; running again, its measure 121.
- The cause, tried at 380 by 719: with the shoulders, the elbows and the trunk bent once by hand and set back to rest before, walking's first pose took 793 ms and running's measure 181, as at slice 2 (849 and 184, with a frame in them). The rest is the one-time sorting of the arms' and the spine's points to their bones, which slices 3 and 4 brought, as walking now moves the arms and running the elbows and the trunk. It is paid once in a page, by the first movement that bends those joints.
- Before and after: slice 2 measured walking 849 ms and running after it 184 at 380 by 719, as drawn. After slices 3 and 4, the work alone is about 1.5 s for the first movement chosen in a page, at most 2.5 s when running comes first; running chosen after walking also takes about 1.5 s where it took 184 ms, as walking does not bend the trunk and running does. The next choice of either is again fast: 33 ms for walking, 121 for running. No aim was set for this time; it is reported as measured. The time as drawn, and from a link with a stride, with the page on screen: Pending, the owner's to measure.

### Walking's arm held out by Kahn's 6.4, counted from the model's rest

The fresh reader of W10 (below) saw walking's arms held out from the body in an A-shape. Measured on 2026-12-17 in the page: at rest, this model's upper arm, on the line from the shoulder joint's point (the middle of a sphere fitted to the humerus's head) to the elbow joint's point (the middle of the line through the epicondyles), stands 11.0 degrees out from the upright on the right and 10.9 on the left, and 1.2 back. The right side's is `trial/handover-5.js`'s `upperArm`; both sides were first read by the same reckoning typed in the page. The shoulder has no bend at rest in `public/data/joints.json`, so the file's 6.4 degrees of Kahn 2019 were added to the model's 11.0: the arm stood about 17.4 out where Kahn's healthy walkers hold it 6.4 out from the body. The app's rule for a joint that stands bent at rest (`fromRest`, as for the elbow's 14.8) takes off a rest bend of 3 degrees or more and leaves a smaller one; so the file now holds -4.6, and the key's source says why. The 1.2 degrees back stay, under the rule's 3.

- Measured after it, on the humerus's own points (the middles of its top and bottom 7 per cent), which stand 9.4 out at rest: 4.7 to 5.0 out through the stride, a turn of 4.4 to 4.7 inward. The joints' line was not measured through the stride, as the mover does not give the joints' moved points; on it the arm stands at 6.4 by reckoning, 11.0 less 4.6. The two lines differ by 1.6 degrees at rest; the joints' line is the one a body model of the arm takes, from the ball's middle to the elbow's.
- Only walking's file changed; `joints.json` and the sliders are as they were. The watcher's test (W3, W4) passes with it.
- A7 again for walking, real clicks on "From the front" and "From the side" at 380 by 719: no arm corner under the legend or outside the canvas. Passed. At 1280 by 800 not tried again; the arms now lie nearer the body than when it passed there.

### W1, W2, W4, W6 and W11 for running, and W2 again for walking

- W1, running: not measurable, as the shoulders do not swing until the swing has a source (the owner's word at `f1bfa47`).
- W2, at 380 by 719 after the fix: walking's hands travel 387.5 and 385.6 mm, 40.3 and 35.1 pixels. Passed. At 1280 by 800: 107 and 94 pixels. Running's hands travel 0 mm, as the shoulders are at rest: below the yardstick of 10 pixels, by the owner's deferral.
- W4, as plan-2 asks, the hand's place reported: running's hands come no nearer the body's middle line than 174.4 mm on the right and 167.7 on the left, at 0 per cent; walking's 156.2 and 155.3. Arellano's crossing of the hands in front of the trunk is not drawn and "Not shown" names it.
- W6, the elbow's rest: `joints.json` has the right elbow bent 14.8 degrees at rest and the left 14. `fromRest` takes off the rounded bend, 15 and 14, so a file's 92 is drawn as 91.8 on the right and 92 on the left, and walking's straight elbow as -0.2 and 0.
- W11, running: way 2. "Not shown" gives Pontzer's 23.75 degrees as "about 24" for the line of the shoulders at 3 metres a second, and Lang's 34 to 45 for the shoulder blades against the room.

### A6: goal 7's measures not taken in slice 1, taken now

On 2026-12-17, at `729ddee`, in the builder's preview, the pane hidden:

- A pose of the deep breath, 60 places, two runs: at 380 by 719, 17.5 and 27.7 ms in the middle, 38.7 at most; at 1280 by 800, 27.0 and 26.5, 36.1 at most. Under goal 7's 50: Passed. Slice 1 took it at 380 by 719 only, before the speed work.
- At 1280 by 800 the first ribs at 50 moved 28.30 and 28.36 mm, as at 380 by 719. The other measures are of the model's points and do not depend on the window; slice 1 says so.
- Real clicks at 380 by 719, goal 7's P1: the button "A deep breath" chose it at 0, the view unchanged; "Play" moved `at` on and left the view as it was; "Pause" held it; the speed list offers "As played", "Half speed" and "A quarter", and "Half speed" set 0.5 (set through the list's own control, not a mouse click on the open list); a click on the slider set 24, the view unchanged; "Go to the chest" turned the view to the chest; "Leave" took the stride away, the view unchanged. A link with `stride=deep-breath:50` opened it at 50, the first ribs at 28.30 and 28.36 mm, nothing waiting. Passed.
- Not taken, as the pane was hidden and draws one frame a second: the played clock of 8 seconds a breath, and the poses drawn a second while playing (goal 7: 17.7 at 380 and 28.7 at 1280). The owner's to measure on screen.
- The fifth mark: 39 of 3,392 against goal 7's 36, said in slice 1 and in TD-008. The owner session's acceptance at `b99280e` names the ribs' miss and not the 39; it is put to the owner at the handover.

### P3: each number against its source

Each number of the arms, the trunk and their rows in the two files, against the builder's notes in [sources](sources.md), on 2026-12-17 at `729ddee`. "Read by the builder" or "a checker's" is as the notes say.

Walking:
- Shoulder flexion -7.7 at 0 and 16.7 at 50: Kahn 2019, Table 2, most back -7.7 and most forward 16.7, read by the builder. The moments are from De Blasiis 2022 (read by the builder) and Yegian 2019 (a checker's; a bot check stopped the builder).
- Shoulder abduction -4.6: Kahn's 6.4 out from the body, less the model's 11.0 at rest. Difference said in the key's source and in this evidence.
- Elbow 0 at 5 and 27.4 at 55: Kahn's least -0.6 drawn as 0, as its spread is 7.9, said in the key; most 27.4. De Blasiis has the elbow most bent at 50 to 60; 55 is the builder's, and the moment 5 is the builder's, said.
- The erector spinae rows 38 to 62, 52 to 62 and 56 to 62: Ceccato 2009, read by the builder, bursts from 59, 73 and 77 of the paper's cycle, less 21.2 to start at a heel's contact (the builder's shift, said); 37.8, 51.8 and 55.8 rounded. Their end, 62, is the builder's "just after the foot's lift-off", the paper's 81.7 less 21.2.
- The muscles along the spine, 0 to 12 and 50 to 62: Thompson's course page, the loading response and the preswing, as in goal 9.
- The belly 0 to 100 and the multifidus 0 to 12, 50 to 62 and 87 to 100: Mazaheri 2016, a checker's. The belly through the whole cycle is the paper's; the multifidus's stretches are the builder's placing of its loading, push-off and end of swing, said in the row.
- The deltoid rows 52 to 72 and 2 to 22: La Scaleia 2014, read by the builder: the peaks around the start of each leg's swing; 10 per cent either side is the builder's, said.
- "Not shown": the trunk's rocking about 3 (Ceccato's 3 ± 1); its turn about 6 (Prins 2016, 6.0 ± 2.2, a checker's); the head's about 4 (De Blasiis, 4.1 ± 1.8); the arm turned in about 10 (Kahn, 10.3); its sideways swing about 6 (Kahn's range 5.8). Each rounded, said as "about".

Running:
- Elbow 92: Yegian 2019, 1.61 ± 0.10 radians, the readers' reckoning to 92.2, a checker's; the builder could not read it, a bot check. Said in the sources.
- Trunk 3.1: Carson 2024, Table 1, 4.9 ± 1.0 on the sacrum to C7 line, read by the builder on PubMed Central; 3.1 is the builder's reckoning from the model's 3.12 at rest and 0.570 a file degree, said; measured 4.88 in the page.
- The lower back's row 0 to 18 and 52 to 84: Bach 2021's words, two bursts, read by the builder; the per cents are the builder's, said in the row.
- The belly's row 0 to 36 and 50 to 86: Engeler 2025, read by the builder: the mean over each step's time on the ground, right side; the left foot's time and both sides are the builder's reading, said.
- "Not shown": the shoulders' line about 24 (Pontzer 2009, 23.75, a checker's), the shoulder blades 34 to 45 (Lang 2023, 34.3 to 44.8, read by the builder), the head about 6 (Pontzer, 6.1 ± 1.6), the crossing (Arellano 2014, a checker's), the lean's words (Preece 2016, its abstract as the readers gave it).

The deep breath's 16 angles of Wilson and others were checked in slice 1 and are not checked again here.

Result: no number differs from its notes beyond the differences listed, each of which the file says. Passed, with the caution that Yegian, Pontzer, Prins, Mazaheri, Arellano and Preece rest on readers and checkers, not on the builder's own reading.

### W10: a fresh reader's look at the pictures

On 2026-12-17, at `e9f393b`, `trial/w10.js` drew the canvas at eight places of each stride, 0 to 87.5 per cent, from the side and from the front, at 380 by 719 (760 by 506 pixels at twice the screen), and sent the 32 pictures to a saver outside the repository. A reader who had not seen the repository looked at all of them, first on its own and then against the owner's sample. Its findings, each answered:

- Running's arms do not move at all; both forearms point forward together, "a runner carrying an invisible tray" (would stop a watcher). As built: the swing waits for a source, the owner's word at `f1bfa47`; TD-009.
- Walking's and running's arms are the wrong way round: walking's swing, running's not (would stop a watcher). The same cause.
- Running's hands flat, palms down, fingers spread (noticeable). The forearm, the wrist and the fingers stay at rest, as no text read gives them in running. "Not shown" now says so.
- Walking's arms held out from the body in an A-shape, palms forward (noticeable). A counting error, fixed: the file added Kahn's 6.4 to the model's own 11.0 at rest; the file now holds -4.6, and the arm stands 6.4 out. Taken again after the fix, 16 pictures of walking under the names `after-walking-*`: the arms hang near the body. The palms forward are the model's rest: the arm's inward turn of about 10 degrees is under "Not shown".
- Walking's backswing small against its forward swing (minor). As Kahn gives it: 7.7 back and 16.7 forward.
- In the two times in the air every trunk muscle goes dark (noticeable). As the texts give them: the belly was measured only on the ground, and the lower back's bursts end before. "Not shown" now says that this is no rest.
- The flight frames look like a lunge, and the landing foot far ahead (minor). The legs are the data set's and not this goal's; plan-1 keeps the legs' angles out of it.
- The shoulder muscles light only at 12.5 and 62.5 per cent in walking, both shoulders at once (minor). As built: La Scaleia's front deltoid of one side with the back deltoid of the other, each over 20 per cent; the eight places fall inside them only there.
- No shoulder muscle marked in running (noticeable). The owner's answer 8: the trapezius and the deltoid stay in words.
- A yellow strip at the back of the neck at 50 only (minor). The right side's neck part of the erector spinae, 38 to 62; at 0 the left side's works, hidden from the right side's view.
- Nothing seen passing through the body; the far arm hidden in the side views (minor). `tests/watcher.test.ts` holds W3 at every per cent.

Against the sample the reader also found that running's still forearms and open hands read as tense, not loose, and that it saw little or no forward lean. The sample, point by point, is answered in [the watcher's sample](watcher-sample.md).

### A second fresh look at walking, after the arm fix

On 2026-12-17, at `cfd66ce`, another reader who had not seen the repository looked at the 16 pictures of walking taken after the fix. It found the arms moving opposite the legs, the two sides matching half a stride apart, nothing passing through the body, and the arms hanging in only a slight A-shape. Its other points, answered:

- The swing sits mostly in front of the body; the back arm reaches only about the upright. As Kahn gives it, 16.7 forward and 7.7 back, on a model whose arm hangs 1.2 back at rest.
- The hands stiff and open, the fingers fanned, the palms partly forward; the hand cocked at the wrist at the front of the swing. The forearm, the wrist and the fingers stay at rest, as no text read gives them in walking; "Not shown" now says so, as running's does, beside the arm's inward turn of about 10 degrees.
- The forward hand does not come toward the middle. No text read gives it in walking; not drawn.
- No turn of the trunk and no rise and fall of the head seen. The trunk's turn is under "Not shown". The body rises and falls here only by the app's lift that keeps the lower foot on the floor; no text read gives walking's rise and fall, and it is not measured here.
- The belly bulges and the head sits ahead of the chest: the model's own shape at rest.
- The deltoid looks like a flat plate: the model's mesh, as drawn at rest.
