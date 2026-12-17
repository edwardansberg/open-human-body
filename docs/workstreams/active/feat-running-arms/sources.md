# Running's arm swing: the sources

What was read for goal 11, in the builder's own words, with the date. The [work record](/docs/progress-agent.md) carries the summary.

## Hamner and Delp 2013, the data on SimTK

Hamner SR and Delp SL, Muscle contributions to fore-aft and vertical body mass center accelerations over a range of running speeds, Journal of Biomechanics 46(4):780-787, 2013, doi 10.1016/j.jbiomech.2012.11.024. The article itself was not read.

Read on 2026-12-17, by the builder, on SimTK's public pages, signed in to nothing: the project page https://simtk.org/projects/nmbl_running and its downloads page https://simtk.org/frs/?group_id=603.

What the pages say:
- 10 male runners, each reporting at least 30 miles a week, on a treadmill that measures force, at 2, 3, 4 and 5 metres a second.
- One zip file for each runner (subjects 01, 02, 03, 04, 08, 10, 11, 17, 19 and 20), dated from July 2013 to March 2014: the model, the measured data, the settings and the results of simulations "at multiple running speeds", made with OpenSim 2.4. Its steps name scaling the model and working the joint angles out of the markers ("Inverse Kinematics"), and the simulations moved the arms too. An eleventh file holds the raw signals of the muscles.
- No page gives a file's size or a list of what is in it.
- The downloads page asks to cite the paper above.

The use agreement, shown on the project page beside each file's name, "MIT Use Agreement":
- It is the text of the MIT licence, Copyright (c) Stanford University, 2013 for subject 01 and 2014 for the other ten files. The eleven texts are the same but for the year.
- It allows use, copying, changing, publishing and passing on, without charge. Its one condition: the copyright line and the permission go with every copy, or substantial part, of the files. The files come without any warranty.
- The builder's reading: it does not forbid numbers worked out from the data in an MIT-licensed project. The condition is about copies of the files, and none would enter the repository. Naming the study is the page's request, and the app would do it.
- The builder read it and accepted nothing itself. The human downloaded the first file, below.

Where the builder stopped at first, 2026-12-17: SimTK's page for confirming a download (subject01.zip) sent the builder to its sign-in page, "Please log in to your SimTK account to access this page." What the confirmation page itself asks was not seen. The owner session's limits leave accounts and signing in to the human, so the builder stopped. It tried no other address for the file and looked for no copy elsewhere.

## Subject 01's file

Fetched by the human on 2026-12-17: `Subject01-latest.zip`, 207,415,296 bytes, SHA-256 `80b5a3468ed218b0d90e9a41dccae7e00b2b45b8fcdd0989497f94ea7dfcdaa0`. The builder's copy has the same sum and lies outside the repository. Nothing of the archive was run. Seventeen of its 535 files were read, fourteen of them taken out; the builder's own scripts read them as plain data.

The licence inside, `subject01/copyright.txt`: the MIT licence, Stanford University, 2013, as on the public page, with one line more that asks to cite the paper of 2013.

What was read, and how the study came to its angles:
- The joint angles, 100 a second, one recording each at 2, 3, 4 and 5 m/s. The builder's scripts took the time and the ten arm columns. A look at the file's first lines also showed a few numbers of the pelvis on the screen; none was used or kept.
- The arm was measured, not assumed. Cameras followed eight markers on the right arm, on the upper arm, at both sides of the elbow, on the forearm and at both sides of the wrist, and seven on the left. The wrist and the fingers have no angle of their own: the wrist is locked in the study's model.
- The shoulder's angles are counted against the trunk, with the arm hanging as zero, in this order: forward and back, sideways, then the turn about the arm's length. This model turns in the same order.
- The shoulder blade and the collarbone are not separate in the study's model; here they stay at rest.
- The study's model moves the arms with a force at each joint. It has no muscle of the arm. The raw signals of muscles in the file are named by number only ("Pin 7").
- No column is named for the neck or the head.

A stride is from one landing of a foot to its next, where the force on that foot's plate passes 50 newtons. Which plate is whose was checked against the heels' markers.

## The arm angles for this model

