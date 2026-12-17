# Goal 10: what the repository says, before planning

Read on 2026-12-16 at `879037a` by five sub-agents with no network, one area each; a sixth checked 31 of their facts against the files, and all 31 held. The builder checked seven more against the files: the deep breath's "Gray alone" test, the five tracks pinned in the stride test, the view's `reach`, the running tool's test, the roadmap's entry 10, the runbook's 0.8.0 line and the panel's leg headings. What follows is the builder's summary; each point names its file.

## What a movement's file can say of the arms and the trunk

- A track may move `shoulder` (flexion, abduction, medial rotation), `elbow`, `forearm`, `wrist`, `clavicle`, `scapula`, and `trunk` and `neck` (flexion, lateral flexion, rotation): `docs/dev/add-an-animation.md:126-137`.
- A joint the body has twice is written for the right side; the left plays half a stride later. The guide already says how an arm is given by the leg of the other side: `add-an-animation.md:91-92`, `src/model/stride.ts:103-134`.
- A joint the body has once (`trunk`, `neck`) is written for the whole stride, and nothing mirrors it. Positive lateral flexion and rotation are to the left: `src/content/movements/trunk.json:139, 260`.
- The head has no joint of its own; it goes with `neck`. The pelvis cannot move: `public/data/joints.json:3`, `add-an-animation.md:198-202`.
- Limits: shoulder flexion 90, extension 45 (set by eye), adduction 15 (set by eye); elbow 145; trunk flexion 90, extension 30, turn 30 each way. A pass beyond a limit needs a `beyond` on a measure and the owner's yes: `src/content/movements/shoulder.json`, `trunk.json`, `tests/stride.test.ts:21-55`.
- A row of muscles has no side: it marks the right side in its stretches and the left half a stride later. A trunk muscle that works on both sides at once is two stretches 50 apart; the guide does not say so: `src/model/stride.ts:151-155`.
- A row needs a text; `builder` is refused for rows: `tests/stride.test.ts:421`. Its parts must exist once on each side as muscles, so the unsided `spinalis`, `linea alba`, the thoracic rotators and the interspinales cannot be marked: `tests/stride.test.ts:403-406`.

## What the model has

- Arm: both heads of biceps, three of triceps, brachialis, coracobrachialis, brachioradialis, and others. Shoulder: three parts of deltoid, the rotator cuff, three of pectoralis major, latissimus dorsi, teres major. Girdle: three parts of trapezius, rhomboids, serratus anterior, levator scapulae. Belly: rectus abdominis, external, internal oblique and transversus abdominis. Back: nine parts of erector spinae, multifidus, quadratus lumborum. All in `public/data/index.json`.
- The joints' tables already name these muscles for each movement of the shoulder, shoulder blade and collarbone, from Gray 1918 pp. 314-320 and 435: `src/content/movements/shoulder.json`, `scapula.json`, `clavicle.json`. Walking has one back row, "muscles along the spine", on Thompson's page alone: `src/content/animations/walking.json:283-290`.

## What the texts read so far give

- Walking: Perry calls the arms' swing passive and says that the trunk stays erect; Thompson names the erector spinae and not the arms or the belly. Neither gives an angle of an arm or the trunk: `docs/workstreams/archive/2026/2026-12-04-feat-walking-running/sources.md:27, 41-51`.
- Running: Novacheck says in words that the trunk leans further forward with speed, and in words what the arms do; it gives no degrees: `docs/workstreams/archive/2026/2026-12-10-feat-running/sources.md:142, 158`.
- Running's data set measured the pelvis and the legs and nothing above the pelvis: same `sources.md:28`. Its marker files at 3.5 m/s and its standing trials, 164 MB, were not downloaded, and as recorded they would give the pelvis, not the arms: `docs/data-sources.md:70`, `docs/techdebt.md` TD-003.
- Found in goal 6 and not used: Kang and others 2023, CC BY-NC 4.0, an elbow range in walking with no moments of the stride and a shoulder figure at odds with itself; Wikipedia's "Running", CC BY-SA 4.0, the elbow about 90 and the upper arm back about 45, in words: goal 6 `sources.md:92-100`.
- So no text read so far gives an arm's or the trunk's angle with its moment in the stride, or when a muscle of the arm, shoulder, belly or back works in running.

## What would have to change in the code and tests

- Tests pin today's files: both movements move hip, knee, ankle and toes and no whole-body joint (`tests/stride.test.ts:440-444, 494-498`); walking has two rows at 80 (`:479`); running's nine rows, their stretches and Novacheck as each row's source (`:572-638`).
- Running's tracks are written by `tools/running/keys.mjs` from the data set, and `tests/running-keys.test.ts:78` compares the whole list, so arm or trunk tracks need the tool or the test changed.
- The panel heads the rows by leg: "Right leg: ..." and "No muscle of this leg is named ..." (`src/ui/move-panel.ts:454-458`). Rows of arms or the trunk need a code change there.
- The view buttons frame the legs' swing only (`src/app.ts:975`, `reach = 0.4`) and, from the front, the parts below the ankles.
- The trunk is slow to turn: 43 ms a turn, the first 1.4 s, measured 2026-12-04 at `45e249e` (goal 6 `plan.md:93`); a trunk turned at every pose was never measured for poses a second.
- No instrument measures a hand's place or two parts passing through each other in a moved pose; `app.boundsOf` gives the parts at rest (`src/app.ts:318-322`).
- Sentences that say the arms and trunk do not move: `README.md:77, 95`, `add-an-animation.md:222`, the two files' `notShown`, and the runbook's checks for walking and running (`docs/ops/release.md:46-47`).

## The deep breath's ribs

- Today one turn of ribs 1 to 11 about the left-right line, the builder's angles 26.4 to 5.1, fitted so that the front ends meet Gray's breastbone: `src/content/processes/deep-breath.json:313-440`.
- Goal 7's notes on Wilson and others 2001: lying, the chest filled passively from rest to full lungs, ribs 2 to 9, eight angles forward and eight sideways; the two ends of each column are in the text and the six between are the builder's subtraction of the table's columns: goal 7 `sources.md:60`.
- The file's form has no turn about a slanted line, so the sideways angle cannot be drawn as the trial drew it: `docs/dev/add-a-process.md:151, 175`. One change has one source line.
- The model's ribs at rest do not lie as the paper's: forward slopes 34 to 20 against 40 to 51: goal 7 `evidence.md:99`.
- To change: the test "is written from Gray alone" (`tests/process.test.ts:473-478`), the rib turn's test (`:529-550`), "Not shown" (`:567-571`), the README (`README.md:107`), the runbook's 36 millimetres (`docs/ops/release.md:48`), and every measure of the chest and the fifth mark, which the page instruments must take again.
