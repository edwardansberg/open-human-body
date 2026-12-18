# Evidence: goal 13, one runner's matched pelvis and legs in running

## Slice 1: the legs and the floor

Built by the builder on 2026-12-18 on `dev/feat-running-legs` after `3bd6e87`; measured on the drawn meshes in the builder's preview at 380 by 719, with running chosen.

### What was built

- `tools/running/legs.mjs` and `tools/running/leg-measures.json`: subject 01's hip (three angles), knee and ankle, both legs as one curve from each leg's own landing, the mean of all strides at 3 and at 4 m/s, then of the two speeds. Strides: 5 right and 6 left at 3 m/s, 6 and 6 at 4. The stride's events by the force on his plates, and his body's rise and fall by his own force. `--check` passes.
- `tools/running/keys.mjs` writes his legs: the hip's bend less the count, the hip out and in, the hip turned, the knee, the ankle, the toes; and the pelvis's list and rotation beside its tilt. `--check` passes. Every key within 0.5 degrees of his mean.
- `running.json`: the stride 0.702 seconds and the leaving at 35 per cent, both his, with their sources. The phases, the muscles' rows and the words are for slices 3 and 4.
- `src/model/movement.ts`: a joint's several turns of the same points, and of the same band, are made as one turn worked out once for each share; a band point's cosine and sine are worked out once for the point and its normal. Tests in `tests/movement.test.ts` hold both to the turns made one by one.

### Decisions in this slice

- The count is 7.01: his pelvis's lean as his study counts it, 13.51 degrees forward on the mean, less the drawn lean, 6.5 by his markers. It is worked out from his measures; it is no measure itself. The file names it so in every key of the hip's bend.
- The stride is 0.702 seconds, not the 0.705 of the approval. The owner's 0.705 is the mean of 0.72 and 0.69, his two times rounded first; the unrounded mean of 0.716 and 0.688 is 0.702. The file takes the measured figure.
- The toes are held at the model's limit of 50 degrees where the drawn foot tilts further on its ball: at 35 per cent, as it leaves, by 56.2. His foot, by his markers, pitches about 54 degrees there. Each such key says that the foot stands there on the tips of its toes. His own model's toes do not bend at all.

### The owner's gate

The owner session changed the gate on 2026-12-18 in its approval of plan-1, from its own 20 mm to 25: "My 20 mm was my number, not a measure. His own foot moves 23.9 mm by his markers while his heel is down." Measured by [trial/feet13.js](trial/feet13.js), `gate()`, as goal 12 measured the floor: the right heel bone's middle across, and the foot's heading against 0.12.0's at the same per cent ([trial/running-before-13.json](trial/running-before-13.json), the file at `c06f755`).

The heel is down where the right heel bone lies within 10 mm of the floor, its least, the same rule as for his own 23.9 mm: 0 to 5 and 9 to 15 per cent of the stride. Taken as 0 to 15 whole, the figures are the same to a tenth.

- The slide while the heel is down: 23.3 mm. Gate 25. Passed.
- The pivot against 0.12.0 while the heel is down: 3.2 degrees. Gate 4. Passed.
- The feet never cross: the least gap between them, where they overlap front to back, is 45.5 mm, at 76 per cent (0.12.0: 125.1). Passed.
- Nothing passes through, leg against leg: `tests/watcher.test.ts`, W3, at every per cent with the new tracks. Passed.

Beside it, with no gate, the whole time on the ground, 0 to 34 per cent:
- The slide 32.4 mm; his own foot 37.1 by his markers.
- The foot's heading turns through 15.2 degrees; his 15.7. The pivot against 0.12.0 is 3.8.
- The heel lands 6.9 mm outward of the body's middle line (0.12.0: 77.7), and crosses it by up to 16.5 mm at 9 per cent.

The same script with 0.12.0's tracks gives goal 12's own figures: landing 77.7 mm out, slide 8.4, gap 125.1, the heel 16.5 to 17.9 mm off the floor from 12 to 18 per cent. So the method measures as goal 12's did.

### TD-003: the body's height

By `floor()` in the same script, against his own force (`leg-measures.json`, `rise`):
- The body lands 5.2 mm lower than it left; by his force 12.7.
- In stance the drawn height strays from his force's by up to 28.7 mm, at the landing (0.12.0: 39.0 against the 39 runners').
- The rise and fall over the stride: 43.2 mm drawn (0.12.0: 23.2); 81.3 by his force (84.3 at 3 m/s, 80.0 at 4).
- The heel bone stands 7.7 to 12.8 mm off the floor from 12 to 18 per cent (0.12.0: 16.5 to 17.9).