Each measured pose was turned into this model's angles by the directions of its bones: from the shoulder to the elbow, from the elbow to the wrist, and across the wrist. So this model's own rest is counted in full: the upper arm that stands 11 degrees out, the bent elbow, the palm that faces forward. The fit is exact at every place. The means are in [trial/arm-means.json](trial/arm-means.json).

Strides: at 3 m/s five of the right arm and six of the left; at 4 m/s six and six.

How much one stride differs from the next (standard deviation, the mean over the stride), at 3 and at 4 m/s:
- shoulder, forward and back: right 0.8 and 1.7 degrees, left 1.4 and 1.6;
- shoulder, sideways: right 0.7 and 2.0, left 1.2 and 1.6;
- shoulder, turn: right 1.2 and 2.1, left 1.0 and 1.0;
- elbow: right 1.7 and 2.8, left 1.5 and 1.9;
- forearm: right 1.9 and 6.9, left 1.5 and 2.1. The 6.9 comes with one stride of the six whose forearm turns back further than the others'.

Right against left, 3 and 4 m/s together:
- the shoulder swings through 34.5 degrees on the right and 25.8 on the left, and the right one is on average 5.8 further forward;
- each is furthest forward at its own moment of its own stride: the right at 28 to 29 per cent, the left at 19; both are furthest back at 90 to 91;
- the right arm stands 7.6 further out;
- the right elbow is 10.5 less bent: 99.9 against 110.3 in the mean. Both open and close through about 40 (43.8 and 39.8);
- the forearm is turned 6.3 further on the right.

3 against 4 m/s, both arms together: the means differ by 0.6 to 3.2 degrees, and no place of the stride by more than 6.0.

At 2 m/s the left arm leaves its rhythm in some strides, through 20 to 64 degrees at the shoulder. That recording is not used. The one at 5 m/s is not needed.

Both arms and both speeds together, 3.5 m/s, the plain mean of the four means, counted from this model's rest, by per cent of the stride from the landing of the foot of the same side:
- shoulder, forward and back: furthest back, 45.05 before rounding, at 91 (the rounded means in the file give 45.08 at 90); furthest forward, 15.7 behind rest, at 25, and within a degree of it from 18 to 32. The upper arm never comes forward of the trunk's line;
- shoulder, sideways: 5.3 to 11.2 further out than at rest;
- shoulder, turned in by 3.6 to 12.3;
- elbow: 84.4 at 67 to 126.1 at 40, 105.1 in the mean;
- forearm: turned by 104.5 to 119.6 from the palm that faces forward, so the palm faces the body and a little down.

## How far the angles can be trusted

- Against the study's own cameras: the distances between markers on the trunk, the upper arm and the forearm, in the fitted model, follow the cameras' to 2 to 6 mm through the stride, once a constant part is taken off. The constant part is up to 27 mm, between the breastbone's marker and the elbow's. So the movement is well held, and the place of the zero less so.
- The zero: the file also holds the middle of the shoulder as found on the standing runner. Counted from there instead of from the model's own joint, the arm is 4.6 to 5.0 degrees further forward all through, and the elbow 4.7 to 5.3 less bent. So both are uncertain by about 5 degrees. The movement is held better than that.
- Against Yegian's 92 degrees at the elbow (eight adults at 2.90 to 3.22 m/s, spread 0.10 radians, 5.7 degrees): this runner at 3 m/s has 97.8 on the right and 109.2 on the left between the same bones, 103.5 together. That is two of Yegian's spreads above the mean of eight, or a little over one with the other zero. So the elbow agrees only roughly, and this runner may bend more than most.
- Against Yegian's and Pontzer's words: each arm does swing with the leg of the other side, as Pontzer has it. But Yegian has the shoulder furthest forward near the other foot's contact, which is at 50 here; this runner's is furthest forward at 18 to 32, and by 50 it has gone back 6.4 degrees. Why they differ is not known. One possible reason: here the arm is counted against a trunk that turns itself.
- Against Arellano's hands that cross a little in front: this runner's wrists stay outside the shoulders' line, counted against the trunk.
- The study's own figures of the arms, in the paper, were not read. So the check is against its markers, not against its printed curves.

## The trial on the model

