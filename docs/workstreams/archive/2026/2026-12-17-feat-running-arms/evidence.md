# Running's arm swing: the evidence

What was checked for goal 11, on 2026-12-17, against [plan-1](plan.md). Passed, Failed, Skipped and Pending are as `docs/framework/evidence.md` defines them. The sources and how far they can be trusted: [sources](sources.md).

## A1: the arms swing opposite the legs, from the data, and the app says one runner

Passed. The five angles of shoulder, elbow and forearm in running's file are written by `tools/running/keys.mjs` from `tools/running/arm-measures.json`, and a test fails when they are not. Each right arm goes with the left leg. The panel's first words say "one man, not a mean of many", and the first entry on the arms under "Not shown" begins "The arms are one runner's".

## A2: the watcher's checks

- W1, the arm's furthest forward and back with the other side's thigh, within 5 per cent of the stride. Measured on the file as drawn: furthest forward at 25 and the thigh at 33, 8 apart: Failed, the exception that the owner session accepted with the plan. Furthest back at 90 and the thigh at 89, 1 apart: Passed.
  What the owner session's own check adds, 2026-12-17: beside this same runner's own opposite thigh, the right arm is furthest forward 0 to 3 per cent after it and the left arm about 9 per cent before it; at the furthest back both lie within about 2. "So the miss in W1 is this man's left arm, not only the other people's legs." It asks to take its numbers "as a rough agreement".
- W2, the swing can be seen. In the page at 380 by 719, from the side: the hand's middle travels 173 mm on the right, 17.7 pixels, and 170 mm on the left, 15.7 pixels; the yardstick is 10: Passed.
- W3, nothing through the body: no bone or muscle of an arm further inside the trunk, the pelvis or a leg than at rest, at every whole per cent, with the real meshes (`tests/watcher.test.ts`): Passed.
- W4, each hand on its own side: the nearest 73 mm from the middle on the right, at 44 per cent, and 65 on the left, at 94: Passed, and held by the same test.
- W5, the head level within 2 degrees: not met by 1.1, as accepted before (TD-010); this goal changes nothing of it.
- W6, the elbow as its source gives it: between 84.4 at 67 and 126.1 at 40 per cent, 105.1 in the mean, within half a degree of the measure at every per cent: Passed.
- W7, the trunk's lean: unchanged, 3.1 degrees at every place: Passed.
- W8, at least 12 poses a second on the screen: Pending. The builder's pane was not shown to anyone, and a hidden page draws about one frame a second. Reckoned only: to work a pose out took about 60 ms in that page with the five angles, and 72 with goal 10's arms, which drew 16 poses a second on screen. The owner session's own comparison, 2026-12-17, in a hidden page too, 40 poses each: 63 ms a pose at `b7cdccc`, 54 with running's file of version 0.10.0, which drew 16.4 poses a second on screen; from that it expects about 14. It accepted W8 as Pending and measures it once the page is on a screen; under 12, it comes back as a fix.

## A3: the numbers come from the data, and only the arms'

- `tools/running/arms.mjs` was written anew. It finds the joints' turns in closed form, one after another, where the trial searched all five at once. For each arm, speed, angle and per cent it gives the trial's mean again within 0.05 degrees, the trial's own rounding; the plan asks for 0.2: Passed. A first run had a sign wrong for the right forearm; the comparison showed it, and the tests now cover both sides.
- `--check` of both tools: Passed. The checksum of the study's file is compared before it is read.
- What is in the repository of this study: the arms' angles. No file of it, and no number of its trunk, pelvis or legs.

## A second support for the one runner

The abstract of Hinrichs' thesis (1982), ten other runners: the elbow opens twice a stride, mainly as the other foot lands and a little as the foot of its own side lands. This runner's elbow opens from 40 to 67 per cent, with the other foot landing at 50, and a little from 98 to 16, with his own landing at 0. So the course of his elbow is as theirs; how far it is bent is not compared there.

## The pictures

At eight places of the stride, 0 to 87.5 per cent, from the side and from the front, at 380 by 719 and at 1280 by 800, 32 pictures, drawn by goal 10's `trial/w10.js` and kept outside the repository. The builder looked at all of them: each arm goes with the other leg, the elbows open and close, the hands stay beside the trunk, nothing passes through. In the panel at 380 by 719 nothing runs over the side, the rows of the arms are listed; no error in the page's console.

## A4: a fresh reader's look

Passed. On 2026-12-17 a reader who knew neither the plan nor the repository looked at the 32 pictures, laid out on four sheets without a name, and was told only that a body repeats a movement. It is a model of the builder's kind, not a person.

It saw running "at an easy jogging pace, about 95% sure"; "opposite arm and leg go together, which is correct"; "I see nothing clearly passing through"; and "The arm swing itself, in timing, pairing and elbow bend, is believable." It also wrote: "No moment shows both feet clearly off the ground."

