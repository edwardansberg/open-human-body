# Goal 13: what the runner's file says, and the early test

All figures were taken on 2026-12-18 from `Subject01-latest.zip` (the copy outside the repository, checked by its SHA-256 in `tools/running/arms.mjs`), at the branch's base `c06f755`. Two scripts in this workspace make them and print them: [survey13.mjs](trial/survey13.mjs) for his file and [floor13.mjs](trial/floor13.mjs) for this model under his angles. Both read the file the way `tools/running/arms.mjs` does, as plain text in memory, and write nothing.

## His model and its columns

From his scaled model, `subject01/scale/subject01_scaled_v191.osim`:

- Axes: x forward, y up, z to his right.
- The hip turns about z (`hip_flexion`), then x (`hip_adduction`), then y (`hip_rotation`), each about the axes the turn before left. So:
  - flexion is positive with the thigh forward;
  - adduction is positive with the thigh drawn in;
  - rotation is positive with the thigh turned in, on both sides. The left hip's x and y axes point the other way.
- The knee turns about z with `knee_angle`, from -160 to 10 degrees, negative when bent. Its centre slides a few millimetres with the angle.
- The ankle turns about one tilted axis with `ankle_angle`, positive with the foot drawn up. On the right the axis is (-0.105, -0.174, 0.979): to the right, 6 degrees back and 10 degrees down.
- `subtalar_angle` and `mtp_angle` are locked in his model and are 0 in every row. His file has nothing for the sole or the toes.
- Sizes:
  - the hip joints are 163 mm apart;
  - the femur is about 430 mm from hip to knee;
  - the shank is 478 mm from knee to ankle.

  This model's hips are 175 mm apart, its femur 427 mm and its shank 392 mm (`public/data/joints.json`).
- The pelvis turns about z (`pelvis_tilt`, front up), then x (`pelvis_list`, right side down), then y (`pelvis_rotation`, right side forward). This model's pelvis (`src/model/pelvis.ts`) has the same order and the same signs, except the tilt, which it counts front down.
- Within a joint, this model turns about the limb's own length first, then sideways, then the rest, each about the axes at rest, the far joints first (`src/model/movement.ts`, `turnRank`). For the hip that is the same pose as his model's flexion, then adduction, then rotation about the moved axes.

## His legs through a stride

Each leg is taken from its own landing to its next, by its plate's force as `tools/running/arms.mjs` finds landings. Both legs are one curve. The mean is taken at each speed, then the mean of the two speeds.

- Strides:
  - at 3 m/s, 5 of the right leg and 6 of the left, 0.72 s each;
  - at 4 m/s, 6 and 6, 0.69 s.
- The foot leaves the ground at 36.38 per cent at 3 m/s (35.44 to 37.34) and at 33.55 at 4 m/s (32.57 to 34.17). The mean is 34.97. The 39 runners leave at 36.5, and the file takes 36.
- In the study's counts:
  - hip flexion from -8.51 at 39 to 51.04 at 79;
  - adduction from -5.37 at 66 to 11.35 at 15;
  - rotation from -4.85 at 35 to 4.27 at 95;
  - knee from -104.91 at 66 to -9.32 at 97;
  - ankle from -23.86 at 39 to 24.17 at 18.
- The 39 runners' means in `tools/running/measures.json`:
  - hip from -6.53 at 39 to 52.48 at 83;
  - knee from 10.61 at 99 to 106.54 at 68;
  - ankle from -21.64 at 41 to 23.45 at 21.
- Their "hipAngX" runs from -5.76 at 65 to 10.6 at 13. His adduction has the same shape within 1 degree and 2 per cent, so their X column reads as the hip drawn in, positive. Their "hipAngY", from -10.01 at 58 to 4.54 at 88, does not follow his rotation. This bears on TD-015 and is reported, not used.

## His standing pose

`subject01/scale/subject01_static_pose_v191.sto` is one row, his model fitted to the standing trial.

- In the study's counts, right then left:
  - hip flexion 2.35 and 3.16;
  - adduction -3.94 and -2.28;
  - rotation -9.13 and -5.76;
  - knee -1.28 and -0.55;
  - ankle 2.77 and 1.31.
- The lumbar extension is 6.52.
- In that trial his pelvis is turned -89.12 degrees to the room, so its tilt is worked out by composing the three turns, not read from the column. Its front is 5.82 degrees down and its right side 1.21 down.
- Running, his pelvis's front is down by 13.33 at 3 m/s and 13.55 at 4 m/s, a change of 7.63 from standing. His markers give a change of 6.5 (`tools/running/trunk-measures.json`), and 0.12.0 plays that 6.5.
- His feet against his pelvis's facing, from the heel marker to the toe marker, seen from above:
  - standing, 3.2 degrees outward on the right and 6.8 on the left;
  - running, from 20 to 50 per cent of stance, 13.7 and 1.2 degrees inward at 3 m/s, and 12 and 2.9 at 4 m/s.

## His foot on the treadmill

These figures come from his model's markers in the study's motion file, through stance (from the landing to the foot leaving), over 27 stances of both feet as one.

