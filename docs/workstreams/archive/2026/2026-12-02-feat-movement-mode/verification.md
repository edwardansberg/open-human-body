# Verification: feat-movement-mode

Results for Movement, each as Check, Basis, Scope, Result and Limitations. The [work record](/docs/workstreams/archive/2026/2026-12-02-feat-movement-mode/workstream.md) carries the summary. Environment "agent browser": the browser pane of the agent's tool on the development machine (Windows 11, Chromium, a strong graphics card), app served by the development server.

## First slice: elbow and knee

Check: type check, tests, production build, serving check.
Basis: `npm run check`, `npm run smoke`. Tests new with the slice: the geometry of bending (share at the joint, turning, a bone turns whole, a strip across the joint gets shorter inside the bend and longer outside, rest at zero); the joints lie in the lower end of their bone, on their side, with the axis across the body; elbow bends forwards and knee backwards; the limb of a point is that of the nearest bone; every row of the table resolves to one part a side and names its passage; marks on the moved side only; a ligament is tight or slack only near the end of the range.
Scope: `2301a82`, development machine; GitHub runners on Linux, Windows and macOS, reported by the owner session.
Result: Passed, 126 tests.

Check: the bending in the app.
Basis: elbow at 90 and 140 degrees, knee at 90 and 135, seen from the side and from the front: the forearm bones stay on the humerus and the shin on the femur; the muscles across the joint bend in an arc.
Scope: `dc31680`, agent browser; again by the owner session on Windows at 90, 109 and 120 degrees.
Result: Passed.
Limitations: by eye.

Check: nothing stays behind.
Basis: with all six layers loaded and the joint at 90 degrees, every point of every part that lies within 5 cm of the limb's line and more than 8 cm beyond the joint has moved by more than 2 mm.
Scope: `d00ca08`, agent browser, left elbow and left knee.
Result: Passed, no point left. Before the fix the owner session found 3 parts at the elbow and 13 at the knee.

Check: speed.
Basis: time of `setJointAngle` for one degree of the left knee, 20 steps, bones and muscles loaded.
Scope: `dc31680`, agent browser, one strong laptop.
Result: about 10 ms a step; the first step of a limb about 50 ms.
Limitations: one machine. With the skin loaded the first step computes the skin's limbs and took about half a second once.

Check: the reference can be cited.
Basis: Gray 1918 read on the Internet Archive: elbow, Movements, p. 323 to 324; knee, Movements, p. 347; the passages for the six other joints are in [gray-passages.md](/docs/dev/gray-passages.md).
Scope: 2026-12-02.
Result: Passed for muscles at every joint read; ligaments are named for knee, ankle and hip, not for elbow and wrist.

## All joints, dragging, the address

Check: type check, tests, production build, serving check.
Basis: `npm run check`, `npm run smoke`. Tests new since the first slice: seven joints a side and the jaw, each in or at its bone; every limb turns the way its movement is named, on both sides; the forearm's turn carries the radius and leaves the ulna; the jaw carries the lower teeth and not the upper; the trunk stays out of a limb; twelve pairs of movements, one for every axis; every row with its passage, every range with its source; the rows that differ from today's teaching, by name; the Move mode in the address, with broken input.
Scope: `413d19d`, development machine.
Result: Passed, 132 tests. GitHub runners: not read for this commit.

Check: every movement in the app.
Basis: on the left side and the jaw, each pair moved to most of its range and looked at: shoulder (forwards to 90, sideways to 80), elbow with forearm turned to 150 and wrist bent to 50, hip (forwards to 90, sideways to 35), ankle pointed to 45, jaw opened to 25. The limb goes the way the movement is named; muscles are marked as working or giving way; the list gives passages and lengths.
Scope: `cebf7ab`, agent browser.
Result: Passed.
Limitations: by eye, one side, not every end of every range; the rotations of hip and shoulder were checked by test and by the marks, not by picture.

Check: dragging and the view.
Basis: synthetic pointer events on the view: a drag around the elbow that starts on the forearm turns the elbow by the angle swept on the screen (1.2 radians gave 68.7 degrees) and leaves the camera where it is; the same drag the other way stops at the limit; a drag on the upper arm seen from the front raises the arm sideways (51.6 degrees); a drag beside the body turns the view and moves no joint.
Scope: `6826cd2`, agent browser.
Result: Passed.
Limitations: not tried with a finger on a touch screen.

Check: a link keeps the moved body.
Basis: opening `#...&move=left-elbow.flexion:90,left-knee.flexion:60,jaw.opening:15` switches the mode on and turns the three joints.
Scope: `6826cd2`, agent browser.
Result: Passed.