### The speed

The pane was not on screen: this session was in no window, though the page was not hidden. So these are a comparison in one page, not a count. By [trial/speed13.js](trial/speed13.js), `compare`, medians of 40 frames, each the pose, the drawing and a read of one pixel.
- Before the change to the posing: 0.12.0's tracks, pose 41.3 to 44.4 ms and frame 70.4 to 76.9 in five rounds; the new tracks 47.7 to 55.0 and 76.9 to 89.6. The hip's two new axes cost it: with them at nought the pose was 6 to 15 ms quicker.
- After it, four rounds: the new tracks, pose 42.5 to 47.1 ms, frame 73.6 to 79.8, median 75.7. 0.12.0's tracks under the same code: 33.0 to 42.1, frame 63.1 to 77.5.
- Against 0.12.0 as released, before the change: 75.7 ms against 72.8, within the spread of either. The plan's gate, no longer than 0.12.0's: met within the spread, by this method. Pending: the owner's count on screen, at least 12 poses a second.

### Checks

- `npm run check`: typecheck, every test and the build. `npm run smoke`: passed on 2026-12-18 before the last change to the posing.
- `node tools/running/legs.mjs <zip> --check`, `keys.mjs --check`, `trunk.mjs <zip> --check`, `arms.mjs <zip> --check`: each passed.

## Slice 2: the pelvis's turn and the head

Measured by the builder on 2026-12-18 on the drawn bones in the builder's preview, at `3bec9af` and the slice's own test.

- The neck: its tool takes the pelvis's list and rotation with its tilt since slice 1 (`tools/running/keys.mjs`); the test holds the head within a quarter of a degree at every key and half a degree between them, by the app's own column and pelvis.
- W5, the head level and ahead: by goal 12's [trunk12.js](../../archive/2026/2026-12-18-feat-running-trunk/trial/trunk12.js), at every second per cent, the head turns, bends and tilts by 0.1 degrees at most. Gate 2. Passed. `tests/watcher.test.ts` passes W5 at every per cent.
- W12, the pelvis, by [trial/pelvis13.js](trial/pelvis13.js): the line between the hip bones' front points drops 4.1 degrees on the right at 67 and on the left at 17, the swinging leg's side; it turns 5.5 degrees with the right side forward at 60 and 5.4 with the left at 10. The file has 3.7 and 5.8 at the same per cents. The places are exact. The turn is within 0.4 degrees. The drop differs from the file's list by up to 0.6 degrees through the stride, 0.4 at the two lowest places, beyond W12's 0.5 by 0.1. With the tilt set to nought the drawn line drops exactly 3.7 at 17 and 67: the tilt of 6.4 degrees tips the turned line further. His study's model makes the three turns in the same order, tilt, list, then rotation ([sources](sources.md), his model), so his own hip bones would show it alike. W12 as worded, within 0.5 of the list: Failed by 0.1. Read as his pelvis drawn as his model draws it: Passed. The owner decides which reading stands.
- `tests/stride.test.ts` holds the file's drop and turn: the list most at 67 and 17 (3.7), the rotation most at 60 and 10 (5.8), the halves each other's mirror, every key his.
- W13, the trunk against the room, by trunk12.js: the line across the collarbones' outer ends turns 12.0 degrees each way, the right end furthest forward at 40 and the left at 90. The plan expected about 11.7 on the drawn collarbones and 13.4 by his angles. Passed.
- Beside them: the lean from the sacrum to C7 is 8.9 to 11.3 degrees, mean 10.0; the trunk bends to the side by 1.2 each way.

## Slice 3: the events and the muscles' rows

Done by the builder on 2026-12-18 after `fa745eb`. His events: the foot leaves at 35 per cent; the stride is 0.702 seconds.

The phases are the halves of his time on and off the ground, by plain arithmetic as before: 0 to 17.5, 17.5 to 35, 35 to 67.5, 67.5 to 100. Their words take his curves: the knee bent most at 66 per cent, the thigh coming back from 79. Checked against his curves: the knee bends from 10.8 degrees at the landing to 44.2 at 15, and hip and knee stretch from 17.5 to 35.

