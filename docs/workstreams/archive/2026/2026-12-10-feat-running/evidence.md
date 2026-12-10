# Running: what was measured

Measures of goal 9, slice by slice, each with its date, its revision and what it does not cover. The plan is [plan.md](/docs/workstreams/archive/2026/2026-12-10-feat-running/plan.md).

## Slice 1, the float in the player

Built before slice 0 because it needs none of the data set. Measured on 2026-12-04 by the builder, on the working tree that became the commit after `f404607`, in the app's browser pane at 380 by 719 unless said.

### The made-up movement

No real movement with a float exists yet. The trial used [hop-test.json](/docs/workstreams/archive/2026/2026-12-10-feat-running/trial/hop-test.json): walking's angles and rows, a stride of 0.7 seconds, and `ground` from 0 to 35. It is not a movement of a body; walking's legs do not push off. It was put into the app's list for the trial and taken out again before the checks and the commit.

- Read by script at every whole per cent, 0 to 99: no foot under the floor anywhere (the lowest `clearance` is 0).
- In stance, 0 to 34 and 50 to 84: the lower foot at 0, as in walking.
- In the two floats, 35 to 49 and 85 to 99, 30 per cents: both feet above the floor at 28 of them. The two others are the first per cent of each float, where the arc begins on the foot that leaves.
- The arc of the first float: the lift 2.3 mm at the leaving, minus 8.4 mm at the landing, 11 mm at its top at 41 per cent. Reckoned by hand for 0.105 seconds in the air: 13.5 mm above the straight line between the two ends at the middle. The two agree.
- The panel under the slider: "Right foot on the ground", "No foot on the ground", "Left foot on the ground" in turn; the slider's spoken value carries the same words. No sideways overflow.

- Later the same day, at `f7a9ba7`, in a window of 1280 by 800, the made-up movement once more in the working tree and out again: the same counts at every per cent (no foot under the floor; the lower foot at 0 in stance; 28 of 30 float per cents with both feet up); the arc's top 11.9 mm, in the second float at 91 per cent; the view unchanged through all hundred places; no sideways overflow; no error in the console. The panel showed "No foot on the ground", and under "Sources" both lines: when a foot is on the ground, and that the arc is the app's reckoning and not a measure.

Not covered: a float longer than this one; a movement whose angles would put a foot under the floor in the float (the code then lets the foot win over the arc; a unit test covers the reckoning, no drawn pose does); the body's rise against the ground's force, which needs the data set.

### Walking, measured again

Walking has no `ground`, so nothing of it should have changed.

- By script at every per cent: the right foot 28.4 mm at 0; it stands from 7 to 30 and from 39 to 56, leaves at 57, comes to the floor's height from 80 to 88; 7.3 mm at 34 and 8.4 mm at 58; the lower foot on the floor at every per cent. These are the numbers of goal 6's handover.
- By real clicks, after the made-up movement was removed: "Walking", "Play", "Pause", "From the side", "Leave". Played from 0 to 72 per cent; the view did not change while it played or paused and changed on the click "From the side"; no line about the ground in the panel; no sideways overflow; "Leave" ended the movement and cleared it from the address; no error in the console.

Not covered: walking in a wide window after this change (only the checks ran there); a drawn rate.

### Checks

- `npm run check`: Passed, 261 tests, on the tree that was committed.
- `npm run smoke`: Passed, same tree.
- The host's jobs on `f7a9ba7`, read once by the agent on 2026-12-04: Linux, Windows and macOS passed (run 47318996333).

## Slice 0, the numbers

Worked out on 2026-12-08, after the files were fetched on the human's own word of that day.

