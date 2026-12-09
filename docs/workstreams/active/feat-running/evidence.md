# Running: what was measured

Measures of goal 9, slice by slice, each with its date, its revision and what it does not cover. The plan is [plan.md](/docs/workstreams/active/feat-running/plan.md).

## Slice 1, the float in the player

Built before slice 0 because it needs none of the data set. Measured on 2026-12-04 by the builder, on the working tree that became the commit after `f404607`, in the app's browser pane at 380 by 719 unless said.

### The made-up movement

No real movement with a float exists yet. The trial used [hop-test.json](/docs/workstreams/active/feat-running/trial/hop-test.json): walking's angles and rows, a stride of 0.7 seconds, and `ground` from 0 to 35. It is not a movement of a body; walking's legs do not push off. It was put into the app's list for the trial and taken out again before the checks and the commit.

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

On the working tree on top of `07f0fa0`, whose code is that of `75a894e`, in the preview, with the app's own posing and the model's bones. For each run the stride was drawn from the mean curves of [measures.json](/tools/running/measures.json), the hip less the count, at every whole per cent, and the lowest point of the heel bone, of the bones of the ball and of the toes of both feet was read. The script in its last form: [floor-measure.js](/docs/workstreams/active/feat-running/trial/floor-measure.js); run again for count 14 it gave a kept row digit for digit. The kept rows: [floor-results.txt](/docs/workstreams/active/feat-running/trial/floor-results.txt), 81 of 107 runs; of round 1 four rows and two sentences are kept.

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
- Published measures, read on the web: its pick 17, its range 13 to 21. The range is the sub-agent's own; the two sums in the [notes](/docs/workstreams/active/feat-running/sources.md), "The pelvis's lean, read on 2026-12-09", give 17 and 13.7.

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
