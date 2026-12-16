# Running: notes of the sources

What was read for goal 9, where, and what it says. Numbers and facts only; no wording and no figure of a text is kept here. The plan is [plan.md](/docs/workstreams/archive/2026/2026-12-10-feat-running/plan.md).

What goal 6 had already read of running, with its places, stays in its archive and is not repeated: the [notes of goal 6](/docs/workstreams/archive/2026/2026-12-04-feat-walking-running/sources.md), "Running: what goal 9 takes over" and under it "Two texts read on 2026-12-04" (Physiopedia's page and Novacheck's review, section by section).

## The data set, read on 2026-12-04 in the browser pane

Fukuchi, Fukuchi and Duarte, "A public data set of running biomechanics and the effects of running speed on lower extremity kinematics and kinetics", Figshare, doi 10.6084/m9.figshare.4543435. Nothing was downloaded. The page and the list of its files were read; no file was opened.

- Asked on 2026-12-10: the address `https://doi.org/10.6084/m9.figshare.4543435.v5` is answered by the resolver with a redirect to the data set's page at Figshare, its path ending in `/4543435/5`. Only that answer was read, not the page again. The credits use this address since slice 3.
- The page: version 5, posted 2023-03-02; licence CC BY 4.0; "Download all" 770.58 MB; 428 files, each with its own "Download file". Its text: raw and processed signals of 39 runners, in two formats; a table of the runners; treadmill, three speeds, 2.5, 3.5 and 4.5 m/s, in standard neutral shoes.
- The list of files, as Figshare's own listing gives it, 770.76 MB in all:
  - `RBDSnnnprocessed.txt`: 39 files, 4.41 MB together.
  - `RBDSinfo.txt`: listed twice, 0.11 and 0.14 MB; `RBDSinfo.xlsx`: twice.
  - `RBDSnnnrunT35markers.txt`: 39 files, 138 MB. `RBDSnnnstatic.txt`: 39 files, 26 MB.
  - `RBDSnnnrunT25markers.txt` and `RBDSnnnrunT45markers.txt`: 31 files each, 108 MB each.
  - The ground's forces, three speeds: 31, 39 and 31 files, 41 MB together.
  - The same trials in the format c3d: 142 files, 345 MB.
  - A model file and a pipeline file of the program Visual 3D.
- So every one of the 39 ran at 3.5 m/s, and 31 at the two other speeds.

## The paper of the data set, read on 2026-12-04 in the browser pane

Fukuchi, Fukuchi and Duarte, PeerJ 5:e3298, 2017, https://peerj.com/articles/3298/. The fetcher had been refused; the pane was let in. The optional cookies were declined. Read: the methods, the results on the files, the table of results. The figures were not read.

- It describes 28 runners; the data set's version 5 has 39. Regular runners, more than 20 km a week.
- The angles: Cardan angles of the lower segment against the upper one, the bending first. So the hip is the thigh against the pelvis. The pelvis and both legs were measured; nothing above the pelvis.
- Landing and leaving of a foot: where the ground's upward force crosses 20 newtons.
- A processed file (section "Processed data", Table 3): one tab-separated table of 101 rows, one for each per cent of the stride, and 145 columns: the per cent; then for each of three speeds and two legs 24 columns: the angles of hip, knee and ankle in three planes (9), the joints' moments (9), the ground's force in three directions in newtons per kilogram (3), the joints' power in the plane of running (3). Means over the strides of a trial. The pelvis's angle is not among them.
- Its Table 4, 28 runners, at 3.5 m/s, mean and spread: the stride 2.46 m (0.15); 85.68 strides a minute (5.27), which is 0.70 seconds a stride; the hip at most 52.76 degrees bent (5.75) and 7.95 stretched (4.58); the knee at most 108.68 bent (10.65). At 2.5 m/s: 80.82 strides a minute, hip 43.75 and 3.58, knee 93.52. At 4.5 m/s: 91.74 strides a minute, hip 60.50 and 11.75.

## What follows for the plan, the builder's reading