- The files: 40, 4,550,973 bytes; every size and checksum equals Figshare's listing in [files.txt](/tools/running/files.txt). Checked by the builder with `md5sum`. `git ls-files .cache` and `git status --short .cache` print nothing.
- The reading of the columns: the tool finds the paper's Table 4 again from the files, mean and spread, to the last digit (the right leg of the runners 1 to 28). `node tools/running/measures.mjs --check` fails if it does not. Run by the builder: Passed.
- The same numbers three times over. The tool in the repository, written by the builder; a sub-agent in Python; a sub-agent in Node.js. The two sub-agents did not see each other's work or the tool. All three give the same mean curves, summits, each runner's own summits and the same leaving of the foot, to the last printed digit.
- A fourth sub-agent was set to refute them and worked the numbers out once more in its own way. It found no fault in a column, a sign or a mean. It refuted three things that had been said too surely: that the leaving of the foot is known to one per cent (it is known as an upper end, 36.5); that the left leg may be taken half a stride after the right without a cost (it is the least case for the body's rise); and that the data set's toe-off agrees with Novacheck's 39.
- The body's rise from the force: worked out by the builder in the tool (a range of 79.7 mm, 39 runners) and by two sub-agents in two other ways (80.8 and 80.9 mm, the 35 runners with two sound legs).
- Tests: `tests/running-measures.test.ts`, 11 tests on made-up tables in the files' form and on the means in the repository.

Not covered: the model file and the standing trials, which would give the hip's count and settle the ankle's zero; the two other speeds; anything about a single runner. The sub-agents' reports on the web sources are their reading, not the builder's: the builder read the paper's methods itself on 2026-12-04 and nothing more since.

## Slice 2, the hip's count: measured on 2026-12-09

No file of running is written. The float finds a count, but which one depends on two rules that the owner session approved: 14 if a key may pass the hip's limit and the toes bend, 18 if only one of the two is so, and none if neither is. The body's height fits at no count. So the builder asks before it builds.

### How it was measured

On the working tree on top of `07f0fa0`, whose code is that of `75a894e`, in the preview, with the app's own posing and the model's bones. For each run the stride was drawn from the mean curves of [measures.json](/tools/running/measures.json), the hip less the count, at every whole per cent, and the lowest point of the heel bone, of the bones of the ball and of the toes of both feet was read. The script in its last form: [floor-measure.js](/docs/workstreams/archive/2026/2026-12-10-feat-running/trial/floor-measure.js); run again for count 14 it gave a kept row digit for digit. The kept rows: [floor-results.txt](/docs/workstreams/archive/2026/2026-12-10-feat-running/trial/floor-results.txt), 81 of 107 runs; of round 1 four rows and two sentences are kept.

- Round 1: counts 0 to 28 in steps of 2, the ankle as measured and held to the model's 13 degrees, the toes stiff.
- Rounds 2 and 3: counts 7, 10, 12, 14 and 17, the toes bent up by the floor (one run stiff), the ankle both ways.
- In all of these the hip was held to the model's 17 degrees behind the upright, which cuts the curve at every count above 10.5. Two runs of round 3, at 14 and 17, did not hold it.
- Rounds 4 and 5, after three sceptic sub-agents had attacked the first form of this section: the hip not held at counts 12 to 24; the ankle's whole curve raised by 3 to 13 degrees and the knee's lowered by 3; at count 14 with the ankle 4 degrees higher, every mix of the two limits and of the toes.
- Rounds 6 to 8, while and after two sceptics attacked the second form: the counts beside 14; the hip held with bent toes at 18 to 20; stiff toes at 16 to 24, the hip held and not; count 5.

While a foot stands the body's lift is the app's own: the body is carried by the lower foot. In the float it is the arc of a free fall, reckoned by the script after the app's rule. The lift is set against the rise worked out from the force (slice 0), the two set equal at their means through stance. The foot's leaving is taken at 36 per cent.

"As measured" below means the curve of the data set less the count, not held to a limit.

### The plan's own measure sets only a band

R5's measure is the standing foot at the floor within 2 centimetres through stance. The app lifts the body until the lower foot stands on the floor, as the plan itself says. So the measure can only ask that the standing foot is the lower one and that the landing foot reaches the floor. With the ankle as measured:

- At count 4 the landing foot hangs 17 mm (right) and 23 mm (left) above the lower foot at its landing; at 0, 70 and 77 mm. At 5: 8 and 9 mm. At 6: 0.
- With the hip not held and the toes bent: 0 mm at 13 to 18; the standing foot is 4 mm above the other at the end of stance at 19, 14 mm at 20, 34 at 22, 54 at 24.
- With the hip held and the toes stiff: 0 mm at every count from 6 to 28.

So the measure is met with 0 mm from 6 to 18 and within 2 centimetres from 5 to 20, and it cannot choose among them.

### The float picks a count, and which one depends on two rules

The force has the body 14.3 mm lower at the landing than at the leaving. On the model, by how much the body is lower at the landing than at the leaving, with the ankle as measured:

- Hip as measured, toes bent: 36 mm at count 12, 26 at 13, 16 at 14, 6 at 15; from 16 the body lands higher than it left, by 4 mm at 16, 14 at 17, 24 at 18. The force's number lies between 14 and 15, nearer 14.
- Hip held to 17 degrees, toes bent: 39 mm at 12, 30 at 14, 19 at 17, 15 at 18, 12 at 19, 10 at 20. The force's number is met at 18. The limit then cuts the thigh's curve from 31 to 53 per cent, by up to 7.5 degrees.
- Hip as measured, toes stiff: 72 mm at 12, 53 at 14, 34 at 16, 15 at 18; at 20 the body lands 4 mm higher. Met at 18, where the thigh goes 24.5 degrees behind the upright.
- Hip held, toes stiff, the rules as approved: 52 mm at 18, 46 at 20, 41 at 22, 37 at 24. Not met at any count run.

This reading is not apart from the body's height below. It is the difference of two points of the same curve, the lift at the landing less the lift at the leaving, and against mid-stance both points are 52 to 54 mm short of the force at count 14. So 14 is where the two shortfalls are equal. One degree moves the reading by 10 mm; a cause that acts 10 mm differently at the heel's landing and at the toes' leaving, as a shoe might, moves the count by a degree. No error can be given for it.

Against 14: in the float's first per cent the lower foot is at the floor at every count, by the arc's own start, so a foot can be clear in 13 per cents of each float. At 14 it is clear in 9 of them, by 32 mm at most; for the 4 per cents after the leaving a foot stays at the floor's height. At 15 it is clear in 12, at 16 in all 13, at 13 in 8. An earlier leaving than 36 per cent was not tried.

### What the three counts look like

With the ankle as measured.

- 14, hip as measured, toes bent. The heel 17.4 to 19.1 mm up from 12 to 18 per cent and 22.5 at 21. The height's largest difference from the force 35 mm, at the landing. The body rises and falls 31 mm through the stride; the force has 80. The thigh 20.5 degrees behind the upright at most, beyond 17 from 34 to 47 per cent.
- 18, hip held, toes bent. The heel 27 to 29 mm up from 12 to 18 per cent. The height's largest difference 35 mm, at 30 per cent. The body rises and falls 56 mm. A foot clear in 8 of the float's 13 per cents.
- 18, hip as measured, toes stiff. The heel 35 to 36 mm up from 12 to 18 per cent. The height's largest difference 30 mm, at the landing. The body rises and falls 40 mm. A foot clear in all 13. The foot stands on the tips of its toes at the leaving.

The sole. In the files the foot's own angle, hip less knee plus ankle, stands still at 7.0 to 7.3 degrees from 12 to 18 per cent of the stride, while the hip moves 7.8 degrees, the ankle 8.9 and the knee 2.4: a foot that stands. On the model the sole lies flat at 6 to 7: at 6, in a run with stiff toes, the heel is at the floor and the ball 1.0 to 2.5 mm up; at 7 the ball is at the floor and the heel 0.5 to 2.1 mm up. Each degree more lifts the heel 2.4 mm there. So the sole's own answer is 6 to 7, and of the three counts above only 14 keeps the heel under 2 centimetres where the data show a standing foot. To hold the heel to R5's 2 centimetres is the builder's reading; R5 names the standing foot. This reading is only as sure as the ankle's zero, which the notes hold unsure by 3 to 5 degrees.

The body's height. No kept run comes within 20 mm of the force through stance; the 20 mm is the builder's yardstick, since R4 asks only that the difference is said. The largest difference with the hip as measured and the toes bent: 44 mm at count 12, 40 at 13, 35 at 14 and at 15, 41 at 16, 46 at 17, 54 at 20. With the hip held: 66 at 7, 53 at 10, 44 at 12, 36 at 14, 33 at 17, 35 at 18. Up to count 14 it lies at the landing. The force has the body 60 mm higher at the landing than at 15 per cent; the model has it 6 mm higher at count 14 and 16 mm lower at 7.

### Other zeros for the ankle and the knee

The owner session asked which numbers the floor finds if the angles are not counted from the standing body. Tried with the toes bent:

- The ankle's curve 4 degrees higher, inside the notes' doubt, hip as measured: at count 14 the heel 8 to 10 mm up from 12 to 18 per cent, the body 12 mm lower at the landing than at the leaving, the height's largest difference 29 mm. With 3 degrees 31 mm, with 5 degrees 28. The counts beside it, with 4 degrees: 38 mm at 12, 34 at 13, 33 at 15, 39 at 16; the float's number is met between 13 and 14.
- The ankle raised until the sole lies flat at each count, 5 to 13 degrees for counts 12 to 20, hip as measured: the height's largest difference 37, 28, 37, 47 and 57 mm at 12, 14, 16, 18 and 20.
- The knee's curve 3 degrees lower, with the ankle set for a flat sole and the hip held: worse at 10, 12 and 14 (61, 49 and 38 mm against 49, 37 and 26), a little better at 16, 18 and 20 (27, 31 and 38 against 29, 36 and 42).
- The best kept run of all is 26 mm, at count 14 with the hip held and the ankle 6.8 degrees higher; with the hip as measured it is 28 mm.

So at count 14 an ankle read 4 degrees higher fits better by 9 mm at the heel and 6 mm in the height. The builder leaves the ankle and the knee as the data set counts them: the gain is small against the height's misfit, and the number would be the builder's own, put on a measured curve. The ankle's zero stays one of the open causes.

### The ankle's limit and the toes' bend

- The ankle's limit is 13 degrees drawn up, the CDC's reference value. The runners' ankle goes to 23.5 and is above 13 from 12 to 27 per cent. At count 14 with the hip as measured: held to 13, the heel stands 18 to 46 mm up from 12 to 21 per cent, against 17 to 23 as measured; the height's largest difference is 40 mm against 35; the float is unchanged.
- The toes' bend. Bent, the toes are bent up by as much as the foot is tilted on its ball, so that they lie on the floor: 49 degrees at the leaving at count 14, one degree inside the model's limit of 50, which was itself set by eye. At counts up to 17 the ball and the toes read 0 mm at every listed per cent once the ball is down. At count 14 with stiff toes the body is 37 mm higher at the leaving than with bent ones. The data set has no angle of the toes; the bend would be set by the builder. Walking's file bends its toes by 20 degrees, from its text.
- The player itself does not hold a movement to the limits; the test of the files does, at every per cent of the drawn curve.

### Estimates and attacks by sub-agents

Reported evidence; the builder checked what it names.

Two sub-agents estimated the count at the same time, each without the builder's numbers and without the other's.

- A reckoning of the leg as stiff links, from the repository alone, in the plane and once more in three dimensions: the flat foot at 6 to 7, mid-stance alone 10, the body's height 11 to 14 by its mean error and 15 to 19 by its largest, the float 16 to 17 by heel and ball. Its pick 12, its range 7 to 19. It found the same failure at the landing at every count. With a shoe's sole of its own setting, and the hip held, its best largest difference in the height went from 29.5 mm, at count 19, to 19.0 mm, at count 17: about a third less. And from 12 to 18 per cent its linked leg carries the hip over the ankle at 2.7 metres a second against the belt's 3.5, which nobody here has explained. For the right foot at its landing its numbers agree with the builder's within 2 mm (71.1 and 16.8 mm at counts 0 and 4 against 69.8 and 17.0); elsewhere the two ways differ by up to about 8 mm.
- Published measures, read on the web: its pick 17, its range 13 to 21. The range is the sub-agent's own; the two sums in the [notes](/docs/workstreams/archive/2026/2026-12-10-feat-running/sources.md), "The pelvis's lean, read on 2026-12-09", give 17 and 13.7.

Three sceptic sub-agents attacked the first form of this section, which said that no single number fits, and two attacked the second, which said that the count is 14. What they showed, and what was done:

- R5's measure does not "test nothing": it fails at both ends. The ends were then measured.
- Every figure of the first form above count 10 had the hip held, unsaid, and the builder's own two runs without the hold pointed to 14. Rounds 4 and 5 followed.
- A pelvis whose lean changes was said to fit all three readings, with nothing measured behind it. Two sceptics tried it in stiff-links reckonings of their own, with the hip held: their variants ran from 19.6 to 68 mm for the height's largest difference, and the best three were 19.6 (a swing of 13 degrees), 21.7 (18 degrees) and 24.1 mm (8 degrees, inside the 8.7 of the study the builder read). So in their reckoning a lean that changes can do better than one count does here. Not tried in the app.
- The second form gave 14 without its conditions. Rounds 6 to 8 followed: the count is 18 with the hip held or with stiff toes, and none with both.
- The float is not a reading apart from the height, and the foot at the floor after the leaving speaks against 14. Both are said above.
- Some twenty figures that the kept rows did not carry as written, or carried under other conditions than the sentence named.

The third form, this one, was not attacked again.

### What it comes to

- The float gives 14 with the hip as measured and the toes bent, 18 with the hip held, 18 with stiff toes, and no count under the rules as approved. Of these only 14 keeps the heel under 2 centimetres in mid-stance. It lies inside both sub-agents' ranges.
- The body's height fits at none: 35 mm off at the landing at 14, and a rise and fall of 31 mm against 80.
- Why, is not established. What the model lacks, not told apart: the shoe; a pelvis whose lean changes within the stride and that drops to the side; the body's centre moving against the pelvis; the ankle's zero. The marker files of way 2 would measure the pelvis's lean.

Not covered: nothing was drawn or clicked as running, since no file exists, and the fit is that of the mean curve at every per cent, not of a file with keys. No run with a lean that changes through the stride, with a shoe, or with the pelvis's drop or turn was made in the app. No fit runner by runner or for the heel-landers alone, which the 39 allowed files would give. The foot's leaving was not tried earlier than 36 per cent. 26 rows of round 1 were not kept.

## Slice 2, the file: built and measured on 2026-12-09

After the owner session's answers of 2026-12-09 ([approval](/docs/workstreams/archive/2026/2026-12-10-feat-running/approval.md), the section of that date): count 14, the hip and the ankle as measured and past their limits where the track says so, the toes bent.

### What was built

- `tools/running/keys.mjs` writes the five tracks of `src/content/animations/running.json` out of `tools/running/measures.json`: a key at every fifth per cent and at every turning point of the mean curve, and more until the app's curve through the keys lies within 0.5 degrees of the mean at every whole per cent. Hip 24 keys (worst 0.23 degrees), knee 24 (0.49), ankle 23 (0.47); toes and big toe 10 each, set by the builder from the drawn foot's tilt, 48.4 degrees at the most, inside the limit of 50. The margin rests on the leaving at 36 per cent: at 37 the foot is tilted by 51.4 degrees, and the tool then stops and writes nothing.
- The rule for a track that passes a limit: the field `beyond` of a track (`src/content/animations.ts`), the test's `limitFaults` (`tests/stride.test.ts`) with a made-up track for each of its faults, the panel's list "Further than the sliders go", `state().stride.beyond`, and the guide's section "A track that goes further than the joint" with the ankle's track as the example. The test holds the number, the direction, the first word of the sources, and that the user's line names the number; whether the line gives the reason truly, a person reads.
- The hip passes its limit of 17 behind by 3.5 degrees, from 33.5 to 47.5 per cent by the half per cents of the stride's slider; the ankle its limit of 13 by 10.5, from 12 to 27.5 per cent. Walking has no such track; its file is unchanged.
- The rest of the file by hand: two sources, the stride's time, the ground from 0 to 36, four parts of the stride by plain arithmetic, one row of muscles (the quadriceps, from the builder's notes of 2026-12-04; the paper was not read again), nine entries of "Not shown".
- A fault of slice 1, found by the first link of a paused stride: a movement opened by a link was chosen before the layers had arrived, the floats were measured on feet that were not there, and the body stood 24 mm too high at the leaving and fell 41 mm at the landing. Now the floats and the pose are measured again when a layer arrives while a movement is chosen (`src/app.ts`, `queueUi`). No test covers it: it was tried by loading a link four times, in the narrow and in the wide window, and reading the floats (-24.4 to -40.9 and -25.0 to -40.9 each time).
- The panel's fixed sentence under "Not shown" was written for walking ("the angles at the named moments ... from the texts below, each row by the heading of its passage") and was untrue of running. It now reads the same for every movement, "the angles at the moments of the stride that the file names: from the sources below", and adds for a movement that leaves the ground that the lift "carries the body through the air while no foot is on the ground". So walking's panel shows a sentence with other words than the released one; its file, marks and measure are untouched.
- The debt item TD-003 for the marker files.

