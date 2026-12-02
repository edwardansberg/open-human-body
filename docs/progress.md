Slice 1 of the second part is built: a muscle between trunk and limb is no longer torn. It is drawn as a band from where it leaves the trunk to its far end. `npm run check` passes on this machine (151 tests); the host's checks are still out, so nothing is verified on the three systems, and Movement is still unmerged and unreleased for the same reason. Nothing needs your decision; these are the two addresses for your early look.

Add each to the address of your preview of the branch `dev/feat-movement-second-part`:

- The arm raised sideways to its limit, seen from behind: `#layers=skeleton,muscles&view=0.3,1.35,-1,0.2,1.25,0.07&move=left-shoulder.abduction:90`. From the front: `#layers=skeleton,muscles&view=0.3,1.42,1,0.22,1.33,0.07&move=left-shoulder.abduction:90`.
- The hip bent to its limit, seen from the side: `#layers=skeleton,muscles&view=1.5,1,0.12,0.1,1,0.12&move=left-hip.flexion:130`.

The numbers, measured on the real meshes of the 39 muscles between the trunk and the left limbs, as a test (`tests/tear.test.ts`). An edge of a muscle against its length at rest, the longest and the one that only a thousandth exceed:

- Arm raised sideways 90 degrees: 22.0 and 13.5 times before; 4.5 and 3.7 after. Latissimus dorsi alone: 16.3 before, 2.0 after.
- Hip bent 130 degrees: 19.2 and 13.9 times before; 4.7 and 3.5 after. Semitendinosus alone: 18.3 before, 1.8 after.

What you will see: the pectoralis major and the latissimus dorsi run unbroken from the chest and the back to the raised arm. The hamstrings run straight from the pelvis to the knee, some centimetres off the thigh bone: a band does not wrap around a bone. The gluteus maximus still looks like a lump at 130 degrees.

What did not come out as planned:

- The count of muscles whose drawn length runs against their role fell only from 32 to 28 of 282 rows. The tear was not the main reason for those; a muscle such as the adductor longus is 41 per cent longer at 130 degrees of hip bending in this drawing either way.
- The serratus anterior counted as a muscle of the arm, because it passes close under it. It stays on the trunk now.
- I tried a wider change from trunk to limb first; it only halved the tear. The alternative named in the plan, a band between two ends, is what is built.
- Moved to slice 5: the muscles under the tongue, and the skin and the fasciae at shoulder and hip. They need another rule than the band.

Next from me: slice 2, limbs that hang on one another and the shoulder blade.

Source: [work record](/docs/progress-agent.md), slice-1.
