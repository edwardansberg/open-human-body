# Plan: Running

The detailed plan for the goal `feat-running`, goal 9 of the [roadmap](/docs/roadmap.md). The [work record](/docs/workstreams/archive/2026/2026-12-10-feat-running/workstream.md) carries the summary, the criteria and the state. This file says what the user gets, where the numbers come from, how a body leaves the ground, what stays unshown, and how the work is cut. What was read, with its places: the [notes of the sources](/docs/workstreams/archive/2026/2026-12-10-feat-running/sources.md).

State: proposed, 2026-12-04, at plan-1. Nothing is built and nothing is downloaded before the owner session approves it.

It builds on walking, goal 6: the player, the slider, the marks, the floor and the guide are there ([archive](/docs/workstreams/archive/2026/2026-12-04-feat-walking-running/workstream.md)). The owner session's reading of the sources, of 2026-12-04, is followed where this plan does not say otherwise; where it argues, it says so under "Asked of the owner session".

## What the user gets

In the Move mode, in the list "Movements", "Running" beside "Walking", with the same hands on it: "Play" and "Pause", the slider over the stride, the three speeds, the working muscles marked on both legs and listed with their sources, "From the side" and "From the front", the list "Not shown", "Leave", a link that holds the place in the stride.

What is new to see:

- The body runs on the spot at 3.5 metres a second. A stride takes 0.70 seconds at the speed of life.
- Twice in a stride no foot is on the floor. The floor stays where it is and the body is seen above it. Under the slider the app says so in words ("No foot on the ground"), because at 380 pixels a gap of a few centimetres is two or three pixels.
- The knee bends far more than in walking, and the leg comes back under the body before it lands.

Walking stays as it is, with the same numbers and the same measure at the floor.

## Sources

### Angles: the data set

Fukuchi, Fukuchi and Duarte, "A public data set of running biomechanics and the effects of running speed on lower extremity kinematics and kinetics", Figshare, doi 10.6084/m9.figshare.4543435, version 5 of 2023-03-02, CC BY 4.0. Described in PeerJ 5:e3298, 2017. The human allowed the download of this one data set on 2026-12-04; the owner session's conditions: outside the repository, only worked-out angles go in, with the credit, and only the files the plan needs.

Read on 2026-12-04 in the browser pane, which both hosts let in where they had refused the fetcher. Nothing was downloaded.

- The Figshare page lists 428 files, each with its own "Download file"; "Download all" is 770.58 MB. Version 5 has 39 runners; the paper of 2017 describes 28.
- Among them 39 files `RBDSnnnprocessed.txt`, 4.4 MB together, and the table of the runners, `RBDSinfo.txt`, which the page lists twice, of 0.11 and 0.14 MB; the plan takes the newer.
- The paper on a processed file: one table of 101 rows, one for each per cent of the stride, with the mean angles of hip, knee and ankle in three planes, the joints' moments, the ground's force and the joints' power, for the three speeds (2.5, 3.5 and 4.5 m/s) and both legs. The foot's landing and leaving are where the ground's upward force crosses 20 newtons.
- The angles are of the lower part against the upper: the hip is the thigh against the pelvis. The pelvis's own angle is not in the processed files.
- The paper's own table of results, for 28 runners at 3.5 m/s: 85.68 strides a minute, which is 0.70 seconds a stride; the stride 2.46 m long; the hip at most 52.76 degrees bent and 7.95 stretched; the knee at most 108.68 bent.

What the plan needs: the 39 processed files and `RBDSinfo.txt`, about 4.6 MB of the 771. They go into `.cache/rbds/` in the working folder, which Git ignores, beside the Z-Anatomy file. A small tool in `tools/` reads them and writes the keys of the tracks; the tool is in the repository, the data are not.

What is taken from them, at 3.5 m/s, the speed nearest Novacheck's 3.2: the mean over the runners and both legs of the hip's, the knee's and the ankle's bending through the stride; the per cent at which the foot leaves the ground, from the upward force; the upward force itself, as a check on the body's rise (below). Each key in the file cites the data set and says of how many runners it is the mean.

Checks on my reading of the columns, before anything is drawn: the peaks against the paper's table (52.76, 7.95, 108.68); the knee against Novacheck's words (about 45 as the weight is taken, about 25 in the push, about 90 in swing); toe-off against Novacheck's 39 per cent. What differs is said, not smoothed.

### Muscles: Novacheck