### The measure of the file

Made in the preview with the file and not with the mean curves: [rows](/docs/workstreams/archive/2026/2026-12-10-feat-running/trial/running-file-rows.txt), 200 poses, every half per cent, all kept. It was made twice: after the first build, and again after the sceptics' findings, when the file's texts had changed and its keys had not. The figures are the same.

- R5 and R2: while a foot is on the ground by the file, it is 0.0 mm above the floor at every half per cent; no foot is under the floor anywhere.
- The float: the body lands 16.5 mm lower than it left in the first float and 15.9 in the second; the force says 14.3. The trial with the mean curves had 16.1.
- The feet in the float. The trial had a foot at the floor's height for 4 of 13 per cents. With the file no foot is at 0 except at the leaving itself, but the foot that has left stays 0.9 to 3.2 mm above the floor from 36.5 to 41.5 per cent in the first float and 0.9 to 3.3 from 86.5 to 91.5 in the second, which no eye tells from standing, while the line says "No foot on the ground". It is 4.6 mm up at 42, 10.9 at 43 and 31.3 at 45. Why this differs from the trial was not isolated by a run. One difference is known: after the leaving the file has two keys for the toes, at 36 and 46, and the app's curve between them, where the trial brought the toes back in a straight line; the two differ by up to 4.7 degrees.
- The body's height: a rise and fall of 29.6 mm (highest at 40.5 per cent, lowest at 67.5 and 68) against the force's 79.7. Against the force's curve, the two laid over each other at their means, the largest difference is 35.3 mm over the right foot's stance, at the landing, 35.0 over both stances and 31.8 over the stride; each stretch has its own mean. The body is 5.8 mm higher at the landing than at 15 per cent, where the force says 59.7.
- The heel in the middle of stance: 17.1 to 18.3 mm above the floor from 12 to 18 per cent, 23.0 at 21. The foot lands on its heel: the heel is at 0 from 0 to 5 per cent.