- The plan needs the 39 processed files and the newer `RBDSinfo.txt`, about 4.6 MB. The marker files at 3.5 m/s and the standing trials, 164 MB, only if the floor does not settle the hip's count, and only on a later word of the owner session.
- The paper's Table 4 is the check on my reading of the columns: if the mean curve's peaks at 3.5 m/s are not near 52.76, 7.95 and 108.68, I have the wrong columns or the wrong sign. The 11 runners added since the paper may move the means a little.
- The hip's count is not settled by the processed files. A number has to come off the hip's curve for a pelvis that stands upright, and the floor has to find it.
- The body's rise and fall can be had without any angle: the upward force in newtons per kilogram, less gravity, is the body's upward acceleration; summed twice over a stride of 0.70 seconds it gives the height of the body's centre through the stride, up to a constant. That is the check on the arc of a free fall that the plan proposes for the time when no foot is on the ground.
- Novacheck's own measures are at 3.2 m/s, with toe-off at 39 per cent; the data set's nearest speed is 3.5.

## The download, refused on 2026-12-04

After the owner session's approval the builder read Figshare's own listing of the files once more and named 40 of them: the 39 `RBDSnnnprocessed.txt` and the newer `RBDSinfo.txt` (142,235 bytes). The command that would have fetched them into `.cache/rbds/` was refused by the permission check of the builder's session. The builder stopped and tried no other way. No file of the data set is on this machine; `.cache/rbds/` does not exist. The human's allowance was given in the owner session; lifting the refusal in the builder's session is the human's.

Later on 2026-12-04 the owner session passed on the human's word for the download, typed in the owner session. The builder tried the same command once more; its session refused it again, with the same text. Nothing was fetched. The 40 files, each with its size, its checksum and its address as the listing gives them: [files.txt](/tools/running/files.txt).

## The zero of the knee and of the ankle, from the paper only

The owner session asked how the standing trial was used. Read again on 2026-12-04 in the paper's methods; `RBDSinfo.txt` could not be read, see above.

- The standing trial is a calibration. The runner stands for one second with the feet set by a template, and the markers on the bony landmarks are recorded; from them the frames of the pelvis, thigh, shank and foot are set.
- The angles are Cardan angles between those frames. The paper does not say that the angles of the standing trial were taken off, or that the standing body reads zero.
- The builder's reading, not verified: the knee and the ankle are then counted between measured frames, not from this model's standing body, as the hip is. A standing runner's knee is likely to read a few degrees and the ankle may read more, by how the foot's frame is laid.
- So the floor may have three numbers to find and not one. Slice 0 says which were found and how well they fit. Two checks need no floor: the knee's least bend through the stride, against Novacheck's words; and the ankle's angle at the middle of stance. If one number a joint does not do, the owner session is asked.
- The standing trials themselves, `RBDSnnnstatic.txt`, would settle it, but they are marker files: only on a later word of the owner session.

## The files, fetched and opened on 2026-12-08

On the human's own word of 2026-12-08, typed in the builder's session, the 40 files of [files.txt](/tools/running/files.txt) were fetched into `.cache/rbds/`: 4,550,973 bytes, each file's size and checksum as the listing gives them. Nothing else of the data set was fetched. Git tracks none of them.

What the files are, beyond what the paper says:

- 39 processed files, one for a runner. 31 have 145 columns, three speeds; 8 (the runners 31 and 33 to 39) have 49, the speed 3.5 m/s alone. So 39 ran at 3.5 m/s and 31 at the two other speeds. Columns are read by their names.
- Two makes of file. The runners 1 to 28: a missing number is written `NaN`, and the force is missing at 100 per cent. The runners 29 to 39: a missing number is an empty field, and the force is there again at 100 per cent.
- The angles, moments and powers have a number at every per cent. The ground's force has numbers only while the foot is on the ground: from 0 up to some per cent, and none after. No number that is there lies under the paper's 20 newtons.
- Four left legs, of the runners 36 to 39, hold no force as the paper describes it: a number at every per cent, about 1,500 to 1,900 newtons a kilogram, which is 123,456 newtons divided by the runner's mass. Their moments and powers are spoiled with it. Their angles are sound. The tool leaves the force of these four legs out and keeps their angles.
- The bending in the plane of running is the angle about the axis called Z, for hip, knee and ankle: the only one with a wide range. A bent hip and knee and a foot drawn up are positive. The upward force is Y.
- `RBDSinfo.txt` has one row for each file of the whole data set, 420 rows, 50 columns: the runner, the file, age, height, mass, sex, how and where the runner trains, injuries, shoes, how the foot lands at each speed, some measures of the hip's reach. It says nothing of the standing trial or of where an angle counts from. Over the 39 runners: 38 men and one woman; age 34.4 (6.9), height 175.8 cm (7.1), mass 70.5 kg (8.9); 14 with an injury written down. How the feet land at 3.5 m/s: on the heel with both feet 21 runners, on the middle 3, on the forefoot 5, the two feet differently 10.

