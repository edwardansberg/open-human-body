# Verification: feat-movement-second-part

Results for the second part of movement, each as Check, Basis, Scope, Result and Limitations. The [work record](/docs/progress-agent.md) carries the summary. "Agent browser" is the browser pane of the agent's desktop app, 1280 by 800, on the development machine (Windows 11).

## Slice 1: muscles between trunk and limb

Check: a muscle between trunk and limb is not torn at the limit of a movement.
Basis: `tests/tear.test.ts`. It reads the real meshes of the muscles that lie in a limb only in part, bends them with the app's mover, and compares every edge of every triangle with its length at rest.
Scope: 2026-12-02, development machine, the commit of slice 1; 16 muscles of the left arm with the arm raised sideways 90 degrees, 23 of the left leg with the hip bent 130 degrees. "Before" is the same measurement on `dbb45f3`.
Result: Passed. Longest edge and the edge that a thousandth exceed, in times the rest length. Arm: 22.0 and 13.5 before, 4.5 and 3.7 after. Hip: 19.2 and 13.9 before, 4.7 and 3.5 after. Latissimus dorsi 16.3 to 2.0; semitendinosus 18.3 to 1.8. The test holds the result under 6 and 4.5.
Limitations: the left side only; two movements; the skin, the fasciae, vessels and nerves are not measured. The worst after: teres major (4.5) and quadratus femoris (4.7), short muscles close to the joint.

Check: a wider change from trunk to limb, the first idea of the plan.
Basis: the same measurement with the change 3, 5, 8 and 12 cm wide instead of 1.5.
Scope: 2026-12-02, development machine, not committed.
Result: Failed as a remedy. The best width, 5 cm, left 11.7 and 6.2 at the arm and 11.5 and 5.6 at the hip, and long muscles such as the gracilis grew worse with more width. The band between two ends replaced it.
Limitations: none known.

Check: the picture.
Basis: agent browser, bones and muscles, the arm raised sideways 90 degrees seen from the front and from behind, the hip bent 130 degrees seen from the side.
Scope: 2026-12-02, the working tree of slice 1.
Result: Passed. Pectoralis major and latissimus dorsi run unbroken from the trunk to the arm. The hamstrings run straight from the pelvis to the knee, some centimetres off the femur. The gluteus maximus stays a lump at the buttock.
Limitations: the builder's eye, without anatomical training; the right side and other movements were not looked at closely.

Check: muscles whose drawn length runs against their role.
Basis: agent browser, a script over the app: every slider to both limits, each from rest; a row marked "works" or "helps" that is more than half a per cent longer than at rest, or "gives way" and shorter, counts.
Scope: 2026-12-02, bones and muscles, both sides; before by switching the band off in the working tree.
Result: 32 of 282 rows before, 28 after. The plan's assumption that the count falls with the tear did not hold.
Limitations: the first part's review counted 42 of 248 by the last step of a slider, another method; the two figures are not comparable.

Check: `npm run check`.
Basis: typecheck, 151 tests, build.
Scope: 2026-12-02, development machine, the working tree of slice 1.
Result: Passed.
Limitations: Linux and macOS Pending: GitHub reported an outage of its checks on 2026-12-02.