Run by the builder on 2026-12-17, outside the app, in a temporary test that is removed again: the real skeleton and muscles, the app's own mover and its own curve, running's file with the five angles in place of the held elbow. A key stood at every fifth per cent and every second per cent was looked at. With these keys alone the elbow runs up to 1.2 degrees and the forearm up to 0.8 off the mean, so everything here is measured again on the file that will be drawn.

With the mean of both arms:
- No more points of an arm's bones inside a bone of the trunk, the pelvis or a leg than at rest, and none of its muscles inside a muscle of the trunk or a thigh. The same with the right arm alone, the left alone, 3 m/s alone and 4 m/s alone.
- The nearest point of a hand to the body's middle: 65 mm on the left, 73 on the right. As released: 167 and 175.
- The middle of the hand's bones: 168 and 169 mm forward and back (left, right), furthest forward at 26 per cent of the right arm's stride; between 97 and 120 cm above the floor; at the furthest back 128 to 132 mm on the model's front-to-back line, where the hip joints are at 79. The breastbone's lower end is at 124 cm at rest.
- In pixels from the side at 380 by 719, by goal 10's scale (387.5 mm are 40.3 pixels on the right, 385.6 are 35.1 on the left): about 18 and 15. Reckoned, not looked at.
- The time to work out a pose, bones and muscles only, in one run each: 19.4 ms with the five angles, 17.5 with the shoulder's swing and the elbow alone, 10.9 as released. Not the app's own time.

Nobody has looked at a picture of it.

## When the arm's muscles work in running: one search

The owner session asked for one more bounded round, 2026-12-17. Two readers searched and a third checked what they found; the builder then read the page that the rows rest on.

Found, one text that gives times:
- Richard N. Hinrichs, Upper Extremity Function in Running, PhD thesis, Pennsylvania State University, 1982. Its abstract, on the page of a thesis index, https://wbldb.lievers.net/10340286.html, read by the builder on 2026-12-17 as the page's own text. Ten male recreational runners, on a treadmill at 3.8 to 5.4 m/s, eight muscles. No open licence: cited for facts, no copy kept. The thesis itself sits behind a library's access and was not read.
- What it says, in the builder's words, with no per cent anywhere:
  - the upper part of pectoralis major and the front of the deltoid go with the turning force that ends the swing back and begins the swing forward;
  - the middle and the back of the deltoid and latissimus dorsi pull the arm back through most of the swing forward and into the first half of the swing back; early in the swing forward they brake it;
  - the elbow opens twice a stride: mainly as the other foot lands, and a little as the foot of its own side lands, which some runners lack. The triceps (long head) is at its peak as the main opening begins;
  - the biceps (long head) and brachioradialis end each opening and bend the elbow again.
- It also supports the one runner's elbow: his opens from 40 to 67 per cent and a little from 98 to 16, the other foot landing at 50 and his own at 0.

Against it, or beside it:
- Pontzer and others 2009, 10 runners, the two parts of the deltoid only, read by the two readers on the journal's page: in running the front and the back fire nearly always together. So a clean taking of turns, as Hinrichs' words give it, is doubtful for the deltoid. The rows say so.
- Bach and others 2021, open licence: in running the back of the deltoid, like the trapezius, has two clear peaks a stride, whose places stand in no words. The second row marks it once; the row and "Not shown" say so. Its curves of seven muscles of the arm and the shoulder against the stride are in a figure only (2A). Nothing was read off the figure.

Not readable, or without times: Hinrichs' paper of 1985 (no page found) and his chapter in Cavanagh's book (no text found); his papers of 1987 are about momentum; Cappellini and others 2006 (the journal refused; not tried again); Smoliga's thesis of 2007 (its abstract has no times) and paper of 2010 (its file could not be read as text); sprint studies give the part of the sprint and not of the stride. Two copies of Smoliga's file that the reading tool had kept by itself were removed unread.

The four rows were built as proposed, and the owner session accepted all four on 2026-12-17. From the text: which muscles, and the moment in words. The builder's: 10 per cent of the stride either side of a turn of the drawn arm, the width that goal 10 used for walking's deltoid; and for the second row, from 1, where the first row ends, to 41, halfway through the first half of the swing back.