Tom F. Novacheck, "The biomechanics of running", Gait and Posture 7 (1998) 77-95. Copyright of Elsevier; nothing of its wording or its figures goes into the repository, only which muscle works when, each row citing the paper and its section. It was read on 2026-12-04 as text from a copy on a physiotherapist's site; each row says so. No copy is kept, in the repository or beside it: the one the fetcher left in the session's folder and my extract of its text were removed on 2026-12-04, and when I read a passage again to write its row, what the reading leaves is removed again.

The rows its text carries (sections 3 and 5.3 to 5.5), at 3.2 m/s:

- The quadriceps and rectus femoris: from late swing to midstance; the quadriceps begin at 87 per cent of the stride.
- Rectus femoris alone: in midswing.
- The hamstrings and the hip's extensors: the second half of swing and the first half of stance.
- Gastrocnemius and soleus: with them, by the paper's words "similar activation times".
- Tibialis anterior: in swing and in the first part of stance.
- The hip's flexors: from the second half of stance through the first half of swing; the psoas at toe-off. This is from the section on the joints' moments, not from the measured activity, and the row says so.
- Gluteus medius: through stance, from the same section.

The bars of each muscle are in the paper's Figure 4, a picture that I cannot read. So the rows are as coarse as the text: by halves of stance and of swing.

A group ("the hip's extensors", "the quadriceps") is written out as the model's parts from the app's own tables of the joints, as the guide says, and the row names the table.

