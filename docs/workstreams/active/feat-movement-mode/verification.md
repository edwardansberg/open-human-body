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
