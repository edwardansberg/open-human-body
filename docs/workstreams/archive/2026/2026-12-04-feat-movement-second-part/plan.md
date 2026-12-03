# Plan: Movement, second part

The detailed plan for the goal `feat-movement-second-part`. The [work record](/docs/workstreams/archive/2026/2026-12-04-feat-movement-second-part/workstream.md) carries the summary, the criteria and the state. This file says what the user gets, how it is done, what can be done well and what would be left, and how the work is cut.

## What the user gets

The Move mode of version 0.4.0, with these changes:

- A muscle that runs from the trunk to an arm or a leg is no longer torn where the limb leaves the trunk. It runs as a band from where it starts to where it ends.
- The shoulder blade and the collarbone move, so that the arm rises above the shoulder.
- The trunk and the neck bend forwards, backwards and sideways and turn; the head, the arms and the ribs go with them.
- The fingers and the toes bend, stretch and spread; the thumb and the big toe have movements of their own.
- The sole turns in and out.
- Every joint that is away from its rest position is marked, not only the one turned last.
- On a narrow window the sliders and the body are seen together.

As before: every row of roles cites its passage in Gray 1918, is compared with OpenStax and StatPearls, and is marked as differing where they say otherwise. The comparison runs in both directions: a row that Gray has and today's books deny, and a row that today's books have and Gray does not name.

## What is in, in the owner session's order of weight

1. The stretched muscles between trunk and limbs, at shoulder and hip. The same fault at the jaw, where the muscles under the tongue leave the hyoid bone.
2. The shoulder blade: raising, lowering, drawing forwards and back, and its turn upwards that lifts the arm above the shoulder.
3. The spine: the trunk and the neck, each with bending forwards and backwards, bending sideways and turning.
4. Fingers and toes: the four fingers together (bend, stretch, spread), the thumb, the four small toes together, the big toe.
5. The sole: turning in and out.
6. The smaller points: marks for all moved joints; rows that hold only "when the fingers are bent" and the like, now that fingers move; rows on some fibres of a muscle, where the model has the muscle in parts (the deltoid and the trapezius have three each); the narrow window; the two pairs of colours with the same brightness.

Kept for the trial of the document, as in the first part: turning the bent knee. A sub-agent with the document alone adds it at the end.

## How it is done

The model has what is needed as separate parts: every vertebra and disc, the shoulder blade and the collarbone, all bones of the fingers and toes, the bones of the foot. Three changes to the mechanism carry the whole goal.

A part that spans a joint takes the turn gradually. Today a point follows the limb if a bone of the limb is nearest, and the change from "stays" to "follows" is 1.5 cm wide; a muscle from the trunk to the arm is cut there. For a part with points on both sides, the share will rise along the part's own run, from none at its end on the trunk to all at its end on the limb. The mechanism already turns a point by a share of the angle, so the muscle fans out between its two ends. The skin gets a wider change at shoulder and hip.

Limbs hang on one another. Today each limb is a row of joints of its own. The arm will hang on the shoulder blade, the fingers on the hand, and the arms and the head on the spine. A joint nearer the trunk carries what hangs on it; the order "far joints first" stays.

One slider may turn several pins in fixed shares. Bending the trunk turns each joint between two vertebrae a little; bending the fingers turns three joints of four fingers. A movement in the table names the pins and the share of each. The roles and their passages stay one list per movement.

## What can be done well, and what I would leave

Well, by this mechanism:

- The sole; the fingers and toes as groups; the thumb as a pin with two axes; marks for all moved joints; the narrow window.
- The trunk and the neck as a smooth bend with the head and the arms following.
- The shoulder blade's turn, with trapezius and serratus anterior marked, and the arm above the shoulder.

Better than now, and still a drawing:

