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

## The 39 runners' hip columns X and Y: the builder's reading of the data

The data set's files name the hip's three columns `hipAngX`, `hipAngY` and `hipAngZ`, for each leg and speed. Its paper was not read: its page refused the builder's reader, and a second route was refused by the builder's permission check. The owner session ruled on 2026-12-18 that the paper is not tried again by any route. So which movement each column is, and its sign, is the builder's reading of the data below, and the paper's confirmation is left open ([debt register](../../../techdebt.md), TD-015).

Read by the builder on 2026-12-18 from all the runners' files, at each speed, the right and the left leg apart, with `tools/running/measures.mjs` and a check of the builder's own outside the repository:
- Z is the bending used since goal 9: from about -6 to 53 degrees at 3.5 m/s, most at 83 per cent, in swing. Each runner's left curve has the right one's shape, with a median correlation of 1.00, and the same sign.
- X has the shape of the hip's sideways angle: positive through the first part of stance, most at 13 to 14 per cent, about 10 degrees at 3.5 m/s, and negative in swing, least at about 65 per cent. A thigh is drawn in toward the middle line while its foot bears the body, and out in swing, so positive X would be the thigh drawn in.
- Y has the shape of a turn of the thigh about its own length. It is mostly negative, least at 57 to 60 per cent, about -10 degrees at 3.5 m/s, and its least grows with speed: -8.2, -10.7 and -13.3 degrees at 2.5, 3.5 and 4.5 m/s on the right leg. The builder knows no text that fixes this shape. So the turn is read only by elimination, and its sign not at all.
- Left against right: at 3.5 m/s, for all 39 runners, each runner's left curve correlates with his right one positively. The median is 0.94 for X and 0.89 for Y; the least are 0.27 and 0.42. It is the same at 2.5 and 4.5 m/s, 31 runners each. Counted in the room's axes, a sideways or turning angle of the left leg runs the other way from the right one's, so the shapes would correlate negatively. So the left leg is signed like the right, as the body counts it: X positive is the same movement on both sides.
- The two legs' means differ slightly. At 3.5 m/s the right X averages 2.7 degrees and the left 2.0; the right Y -2.2 and the left -0.7.

The floor's test of the signs, on the owner session's word:
- Each of the four choices of sign was drawn as the hip's sideways and turning angles under the pelvis's three angles. The standing foot's sideways slide in stance, its pivot against the stride as released, its landing across the middle and the least gap between the feet:
  - X positive as the thigh drawn in, as its shape says, and Y positive as the inward turn: 86 mm, 6.4 degrees, 41 mm right, 104 mm.
  - X as drawn in, Y as the outward turn: 109 mm, 15.0 degrees, 42 mm right, 84 mm.
  - X as drawn out, Y as the inward turn: 225 mm, 12.0 degrees, 192 mm right, 169 mm.
  - X as drawn out, Y as the outward turn: 204 mm, 24.8 degrees, 192 mm right, 151 mm.
  - The trial put X and Y on the model's abduction and inward-turn axes of each hip, as they are or the other way round ([trial/pelvis12.js](trial/pelvis12.js), `signs`).
- With neither angle, the slide is 63 mm and the pivot 11 degrees. As released, they are 7 mm and none.
- No choice brought the foot back; each slid further than with neither angle. The reading by shape slid least, so the floor leans its way, but it confirms no sign, and the owner session's route (option 2) was taken: the pelvis tilts only.
- Why the foot was not brought back is not found. Possible reasons, none tested: the data set's angles are counted from its own standing trial, or not, which the files do not say; X's mean of 2 to 3 degrees moves the foot across through the whole stride; the pelvis is one runner's and the hips are 39 others'.

## Texts already read that the plan sets beside the runner

- Carson 2024, [goal 10's sources](../../archive/2026/2026-12-17-feat-arms-core-back/sources.md): runners asked to run as upright as they could kept the line from the sacrum to C7 at 4.9 ± 1.0 degrees forward. Their habitual lean was not measured. This runner's line, on his own markers, leans 10.9 degrees forward, the mean of 10.65 and 11.09.
- Pontzer 2009, same place, running at 3.0 m/s:
  - the line of the shoulders turns through 23.75 degrees; this runner's turns through 19.85 at 3 m/s and 23.24 at 4;
  - the head turns through 6.1 ± 1.6;
  - the shoulders' turn lags the pelvis's by 93.9 ± 60.9 degrees of the cycle. This runner's trunk, against the room, is furthest at 40, and his pelvis at 60: about 20 per cent of the stride earlier, about 72 degrees of the cycle. Why the two differ was not found. Pontzer's spread is wide, and lead and lag may be counted from different points.
- Prins 2016 and Ceccato 2009, [goal 10's sources](../../archive/2026/2026-12-17-feat-arms-core-back/sources.md), for walking: the thorax turns against the pelvis through 6.0 ± 2.2 degrees at 1.06 m/s, and rocks forward and back by 3 ± 1 degrees, twice a stride.
- Fukuchi 2017, [goal 9's sources](../../archive/2026/2026-12-10-feat-running/sources.md): the hip is the thigh against the pelvis, as Cardan angles, the bending first. The paper does not say that the standing trial's angles were taken off.