### Looked at

In the app's browser pane, which was hidden: every look is a picture that the tool took of the page, and nothing here is a measure of speed.

- 380 by 719, by real clicks: "Move", then the button "Running" in "Movements": the view's numbers in the address stayed; "From the side": the body from its right side, the feet and the floor above the legend; paused at 0, 21, 36, 40 and 43; "Play" and "Pause"; a drag of the stride's slider from 61 to 42.5 per cent, where the line read "No foot on the ground", the view's numbers unchanged; a drag in the view turned it, as before; "Leave": the body at rest, the view unchanged. The list "Further than the sliders go" with its two lines, 356 pixels wide; no sideways overflow, also with the longer lines of the final file.
- 1280 by 800: opened by the link of a paused stride at 36; one real click, "From the side"; 36, 43 and 0 looked at, the two last set by script; no sideways overflow.
- What the sliders of hip and ankle show at such a pose: none is offered. While a movement is chosen the panel has the stride's slider alone; after "Leave" every joint is at rest and its sliders stand at rest.
- Seen and not changed: at 1280 by 800 the legend lies over the lower left corner of the view and hides the rear foot at the leaving. Walking was set by script to 57 per cent from the side in the same window, and its rear foot stands behind the legend too. At 380 the feet stand above the legend.
- Not tried: "From the front" by a click, the three speeds, a play watched for its smoothness, the keyboard on the slider, a real phone, a browser other than the app's pane.

