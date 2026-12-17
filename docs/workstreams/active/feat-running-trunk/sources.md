# Sources: goal 12, a living trunk in running

## The study and its licence

- Hamner and Delp 2013, the SimTK project "Muscle contributions to fore-aft and vertical body mass center accelerations over a range of running speeds". Subject 01, the same copy the arms used in goal 11. Its licence, MIT, Stanford University 2013, was read then: [goal 11's sources](../../archive/2026/2026-12-17-feat-running-arms/sources.md). No new download. The data stays outside the repository; only means worked out from it would enter, with the study named.
- The columns read for this goal: `pelvis_tilt`, `pelvis_list`, `pelvis_rotation`, `pelvis_ty`, `lumbar_extension`, `lumbar_bending`, `lumbar_rotation`, from the joint-angle files at 3 and 4 m/s; the markers listed in the [evidence](evidence.md).

## How the angles are read

From the model file of the copy, read by the builder:
- The model's frame: x forward, y up, z to the right.
- The pelvis is set in the room by tilt about z, then list about x, then rotation about y.
- The lumbar joint sits at the back of the pelvis and carries the whole torso as one piece. Its order is the same: extension about z, bending about x, rotation about y.
- The signs below are the builder's reading of turns about those axes, cross-checked against the markers ([evidence](evidence.md)):
  - Pelvis tilt negative: the front of the pelvis goes down.
  - Pelvis list positive: the right side goes down.
  - Pelvis rotation positive: the right side goes forward.
  - Lumbar extension positive: the trunk bends back.
  - Lumbar bending positive: the trunk bends to the right.
  - Lumbar rotation positive: the trunk turns to the left, the right shoulder forward.

How the strides are cut:
- A stride runs from one landing of the right foot to the next. Landings are read from the ground force, as in goal 11.
- 3 m/s gives 5 strides, 4 m/s gives 6. Strides cut at the left foot's landing are the same movement half a stride on, and were added with that shift.
- The mean of each speed is taken first, then the mean of the two speeds.
- The builder's rule, as for the arms: the left half of the stride is the right half mirrored. Tilt and extension are kept as they are, half a stride on. List, rotation, bending and the lumbar turn change sign.
- The spread between strides is about 1 degree.

## What subject 01 does, made symmetric by the builder

The stride starts at the right foot's landing, at 0.

- Pelvis tilt: front down by 13.5 degrees on average in the model's own measure. It moves by 2.5 degrees, twice a stride: least at 0 and 50, the landings, and most at 37 and 87, just after each foot leaves. The markers say it is 6.5 degrees more forward than when he stands (6.27 at 3 m/s, 6.72 at 4).
- Pelvis list, 3.7 degrees each way: the right side highest at 17, while the right foot stands and the left leg swings; the left side highest at 67. So the pelvis drops on the side of the swinging leg.
- Pelvis rotation, 5.8 degrees each way: the left side furthest forward at 10, the right side at 60, while the right leg swings forward.
- Lumbar extension: back by 1.9 degrees on average, moving by 5.3, twice a stride. Least at 17 and 67, most at 38 and 88. Before the mirroring, the two halves differ: 8.5 degrees of range, most at 88.
- Lumbar bending, 7.2 degrees each way: to the right at 16, to the left at 66. The trunk bends toward the standing leg against the pelvis, which drops on the other side.
- Lumbar rotation, 9.2 degrees each way: the right shoulder furthest forward against the pelvis at 26, while the left leg swings forward; the left shoulder at 76.
- Added up from the two curves, the trunk turns 13.4 degrees each way against the room, furthest at 40 and 90; the pelvis turns 5.8. The two turn the same way for 66 per cent of the stride. The curves are flat-topped, not waves: the pelvis stands within 1.2 degrees of its furthest from 40 to 60.
- His markers turn less: the line across his shoulders turns 10 to 11.6 degrees each way against the room, and 5.4 to 6.3 against the line across his pelvis ([evidence](evidence.md)). Why the study's torso turns more than his shoulder markers was not found; the markers on the acromions also move with the shoulder blades, which may be part of it (the builder's guess).

Unmirrored, before the builder's rule, the means are: list 0.2, pelvis rotation -0.5, bending 1.2 and lumbar rotation 2.3 degrees. These are offsets of this runner. The mirroring removes them.

## Texts already read that the plan sets beside the runner

- Carson 2024, [goal 10's sources](../../archive/2026/2026-12-17-feat-arms-core-back/sources.md): runners asked to run as upright as they could kept the line from the sacrum to C7 at 4.9 ± 1.0 degrees forward. Their habitual lean was not measured. This runner's line, on his own markers, leans 10.9 degrees forward, the mean of 10.65 and 11.09.
- Pontzer 2009, same place, running at 3.0 m/s:
  - the line of the shoulders turns through 23.75 degrees; this runner's turns through 19.85 at 3 m/s and 23.24 at 4;
  - the head turns through 6.1 ± 1.6;
  - the shoulders' turn lags the pelvis's by 93.9 ± 60.9 degrees of the cycle. This runner's trunk, against the room, is furthest at 40, and his pelvis at 60: about 20 per cent of the stride earlier, about 72 degrees of the cycle. Why the two differ was not found. Pontzer's spread is wide, and lead and lag may be counted from different points.
- Prins 2016 and Ceccato 2009, [goal 10's sources](../../archive/2026/2026-12-17-feat-arms-core-back/sources.md), for walking: the thorax turns against the pelvis through 6.0 ± 2.2 degrees at 1.06 m/s, and rocks forward and back by 3 ± 1 degrees, twice a stride.
- Fukuchi 2017, [goal 9's sources](../../archive/2026/2026-12-10-feat-running/sources.md): the hip is the thigh against the pelvis, as Cardan angles, the bending first. The paper does not say that the standing trial's angles were taken off.