- The muscles between trunk and limb. They will not tear, and they will run from origin to insertion. They will not wrap around bone, not bulge and not slide: at the end of a range a band may pass through a rib or the head of the humerus. The app keeps saying that the bending is a drawing.
- The shoulder blade is pinned at the collarbone's two ends. It will not glide exactly on the ribs; by some millimetres it may sink in or stand off.
- The ribs follow their vertebrae as whole bones; the chest does not change its shape.

Left, and said in the app's list of what cannot be moved:

- Single fingers and single toes; the thumb's opposition as the saddle joint really makes it.
- The jaw's gliding forwards and its movement sideways: both are slides, and the mechanism has pins only.
- The single joints between two vertebrae as joints of their own, the pelvis tilting, the ribs in breathing (breathing is goal 7).
- Forces, loads and injured joints, as in the first part.
- A row on some fibres of a muscle that the model has only whole (gluteus medius, for one): the list names the fibres, the picture marks the muscle. I would not draw half a muscle by a line of my own.
- A touch screen stays untried unless the owner session can try one.

## References and ranges

Roles: Gray 1918, cited row by row; passages read go into `docs/dev/gray-passages.md`. To compare: OpenStax and StatPearls, read online, never a source of rows. The owner session's sample of 2026-12-01 holds the head and neck, the trunk, the shoulder blade, the fingers and the sole; it is read against the tables at the handover, not before.

Ranges: the CDC's study has none for the spine, the shoulder blade, the fingers, the toes and the sole. Two ways:

1. A second source of ranges: the United States' schedule for rating disabilities, 38 CFR 4.71 and 4.71a with its plates, a federal regulation and so in the public domain. It gives the normal range of the neck, of the trunk, of the shoulder to 180 degrees and of the finger joints. Read online at the government's site; cited as "38 CFR 4.71a, Plate V" and the like. Where it has no figure (the shoulder blade alone, the toes, the sole), the range is set by eye and says so.
2. Set every new range by eye and say so.

Recommended: the first. A named figure is better than my eye, and the text costs nothing and is stored nowhere. If the site cannot be read, the second applies and the handover says so. This is the one choice in the plan that is the owner session's.

## Assumptions and their early tests