### The sceptics on slice 2

Four sub-agents attacked the tree of `fab2cc5`, each one part: the code, the file's texts, the guide read as goal 8's agent will read it, and the written claims. Four more checked each finding against the repository. 41 findings, 37 held; two were ranked serious, both in words: the hip's line said "6.5 degrees at most" of a runner where 6.5 is the least of the mean curve, and the guide gave a later agent leave to pass a third limit and have the owner look afterwards, which the owner had not given. What was changed:

- The test: a number in quotes is a fault; the user's line must name the number; the number is the keys' furthest pass to a tenth of a degree, where it had half a degree of slack; a made-up track for the pass by nothing. `state().stride.beyond` lists the played tracks only.
- The tool: the toes are no longer cut off at their limit in silence, the tool stops; the stretches of the two lines go by half per cents; a write that would change more than the tracks writes nothing; a test ties the tool's leaving to the file's.
- The file: the two lines (the mean of 39 runners, the count as the builder's and not measured, the ankle's unsure zero); the muscle row (when the knee bends, what the 87 per cent belongs to, that the mark's end is not the muscle's rest, rectus femoris in midswing not marked); the part "swing, second half"; "Not shown" (the foot's tilt against the pelvis, the ankle's zero among the possible reasons, the conditions of 16 and 35 mm, the paper named).
- The guide: a pass needs the owner's yes before it is built; the hip is no pattern; what the ankle's pass cured and what it left; the test's real reach; the tool that writes running's keys; the handover's count.
- This section, the rows (all 200 kept), TD-003 and the README's line.

Held and not changed: the hip's pass is the builder's number on a measure, which the test cannot tell from a measured pass; it stands on the owner's word and is said in the line, the source and the guide. Not held, 4: that the leaving at 36 is presented as exact (the source gives the spread), that the example hides its cuts, that the guide draws no line between a measure and a text, and one on the stretches' ends, which the half per cents then settled.

The eight sub-agents' reports are not the builder's check: each change above was made and tested by the builder.

## Slice 3: the muscles, the credit, the framing; built and measured on 2026-12-10

After the owner session's look at slice 2 and its four answers of 2026-12-10 ([approval](/docs/workstreams/archive/2026/2026-12-10-feat-running/approval.md), the section on the look at slice 2). The paper was read again on that day; the builder's notes of it are in [sources](/docs/workstreams/archive/2026/2026-12-10-feat-running/sources.md), last section.

### What was built