Each row of the legs and the trunk against his events, moved only where its own words tie it to an event:
- Row 0, quadriceps: 87 to 17.5. The paper's 87 stays; "to midstance" is the middle of the time on the ground.
- Row 1, rectus femoris alone: 57 to 78. "Midswing", the middle third of the time off the ground, 35 to 100: 56.7 to 78.3.
- Rows 2 and 3, hamstrings and gluteus maximus: 67.5 to 17.5. "The second half of swing and the first half of stance."
- Row 4, the calf: 87 to 17.5. The quadriceps' beginning and the middle of the time on the ground, by its note.
- Row 5, tibialis anterior in the swing: 35 to 100. "In swing", the whole time off the ground.
- Row 6, tibialis anterior as the forefoot comes down: 0 to 4. "The first part of stance": measured again on the drawn foot, the forefoot reaches the floor at 4 per cent, within 0.1 mm at 3.5 (in 0.12.0, 5.5).
- Row 7, psoas and iliacus: 17.5 to 67.5. "From the second half of stance through the first half of swing."
- Row 8, gluteus medius: 0 to 35. "Through stance."
- Row 9, erector spinae: 0 to 17.5 and 51 to 84. "Early stance" and "the middle of the swing", read as the first half of the time on the ground and the middle half of the time off it, 51.25 to 83.75.
- Row 10, the belly: 0 to 35 and 50 to 85. Each foot's time on the ground.
- Rows 11 to 14, the arms: his already, by his own arms' turns; not moved.

The rows' notes that named 0.12.0's places now name his: the knee bent most at 66, the thigh forward until 79, the foot pointing down until 39, the overlap of rows 1 and 7 from 57 to 67.5. `tests/stride.test.ts` holds every row's stretch and the phases.

## Slice 4: the words

Written by the builder on 2026-12-18 after `cb21394`.

- `running.json`: "about" names one runner's legs, pelvis, trunk and arms, the count of 7.01 worked out from his measures, and muscles from texts on other runners. The Hamner credit grows to the legs and names `tools/running/leg-measures.json`; the Fukuchi credit says "Used for comparison".
- "Not shown":
  - Rewritten: the count and the body's height; the times in the air, 15 per cent each; the toes held at 50 where the drawn foot tilts 56 at 35; the legs his too, the arm 4 per cent before the thigh; the trunk against the room; one man, with the 39 runners' figures beside his; the muscles timed on other runners' strides.
  - Gone: the pelvis that "does not drop or turn".
  - New: the ankle about this model's axis, about 24 degrees from his, so the foot turns outward about 15 degrees from the middle of stance to the leaving where his turned inward about 16; the sole, which his model holds still; the foot turned outward at rest, with no figure beside his, for his was measured on other points.
  - His pelvis's sideways shift of 2.6 mm each way: not named. It is not visible at the drawn size, the owner's word 3.
- Figures measured again for the words, on the drawn bones, in the builder's preview:
  - the lean from the sacrum to C7: mean 10.0, from 8.9 to 11.3;
  - the line across the collarbones' outer ends: against the pelvis 7.8 each way (0.12.0's text 7.5); against the room 12.1, the right end most forward at 41.
  - the right foot's heading from the heel bone's middle to the metatarsals', outward positive, by [trial/feet13.js](trial/feet13.js) `feet()`: 23.7 at the landing, 25.2 at 4 and 5, 19.2 at 17 and 18, 34.4 at 34, the last per cent on the ground, and 36.7 at 35. So 19.2 to 25.2 in the first half of stance, and 15.2 outward from the middle of stance to the last per cent on the ground. At rest the foot points 24.8 outward ([sources](sources.md)). The trial in sources.md that gave about 12 was the tool's, not the page's.
- The help text, the About dialog, README, DATA-LICENSE, docs/data-sources.md, the guide's running lines, architecture: one runner's legs, the count 7.01, the stride 0.702 s, the 39 runners as a comparison, the muscles timed on other runners' strides.
- The debt register: TD-003 rewritten from the measured height, TD-012 brought up to goal 13, TD-015 resolved (the floor held in slice 1), the owner's acceptance pending. TD-004's per cents brought to goal 13.
- `tests/running-measures.test.ts`: the Fukuchi credit is read as a comparison; the Hamner credit is read for the legs and the count 7.01 in the same four places.

## Slice 5: the yardstick, the fresh reader, the review, the handover

Measured by the builder on 2026-12-18 at `245a925`, in the builder's preview at 380 by 719 unless said otherwise. The pane was hidden throughout, so no time below is a time on screen.

### The yardstick, W1 to W13 and the floor

