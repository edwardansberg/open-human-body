Running is built to the end of its plan and waits for your acceptance: one stride at 3.5 metres a second plays on the model, with nine rows of muscles that each cite their section of the paper, and with the data set's credit in the app and in the repository. The checks pass, and no foot goes under the floor at any half per cent; the body's height still does not fit the runners' force, and the file says so. One decision is yours, walking's hip, below. I also changed how the two view buttons frame the body in some wide windows, which reaches walking.

## The look

On the branch `dev/feat-running`, with `npm run dev`. In a window 380 by 719, with the view that "From the side" gave me there:

- Six rows on the right leg, two on the left: http://localhost:5173/#layers=skeleton,muscles&view=-3.1457,0.6583,0.1008,-0.0006,0.6583,0.1008&move=rest&stride=running:3
- The push, where the quadriceps and the calf are no longer marked: http://localhost:5173/#layers=skeleton,muscles&view=-3.1457,0.6583,0.1008,-0.0006,0.6583,0.1008&move=rest&stride=running:25
- In the float: http://localhost:5173/#layers=skeleton,muscles&view=-3.1457,0.6583,0.1008,-0.0006,0.6583,0.1008&move=rest&stride=running:43

In a window 1280 by 800, what "From the side" now gives, the feet above the legend: http://localhost:5173/#layers=skeleton,muscles&view=-3.3799,0.569,0.1008,-0.0006,0.569,0.1008&move=rest&stride=running:36

In a window 1024 by 768, what "From the front" now gives for walking: http://localhost:5173/#layers=skeleton,muscles&view=-0.0007,0.5472,3.75,-0.0007,0.5472,0.1008&move=rest&stride=walking:36

## What you asked on 2026-12-10

- Is any per cent left without a mark? None, in running or in walking. At every half per cent each leg has at least one row at work, in running at least two. So I did not change the drawing: the body keeps one look through the stride. A test now fails for any movement that leaves a place without a row; it also asks just before and just after every row's end.
- The sentence on the ankle now reads: "Where the ankle's zero lies in the data set is uncertain by 3 to 5 degrees."
- "From the side" in a wide window, your three conditions. A link that carries a view shows that view until the click: tried with two links. The button moves the view only on the click: the play, the slider, the speeds, choosing and leaving a movement left the view's numbers alone. At 380 by 719 the click gives the numbers of slice 2's links, read again after my last change.
- The fixed sentence under "Not shown" is written down for the release's notes as a change of walking's panel.
- Walking with its hip not held: the numbers are in the next section but one.

## What changed that you did not ask for

Your yes was for "From the side". Two faults made me go further, in the same piece of code.

- At 820 by 760 my first build drew the body at 64 per cent of its size for nothing: the feet never come under the legend there. I found it myself.
- At 1024 by 768 "From the front" set the right leg and foot under the legend. A sceptic reckoned it and I saw it in a picture. The release does the same for walking.

Now both buttons draw the body smaller only where the feet would come under the legend's box, and elsewhere they are as released. From the side that is so at 1024 and 1280 pixels of width, and not at 820, 1560 or 1600. From the front it is so at 1024, and not at 820, 1232 or 1280. In these sizes and at 380 by 719 no part of the body lies under the legend at any half per cent of the stride. Say if "From the front" should go back to the release's framing; then the leg stays under the legend at 1024 by 768.

## Walking with its hip not held: your decision

Measured once, in the page's memory only. Walking's file is byte for byte that of the release. The hip's key at 50 per cent was set from 17 to 20 degrees behind, and set back.

- The landing foot at the landing: 28.4 mm above the floor as released, 15.7 with the hip not held. The left foot at 50 per cent: 28.9 and 16.2.
- It reaches the floor at 6.5 per cent as released, at 5.5 not held.
- The rear foot, which the texts keep down until 12 per cent, leaves the floor at 6.5 as released and rises to 18.3 mm by 11.5. Not held it leaves at 5.5 and rises to 20.0 by 10.
- The standing foot in single support, which is off the floor while the swinging foot is the lower one. The right foot: up to 7.6 mm as released, 10.3 not held. The left foot: up to 10.1 mm as released, 12.6 not held.
- The body's rise and fall: 35.8 mm as released, 39.6 not held.
- No foot under the floor in either run.

At 380 by 719 one pixel is about 10 mm. So the landing foot comes about one pixel nearer the floor, and the standing foot goes a quarter of a pixel further off it.

These are alternatives.

1. Leave walking as released. Nothing changes; the landing foot stays 28 mm above the floor at the landing. I recommend this. The gain is about one pixel, the standing foot gets worse, and 20 degrees is 3 past the hip's limit of 17: walking's hip keys are the builder's, and the test fails a builder's key that passes a limit.
2. Let walking's hip go to 20 degrees behind. The landing foot stands 13 mm nearer the floor at the landing. Walking's released file changes, it gets its own line under "Further than the sliders go", the test's rule needs your yes for a third joint that passes its limit, and the release's notes name it.