- Nine rows of muscles in `src/content/animations/running.json`, each citing Novacheck's paper by its section: quadriceps 87 to 18; rectus femoris alone 57 to 79; hamstrings 68 to 18; gluteus maximus 68 to 18; gastrocnemius and soleus 87 to 18; tibialis anterior in two rows, 36 to 100 and 0 to 6, the second lengthening; psoas major and iliacus 18 to 68; gluteus medius 0 to 36. Seven are from the paper's sections on the measured activity (3 to 3.3); two, the hip's flexors and gluteus medius, follow the paper's reckoning from the joints' moments (5.3, 5.4), and each says so in its note.
- What a text gives and what the builder set. The paper gives one per cent for the measured activity, the quadriceps' beginning at 87. Every other end of a row, in all nine rows, is either a half of this file's time on or off the ground (0, 18, 36, 68), which the paper names in words and the builder reckoned, or a place that the builder chose and the row's note names: the middle third of swing for "midswing" (57 to 79), 6 per cent for "the first part of stance", the whole time off the ground for "in swing", "midstance" put at 18 for the quadriceps and the calf, and the calf's beginning, taken from the quadriceps because the paper says only that the times are "similar". The paper says the same "similar" of the hamstrings and the hip's extensors; their rows take the two halves that the paper names for what they do. That is the builder's choice between the two, and the hamstrings' note says so.
- Groups are written out from the app's own tables of the joints, and the note names the table: the quadriceps from the knee's "Straighten the knee", the hamstrings and gluteus maximus from the hip's "Move the thigh back", psoas major and iliacus from the hip's "Lift the thigh forwards", the two heads of the gastrocnemius as the ankle's table has them.
- Two entries of "Not shown" are new: that the quadriceps and the calf are not marked in the push although the paper has their force still there (sections 3 and 5.5), and that the muscles' times are coarse and from a stride of another length and speed. The entry "Only the quadriceps are marked yet" is gone. The trunk's entry cites section 4.1 again.
- The sentence on the ankle that the owner session found hard to read now says: "Where the ankle's zero lies in the data set is uncertain by 3 to 5 degrees." It stands in the tool, in the file's line for the ankle, in the guide's example and, in other words, in the first entry of "Not shown".
- "From the side" and "From the front" in a wide window: `legendShare` in `src/model/stride.ts`, used by `showStride`. On a narrow window, where the legend is a strip, the reckoning is word for word what it was. On a wide one the legend's height and 24 pixels are taken off below only where the feet would come under the legend's box, from the side or from the front: `showStride` reckons how far to the left the feet come at the most, with the swing's reach and 5 cm more counted in, and nothing is taken off where that is 8 pixels or more to the right of the box.
- The credit of the data set: the About dialog (static text in `index.html`), `DATA-LICENSE.md`, `docs/data-sources.md`, the README's licences and its new section "Running"; the help's entry "Running"; the scripting page, the architecture page and the guide. A test reads four places of the credit: the file's `sources`, the About dialog, `DATA-LICENSE.md` and `docs/data-sources.md`. The README and `tools/running/measures.json` carry the credit untested.
- Tests. For every listed movement a muscle is marked at every half per cent of the stride and just before and just after every row's end. Running's nine rows are held to their stretches, to their word for how the muscle works, to a section of the paper and to a note. The credit's test reads only the data set's own part of each of its four places and asks for the three authors, the title, the address of version 5 and the licence's address. The guide's example of the ankle is held to the file.

### Where this differs from the plan

- The calf begins at 87 per cent with the quadriceps. The plan had it "with" the hamstrings and the hip's extensors, from 68. The paper read again gives the calf no time of its own; its times are "similar" to those just described, which are the quadriceps', and its measured activity ends in midstance.
- "The hip's extensors" are drawn as gluteus maximus alone, beside the hamstrings' own row. That adductor magnus and tensor fasciae latae have no row is the owner session's sixth answer of 2026-12-04 and no departure; the [sources](/docs/workstreams/archive/2026/2026-12-10-feat-running/sources.md), last section, say why.
- "The hip's flexors" are drawn as psoas major and iliacus, the one row of the app's table that holds the psoas, which the paper names; the iliacus is marked on the table's word, not on the paper's. The table's other flexors are not marked as flexors.
- Tibialis anterior has two rows: the paper gives it two tasks, to draw the foot up in swing and to control the lowering of the forefoot after the landing, the second lengthening. The first row has no word for how the muscle works, because the notes of the paper have none for it.
- The plan said that each row names the copy of the paper that was read. It is named once, under the file's `sources`, and each row cites the paper by its section.
- The plan put the paper's measured activity "at 3.2 m/s". Read again, that activity is from an older study whose stride took 0.6 seconds; 3.2 metres a second is the speed of the paper's own runners. The last entry of "Not shown" keeps the two apart.
- No row was sharpened from Physiopedia: no per cent in the file is uncited for that reason.
- The line that a missing mark is not a resting muscle is an entry of "Not shown", which the panel shows under the list, and a sentence of the help and of the README; it is not a fixed line of the panel.

### The count for R3

- Keys: 91. 71 cite the data set: hip 24, knee 24, ankle 23. The hip's 24 carry the builder's count of 14 degrees on top of the measure. 20 are set by the builder: the toes 10 and the big toe 10.
- Rows of muscles: 9, each citing the paper and its section; none is set by the builder alone. One end of one row is a number of the paper, the quadriceps' beginning. Every other end is a half that the builder reckoned or a place that the builder chose, and each row's note says which.
- The stride's time cites the table of the data set's paper, which is of 28 runners; the files hold no time. The time on the ground cites the data set. The four parts of the stride are the builder's arithmetic.
- "Not shown": 10 entries; 6 by the builder, 3 cite the paper, 1 the data set.
- Two tracks pass a limit of the model's joint, as in slice 2: the hip by 3.5 degrees and the ankle by 10.5.
- R7 says "only worked-out angles". The repository holds more than angles, all of it worked out and none of it a runner's own curve: in `tools/running/measures.json` the mean angles and their spread between the runners, the mean upward force and the rise reckoned from it, and the leaving of the foot with its spread, its least and its greatest, each of these two one runner's number; in `running.json` a few counts read from the data set's list of its runners and the stride's time from the paper's table. `DATA-LICENSE.md` names them. So R7 is met as "only worked-out numbers", not to the letter.

### The body's look while it plays

The owner session asked whether any per cent is left without a mark. None is, in running or in walking: at every half per cent each leg has at least one row at work (running: at least two on each leg; walking: 11 to 25 marked parts at once, running 8 to 16). So the drawing was not changed. The mechanism is in `BodyModel.setMarks`: an empty set of marks ends the see-through look. A test now fails for any listed movement that leaves a place without a row, and the guide says why. Played at 380 by 719 and at 1280 by 800, the pictures taken while it played all show the body see-through with marks.

### "From the side" and "From the front" in a wide window

Measured in the preview: by real clicks on the buttons at 380 by 719, 1024 by 768 and 1280 by 800, and at the other sizes by `showStride`, which is what the buttons call. First on the tree of `2364dee`, then after each of the two repairs below; the last time on the tree of the commit that holds this text, and the numbers here are that last measure's.