Check: speed.
Basis: time of `setJointAngle` per degree, bones and muscles loaded.
Scope: `cebf7ab`, agent browser, one strong laptop.
Result: shoulder about 11 ms a step, the first step 170 ms (it sorts the points of 49 parts between trunk and arm once).
Limitations: one machine.

Check: build and step agree.
Basis: `npm run data:build` and `npm run data:joints` write byte-identical `joints.json` and the same model revision.
Scope: `ad650e1`, development machine.
Result: Passed.

## After the owner's early look and the review

Check: type check, tests, production build, serving check.
Basis: `npm run check`, `npm run smoke`. Tests new since `413d19d`: a point of the thigh's skin behind the hanging fingers is the leg's and not the arm's, on both sides, and would be the arm's without the rule; a part in several limbs keeps one limb's bend when another moves; the pose does not depend on the order of the sliders; the raised arm turns around its own length; the grabbed place decides the joint for soft parts and the part for bones; the jaw carries only what lies at the mandible and lets go below the chin; the knees' axes mirror each other; the elbow's bend at rest and the ranges counted from it; helpers are marked as helpers; the fourteen rows that differ, by name.
Scope: `5db2348`, development machine; GitHub's runners on Linux, Windows and macOS for the same commit, read by the agent.
Result: Passed, 146 tests, on all four.

Check: the arm does not take the thigh.
Basis: skin on; left shoulder raised sideways to 90 degrees, then the elbow bent to 90. Counted: points of the skin that moved more than 5 mm and lie more than 5 cm from every bone of the arm. The same count with the rule switched off in the running app.
Scope: `48c763c`, agent browser.
Result: Passed. With the rule 0 points, without it 603 (shoulder) and 596 (elbow). Over all loaded parts, 180 have points that move with the arm below the shoulder's height, and none has a moved point more than 6 cm from an arm bone. By picture: the left thigh is whole.
Limitations: the armpit's skin is still stretched between trunk and arm; that is the pin joint, not this fault.

Check: the jaw.
Basis: mouth opened to 25 degrees; points moved more than 5 mm.
Scope: `e597def`, agent browser.
Result: Passed. "Taenia omentalis" 0 of 1,463 points (all of them before); the platysma 767 of 1,955, the lowest at 1.467 m, 3 cm under the chin.

Check: a part in several limbs.
Basis: skin and vessels on; left elbow to 90, then right knee to 60.
Scope: `e597def`, agent browser.
Result: Passed. 11,868 points of the skin moved after the elbow and 24,039 after the knee; the arm's stay bent. The first step of the knee with the skin took 581 ms.

Check: the order of turns and the link.
Basis: two addresses with left shoulder forwards 60, sideways 60 and elbow 50, the entries in another order; the middle of the left capitate after each.
Scope: `5db2348`, agent browser.
Result: Passed, the same place to a tenth of a millimetre.

Check: dragging.
Basis: synthetic pointer events. From the front: the forearm pulled up the screen bends the elbow, the shin the knee, on both sides with the same sense. From the left side: a drag around the elbow, clockwise 0.8 radians, gives 45.8 degrees; the other way stops at the limit, 15 degrees past rest, where the arm is straight. With the knee chosen in the panel, a drag on the forearm brings the elbow's sliders up.
Scope: `6bc8275`, `b45c2a0`, agent browser.
Result: Passed.
Limitations: not with a finger; the gain of the pull from the front (a right angle for the limb's length on the screen) is by eye.

Check: the knee's axis and the elbow at rest.
Basis: `joints.json` after `npm run data:joints`; the heels with both knees at 90 degrees.
Scope: `6bc8275`.
Result: the axes lie 1.4 and 1.6 degrees off the line across the body (16.5 and 8.6 before); the heels go 4.2 and 2.5 cm outwards (11 and 6 before, by the reviewer's figures). The elbows are bent 14.0 and 14.8 degrees at rest, the knees 1.7 and 1.5.

Check: what the panel says.
Basis: read from the page: rows of hip extension with their marks and today's view; the legend with "Helps"; the slider's text for a screen reader; the line on how the joint was measured; the list of what cannot be moved; a joint back at rest while another is turned; the switch pressed on, off, on while the joints load; a value that is no number.
Scope: `5db2348`, agent browser.
Result: Passed.

Check: the comparison with a textbook of today.
Basis: a sub-agent read OpenStax "Anatomy and Physiology 2e", sections 11.5, 11.6 and 9.6, for the owner's four differences and the wrist; its report is in the conversation, not the builder's own reading.
Result: three of the four agree with the owner's sample and are rows now; the fourth, the heads of the pectoralis major, the book does not say.
Limitations: one textbook; its tables contradict its text in places (pectineus, flexor carpi ulnaris), so rows follow the text.