- W1, the arm against the other side's thigh: furthest back within 2 per cent, furthest forward 4 per cent before it, by the file at every per cent (`tests/stride.test.ts`). In 0.12.0, against the 39 runners' legs, 8. Passed.
- W2, the swing is seen, from the side at 380 by 719, by goal 10's `w2` in its trial/watch.js: the right hand's middle travels 211.1 mm, 21.4 pixels, the left 206.9 mm, 19.3 pixels. The bar is 10. Passed.
- W3, nothing passes through, the arms against the trunk and leg against leg, bones and muscles, every per cent: `tests/watcher.test.ts` in `npm run check`. Passed.
- W4, each hand on its own side: held by the same test. Passed.
- W5, the head level and ahead: within 0.1 degrees (slice 2). Passed.
- W6, the elbows: the arms' keys are unchanged since goal 11; held between 84 and 126.5 at every per cent by `tests/stride.test.ts`. Passed.
- W7, the lean from the sacrum to C7: mean 10.0, 8.9 to 11.3 (slice 4), beside his markers' 10.9 and Carson's 4.9. Reported.
- W8, speed: in the hidden pane, a comparison only (slice 1): frame 75.7 ms against 0.12.0's 72.8, within the spread. On screen: Pending, the owner's count, at least 12 poses a second. The owner session's decision of 2026-12-18 ([approval](approval.md)): Pending, with its estimate of about 18.8 poses a second, from 0.12.0's 19.5 on screen and this comparison. It counts W8 the next time the page is on screen; under 12, it comes back as a fix.
- W9, the marks: every row's stretch held by `tests/stride.test.ts`; the muscles and their colours unchanged. Passed.
- W10, the fresh reader: below.
- W11 and W13, the trunk against the room: the collarbones' line turns 12.1 each way, the right end most forward at 41 (slice 4's measure; slice 2's, every second per cent, 12.0 at 40). By his angles 13.4. Passed.
- W12, the pelvis: drops 4.1 at 17 and 67, turns 5.4 and 5.5 at 10 and 60 (slice 2). Within 0.5 of the file's list as worded: Failed by 0.1, for the tilt tips the turned line in his model's own order. For the owner. The owner session's reading, 2026-12-18: "his pelvis drawn as his model draws it". The reason: the drop of 4.1 against the list's 3.7 comes from the order of the turns, tilt, list, then rotation, which is the same in his model. So read, W12 Passed.
- The floor: the owner's gate passed (slice 1).
- The pictures: from the side, the front and above at eight places, and sixteen frames of one stride from the side, at 380 by 719 and at 1280 by 800, drawn by [trial/w10-13.js](trial/w10-13.js) and kept outside the repository. The builder looked at all eight sheets: the feet stay apart from the front, the standing foot stays on the floor, the head is level.

### Checks

- `npm run check` at `245a925`: typecheck, 24 files and 502 tests, the build. Passed.
- `npm run smoke`: Passed.
- `node tools/running/legs.mjs <zip> --check`, `keys.mjs --check`, `trunk.mjs <zip> --check`, `arms.mjs <zip> --check`: each Passed.
- After the review's corrections below: `npm run check`, 24 files and 503 tests, Passed; `npm run smoke` Passed; `keys.mjs --check` and `legs.mjs <zip> --check` Passed.

### W10: the fresh reader's look

On 2026-12-18 a reader who knew neither the plan nor the repository looked at the four sheets drawn at 380 by 719, told only that a body repeats one movement. It is a model of the builder's kind, not a person. It named the movement and every view. Believable, in its words: "the arms swing opposite to the legs", the stance knee bending at mid-stance, the push-off ending on the toes, "the shoulders and head stay level and centred", the two halves mirror images.

Its faults, in its order, each answered with a measure taken in the page the same day:
1. "There is no flight phase", "both feet are on the floor at once" at 37.5 and 87.5 per cent, "a walk-jog, not a run". Goals 11 and 12's readers said the same. Measured, the lowest point of each foot above the floor: at 36 the foot that has left is 5.2 mm up and the other 33.3; at 37, 9.7 and 35.0; at 41, 27.5 and 27.2; at 45, 72.7 and 18.3; at 49, 125.4 and 5.0. Both feet are in the air from 36 to 49, but at 380 by 719 the lowest is 2 to 4 pixels up. The small rise of the body is TD-003; the times in the air are in "Not shown". Not changed: no number of mine is moved to make it show.
2. "The landing foot goes toes-down, flat, heel, flat, and slides forward about 16 px while on the floor." The foot it watched is in the air there (above): it points down in the swing, as his ankle did, and its heel is its lowest point from 39 per cent until it lands at 50, heel first. Its moving forward between 37.5 and 43.75 is the swing, 20 to 36 mm above the floor. No change.
3. "The knees may touch or pass into each other at mid-swing", at 12.5 and 62.5 from the front and above. Measured, the least distance between the two legs' bones, femur, patella, tibia and fibula: 39 mm at 12.5, 26 at 14, 25 at 64, 40 at 62.5; 129 at 0 and 50. W3 holds that no bone or muscle of one leg lies further inside the other than at rest. The knees pass close, as his narrow track has them, and do not pass through.
4. Lesser: the trunk "very upright", the elbows out, the hands near the middle. The lean is 10.0 degrees by the bones (W7); goal 12's reader saw it so too (TD-016). The arms are goal 11's, as measured; W4 holds each hand on its own side.