- 1280 by 800, the view 720 by 725, the legend a box 250 by 175 in the lower left corner. Before: the view `-2.6036,0.8649,0.1008,-0.0006,0.8649,0.1008`. After the click: `-3.3799,0.569,0.1008,-0.0006,0.569,0.1008`. The floor's lowest point is drawn 11 pixels above the legend's upper edge (578.1 against 589.4). The body is drawn at 77 per cent of its former size.
- Nothing of the body under the legend at 1280 by 800 from the side: at every half per cent of the stride the legend's rectangle was sampled every 6 pixels with `app.partAt`, 243,600 picks, and none met a part; so for walking on the tree of `0c586dd`, every 8 pixels, 136,400 picks. The same sampling with the former view met a part at 77 of the 100 whole per cents of running and at 59 of walking's, so the sampling does find what the legend hid.
- "From the front" at 1280 by 800: `-0.0007,0.8649,2.9163,-0.0007,0.8649,0.1008`, the body at full size with nothing taken off: the feet come to 293 pixels from the left, clear of the box, which ends at 260. That is what the release's code gives for a box by reckoning; the front was not measured in slice 2 or on the release. No part under the legend at any half per cent of running. The floor's near left corner lies under the legend there.
- 380 by 719, the view 380 by 253, the legend a strip 368 by 39: the click gives `-3.1457,0.6583,0.1008,-0.0006,0.6583,0.1008`, the numbers of slice 2's links; "From the front" gives `-0.0006,0.6583,3.4584,-0.0007,0.6583,0.1008`, which slice 2 did not measure and which was the same before and after both repairs. Both read again by clicks after the last repair. No part under the legend at any half per cent of running and of walking from the side, and of running from the front (on the tree of `0c586dd`).
- The three conditions. A link that carried the view `-2.2,0.9,0.3,0,0.9,0.1` showed that view until the click, and so did a link with the former wide view. Choosing a movement, leaving it, the play, the slider and the speeds left the view's numbers as they were. At 380 by 719 the picture is the one of slice 2.
- A fault of the first build, found by the builder at 820 by 760 and repaired. Between 761 and 900 pixels of width the panel stands under the view, which is then low and broad (820 by 351), and the legend is still a box 250 by 175 in its left corner. The first build took the legend's height off there too, up to its limit of four tenths: the body was drawn at 64 per cent of its size (the view `-4.0626,0.3089,0.1008`), although the feet never come under the legend at that size. Now the app first reckons where the feet would come to at the most (299 pixels from the left there from the side, the box ending at 260; in the view 720 by 725 they come to 130) and takes the legend's height off only where they would come under the box. At 820 by 760 the side now gives `-2.6036,0.8649,0.1008,-0.0006,0.8649,0.1008` and the front `-0.0006,0.8649,2.9163,-0.0007,0.8649,0.1008`, the body at full size; no part under the legend at any half per cent of running from either side (243,600 picks each), nor of walking from the side (on the tree of `0c586dd`). The floor's rear corner lies under the legend's last 19 pixels there.
- A second fault, found by a sceptic and seen by the builder in a picture, and repaired. At 1024 by 768 the view is 464 by 693, and "From the front" set the right leg and foot under the legend's box; the release does the same for walking. Now the front is treated as the side is. From the front the feet, taken as the parts that lie wholly below 0.15 m, come to 168 pixels from the left there, and the legend's height is taken off: the click gives `-0.0007,0.5472,3.75,-0.0007,0.5472,0.1008`, the body at 77 per cent of its former size. No part under the legend: running at the 100 whole per cents (68,200 picks), walking at every half per cent (243,600 picks). From the side at that size: `-3.4373,0.5472,0.1008,-0.0006,0.5472,0.1008`, no part under the legend, counted in the same way for both.
- On either side of the rule's threshold, where the body stays at full size: from the side at 1560 by 800 (the view 1000 by 725, the feet 270 pixels from the left) and at 1600 by 800 (290); from the front at 1232 by 800 (the view 672 by 725, the feet 269), for running and for walking. No part under the legend at any half per cent in any of them (243,600 picks each).
- Limits. The share taken off is at most four tenths of the view's height: in a wide window whose view is lower than about 500 pixels and narrow enough for the feet to come under the box, the floor's near edge can still touch the legend. Where nothing is taken off, the floor, not the body, can lie under the legend: its rear corner by 19 pixels at 820 by 760; a checker reckons 65 pixels at 1920 by 1080, which the builder did not measure. The feet's reach is reckoned from the standing body's box and one fixed reach of the swing, 0.45 m, not from the movement that is chosen: a movement with a longer step would need it raised. The tests hold `legendShare` alone, not the reckoning of the feet in `showStride`. Not tried: a window wider than 1600 pixels or higher than 800; a window 901 to 976 pixels wide, where the stylesheet makes the legend a box but its width against the narrow view counts it as a strip, as in the release.

### Walking with its hip not held

The owner session asked for it once, numbers only. Made in the preview on the tree of `1821e2d`; walking's file was not changed, and its hip's key at 50 per cent was set from 17 to 20 degrees behind in the page's memory alone and set back. All 200 rows of both runs: [rows](/docs/workstreams/archive/2026/2026-12-10-feat-running/trial/walking-hip-not-held.txt).

- The landing foot at the landing: 28.4 mm above the floor as released, 15.7 with the hip not held (the left foot at 50 per cent: 28.9 and 16.2).
- It reaches the floor at 6.5 per cent as released, at 5.5 not held.
- The rear foot, which the texts keep down until 12 per cent, leaves the floor at 6.5 as released and rises to 18.3 mm by 11.5; not held it leaves at 5.5 and rises to 20.0 by 10.
- In single support the standing foot is off the floor while the swinging foot is the lower one. The right foot standing, from 30.5 to 38 per cent: up to 7.6 mm at 33.5 as released, up to 10.3 at 34 not held. The left foot standing: from 80 to 88 per cent and up to 10.1 mm at 83 as released; from 80 to 88.5 and up to 12.6 at 83.5 not held.
- The body's rise and fall: 35.8 mm as released, 39.6 not held.
- No foot under the floor in either run. A third run with the key back gave the first run's rows.
- After slice 3's changes walking was measured once more, chosen by a click: its 200 rows are the released run's, figure for figure, and its file is byte for byte that of the release tag `live-2026-12-08`.