## The numbers at 3.5 m/s, worked out on 2026-12-08

The tool `tools/running/measures.mjs` works them out and writes the means into `tools/running/measures.json`. A runner's curve is the mean of the two legs, each over its own stride from its own landing; the data set's curve is the mean of the 39 runners' curves.

- The paper's Table 4 is found again in the files to the last digit, mean and spread, from the right leg alone of the runners 1 to 28: hip 52.76 (5.75) bent and 7.95 (4.58) stretched, knee 108.68 (10.65) bent. So the columns and the signs are read as the paper means them, and the paper's 28 runners are the first 28.
- The hip, as the data set counts it, thigh against pelvis: 38.0 bent at the landing, least at 39 per cent with 6.5 beyond straight, most at 83 per cent with 52.5 bent. Each runner's own most and least, both legs, 39 runners: 52.8 (4.8) and 7.3 beyond straight (5.2).
- The knee: 11.2 bent at the landing, 43.8 at 15 per cent while the weight is taken, 13.6 at 36 per cent in the push, 106.5 at 68 per cent in swing, 10.6 at 99 per cent. Each runner's own most: 106.9 (10.6); own least: 8.2 (4.8).
- The ankle: 4.0 drawn up at the landing, 1.2 at 4 per cent, 23.5 drawn up at 21 per cent, through zero at 31, 21.6 pointed down at 41 per cent, through zero again at 77, about 5 drawn up before the landing. The ankle at the landing is where the runners differ most: a spread of 7.6 degrees.
- When the foot leaves: the first per cent without a force is 36.5 on average (spread 2.2 between runners, from 30.5 to 41.5); the last per cent with one is 35.5. A sub-agent that tried to refute the numbers holds that the true leaving is earlier still, about 34.8: a file's curve is a mean over strides, and its last numbers look like the mean of the longer strides only. That is its estimate, not a measure. What is known: not later than 36.5.
- The body's weight is nearly found again: the mean over the stride of the upward force of both legs is 9.69 newtons a kilogram against 9.81. The runners 1 to 28 fall short by 1.8 per cent, the later ones not; why is not known.
- The body's rise and fall by the force alone, for a stride of 0.70 seconds and the left leg half a stride after the right: a range of 80 millimetres. The centre is 18 mm above its mean at the landing, sinks to 42 below at 15 per cent, is 32 above when the foot leaves at 36, tops at 38 above at 41 per cent and is back at 18 above when the other foot lands. So the body leaves the ground still rising, gains only about 6 mm more, and lands about 14 mm lower than it left. Two sub-agents found ranges of 80.8 and 80.9 mm by two other ways of summing, for the 35 runners with two sound legs. If the legs are not exactly half a stride apart the range is greater: one per cent of difference adds 5 to 6 mm.

## Against Novacheck's words

His measures are at 3.2 m/s, of other people. The knee: he has about 45 while the weight is taken, about 25 in the push and about 90 in swing; the data set has 43.8, 13.6 and 106.5. The first agrees; in the push the data set's knee is 11 degrees straighter, in swing 17 more bent. His toe-off is at 39 per cent; the data set's is at 36.5 or before, and by the same measure at its other speeds it would be about 37.5 at 3.2 m/s. The order and the shape agree. Why the sizes differ the files cannot tell: other people, another speed, a treadmill, another zero.

## The zero of each angle, after the files

Asked by the owner session. `RBDSinfo.txt` is silent. A sub-agent read what could be read on the web: the paper's text again through Europe PMC, Figshare's description, a maker's notes on the program's usual running model. Several sites refused it and were left. The paper names the model file of the program as the place where the segments are defined; that file is in the data set and is not among the files allowed.