Physiopedia, "Running Biomechanics": used as the owner session read it. Its per cents may sharpen a row only where they do not contradict Novacheck (the quadriceps' last fifth of swing, gastrocnemius to 15 per cent of the stride, iliopsoas from 35 to 60 per cent), and such a row says that its per cents are uncited. Rows that stand on Physiopedia alone, tensor fasciae latae and adductor magnus, are left out; the notes say so.

The marks follow the measured activity. The paper itself warns that the calf and the quadriceps still push in the second half of stance after their measured activity has ended. The panel says this in one line, so that nobody reads the missing mark as a resting muscle.

### The parts of the stride

For each leg: stance, first half; stance, second half; swing, first half; swing, second half. The end of stance is the data set's toe-off at 3.5 m/s. The halves are plain arithmetic, set by the builder, because the muscles' rows are given by halves. Novacheck's own names (absorption and generation) have their turning points only in a figure.

## How a body leaves the ground

Today the floor carries the lower foot: in every pose the body is lifted so that its lowest foot stands on the slab. That is right while a foot is on the ground and wrong in the air.

What I propose:

- The file of an animation gets one new field, `ground`: from which per cent to which the foot is on the ground, written for the right foot like everything else; the left follows half a stride later. For running it is 0 to toe-off, from the data set. A file without the field is carried by its lower foot at every per cent, as walking is.
- While a foot is on the ground, nothing changes: the floor carries the lower foot.
- While none is, the body follows the arc of a thing thrown: from the height it had when the foot left to the height it has when the other lands, in the true time between them, under gravity. The arc needs no source but the time of the float, which the data set gives. It is marked "set by the builder: free fall".
- No foot is ever drawn under the floor: where the arc would put one there, the foot's own height wins. The handover says at how many per cent that happened, if at all.
- The check on the arc: the same processed files give the ground's upward force through the stride. Force and the time of a stride give the body's rise and fall by Newton's law, without any angle. I compare the rise the app draws with that and say the difference.
- What the floor shows of it: the slab stays; in the float both feet are above it. `state().stride.clearance` gives both feet's height, so a script can prove the float at every per cent, and the app's line under the slider says it to the eye.

The guide's list "What a file cannot say" loses "leaves the ground" and keeps "travels".

## The hip's count, again

Walking's lesson: the chapter's hip was counted against a tilted pelvis, the model's pelvis is upright, and only the floor showed it. Here the count is known: the data set's hip is the thigh against the pelvis, and a runner's pelvis leans forward. So the hip's curve cannot be drawn as it is.

Two ways:

1. One number taken off the whole curve, found by the floor. In running the floor is a far sharper judge than in walking, because the data say when each foot is on the ground: at those per cent that foot must be the lower one, and at the landing it must reach the floor. I look for the one number that fits best, say how well it fits, and mark it "set by the builder" with the measure. Cost: the processed files alone.
2. The thigh against the upright, measured: from the marker files at 3.5 m/s and the standing trials, 138 MB and 26 MB more of the same data set. Then nothing is set by the builder, and the pelvis's lean is known in degrees. Cost: a larger download inside the same allowance, taken only on a later word of yours, and a tool that works out the body's segments from markers, which has its own ways to go wrong.

I recommend way 1 first, and way 2 only if no single number brings the standing foot to the floor within 2 centimetres through stance. If that happens I come to you at once, as with walking's hip, and do not go on by myself.

## What stays unshown, and is said

- The pelvis stands still: no lean, no drop, no turn. So the hip's sideways and turning angles, which the data set has, are not drawn; they are counted against the pelvis.
- The trunk is not leaned. Novacheck says it leans further forward with speed and gives no degrees; the data set has no marker above the pelvis. With way 2 the pelvis's lean would be known, and you could then have the whole upper body leaned by it once, when the movement is chosen. Without it I set no lean.
- The arms hang still. No text read gives their angles with their moments in the stride. See the question below.
- The toes are not moved: the data set has no angle for them. The foot is one stiff piece from heel to ball, so how the foot lands, heel or forefoot, is not shown.
- The body runs on the spot.
- One speed, 3.5 m/s; the mean of 39 runners on a treadmill in standard shoes. No runner runs like the mean.
- The muscles by halves of stance and swing, at 3.2 m/s; the angles at 3.5.

## Criteria

- R1: "Running" can be chosen, played, paused and stepped by the slider, at the three speeds; the marked muscles change with the stride on both legs.
- R2: twice in a stride no foot is on the floor, the app says so in words, and at no per cent is a foot under the floor; measured by script at every per cent.
- R3: every angle cites the data set and its count of runners, or says "set by the builder" with the reason; every row of muscles cites its text and section; a row sharpened by Physiopedia says that its per cents are uncited. The test that guards walking guards running. The handover counts both.
- R4: the numbers are checked before the handover against the paper's table, Novacheck's knee, his toe-off and the body's rise from the force; each difference is said.
- R5: the hip's count is found by the floor and its fit is said in millimetres; if no single number fits within 2 centimetres, the owner session is asked before anything else is built.
- R6: the view never moves by itself. Walking is unchanged: its file, its marks and its measure at the floor.
- R7: the app credits the data set where it credits its other sources, and `DATA-LICENSE.md` names it; the repository holds none of its files, only worked-out angles; no copy of Novacheck's paper is kept.
- R8: the guide and the scripting page say how a file tells when a foot is on the ground; the list "Not shown" is written from the file.
- R9: `npm run check` and `npm run smoke` pass; tried by real clicks at 380 by 719 and 1280 by 800, with what was not tried named. Poses a second, drawn, are the owner session's to measure; mine is the time to work out one pose.

## Slices

Each ends in a pushed commit with the record true.

0. The numbers. Download the 40 files into `.cache/rbds/`; the tool that reads them; the mean curves at 3.5 m/s; the four checks of R4, written into the notes. No change of the app. If the columns are not what the paper says, or a check fails badly, I stop here and tell you.
1. The float. The field `ground` and the arc in the player, with tests on a small made-up file, and walking measured again to show that nothing moved.
2. Running from the side: the file with the angles, the hip's count by the floor (R5), the measure of every per cent. Then the handover for your look, as with walking's first slice, because this is where the eye judges.
3. The muscles, the parts of the stride, "Not shown", the credit, the README, the guide and the scripting page; evidence at both sizes; the handover of the goal.

Not in this goal: a second trial of the guide by a new agent, which belongs to goal 8; the pelvis as a joint; other speeds.

## Asked of the owner session

1. The files: the 39 processed files and `RBDSinfo.txt`, about 4.6 MB, on approval. Yes or no.
2. The hip's count: way 1, with way 2 only on your word if way 1 fails its measure. This follows your "the floor is the check on the hip's count". Yes, or way 2 at once.
3. The arms: hanging still and said, as in walking; or the elbows bent to a right angle and held still, marked "set by the builder", which has nothing under it but a sentence of Wikipedia and looks more like a runner. I recommend still and said: a bent arm that does not swing is an invention of mine either way, and the smaller one is the honest one.
4. The trunk: not leaned, for want of a number. Yes or no.
5. The marks follow the measured activity, with the one line that says the calf and the quadriceps push on after it. Yes, or mark them through the push as well, on Novacheck's section on moments.
6. Tensor fasciae latae and adductor magnus, which stand on Physiopedia alone: left out. This is your reading as I understand it; say if you meant otherwise.
