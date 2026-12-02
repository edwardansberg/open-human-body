# Verification: feat-movement-mode

Results for Movement, each as Check, Basis, Scope, Result and Limitations. The [work record](/docs/progress-agent.md) carries the summary. Environment "agent browser": the browser pane of the agent's tool on the development machine (Windows 11, Chromium, a strong graphics card), app served by the development server.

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
Basis: Gray 1918 read on the Internet Archive: elbow, Movements, p. 323 to 324; knee, Movements, p. 347; the passages for the six other joints are in [gray-passages.md](gray-passages.md).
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