- The heel marker across, from his pelvis's mean line, outward positive: 14.8 mm at the landing, -9.7 at mid-stance, 27.4 as the foot leaves.
- Over the whole stance it moves 37.1 mm across and the heel-to-toe line turns 15.7 degrees.
- Over the middle of stance, 20 to 80 per cent of it, 16.2 mm and 5.1 degrees.
- While his heel is down, the first 35 per cent of stance where the marker is within 10 mm of its least, 23.9 mm and 1.6 degrees.
- The heel marker stands 97.2 mm high standing, and 91.6 to 98.6 mm in the first quarter of stance. His heel is on the ground then.
- As one foot passes the other, the heels are 60.1 mm apart across at the least at 3 m/s and 36 mm at 4 m/s, centre to centre.

## His pelvis in the room

Through strides of the right foot, about its mean:

- fore and aft, 34.8 mm at 3 m/s and 37.8 at 4 m/s;
- up and down, 90.7 and 84.4 mm;
- across, 12 and 12.9 mm.

The middle point between his hip joints, made symmetric, moves 2.6 mm each way across.

His body's rise and fall by his own force, worked out as `tools/running/measures.mjs` does for the 39 runners, is 84.3 mm at 3 m/s and 80 at 4 m/s. The 39 runners' force gives 79.7, and 0.12.0 draws 23.2 (TD-003).

## The early test: this model under his angles

`floor13.mjs` turns this model's leg and foot bones the way the app does:
- the joints' points and axes from `public/data/joints.json`;
- the foot bones' rest boxes from `public/data/index.json`;
- the pelvis by 0.12.0's tilt and his list and rotation from `tools/running/trunk-measures.json`;
- the left leg half a stride later.

It works in node and draws nothing in the app. It holds the bones' boxes, not their meshes, so its heights are rough. The app's lift is up and down only, so the slide and the heading need no lift.

### Directions

Each angle alone at 20 degrees on the right leg moves the parts as its name says:
- hip flexion moves the knee 146 mm forward;
- abduction moves it 147 mm outward;
- the hip turned in, with the knee bent 90, swings the ankle 132 mm outward;
- knee flexion takes the ankle 133 mm back;
- dorsiflexion lifts the metatarsals 31 mm.

At rest this model's right heel bone stands 72.9 mm outward of the middle line, and its foot points 24.8 degrees outward.

### Three counts of his angles

The slide is the heel bone's middle across; the pivot is the heading from the heel bone's middle to the metatarsals' middle. Both are over the whole stance (0 to 35 per cent) and while the heel bone is within 10 mm of the floor. The figures are given with his pelvis's way across drawn, and without it in brackets.

1. **From his standing pose** (each angle less his standing one):
   - the heel lands 26 mm across the middle line, on the other foot's side;
   - slide 16.4 (15.4) mm over the whole stance, 15.8 (13.6) while the heel is down;
   - pivot 8.0 and 6.7 degrees;
   - the feet's least gap where they overlap fore and aft is 32 mm;
   - the rise and fall while a foot is down is 72.6 mm.
2. **At his model's zero** (his angles as they are):
   - the heel's path across is 12.9 mm at the landing, then -6.6, then 6.6 as the foot leaves. His heel's own path is 14.8, -9.7, 27.4;
   - slide 19.9 (22.1) mm, the same whether the heel is down or not;
   - pivot 11.6 over the whole stance and 7.3 while the heel is down;
   - the least gap is 34.2 mm;
   - the rise and fall is 85.8 mm, and the heel bone rests on the floor at 12 to 18 per cent.

   The thigh then stands 6.94 degrees further forward in the room than his: his model's pelvis leans 13.44 forward running, the drawn one 6.5.
3. **At his model's zero, the hip's flexion less 6.94**, so that his thigh's angle in the room is kept:
   - slide 31.6 (33.0) mm over the whole stance, 19.3 (21.6) while the heel is down;
   - pivot 16.3 and 6.9;
   - the least gap is 35.8 mm;
   - the rise and fall is 45.2 mm, and the heel bone is 2.8 to 4.8 mm above the floor at 12 to 18 per cent.

Two diagnoses, on count 2 only:

- **The ankle held at its mean:** pivot 6.3 over the whole stance, 2.6 while the heel is down; slide 24.6 mm. The ankle's axis is part of the pivot.
  - This model's ankle axis lies about 30 degrees back from the side-to-side line, seen from above, and level. His lies 6 back and 10 down.
  - From the middle of stance to the foot leaving, his heel-to-toe line turns about 16 degrees inward (from -3.3 to -19, outward positive), and the drawn one about 12 outward (from 19.6 to 31.2).
- **His ankle's turn shared onto this model's ankle and sole axes as the nearest pair:** pivot 17.8 over the whole stance and 10.3 while the heel is down, slide 20.6 mm, the feet's least gap 31.8 mm. That rough share is no remedy.

### What the test says

- **The gate as worded is not met under any count tried.** No count keeps the pivot within 4 degrees, over the whole stance or while the heel is down. Over the whole stance only count 1 keeps the slide within 20 mm.
- **His own foot fails it too**, by its markers: 37.1 mm and 15.7 degrees over the whole stance, 23.9 mm while the heel is down.
- **The feet do not cross.** Their least gap falls from 0.12.0's 125 mm to 32 to 36 mm, which is how his feet pass.
- **The rise and fall depends on the hip's count:** 45 to 86 mm, against his 80 to 91 and 0.12.0's 23.2.