- A share that rises along the part's run removes the tear. Test in slice 1: the longest stretch of an edge in the muscles between trunk and limb, with the arm raised sideways and the hip bent to their limits, measured before and after. Alternative, if the fan passes through the chest badly: straight bands between the fixed and the moved end (a blend of places, not of angles). I choose by the numbers and by the picture and report both.
- The count of muscles whose measured length runs against their role falls (42 of 248 at the first part's review).
- Bending the trunk moves about two thirds of the body's points. Test at the start of slice 3: time per frame with the default layers. If it is too slow on this machine, the trunk's turns are joined into one step per point before any other remedy; moving the bend into the graphics card is the remedy after that, and a change I would report before making.
- The joints between vertebrae can be measured from the discs, as the limb joints were from the bones. Test: the vertebrae stay on one another through the range.

## How it is cut

1. The stretched muscles at shoulder and hip. Measured before and after. Early look by the owner session. Done on 2026-12-02; the muscles under the tongue, the skin and the fasciae at shoulder and hip moved to slice 5, because they need another rule than the band.
2. Limbs hang on one another; the shoulder blade, with its table. Done on 2026-12-03, as two joints: the collarbone at the breastbone (raise, lower, forwards, back) and the shoulder blade at the collarbone's outer end (the turn upwards). Not as planned: a raised collarbone lifts the blade and the arm without turning them, which needed a rule of its own; the blade's lower corner stands some centimetres off the ribs at the end of its turn, not some millimetres.
3. The spine: trunk and neck, with their tables; time per frame. Done on 2026-12-03, as one column of 25 pins with two joints, trunk and neck, each with three sliders. Not as planned: a step of the trunk takes about an eighth of a second with five layers shown and its first step 3 to 5 seconds, far slower than a limb; the trunk has no handle and is moved by its sliders; the pelvis stands still; one row (the internal oblique in turning) is left unmarked, because today's teaching on its side could not be read; Plate V of 38 CFR 4.71a, a drawing, was not read.
4. Fingers and toes, the thumb and the big toe, with their tables. Done on 2026-12-03, as four joints on each side that lead hidden pins, one pin for every joint of every finger and toe. Not as planned: spreading has a slider and no handle; bent fingers can still be spread; the thumb is not set against the fingers; lifting the toes turns the joints at the ball of the foot alone; of the 16 limits one pair has a source (the bending of the fingers, 38 CFR 4.71a) and the others are set by eye; the first move of the fingers takes about 0.3 s with skeleton, muscles and skin shown.
5. The sole; marks for all moved joints; the conditions; the fibres; the narrow window; the colours; the muscles under the tongue; skin and fasciae at shoulder and hip. Done on 2026-12-03. Not as planned: the sole is one pin under the talus with a slider and no handle; the fibres needed nothing built, because the tables already mark the three parts of the deltoid and of the trapezius and the model has the gluteal muscles whole; the skin under a raised arm is smoother and still hangs as a fold, since the model's skin is grown together there, and a rule that sorts the skin by the side it faces was tried and taken out; four rows have a condition, with thirty degrees as this app's reading of "bent".
6. The document for other agents, with the new kinds of joint; the trial (turning the bent knee) and an independent review by sub-agents; fixes; handover. Done on 2026-12-04. Not as planned: the trial built the movement and showed that the guide alone did not carry it, so the knee's turn came with two things the plan did not have, an axis down a limb and a pair that goes only as far as another axis is turned; the review found a fault in the first goal's data, two meshes of the source in each other's place, and its correction gave the parts of the model a new revision; the usage limit stopped the builder and both sub-agents once, and all three went on from where they stood.

After each slice: `npm run check`, a look in the agent's browser, save and upload, the record's next action exact. The usage limit has cut turns before; a slice is built so that a cut leaves the last upload whole.

Handed over in two parts, on the owner session's word of 2026-12-03. The first part is slices 1 to 3, with a sign on the screen while a joint's first move is worked out, an independent review and the right side measured. Slices 4 to 6 are the second part, on a branch of its own that begins at the handed-over commit.

Open points that the first part leaves, for the second part or later:

- Computing the bend on the graphics card, so that the trunk follows as quickly as a limb. The owner session, 2026-12-03: 0.12 s a step is acceptable for this part, and the change is not for this part.
- The row of the internal oblique in turning the trunk. Left out until a text of today that says to which side it turns has been read. The owner session's sample has it as the partner of the opposite side's external oblique, from memory and without a source.
- Plate V of 38 CFR 4.71a and the plates of 4.71, which are drawings and were not read.
- The rows that neither book of today was found to speak of, listed in the verification.
- The shoulder blade stands off the ribs at the end of its turn; the collarbone and the blade are moved one by one.
- The pelvis stands still when the trunk bends.

## How the result is tried

As in the first part: the owner session starts the branch in its preview and tries it; the human looks there. The address carries a pose, so a fault can be passed on as a link.

After the human's first look, 2026-12-04. The human could move the collarbone "up but not down, back but not front"; trunk and neck looked right. The owner session returned the collarbone with a requirement: at every joint a person reaches each direction the panel names, by slider and, where the joint can be grabbed, by a drag, and sees that it happened, in a window 380 pixels wide as well. Done on this branch at `b8a1fa5`: the view goes to a movement that could not be seen; "Show" beside each slider; a drag from the side of two axes follows the pointer in both. The owner session accepts once, for the whole goal, after the handover, its checks and the human's second look.

After the human's second look, 2026-12-04. The human tried the whole goal and liked it, with one change: "the view moves by itself is disturbing. the button "show" is more than enough." The owner session decided: a slider never moves the view; "Show" and "Reset view" stay; "Show" may stand out where the movement cannot be seen; the texts follow; the longus colli, which the model has on the left side only, is named as a gap. Done at `74371e2`.