### The review of the change

On 2026-12-18 two readers read `3bd6e87..245a925`, read only: one the numbers and the code, one the words.

The first recomputed the count 7.01 (7.006 from the exact mean), the mirror of every pelvis, trunk and neck key, the leg extremes, the events (0.702, 34.97, 23 strides, 81.3), the toes' 56.2 at 35, every muscle row against the events and the 39 runners' comparison figures, and checked the new posing code against the turns made one by one with its own test: 6e-8 at most. `keys.mjs --check` passed in its hands. Its findings, each answered:
- The guide's belly row, 0 to 36 and 50 to 86: now 0 to 35 and 50 to 85.
- The count keeps the thigh "as his did" only nearly, for his list and rotation turn between his tilt and his hip: it found 0.71 degrees at most. The builder's own reckoning of the thigh's frame, both signs of the hip's sideways and turn: 0.80 at most, 0.54 on the mean. The words now say "within 0.8 degrees" or "within a degree" in `keys.mjs`, the hip's keys' sources, running.json's about and "Not shown", README and TD-003.
- The hip's forward limit of 130 stood as a number in `keys.mjs`: now `LIMITS.hipForward`, held against the model's limit by `tests/running-keys.test.ts`.
- The merged turns' carrying of other bands' ends had no test: `tests/movement.test.ts` now has one, and it fails with that line taken out.

The second found lines that still told the old state or claimed too much. Corrected:
- README's trunk line, which said the pelvis does not drop or turn; README's 0.702, now named the mean of his two speeds; the help text's 3.5 metres a second, now named the mean of his strides at 3 and 4.
- The debt register's count of items, now twelve active and four resolved; TD-004's belly row and stride.
- DATA-LICENSE's line that put the drop and turn under "change from standing"; it now gives them as the study's angles, and names the stride's time, the leaving at 50 newtons and the rise as worked out from his force.
- "Not shown"'s trunk entry, which gave a drawn figure without the builder's measure in its source.
- The Hamner credit's reading date: the arms and the trunk read on 2026-12-17, the legs on 2026-12-18, in running.json and `leg-measures.json`.
- sources.md's 0.705 and "about 12 outward", each now pointing to the evidence that replaced it.

Answered without a change:
- The foot rising 5 mm in its first per cent in the air: measured above, 5.2 at 36.
- "Since version 0.13.0" stands in the credits before the release; it becomes true at the close, which sets 0.13.0.
- TD-012's lines on TD-003's trigger stand under its own note, "the rest of this entry is as written on 2026-12-17".

## The owner's acceptance

The owner session accepted goal 13 at `c00a38e` for version 0.13.0 on 2026-12-18 ([approval](approval.md)). Its own checks, reported by it, on a clean copy of that commit:
- `npm ci`, typecheck, the 503 tests in 24 files, the build and the smoke check: Passed;
- in the page, from the side at 380 by 719 at 10, 30 and 43 per cent: his own legs, the feet clear of the floor at 43, nothing through the body; from the front at 1280 by 800 at 25 and 75 per cent: the pelvis drops and turns the opposite way at each, the knees pass close without touching; no error in the console.

W8: Pending, the owner's estimate about 18.8 poses a second; it counts W8 the next time the page is on screen. W12: read as his pelvis drawn as his model draws it, Passed.

The accepted exceptions: the rise and fall, 43 mm against his force's 81 (TD-003); the foot turning outward late in stance where his turned inward, by the ankle's axis, under "Not shown" and in the debt register; the toes held at their limit at 35 per cent; the hip's count of 7.01 keeping his thigh in the room within 0.8 degrees; W8 pending. TD-015 is resolved.

Version 0.13.0 is set in `package.json` and `package-lock.json` at the closeout, on the owner's "for 0.13.0"; the accepted tree is otherwise unchanged by it.