## The criteria

- R1, met. Running can be chosen, played, paused and stepped; a stride took 0.705 seconds as in life, 1.401 at half speed and 2.824 at a quarter. The marks change on both legs, and the list is built anew 14 times in a stride.
- R2, met. Twice in a stride no foot is on the ground, the line under the slider says so, and no foot is under the floor at any half per cent. As you accepted on 2026-12-10: for 5 per cent after each leaving the foot is still 1 to 3 mm above the floor.
- R3, met; the count. 91 keys: 71 cite the data set (hip 24, knee 24, ankle 23; the hip's carry my 14 degrees) and 20 are set by the builder, the toes. Nine rows of muscles, each citing the paper and its section. One end of one row is a number of the paper: the quadriceps begin at 87 per cent. Every other end is a half of the time on or off the ground that I reckoned, or a place that I chose, and each row's note says which. No row was sharpened from Physiopedia.
- R4, met as "each difference is said". The paper's table is found again from the files to the last digit. The body's height fails against the force: a rise and fall of 29.6 mm where the force says 79.7, and up to 35.3 mm off, at the landing. The cause is not established, and the file says so under "Not shown". Against Novacheck's words the knee fits as the weight is taken, 43.8 degrees against his "about 45", and differs after it: 13.6 at the leaving against his "about 25" in the push, and 106.5 in swing against his "about 90", where the data set's own paper has 108.68. His runners leave the ground at 39 per cent, the file's at 36.
- R5, met. With the count 14 the standing foot is 0.0 mm above the floor through its time on the ground. Its fit, as in slice 2: the body lands 16.5 mm lower than it left, where the force says 14.3.
- R6, met, with what is named here. The view never moves by itself. Walking's file, marks and floor measure are as released: the file is byte for byte the release's, and its 200 rows are the released run's. Three things reach walking: the fixed sentence under "Not shown", the framing of the two buttons in some wide windows, and that a movement opened by a link is posed again when its layers arrive.
- R7, met, but not to the letter. The credit stands in the About dialog, `DATA-LICENSE.md`, `docs/data-sources.md` and the README; none of the data set's files is in the repository; no copy of Novacheck's paper is kept. The plan said "only worked-out angles". The repository also holds the mean force on the ground, the rise reckoned from it, the spread between the runners, the leaving of the foot with its least and greatest, and a few counts of the runners. All are worked out; the least and the greatest leaving are each one runner's number. Say if those two should go.
- R8, met. The guide and the scripting page say how a file tells when a foot is on the ground; "Not shown" is written from the file, ten entries.
- R9, met. `npm run check` passes with 314 tests, and `npm run smoke` passes. Tried by real clicks at 380 by 719 and 1280 by 800. To work out one pose took 41 ms in the app's hidden browser pane, which allows at most about 24 poses a second there. Poses a second as drawn are yours to measure.

## Where I left the plan

- The calf begins at 87 per cent with the quadriceps; the plan had 68, with the hamstrings. Read again, the paper gives the calf no time of its own and calls its times "similar" to the quadriceps'.
- The hamstrings and gluteus maximus stay at 68 to 18, the two halves that the paper names for what they do, although it calls their measured times "similar" to the quadriceps' as well. That is my choice between two readings, and the note says so. The other reading would begin them at 87.
- "The hip's extensors" are gluteus maximus alone, beside the hamstrings' own row. Tensor fasciae latae and adductor magnus have no row, as you answered on 2026-12-04.
- "The hip's flexors" are psoas major and iliacus. The paper names the psoas; the iliacus is marked because the app's table holds the two in one row.
- Tibialis anterior has two rows. The first, in the swing, has no word for how the muscle works: my notes of the paper have none.
- That a missing mark is not a resting muscle is an entry of "Not shown" and a sentence of the help and of the README, not a fixed line of the panel.
- The copy of the paper that was read is named once in the file, not in each row.

## What the checks do not establish

- How the play looks to a person. The app's browser pane was hidden, and it draws only when a picture is taken.
- Not tried: the keyboard on the slider and the buttons, a real phone, another browser, the skin and the other layers switched on, a window wider than 1600 pixels.
- The paper's figures were not read. The rows are as coarse as its words.
- Four sceptic sub-agents attacked the slice and four checked them: 53 of 63 findings held, eight of them ranked serious. Among those: no test held a row's end; "shortening" stood on a row as the paper's word, which my notes do not bear; the credit's test would not have seen a credit vanish; walking's numbers above gave the better leg only. I checked each held finding myself and changed it, with a test where a test can hold it.
- Left for the close: the roadmap's line on the download, which still gives the wide allowance of 2026-12-04; a check for running in the release's runbook; version 0.7.0.

## Next

Yours: accept goal 9 or say what to change, and choose for walking's hip. After your acceptance I close the goal and wait for your word to merge and release; then goal 7.

Source: [work record](/docs/progress-agent.md), build-9.