### Looked at

In the app's browser pane, which was hidden: every look is a picture that the tool took of the page, and the pane draws a frame only when a picture is taken. Nothing here says how smooth the play looks to a person.

- 380 by 719, by real clicks: a link of running at 36 per cent; "From the side"; "Play" and "Pause"; a click on the slider's middle, which set 50 per cent; "From the front"; "Leave", after which the body is solid and at rest and the address has no stride; "Walking" under "Movements", which left the view where it was; "From the side" for walking; "About", which shows the data set's credit with its two links inside the dialog's width; "Help", which shows the entry "Running". No sideways overflow of the page, the panel or the dialogs.
- The three speeds, set by the tool's form fill on the list and not by a click in the list: while playing, a stride took 0.705 seconds as in life, 1.401 at half speed and 2.824 at a quarter, timed over 0.9 to 1.3 seconds each.
- 1280 by 800, by real clicks: "From the side", "Play", "Pause", "From the front". The marks change on both legs; no sideways overflow.
- Running's 200 rows, measured again on the tree of `2364dee`: figure for figure those of slice 2 ([rows](/docs/workstreams/archive/2026/2026-12-10-feat-running/trial/running-file-rows.txt)). No standing foot off the floor, none under it.
- The list of rows is long: at 380 by 719 the panel under the slider is about 4,700 pixels high at 3 per cent of the stride, with six rows on the right leg and two on the left. While it plays the list is built anew where a row begins or ends, 14 times in a stride of running; walking's is, 12 times. It lies below the fold at this size. Not changed.
- Not tried: the keyboard on the slider and the buttons, a real phone, a browser other than the app's pane, the skin and the other layers switched on, a play watched by a person, the speeds by a click in the list, a window wider than 1600 pixels.

### For the release's receipt

The owner session's word of 2026-12-10: name the fixed sentence under "Not shown" in the release's notes as a change of walking's panel. Version 0.6.0 said "the angles at the named moments of the stride: from the texts below, each row by the heading of its passage"; it now says "the angles at the moments of the stride that the file names: from the sources below, each by the place that it names there". Two more changes reach walking. "From the side" and "From the front" draw the body smaller, with the feet and the floor above the legend, in a wide window where the feet would otherwise come under the legend's box, for example from the side at 1280 by 800 and from the front at 1024 by 768; elsewhere they are as released. And a movement opened by a link is posed again when its layers arrive. Walking's file, marks and floor measure are as released.

### Checks

- `npm run check` on the tree of the commit that holds this text: the types, 314 tests in 15 files and the build. Passed. `npm run smoke`: passed on the tree of `7038517`, which differs from this one in two test lines and in notes.
- The time to work out one pose, which R9 leaves to the builder: 41.45 ms a call of `setStride`, over 400 calls at 380 by 719 in the hidden pane, on the tree of `0c586dd`; the code of the pose has not changed since. Poses a second as drawn were not measured: the pane draws only when a picture is taken.
- R4, the knee against Novacheck's words, worked out on 2026-12-10 from the kept [rows](/docs/workstreams/archive/2026/2026-12-10-feat-running/trial/running-file-rows.txt) of the file. His text has the knee bend to about 45 degrees as the weight is taken, stretch to about 25 in the push and bend to about 90 in swing; his own runners ran at 3.2 metres a second. The file: 43.8 at 15 per cent, 13.6 at the leaving, 106.5 at 68 per cent. So the drawn knee is 11 degrees straighter at the leaving and 16 more bent in swing than his words; for the swing the data set's own paper has 108.68 at 3.5 metres a second. Toe-off: his 39 per cent, the file's 36. The other parts of R4 are in slice 0 and in "Slice 2, the file".

### The sceptics on slice 3

Reported by sub-agents, not the builder's check. Four sceptics attacked the tree of `ca3f231`: the rows of muscles, the texts of the credit, the written claims and the code. Four checkers then judged each finding against the repository; two of them ran a second time, after a usage limit had cut them off.

- 63 findings, 53 of which the checkers held: the rows 16 of 18, the credit 14 of 21, the claims 14 of 14, the code 9 of 10. The checkers added 12 points of their own.
- Eight were ranked serious by a sceptic. Four on the rows: no test held a row's end; "shortening" stood on tibialis anterior in the swing as the paper's, which the notes do not bear; "seven rows follow the measured activity" said more than the notes bear for the hamstrings and gluteus maximus; the flexors' note was untrue of the file. Two on the credit: its test read whole documents, so a credit could vanish unseen; `DATA-LICENSE.md` named less than the files hold. One on the claims: walking's numbers in single support gave the better leg only. One on the code: the same missing test of the rows' ends.
- The builder checked each held finding against the tree and changed it, with a test where a test could hold it, in `7038517` and in the commit that holds this text. One finding of the code, the right leg under the legend from the front at 1024 by 768, the builder saw in a picture before changing the framing.
- Left for the close of the goal: the roadmap's line on the download still gives the allowance of 2026-12-04 without the narrowing of 2026-12-08; the release's runbook has no check for running yet.
- Left as they are: the stride's reach in `showStride` as one fixed number; `pdftotext` not in the list of software, which names what the project installed.

### Git and the cache

`git ls-files .cache` and `git status --short .cache` print nothing: none of the data set's files is tracked or staged. No copy of Novacheck's paper is kept: what the reading of 2026-12-10 left in the session's folders outside the repository was removed.