- The knee: counted from the straight knee, within a few degrees. The least bend is 8 to 14 degrees, as a running knee is; five legs read a few degrees under zero, down to 6, which looks like each runner's own standing knee and not like another count.
- The ankle: counted from about the standing right angle. A great offset is shut out by the curve itself: drawn up by 23 over the standing foot, pointed down by 22 after the push, near zero in swing. But the zero is unsure by 3 to 5 degrees. The paper's table at all three speeds reads the ankle 3.4 degrees higher than the files of its own 28 runners, and the 11 later runners read 4 to 5 degrees higher than the first 28 through the whole curve.
- The hip: cannot be told from the running curves. It is the thigh against a pelvis that leans forward, by an amount that only the model file or the standing trials would give; makers of such models name 15 to 20 degrees for their own. The floor has to find it, as in walking.
- So the floor has one number to find, the hip's, and two to confirm: a knee and an ankle taken as the data set counts them. How well that fits: [evidence](/docs/workstreams/archive/2026/2026-12-10-feat-running/evidence.md), "Other zeros for the ankle and the knee".

## The pelvis's lean, read on 2026-12-09

Why it was looked for: the hip's count is the pelvis's lean in the data set's own frame, which is what a standing body reads at the hip and what the pelvis leans further in running.

Read by the builder itself, in the browser pane, at PubMed Central:

- Kovse and others, "Alterations in pelvic kinematics with speed, incline, and fatigue in female runners", Frontiers in Sports and Active Living 7:1721641, 2026, https://pmc.ncbi.nlm.nih.gov/articles/PMC12852323/. 22 women, all landing on the heel, on a treadmill. The pelvis's plane is laid through the two front spines of the hip bone and the second sacral vertebra, and its lean is counted against the room. At 12 km/h on the level, before tiring: 21.4 degrees forward at the landing (spread 4.5), 22.3 at the leaving, 23.8 at most, and a swing of 8.7 degrees (1.8) within the stride. At 10 km/h 20.6, 21.2, 22.6 and 8.2. So the lean at the landing and at the leaving is 1.4 to 2.4 degrees under its greatest, and its least is 6 to 7 degrees under them, somewhere in the stride; the table does not say where. Other runners, another plane than the data set's; no number of it goes into a file.

Reported by a sub-agent, not read by the builder:

- The data set's paper, read by it at PubMed Central: the frames of the segments are anatomical, after Cappozzo 1995, built from a standing trial of one second; the paper nowhere says that the angles were set to zero in standing. So a standing body may read about 10 degrees at the hip. Which markers carry the pelvis's frame in the data set's own model file is not stated.
- The standing pelvis, from front spine to back spine: 9 to 12 degrees forward by two studies of living people, 13 (spread 5) on 30 pelves (Preece and others 2008).
- The thigh against the upright at the landing: 21 degrees at 12 km/h in 15 middle-distance runners (Hanley and others 2024, an abstract; how the angle is counted is not said there); 24.3 in 97 runners at 10 to 12 km/h (Folland and others 2017; seen by it only in a search result's snippet).
- Men at 16 km/h: a lean of 19.0 degrees on average, between 12.5 and 24.8 within a step, a swing of 12.3 degrees (Kubo and others 2024).
- Not read by anyone here: Schache's papers of 2000 to 2003 and Novacheck's numbers for the pelvis.

With the data set's hip of 38.0 at the landing, a thigh of 21 there is a count of 17, a thigh of 24.3 a count of 13.7.

## Novacheck, read again on 2026-12-10 for the rows of muscles

The same copy as on 2026-12-04, at the physiotherapist's site (`niccostiff.co.uk`, not the publisher's): the fetcher was served the file, and its text was extracted with `pdftotext` outside the repository. Read by the builder in this session: sections 2 to 5.5, with the captions of Figures 2 to 6 and 9; the figures themselves are pictures and were not read. The file that the fetcher left in the session's folder and the two extracts were removed after the reading; no copy is kept. What follows is in the builder's words.

Section 3, "EMG", its opening:

