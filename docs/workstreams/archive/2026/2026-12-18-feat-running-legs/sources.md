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

`floor13.mjs` turns this model's leg and foot bones the way the app turns them:
- the joints' points and axes come from `public/data/joints.json`, and the foot bones' rest boxes from `public/data/index.json`;
- the far joints turn first, and within the hip the turn about the thigh, then sideways, then forward;
- the pelvis turns by 0.12.0's tilt and his list and rotation from `tools/running/trunk-measures.json`, about the middle of the hips;
- the left leg plays half a stride later.

It works in node and draws nothing in the app.

It measures as goal 12 measured the floor in the page (its `trial/pelvis12.js`):
- **The slide:** the right heel bone's middle's range across while the foot is on the ground (per cents 0 to 35).
- **The pivot:** the range of the foot's heading (from the heel bone's middle to the metatarsals' middle, seen from above) less 0.12.0's at the same per cent. The heading's own range is given beside it.
- **The windows:** each figure also while the heel bone is within 10 mm of the floor.
- **The feet's least gap:** across, edge to edge of the feet's boxes, where they overlap fore and aft.
- **The body's lift:** as `src/app.ts` sets it. While a foot is down, the lower foot's lowest corner lies on the rest floor. In a float the body follows the arc of a free fall (`arcLift`, gravity 9.81) where that is higher. The rise and fall is the lift's range over the whole stride.
- **The heel's height:** the heel bone's lowest corner above the floor at 12 to 18 per cent.

The test holds boxes, not meshes. 0.12.0, measured the same way and with the 39 runners' means at each per cent where the file has keys and the app's curve between them, gives (goal 12's figures from the page in brackets):
- slide 10.6 mm (9);
- landing 75.4 mm right of the middle (78);
- least gap 115.8 mm (125);
- rise and fall 25.2 mm (23.2);
- the heel bone 7.9 to 9.2 mm above the floor (16.5 to 17.9).

Its heading's own range over the time on the ground is 12.7 degrees, and 5.9 while its heel is down.

### Directions

Each angle alone at 20 degrees moves the parts as its name says, on the right leg and as the mirror on the left (millimetres; this model's x runs to the left):
- **Hip flexion:** the knee 146 mm forward on both legs.
- **Abduction:** the knee 147 mm outward, to x -147 on the right and +147 on the left.
- **The hip turned in, with the knee bent 90:** the ankle swings 132 and 130 mm outward.
- **Knee flexion:** the ankle 133 mm back.
- **Dorsiflexion:** the metatarsals 31 mm up.

At rest this model's right heel bone stands 72.9 mm outward of the middle line, and its foot points 24.8 degrees outward.

### Three counts of his angles

The leaving is at 35 per cent and the stride 0.705 s (the file has 0.702, his unrounded mean: evidence, slice 1). The figures are without his pelvis's way across; with it, in brackets where they differ.

1. **His model's zero, the hip's flexion less 7.01** (the recommended count: his tilt column's mean of 13.51 less the drawn 6.5):
   - over the time on the ground: slide 33.2 mm (31.8); pivot against 0.12.0 4.1 degrees; the heading's own range 16.4;
   - while the heel bone is down (0 to 20): slide 21.6 mm (19.3); pivot 3.2; the heading's own range 6.9;
   - landing 3.7 mm outward of the middle line;
   - least gap 35.8 mm;
   - rise and fall 47.3 mm;
   - the heel bone 2.9 to 4.9 mm above the floor.
2. **His model's zero, no count:**
   - the heel's path across: 13.4 mm at the landing, -8.4 at 10, 6.3 at 35. His heel marker's path: 14.8 at the landing, -9.7 at mid-stance, 27.4 at the leaving;
   - over the time on the ground: slide 22.1 mm (19.9); pivot 4.3; the heading's own range 11.6;
   - while the heel is down (0 to 23): slide 22.1 (19.9); pivot 3.5; the heading's own range 7.3;
   - least gap 34.2 mm;
   - rise and fall 85.8 mm;
   - the heel bone on the floor.
3. **From his standing pose** (each angle less his standing one):
   - the right heel lands 25.5 mm across the middle line;
   - over the time on the ground: slide 15.4 mm (16.4); pivot 7.3; the heading's own range 8;
   - while the heel is down (0 to 22): slide 13.6 (15.8); pivot 3.0; the heading's own range 6.7;
   - least gap 32 mm;
   - rise and fall 72.6 mm.

Two diagnoses, on count 2 only:

- **The ankle held at its mean** (`FLOOR13_HOLD=ankle`):
  - the heading's own range over the time on the ground falls to 6.3 degrees, and to 2.6 while the heel is down; the slide is 24.6 mm;
  - so the ankle's axis is part of the heading's change.

  This model's ankle axis lies about 30 degrees back from the side-to-side line, seen from above, and level. His lies 6 back and 10 down. From the middle of stance to the foot leaving, his heel-to-toe line turns about 16 degrees inward (from -3.3 to -19, outward positive), and the drawn one about 12 outward (from 19.6 to 31.2), in this trial; in the page, 15.2 (evidence, slice 4).
- **His ankle's turn shared onto this model's ankle and sole axes as the nearest pair** (`FLOOR13_ANKLE=directions`): the heading's own range 17.8 degrees over the time on the ground and 10.3 while the heel is down, slide 20.6 mm, least gap 31.8 mm. That rough share is no remedy.

### What the test says

- **The gate's slide of 20 mm, over the time on the ground, fails under counts 1 and 2 and passes under count 3; count 2 passes only with the sway drawn, at 19.9. While the heel is down it is at the edge:** with count 1, 21.6 mm, or 19.3 with the sway drawn.
- **The pivot, as goal 12 measured it**, is 3.0 to 3.5 degrees while the heel is down, and 4.1 to 7.3 over the time on the ground.
- **His own foot**, by his markers, slides more than any drawn count over the time on the ground (37.1 mm), and also while his heel is down (23.9).
- **The feet do not cross:** their least gap is 32 to 36 mm edge to edge, against 0.12.0's 115.8 measured the same way.
- **The rise and fall and the heel's height depend on the count.** With count 1, 47.3 mm and 2.9 to 4.9 mm, against 0.12.0's 25.2 and 7.9 to 9.2 measured the same way, and his force's 84.3 and 80.
- **His knee's centre:** 0.6 degrees behind his femur's axis, seen from the hip, by its place at a straight knee in his model (x about -0.0045, y about -0.432 m). This model's knee is 0.5 degrees behind upright at rest, from `joints.json`. So count 1 keeps the thigh's line in the room within about a degree.
- **His model's pelvis markers:** the line from the back spine to the front spine is 8.7 (right) and 9.5 (left) degrees front down at his model's zero tilt. This model's bone points give 5.2 and 5.6 at rest (goal 12). Reported, not used: the count is set by the thigh's line, not by the pelvis's look.