Its faults, in its words and order, under "Nothing is plainly wrong. All of these are "a little odd"", each answered:
1. "Rigid trunk [...] Shoulders, ribs, pelvis and head stay square to the front and level while the limbs swing. A real runner's shoulders and hips twist against each other. This is the main reason it looks like a puppet." True, and under "Not shown": the pelvis has no joint (TD-012), and what this study holds of the trunk waits for the human's word (TD-013).
2. "Stiff, spread hands [...] The fingers are fanned in the same shape throughout. At 4 and 8 in picture 3, the raised hand looks like a paw or claw held at the ribs. Runners usually curl their fingers loosely." The hands stand as at rest; no text read gives them. Under "Not shown".
3. "Feet turned out [...] The landing foot points well out to the side. The angle of view may exaggerate it." The model's own stance at rest; the legs are not part of this goal and were not changed.
4. "Elbows never come forward [...] Even at the front of the swing the elbow is behind the shoulder, so the arms look held back. Some real joggers do this." As this runner was measured, with a zero uncertain by about 5 degrees. Under "Not shown".
5. "Little bounce [...] The head barely rises, and the stride looks grounded." The body's height, TD-003; not changed.
6. "Belly muscles switch off completely at 4 and 8 [...] It may flicker in motion." As its source has it, with a foot on the ground; under "Not shown"; not changed.
7. "Small olive wisp behind the upper thigh in picture 1, most numbers. It looks like a stray loose piece." The posterior femoral cutaneous nerve of each side, the skin nerve at the back of the thigh: below.

On the hands at the hip it wrote: "The fingertips overlap the edge of the waist or hip there. The side view puts the hand beside or just ahead of the hip, so I read it as a near miss. A light brush is possible; I cannot rule it out." The measure under W3 rules it out for bones and muscles at every per cent; for the skin it was not measured.

### The olive wisp

A short look on 2026-12-17, on the owner session's word. In the page the two nerves named "posterior femoral cutaneous nerve", from Z-Anatomy, were taken out of a close view from behind the right hip and put back: the wisp goes and comes with them, at 0 and 50 per cent of running and of walking. At rest the same nerve is seen standing off the back of the thigh as a thin line. How far the nerve's most distant point lies from the nearest corner point of any muscle's mesh, on every third point of the nerve: 40 mm on the right and 38 on the left at rest; 34 to 58 in running at 0, 25, 50 and 90 per cent; 34 to 54 in walking at 0 and 50. About a third of its points lie over 15 mm off, 32 to 39 per cent, at rest as in the movements. It is most in the leg that is behind. So it hangs free at rest already, and the movements add up to about 20 mm. Whether it lies inside the skin was not measured. Nothing was changed: TD-014.

## Beside the owner's sample

The sample is a watcher's expectation; it moved no angle.
- "bent to about a right angle and stay so": no. They open and close between 84 and 126 degrees, as measured. The owner session let the sample give way.
- "The arms swing further than in walking, still opposite the legs": at the shoulder yes, 29 degrees against 24; the hand no, 17 cm against 39, as the elbow closes when the arm comes forward.
- "the hands coming forward to about chest height": a little lower, the hand's middle up to 119 cm, where the breastbone ends at 124.
- "and back past the hip": no. At its furthest back the hand's middle lies 6 cm in front of the hip joints. The elbow goes behind the back. The owner session let the sample give way here too.
- "toward the middle but not across it": as drawn.
- "Left and right look the same, half a stride apart": as drawn, by the mean of his two arms.
- "The muscles of the shoulder take turns, front and back": as the rows have it, from Hinrichs; Pontzer found them firing nearly together, and the rows say so.

## The whole

At version 0.11.0: types, 485 tests in 21 files, the build and the smoke check: Passed, 2026-12-17.

## The review of the change

On 2026-12-17 a second reader checked the change against the measures and the sources, read only, up to the commit of the four rows. It found no wrong number of the arms, no number of the study's trunk, pelvis or legs, and no local path or private detail. Its ten findings, all answered, and the fixes not read again by it:
- Bach's two peaks a stride of the back deltoid had fallen out of the app's words. They are back, in the row's note and under "Not shown".
- The debt register called TD-009 accepted before the acceptance. Corrected.
- The guide for a new movement, the architecture page and TD-004 still told running's old state. Corrected.
- `arms.mjs` would have gone on in silence where a stride left the motion table, where an angle had no name, and where no bend of this elbow gave the asked direction. It stops now in each case; with the study's file it stops nowhere and gives the same numbers.
- Three tests would have passed with the thing they name broken. They now hold the kept file's names, the pose itself and not only right against left, and the measured turns of the shoulder.
- "The arm furthest back at 91" is the measure; the drawn curve has it at 90, as it is rounded and held at 45. The note says "was measured" now.
- "No other measure could be read" left out that the study has nine more runners, whose files were not fetched. Said now.
- The About dialog put running's arms among texts cited for facts. Corrected, and the thesis is named as not under an open licence.
- "Furthest forward from 18 to 32" is the stretch within one degree of the place, 25. Said now.