- The measured activity is shown in the paper's Figure 4, adapted from Mann and Hagy: bars, which were not read.
- Muscles are most active shortly before and shortly after the landing, less around the leaving.
- About 50 milliseconds lie between the beginning of the measured activity and the muscle's force.
- The measured activity of the calf (gastrocnemius with soleus) and of the quadriceps ends in midstance. The paper warns that this must not mislead: the muscle's force is still there after the measured activity has ended.

Section 3.1:

- The quadriceps and rectus femoris are both active from late swing to midstance: they make the leg ready for the landing and take up its shock.
- The cycle of the figure's data takes 0.6 seconds. The quadriceps begin at 87 per cent, 78 milliseconds before the landing.
- In midswing only rectus femoris is active: it holds back the shank's swing to the rear while the knee bends. No per cent is given.

Section 3.2:

- The hamstrings, the hip's extensors and the calf have times of activity "similar" to those just described. So the measured times of all three are given by reference to the quadriceps' and by no number of their own.
- The hamstrings and the hip's extensors stretch the hip in the second half of swing and the first half of stance. The hamstrings also brake the shank as the knee straightens just before the landing.
- The hamstrings and the calf work both while lengthening and while shortening; the hip's extensors probably only while shortening.

Section 3.3:

- Tibialis anterior draws the foot up in swing, so that it clears the ground; it lets the heel land first; and it controls how the forefoot is lowered in the first part of stance, lengthening. No per cent.

Section 4.1, beyond the notes of 2026-12-04:

- With speed the pelvis and the trunk tilt further forward; no degrees. So the lean stands in 4.1, as the file's first form had it.
- Running lands on the heel; sprinting on the forefoot.

Section 5.3, the joints' moments and powers in the plane of the stride. These are reckoned from the movement and the ground's force, and are not measured activity:

- The forefoot is lowered under the control of the muscles at the front of the shin, which lengthen. The ankle's moment turns to the calf's side at 5 to 10 per cent of the cycle.
- At the knee the hamstrings lead in the second half of swing, and the quadriceps from shortly after the landing. While the knee bends after the landing the quadriceps lengthen and take up the shock. In the second half of stance the knee straightens, the quadriceps shorten and give power.
- In early swing rectus femoris lengthens and keeps the knee from bending too far. In late swing the hamstrings lengthen and control the shank.
- At the hip the extensors lead shortly before and after the landing. The flexors lead from the second half of stance through the first half of swing. After the hip's greatest bend, in the second half of swing, the extensors shorten and stretch the hip, and go on giving power through the first half of stance. Then the flexors brake the thigh that swings back; the tendon of the psoas is stretched, and what it took up comes back at toe-off.

Section 5.4, the moments seen from the front: through stance the hip's abductors hold, chiefly gluteus medius: lengthening in the first part, while the hip gives way inward, and shortening in the push.

Section 5.5, what the paper concludes from the moments:

- Power comes from the hip's extensors in the second half of swing and the first half of stance; from the hip's flexors after toe-off; and from the knee's extensors, the hip's abductors and the calf in the pushing part of stance.
- The hamstrings and gluteus maximus are named for the hip's stretching. In the second half of stance the quadriceps and the calf push the body forward. The psoas pulls the thigh forward into swing.
- The arms: their role in words, lift and a counterweight to the legs; no angles.

What this changes against the plan of 2026-12-04:

- The plan put the calf "with" the hamstrings, from the second half of swing. The text gives the calf no time of its own; it says that the three groups' times are similar to the quadriceps', and the opening has the calf's activity end in midstance with the quadriceps'. The second half of swing is said of what the hamstrings and the hip's extensors do. So the calf's row takes the quadriceps' beginning, 87 per cent, and says that it is the builder's reading.
- The line that the calf and the quadriceps push on after their measured activity stands on two places: section 3 (force after the activity ends) and section 5.5 (they push in the second half of stance, from the moments).
- "Midswing" for rectus femoris alone and "the first part of stance" for tibialis anterior have no per cent; each row says where the builder put them.
- Tensor fasciae latae and adductor magnus have no row. Times for them stand in Physiopedia's list alone (the notes of goal 6), and these notes of the paper read again name neither. The owner session's sixth answer of 2026-12-04 left them out for that reason. In the file, the notes of gluteus maximus and of the hip's flexors say that they are not marked because the paper does not name them.

