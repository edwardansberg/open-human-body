# Verification: feat-movement-second-part

Results for the second part of movement, each as Check, Basis, Scope, Result and Limitations. The [work record](/docs/workstreams/archive/2026/2026-12-04-feat-movement-second-part/workstream.md) carries the summary. "Agent browser" is the browser pane of the agent's desktop app, 1280 by 800, on the development machine (Windows 11).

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

## Slice 2: limbs hang on one another, the shoulder blade

Check: the stretch of the muscles between the trunk and the shoulder girdle.
Basis: `tests/tear.test.ts` on the real meshes, 27 muscles of the left side: those that hang on the collarbone or the shoulder blade in part, and those between trunk and arm.
Scope: 2026-12-03, development machine, the working tree of slice 2.
Result: Passed. Arm raised sideways 90 degrees and the blade turned upwards 60: the longest edge 4.8 times its rest length (rhomboid minor), one in a thousand beyond 4.3. Shoulder raised 30 degrees and drawn forwards 20: 3.1 (pectoralis minor) and 2.9.
Limitations: the left side; the skin, vessels and nerves are not measured.

Check: shoulder and hip as in slice 1.
Basis: the same test.
Scope: 2026-12-03.
Result: Passed, with a small change at the shoulder. Arm raised sideways: 4.6 and 3.9 (slice 1: 4.5 and 3.7), latissimus dorsi 2.3 (2.0). Hip bent: 4.7 and 3.5, unchanged. The cause is intended: a rib now stands as 40 of its points and the shoulder blade as 120, where a rib was a line between its ends that ran through the chest. The serratus anterior left the arm's list by itself; some vessels, nerves and fasciae of the armpit moved from "whole in the arm" to "in part", four on the left and eight on the right.
Limitations: none known.

Check: the arm above the shoulder; a raised collarbone lifts and does not tip.
Basis: `tests/mover.test.ts` and `tests/tear.test.ts`; agent browser, bones and muscles, from the front and from behind.
Scope: 2026-12-03.
Result: Passed. With the shoulder at 90 degrees and the blade at 60 the elbow stands 23 cm above the shoulder joint. With the collarbone raised 30 degrees the blade and the arm go up about 7 cm and keep their direction. Dragging the top of the shoulder upwards raised it 18.5 degrees.
Limitations: the builder's eye. The right side was looked at in one pose (drawn forwards 20 degrees).

Check: how far the blade stands off the trunk.
Basis: the stand-in points of the blade and of the trunk's bones in `joints.json`, turned by a script.
Scope: 2026-12-03.
Result: Failed against the plan's "some millimetres". At rest the middle point of the blade lies 2.3 cm from the nearest bone of the trunk; with the blade turned 60 degrees, 6.3 cm, and its lower corner lies 23 cm from the body's middle line (rest: 9 cm). With the muscles drawn it reads as the fold behind the armpit; with bones alone the corner stands free beside the ribs. Kept at 60 degrees so that the arm reaches about 150; named in the README and the guide.
Limitations: a pin cannot glide. A truer movement needs the collarbone and the blade moved together by one slider, which is the mechanism of slice 3.

Check: time.
Basis: agent browser, bones, muscles and skin shown; `performance.now()` around `setJointAngle`.
Scope: 2026-12-03, development machine.
Result: the first move of the shoulder took 1.4 s and the first of the blade 1.2 s, each once, while the points of skin and muscles are sorted to their bones; every further step 0.07 s.
Limitations: no figure from before this slice to compare; the trunk in slice 3 will sort more points, so this is measured again there.

Check: the references.
Basis: Gray 1918 read on the Internet Archive, pp. 314-316, 320, 435, 439. StatPearls summaries read through Europe PMC: trapezius, levator scapulae, rhomboids, serratus anterior, scapula, pectoral muscles. OpenStax section 11.5 read by a sub-agent, whose report is not the builder's own reading. 38 CFR 4.71 read at govinfo.gov.
Scope: 2026-12-03.
Result: 20 rows in two tables; two marked as differing (trapezius, middle and upper fibres, in the turn upwards). Passages in `docs/dev/gray-passages.md`.
Limitations: StatPearls gave summaries only, and those of the rhomboids, the serratus anterior and the scapula say nothing of movements. Not compared: the sternocleidomastoid and the rhomboids in raising the shoulder, the serratus anterior in the turn upwards, the three ligaments. The plates of 38 CFR 4.71 are drawings and were not read; all six ranges are set by eye.

Check: `npm run check`.
Basis: typecheck, 162 tests, build.
Scope: 2026-12-03, development machine, the working tree of slice 2.
Result: Passed.
Limitations: Linux and macOS Pending until the pull request has run.

Not measured in this slice: the count of muscles whose drawn length runs against their role; the right side by the tear test. Seen and left: on the right side the upper trapezius is not among the muscles of the blade's joint and the levatores costarum had to be named to stay; the nearest-bone rule needed eleven muscles named by hand (three carried whole, eight left where they are). The skin at the raised arm is draped as in version 0.4.0; it is slice 5.

## Slice 3: the spine, trunk and neck

Check: the vertebrae stay on one another; head, arms and ribs go with the trunk.
Basis: `tests/spine.test.ts`, 15 tests on the measured column and on points moved by the app's mover.
Scope: 2026-12-03, development machine, the working tree of slice 3.
Result: Passed. The column has 25 pins, 23 of them at discs that lie between their two vertebrae. In every pose tried, the upper pin of each vertebra lies on the lower pin of the next within a hundredth of a millimetre. The trunk bends by the whole angle asked, and the head and a bent arm follow it and keep their own pose. The head turns on a trunk that stays, but for the first ribs and the disc under the seventh cervical vertebra, which move by 1 to 2.5 mm with the head turned 80 degrees (measured by the reviewer on 2026-12-03).
Limitations: points, not meshes; whether two vertebrae pass through one another at their edges is not measured.

Check: the stretch of the muscles along the spine.
Basis: `tests/tear.test.ts` on the real meshes: every muscle that reaches above the lowest pin, both sides; the longest edge against its rest length, and the edge that a thousandth exceed.
Scope: 2026-12-03, development machine.
Result: Passed. Trunk forwards 90 degrees: 3.1 and 1.5 (serratus anterior). Backwards 30: 1.4 and 1.2. Sideways 30: 2.8 and 1.4 (latissimus dorsi). Turned 30: 3.5 and 1.7. Neck forwards 45: 1.6 and 1.3. Backwards 45: 2.2 and 1.3 (platysma). Sideways 45: 2.2 and 1.3. Head turned 80: 4.1 and 2.6 (platysma; mylohyoid, digastric and hyoglossus about 3.5). The test holds each within a fifth of the longest and a seventh of the other (since the review; before it the margin was 1.0 and 0.6) and checks that rest gives the mesh back.
Limitations: the skin, vessels, nerves and organs are not measured. The floor of the mouth and the front of the throat are the worst place: the hyoid bone and the larynx follow the neck by their height and the skull by nearness.

Check: the picture.
Basis: agent browser; bones and muscles, then with the skin; from the front, the side and behind.
Scope: 2026-12-03, the working tree of slice 3.
Result: Passed. Seen: the trunk 60 and 90 degrees forwards, 30 backwards, sideways together with a turn; the neck forwards, backwards, sideways and turned to the limit, with the muscles of the right side marked for the turn to the left. A drag on the forehead bent the neck sideways 38.8 degrees; a drag on the chest turned the view.
Limitations: the builder's eye, without anatomical training. Not looked at closely: the organs inside the bent trunk, the shoulder blade on the bent trunk (it is carried whole at the collarbone's level and may stand off the ribs; estimated, not measured), the limits of every pair of sliders together.

Check: time while the trunk bends.
Basis: agent browser, `performance.now()` around `setJointAngle`, from rest after a reload.
Scope: 2026-12-03, development machine.
Result: measured; slower than a limb. Five layers (skeleton, muscles, nerves, vessels, organs): the first step of the trunk 2.9 s, every further step about 0.12 s; a limb 0.04 s. Six layers, with the skin: first step 4.6 s, further steps about 0.125 s. Skeleton, muscles and skin: the neck's first step 2.9 s, further steps 0.035 s; a step of the trunk 0.085 s.
Limitations: one machine; no value was agreed beyond which this fails. Before the search for the nearest bone was shortened, the first step with six layers took 10.4 s; the same change brought the shoulder's first step from 3.5 s to 0.8 s and the hip's from 1.2 s to 0.7 s. A further gain needs the bend to be computed on the graphics card, which was not tried.

Check: the references.
Basis: Gray 1918 read on the Internet Archive, pp. 291-292, 295-296, 391, 396, 397, 402, 417-418, 420, 467. 38 CFR 4.71a, Note (2), read as text at govinfo.gov. OpenStax, sections 11.3 and 11.4 with Tables 11.5 and 11.6, read by a sub-agent, whose report is not the builder's own reading. StatPearls summaries through Europe PMC.
Scope: 2026-12-03.
Result: 61 rows in two tables, 21 for the trunk and 40 for the neck (65 since the review, which found the levator scapulae missing from the neck); two marked as differing (the semispinalis capitis in both turns of the head). All twelve ranges come from the regulation's text. Passages in `docs/dev/gray-passages.md`.
Limitations: Plate V of the regulation is a drawing and was not read. One row was left out: the internal oblique in turning the trunk, because no text that could be read says to which side it turns; the app says so in its note. Not compared with a book of today, because neither text read speaks of them: psoas major; longus capitis; rectus capitis anterior and lateralis; the short muscles under the skull; the upper fibres of the trapezius for the head; semispinalis cervicis; the multifidus, with its side in turning; iliocostalis cervicis; all rows of ligaments. StatPearls gave summaries only; PubMed refused automated reading and was left alone. The model has a longus colli on the left side only, so the row names the longus capitis.

Check: what the spine leaves untrue.
Basis: the mechanism as built.
Scope: 2026-12-03.
Result: named in the README, the help text and the guide. The pelvis stands still, so the whole 90 degrees forwards are made in the spine. How much each pin takes is set by eye. Ribs and breastbone are bent a few degrees with the column. In the neck, bending sideways and turning are separate sliders. The trunk has no handle.
Limitations: none known beyond these.

Check: `npm run check` and `npm run smoke`.
Basis: typecheck, 179 tests, build; the built site served and read by the smoke script.
Scope: 2026-12-03, development machine, the working tree of slice 3.
Result: Passed.
Limitations: Linux and macOS Pending until the pull request has run.

## Handover of the first part: slices 1 to 3

Check: a sign on the screen while a joint's first move is worked out.
Basis: agent browser, six layers, from rest after a reload; the trunk's slider moved by a script as a person's hand would move it; the text of the Move panel's line and the frames of the page logged with their times.
Scope: 2026-12-03, `890774e`.
Result: Passed. The line reads "Working: the points of the body are sorted to their joints. ..." 7 ms after the slider moved, in the same frame that the page then draws; the page is held for 2.7 s; the line returns to its usual text and the trunk stands bent. The same when the skin is switched on in a body that is bent: the sign shows for 1.0 s.
Limitations: the sign was not seen in a picture, because the agent's browser takes no picture while a page is held; that the frame with the sign reaches the screen before the work begins follows from the order in which a browser draws and runs timers, and from the logged times. `setJointAngle` from a script, and a pose that comes with the address, show no sign of their own; with an address the layers arrive after the pose, and their bending shows it.

Check: the right side.
Basis: `tests/tear.test.ts`, the four poses of the left side made on the right, and the trunk and the neck bent and turned to the right.
Scope: 2026-12-03, `890774e`, development machine.
Result: Passed; within the bounds of the left side. Longest edge and the edge that a thousandth exceed, right against left: arm raised sideways 4.8 and 4.0 (4.6 and 3.9); hip bent 4.1 and 3.1 (4.7 and 3.5); blade turned under the raised arm 5.0 and 4.4 (4.8 and 4.3); shoulder raised and drawn forwards 3.3 and 3.0 (3.1 and 2.9). Trunk sideways to the right 2.7 and 1.4, turned to the right 3.6 and 1.7; neck sideways to the right 2.1 and 1.3, head turned to the right 4.0 and 2.6. Seen in the agent's browser: the right arm above the shoulder from behind, with the trapezius marked.
Limitations: the model's two sides are not mirror images, so the figures differ a little. The right side was looked at in two poses.

Check: the independent review.
Basis: a sub-agent with a brief and no other context reviewed `2cb1da4` against `dbb45f3`: the mechanism, the four new tables, the tests and the documents. It worked on an export of the commit, ran the commit's 179 tests there and wrote scripts of its own against the real meshes of three layers. Its report is not the builder's own check; each finding below was reproduced or read by the builder before it was acted on.
Scope: 2026-12-03. A usage limit cut the review once; it went on from its own notes.
Result: one fault that had to be fixed, three points that should be, nine notes.

- Fault, fixed: with the spine and any other joint turned, "Rest position" and switching the Move mode off left the trunk and the head bent, up to 59 cm from rest, while the app counted the body as at rest. Cause: putting everything to rest worked the column out anew in the first limb's turn, and the spine's own parts were then skipped as unchanged. The mover now remembers from which pin the spine was last drawn. `tests/spine.test.ts` has the case in four poses and failed on the old code. In the agent's browser: trunk, elbow and neck turned, "Rest position" pressed, every point of 928 parts back within a thousandth of a millimetre; neck, jaw and hip turned, the mode switched off, the same for 1,144 parts.
- Fixed: the tests did not hold the directions that the guide states. Now every axis of trunk and neck is tested both ways, and the head's turn against the angle asked, within half a degree.
- Fixed: the first drag on the skin of the chest waited about a second, because the whole skin was sorted to its bones to learn the level of one point. Now the grabbed point alone is sorted: 5 ms in the agent's browser, with the same answer as after the skin was bent (tested).
- Named, not remedied: the arms do not hang by their weight; with the trunk bent 30 degrees to the left the left hand comes within 18 mm of the thigh bone. The flesh on the hip bone slides on it by up to 19 mm. When the head turns, the first ribs move by up to 2.5 mm. All three are in the README or the guide.
- Corrected in the texts: "the skin of the face stays where it is" (it goes with the head; it does not follow the jaw); two comments in the build tool; two steps of the guide for other agents; the margins of the stretch test (tightened); the membership cache now keeps its reach in the key.
- Tables: 24 quoted phrases were found by the reviewer on their cited pages. One quotation was shortened so that a condition was lost (p. 402, the erector spinae "when it is required to counterbalance the influence of any weight at the front of the body"); completed. The levator scapulae, which p. 435 has incline and rotate the neck, was missing from the neck; added as a helper to both movements, four rows. The blade's row of the same muscle said in the app's words what Gray does not say; the row now says which part is Gray's.
- Left open, the reviewer's memory without a source: whether books of today turn the head to the same side with the semispinalis capitis, which the app marks as differing on OpenStax alone; whether the obliquus capitis superior turns the head. Noted in `docs/dev/gray-passages.md`.

Limitations: the reviewer had no browser. It did not read 38 CFR, OpenStax or StatPearls, and not pp. 314, 320 and 439 of Gray. It measured distances between points, not whether meshes pass through one another, and loaded no organs, vessels or nerves. The builder read again the two quotations that the reviewer's search did not find (pp. 291 and 396): both stand as quoted, in the scan's spelling.

Check: `npm run check` and `npm run smoke` after the fixes; the three systems.
Basis: typecheck, 188 tests, build, smoke on the development machine; the host's checks on the pull request.
Scope: 2026-12-03.
Result: Passed on the development machine. On the host, Linux, Windows and macOS passed at `e9b7818`, which holds the sign and the right side; the run on `890774e` had its macOS job cancelled and was not a failure of a test.
Limitations: the commit with the fixes of the review is Pending on the host until its run has been read.

## Slice 4: fingers and toes

Check: fingers, thumb, toes and big toe turn the way their sliders say, on both sides.
Basis: `tests/digits.test.ts`, 11 tests on the real bones of `public/data`: the four groups and their 58 pins; their place after wrist and ankle; all joints of the four fingers straight at one slider value and at their ends at another; fingertips towards the palm and back; the angle between neighbouring bones against the sum of the gears; spreading away from the middle finger and from the second toe; the thumb across the palm and off it; toes down and up; fingers going with the wrist and toes with the ankle; a grab on a finger, a toe or the tendon of a long bender going to the joint that leads.
Scope: 2026-12-03, the working tree of slice 4, development machine.
Result: Passed.
Limitations: the tests hold directions and angles of bones. They do not say that a pose looks like a hand.

Check: the muscles that run to fingers and toes are not torn.
Basis: `tests/digits.test.ts`, the last test: the longest edge of every muscle of the left side against its rest length, and the edge that a thousandth of the edges exceed, at the limits.
Scope: 2026-12-03, the working tree of slice 4, with the widths of blending as committed (8 mm, 20 mm at the thumb).
Result: Passed, with these figures as the test's bounds: a fist 2.38 and 1.81 (extensor digitorum); fingers spread and thumb lifted 2.77 and 1.80 (transverse head of adductor pollicis); toes curled 2.08 and 1.69 (extensor digitorum longus); toes lifted and spread 2.39 and 1.91 (lateral head of flexor hallucis brevis).
Limitations: the left side only.

Check: the skin of hand and foot.
Basis: agent browser, a script in the page: every edge of the skin's triangles in a box around the hand or the foot, its length in the pose against its length at rest.
Scope: 2026-12-03, the working tree of slice 4 as committed, development machine.
Result: longest edge and the edge that a thousandth exceed. Left hand: a fist 3.2 and 2.5; stretched 3.0 and 1.9; spread with the thumb lifted 3.9 and 2.7; fingers together with the thumb drawn in 1.8 and 1.3. Left foot: toes curled 2.5 and 2.2; lifted 2.6 and 2.3; spread 2.8 and 2.4. Right hand: a fist 3.4 and 2.6; spread 4.0 and 2.5. With a width of 4 mm the web of the thumb was drawn out 9.5 times, with 2 mm up to 8.6; with 12 mm (30 at the thumb) the hand's worst was 3.6. The widths are a choice by eye between a drawn-out web and fingers that pull their neighbours.
Limitations: no test holds these figures. The right foot was not measured.

Check: the look.
Basis: agent browser at 1280 by 800: the left hand as a fist, stretched, spread with the thumb lifted, with bones and muscles and with the skin alone; the left foot with toes curled, lifted and spread, with bones and with the skin; the right hand as a fist, spread, and its thumb bent, stretched and drawn in, with bones; the marks and the list for "Left fingers"; a drag on a fingertip.
Scope: 2026-12-03, the working tree of slice 4, development machine.
Result: Passed for what was looked at. The fingers come straight together at the slider's end; a fist closes; a drag on a fingertip bends the fingers and chooses "Left fingers"; no tear was seen in the skin. The limits set by eye were left as first written after this look.
Limitations: the right foot, the left thumb's stretching and the big toe's sideways movement with the skin were not looked at. No picture was taken at 375 pixels; that is slice 5. The lifted toes at their limit look crumpled under the ball of the foot.

Check: time.
Basis: agent browser, `setJointAngle` timed in the page.
Scope: 2026-12-03, development machine, skeleton, muscles and skin shown.
Result: first move of the toes 0.29 s and a step 15 ms; first move of the fingers 0.29 s and a step 21 ms.
Limitations: one run; other layers not timed.

Check: rows against Gray and against today.
Basis: Gray 1918 read on the Internet Archive by the agent, page by page as listed in `docs/dev/gray-passages.md`; StatPearls read by the agent through Europe PMC ("Foot Muscles", "Hand Intrinsic Muscles", "Hand Adductor Pollicis", "Hand Extensor Pollicis Longus Muscle", "Back, Muscles"); 38 CFR 4.71a on the digits of the hand read by the agent at govinfo.gov; OpenStax sections 11.5 and 11.6 read by two sub-agents, whose reports the agent used.
Scope: 2026-12-03; 52 rows in four tables.
Result: every row names its page. Six rows differ from today and are marked; the test "lists the rows where the textbook of 1918 and textbooks of today differ" names all thirty of the app.
Limitations: the OpenStax reading is the sub-agents' report and not the agent's own check; of section 11.6 and of the forearm's muscles only descriptions of pictures could be read. One sub-agent reported that the page's footer names the licence CC BY-NC-SA 4.0 and asks that the content not be used to train language models; nothing of OpenStax is stored. (Corrected in slice 6: the agent wrote here that the repository's documents say CC BY 4.0. They do not; see "OpenStax, read by the agent" below.) Not compared with any text of today: the ligament rows of the finger joints; the share of the extensor digitorum brevis. Seen and not followed: OpenStax has the plantar interossei abduct. Nobody with anatomical training has read the tables.

Check: the owner session's two rows.
Basis: Gray pp. 292, 396 and 402; the model's list of parts; StatPearls "Anatomy, Back, Muscles".
Scope: 2026-12-03.
Result: both left out by the rule, with their reason in the tables. The longus colli is in the model on the left side only. The rotators of the chest are one part without a side, so one side cannot be marked; Gray has them assist the multifidus, as the sample said.
Limitations: none known.

Check: `npm run check` and `npm run smoke`.
Basis: typecheck, 199 tests, build; the built site served and read by the smoke script.
Scope: 2026-12-03, development machine, the working tree of slice 4.
Result: Passed.
Limitations: Linux and macOS Pending: this branch has no pull request yet.

## Slice 5: the sole, all marks, the narrow window, conditions, colours, the jaw's muscles, skin and fasciae

Check: the sole turns in and out under the talus, and carries the toes.
Basis: `tests/digits.test.ts`, "the sole", four tests on the real bones, and the stretch test of the muscles of the leg at both limits; `tests/movement.test.ts` for the pin's place and the direction on both sides.
Scope: 2026-12-03, development machine, revisions `1bd8028` to `0a82dec`.
Result: Passed. The talus, tibia and fibula do not move; the foot goes as one piece; inwards the inner border rises and the outer sinks; the toes curl on the turned foot as before; a grabbed foot moves the ankle.
Limitations: the limits, 30 degrees in and 15 out, are set by eye; no source with a figure was found.

Check: the sole in the browser.
Basis: agent browser at 1280 by 800, left foot, bones and skin, from the front along the foot and from behind; a script in the page for the skin's edges.
Result: Passed for what was looked at. The sole faces inwards and outwards; the heel tilts with the foot. Skin, longest edge and the one that a thousandth exceed: in 30 degrees 2.5 and 1.9 on the left, 2.9 and 2.0 on the right; out 15 degrees 1.5 and 1.4, and 1.55 and 1.34. A step takes 10 ms.
Limitations: the right foot was measured and not looked at.

Check: the sole's rows against textbooks of today.
Basis: StatPearls, read by the agent on Europe PMC: "Tibialis Anterior Muscles", "Tibialis Posterior Muscle", "Calf Peroneus Longus Muscle", "Foot Peroneus Brevis Muscle". OpenStax 9.5, 9.6 and 11.6 were read by a sub-agent; its report is its own and not the agent's check.
Result: the five muscle rows agree. Two ligament rows are marked as differing: Gray names no ligament for these movements; today's books have the ligaments of the outer ankle resist turning inwards and the deltoid ligament resist turning outwards.
Limitations: nothing of OpenStax is stored here. (Corrected in slice 6: the agent wrote here of a difference between the licence on the OpenStax pages and this repository's documents. There is none; see "OpenStax, read by the agent" below.)

Check: every joint away from rest is marked, and the list says whose role a part has.
Basis: `tests/movement.test.ts`, "marks every joint that is away from rest"; agent browser: left elbow and right knee turned.
Result: Passed. Both joints were marked together; the list read "Straighten the elbow: left side" and "Held: Bend the knee: right side". A part with a role in two movements is drawn for the one being made, and its row under the other says so.
Limitations: a held joint is marked for the movement from rest to where it stands, whichever way it came.

Check: at 375 pixels of width the sliders and the body are seen together.
Basis: agent browser at 375 by 812.
Result: Passed. The view is 375 by 310 pixels at the top; the joint chooser and the sliders stand under it; a slider moved the elbow with both in sight; "Layers" opens the drawer over the view.
Limitations: the legend covers the feet a little. The panel of a selected part is not shown while the Move mode is on in a narrow window. No phone was used.

Check: a row with a condition is marked only while the condition holds.
Basis: `tests/movement.test.ts`, "marks a row with a condition only while the condition holds"; agent browser, left wrist bent with the fingers straight and with the fingers bent 40 degrees.
Result: Passed. Four rows have a condition: biceps and triceps at the shoulder by the elbow, the flexors and the extensor of the fingers at the wrist by the fingers. With straight fingers the row of the flexors read "That is not so now, and it is not marked" and its sign was faint; with bent fingers it was marked as a helper.
Limitations: thirty degrees as "bent" is the app's reading; Gray gives no figure.

Check: rows on some fibres of a muscle.
Basis: the tables and the model's list of parts.
Result: nothing to build. The rows of the deltoid and the trapezius already name the model's parts (clavicular and spinal part; descending, transverse and ascending part). The gluteus medius, minimus and maximus are whole in the model: the list names the fibres and the view marks the muscle.

Check: no two colours of the marks have the same brightness.
Basis: `tests/movement.test.ts`, "the colours of the marks".
Result: Passed. Before, "gives way" and "slack" both had lightness 32 (CIE L*), and "works" 82 against "tightens" 86. Now the eight stand at 100, 90, 80, 70, 60, 50, 40 and 30.
Limitations: lightness of the colour as written; the light in the view and the glow change what the eye gets. Not tested with a simulation of colour blindness.

Check: the muscles under the tongue hold to the hyoid bone when the mouth opens.
Basis: `tests/tear.test.ts`, "the muscles under the tongue", on the real meshes at 25 degrees.
Result: Passed. Before, mylohyoid, geniohyoid, genioglossus and digastric went with the jaw and their ends left the hyoid bone by 3.3 to 3.7 cm. Now the points at the hyoid bone, the tongue or the skull move less than 6 mm (1 mm but for the mylohyoid) and the points at the mandible go with it. Their longest edge is at most 6.6 times its rest length (the right genioglossus).
Limitations: in the agent's browser the floor of the mouth is hidden by the mandible from every side that was tried; only the genioglossus was seen, behind the lower teeth. The hyoid bone itself does not move.

Check: the skin and the fasciae are drawn out and not cut at shoulder and hip.
Basis: `tests/wrap.test.ts` on the real skin and fasciae; a measuring script for more poses.
Result: Passed, as far as the numbers go. Longest edge and the one that a thousandth exceed, before and after. Arm raised sideways 90 degrees: skin 20.2 and 16.6, now 7.8 and 7.2; fascia of the upper arm 14.4 and 13.9, now 5.3 and 5.0. Arm forwards 90: skin 19.0 and 15.4, now 6.6 and 6.1. Arm sideways with the blade turned up 60: skin 23.1 and 19.5, now 11.5 and 10.6; fascia of the belly's wall 16.3, now 4.4. Hip bent 90: skin 11.7 and 8.8, now 9.0 and 5.4; fascia lata 12.2 and 10.7, now 6.1 and 3.7. Hip bent 130: skin 16.6 and 12.4, now 13.3 and 7.8. With the left arm raised, the right half of the body and the left leg do not move and the middle of the chest moves 1.7 mm.
Limitations: the left side.

Check: the skin at the raised arm and the bent hip, by eye.
Basis: agent browser, skin alone, from the front, the back and the side.
Result: the hip Passed: a smooth fold. The arm Failed as a likeness and is better than before: no sharp sheet, and a thick fold of skin still hangs under the arm from the chest to the middle of the forearm, on both sides. Cause: between arm and chest the model's skin is not two sheets with a gap; points with both facings fill the cleft. A rule that gives a point of the skin to the bone under it and not to the bone it faces was built and looked at: it tore the skin into spikes at every crease and was taken out.

Corrected from slice 4: "no tear was seen in the skin" held for the poses looked at, with fingers and toes moved together. With the big toe moved without the small toes, or the reverse, a sheet of skin is drawn out between the big and the second toe, up to 10.9 times its rest length; a narrower band made it worse (27 times). It stands in the README and the guide as a limit.

Check: `npm run check` and `npm run smoke`.
Basis: typecheck, 211 tests, build; the built site served and read by the smoke script.
Scope: 2026-12-03, development machine, the working tree of `0a82dec`.
Result: Passed.
Limitations: Linux and macOS Pending: this branch has no pull request yet.

## Slice 6: before the handover

Check: OpenStax, read by the agent.
Basis: the agent's browser, section 9.6, "Anatomy of Selected Synovial Joints", on openstax.org, 2026-12-03.
Result: Passed for the sole's rows: the page has the subtalar joint as the most important for turning the sole, and the deltoid ligament resist turning it outwards too far. The page states the licence CC BY-NC-SA 4.0. That agrees with this repository: the guide for other agents and the first goal's plan call the book non-commercial and take no row from it. The agent's two earlier notes of a difference were its own mistake.
Limitations: sections 9.5 and 11.6 and the pages for fingers and toes were read by sub-agents only. A notice about language models, which one sub-agent reported from a page's footer, was not found in the text of section 9.6 as the agent's browser showed it.

Check: the right foot, by eye.
Basis: the agent's browser, bones and skin, from the front; the address `#layers=skeleton,skin&view=-0.1,0.3,0.9,-0.1,0.06,0.05&move=right-sole.inversion:30,right-big-toe.flexion:-30`.
Result: Passed for what was looked at: the sole turns inwards, the inner border rises, the big toe lifts.

Check: the address of the page keeps every new joint.
Basis: `tests/url-state.test.ts`; four addresses opened in the agent's browser.
Result: a fault, fixed at `b3c4c6a`. A joint whose name has two hyphens, the big toe, was written into the address and passed over when the address was read. Fingers, thumb, toes and sole were read rightly before.

Check: OpenStax for fingers, thumb and toes, read by the agent.
Basis: the agent's browser on openstax.org, 2026-12-03: section 11.5, Table 11.9, "Intrinsic Muscles of the Hand", as text; section 11.6, Figure 11.35, "Intrinsic Muscles in the Foot", a table drawn as a picture, read from the picture and from its description.
Result: of the six rows of the four tables that were marked as differing, the five that name OpenStax hold as marked: the table of the hand names the abductor of the little finger for moving it sideways only, its short flexor for bending only, the adductor of the thumb for drawing it to the hand only, the short flexor of the thumb for bending only; the table of the foot names the adductor hallucis for the big toe. One row was not marked and is now: Gray has the flexor digitorum brevis bring the toes together; the table of today names it for bending the toes only.
Limitations: the table of the foot says that the plantar interossei abduct the third to fifth toes, and in the same row that they end on the side of each toe that faces the second, which is the side for drawing them together. The agent read this as a slip of that table and left the row as Gray has it, unmarked. It is an open point for someone trained. The muscles of the forearm that move the fingers stand in a picture of section 11.5 and were not read by the agent.

Check: the floor of the mouth, by eye.
Basis: the agent's browser; every part but the mandible, the hyoid bone and the eight tied muscles hidden by a script in the page (`hideParts`); from behind and below and from the side; at rest and with the mouth opened 25 degrees.
Result: Passed. The muscles keep to the mandible and to the hyoid bone in both; the hyoid bone stays; the digastric runs whole to the skull. Where the chin comes nearer to the hyoid bone the mylohyoid and the geniohyoid are pushed together into small folds.
Limitations: the left side was looked at more closely than the right. The app has no control that shows these parts alone with the jaw moved; a person sees them only past the mandible.

Check: the host's three runs for this branch.
Basis: `gh pr view 10`, read once by the agent on 2026-12-03.
Result: Passed at `d992969` on Linux, Windows and macOS. The run at `28fa523` had failed on Windows and macOS by a time limit of five seconds in three tests on the real meshes; `d992969` gives a test a minute.

Check: a sub-agent with the guide alone adds turning the bent knee (criterion 9).
Basis: a sub-agent in a worktree of its own at `28fa523`, told to take `docs/dev/add-a-movement.md` as its only instructions and not to read the records, the plan or the field notes; its commit `f739791`, brought onto this branch as `886bc44`; its report; the agent's reading of its whole change and `npm run check` after it (214 tests).
Result: Passed with a qualification. The movement is built on both sides, with ten rows from Gray, p. 347, three of them marked as differing, and its tests. The guide alone did not carry it: it had no kind of axis for a turn around a limb's own length and no way to let a movement go only while the joint is bent. The sub-agent read `tools/data/joints.mjs`, `src/app.ts` and `src/ui/move-panel.ts` and wrote both (`'front inwards'` and `needs`). It named about twenty places where the guide was missing, wrong or unclear; the guide has them now.
Limitations: the sub-agent saw neither the app nor a page of the book: a tool answered its questions about the text, and it set the limits by reckoning. The corrected guide was not tried again by a new agent. Decided by the sub-agent and kept, reversible: the turn goes only as far as the knee is bent, evenly up to its whole range at 90 degrees; 10 degrees inwards and 20 outwards; the kneecap goes with the shin.

Check: the knee's passages in Gray.
Basis: the full text of the Internet Archive's scan, opened in the agent's browser and searched for the words, 2026-12-03.
Result: Passed. The four sentences that the rows cite stand there as quoted, but for errors of the scan.
Limitations: the page numbers, 346 and 347, were not checked against the scan's pictures.

Check: the turn of the bent knee in the browser.
Basis: agent browser at 1280 by 800 and at 375 by 812, the left knee; bones alone from behind, then bones, muscles and skin from the side; the address `#layers=skeleton,muscles&view=0.9,0.6,0.5,0.1,0.45,-0.1&move=left-knee.flexion:90,left-knee.medial_rotation:-20`; a drag of the bending slider with the mouse.
Result: Passed for what was looked at. The link opens with the knee bent and the shin turned outwards. With the knee straightened to 45 degrees by a drag, the turn went back to 10 degrees, the ends of its slider to 10 and 5, and the bending slider stayed in the hand. A straight knee refuses the turn. The note under the slider says how far it goes as the joint stands. At the end of what the knee lets it make, the tibial collateral ligament reads "tight"; before, "tightening". No tear in skin or muscles at the knee was seen. At 375 pixels both sliders and the note stand under the body.
Limitations: the left knee. The kneecap's place was reckoned by the sub-agent (7 and 13 mm beside its groove) and not measured by the agent.

Check: the independent review of the second half.
Basis: a sub-agent in a worktree at `28fa523`, with a brief and no other context, reviewing `05b06cb..28fa523`; its own tests, not committed; its report. It used no browser. The agent reproduced or read each finding before acting.
Result: four faults, four doubts, ten notes. Found right by the reviewer: every slider of 55 on all 3,021 meshes comes back to rest bit for bit, in any order; left and right mirror each other; the marks' order and the conditions' thresholds; the address for every slider but the big toe's, which was fixed already; the quoted words of Gray on 14 pages.
- Fault, fixed: the left flexor pollicis brevis lay in the right hand, so bending the left thumb marked a muscle of the right hand. The source's two meshes are exchanged; the build now reads each from the other's file. Confirmed by the agent in the browser before and after. The parts of the model have a new revision, and the audit's files their new line.
- Fault, fixed: a row whose condition was not met said "it is not marked" while another movement marked its part. It now says that this row does not mark it and names the movement. Seen in the browser with the reviewer's pose.
- Fault, fixed: the nerve to the mylohyoid had left the jaw's parts in slice 5. It is back.
- Fault, fixed: the scripting page listed eight of the seventeen joints; an example lacked `marked`.
- Doubt, fixed: lumbricals and interossei were listed as working and as giving way in one movement. A muscle that works in both movements of a pair is now listed as working only; a test holds it for every table.
- Doubt, measured: the right side is drawn out further than the left, which alone was measured. Arm raised sideways: skin 8.1 and 7.3 (left 7.8 and 7.2), fascia of the upper arm 5.9 and 4.9 (5.3 and 5.0). Hip bent: skin 10.0 and 5.5 (9.0 and 5.4), fascia lata 8.3 and 3.8 (6.1 and 3.7). `tests/wrap.test.ts` now measures both sides.
- Doubt, looked at and left: on a narrow window with the drawer open, the Move section is not shown; it comes back under the view when the drawer is closed. Seen in the browser; the stale comment in the styles is corrected.
- Doubt, left: the ligaments of the finger joints read "tight" from 3 of 14 degrees of stretching on, because the last eighth is counted from the pair's whole range of 90 degrees. The rule is the same for every joint.
- Notes acted on: the conditions count the slider's degrees, which start at the model's rest, where fingers and elbows stand 14 degrees bent; the four rows say so now. The help names the sole and the knee's turn among what has sliders only. A comment that had lost its function is back at it.
- Notes left: a condition cannot name a joint without a side from a sided table; a held joint's list shows no `notMarked` notes; the drawer keeps its label "Layers and places" while it shows the Move section; the sesamoid bones stay when the big toe bends; three functions of the geometry would give a wrong number for data that the build cannot write.
Limitations: the reviewer read Gray through the Archive's search service after its fetch tool had reached a limit of its own; no site refused it. It did not compare the `today` rows with their texts, and it saw no look. One of its figures differed from the agent's: it found the middle of the chest at rest with the arm raised, the agent's test finds 1.7 mm; the samples differ.

Check: every part with a side, against its side.
Basis: a script over `public/data/index.json` after the correction.
Result: of 2,609 parts with a side, 39 have the middle of their box in the other half, all within 5 cm of the middle line: most are parts of liver, heart and stomach. Three pairs look exchanged by one to two centimetres: the middle pharyngeal constrictor, the ascending lumbar vein, the brachium of the superior colliculus. Not corrected: no table of movements names them, and nobody trained has looked. Named in `docs/dev/data-pipeline.md`.

Check: the build of the model's data gives the same files again.
Basis: `npm run data:build` on the unchanged tree, then with the correction; `npm run data:joints`.
Result: Passed. Unchanged, the build wrote no file anew. With the correction it changed the muscles' file of BodyParts3D, the index and the joints, and nothing else.

Check: the addresses for the handover.
Basis: seven addresses, each opened as a new page in the agent's browser on 2026-12-04, after the fixes.
Result: Passed. Each set the joints it names. The Move mode shows bones and muscles also where an address asks for the skin alone.

Check: `npm run check` and `npm run smoke`.
Basis: typecheck, 217 tests, build; the built site served and read by the smoke script.
Scope: 2026-12-03, development machine, the tree of `e554fef`.
Result: Passed.
Limitations: the host's runs for the commits after `d992969` are Pending in this file; ask the host.

Check: the human's finding at the collarbone, reproduced.
Basis: the human's words of 2026-12-03, passed on by the owner session: "collarborne may be moved up but not down, back but not front", made with the sliders in the app's browser pane, 380 pixels wide. The agent's browser at 380 by 719, this branch at `0a3f22d`, the whole body in the view.
Result: reproduced, and the sliders were not at fault. On this branch the sliders stand under the view, which is 253 pixels high; the body is about 170 pixels tall in it. The far end of the collarbone crosses, from rest to the end of each movement: raising 7 pixels, lowering 2, drawing forwards 3 with 0.40 of its way across the screen, drawing back 4 with 0.67. The human's "up and back, not down and not front" is the order of these numbers. On the first half's branch, which the human looked at, the panel with the sliders also covered the body.
Limitations: the numbers are of a stiff rod from the joint to the collarbone's end, reckoned by the app (`seenOf`), and not measured on the picture.

Check: every movement is seen when its slider is moved (the owner session's requirement of 2026-12-04).
Basis: agent browser, `b8a1fa5`. For each of the 60 movements of the left side and the middle that have a range while the body is at rest (the turn of the knee has none until the knee is bent), a script in the page set the whole-body view from the front, asked whether the view would go (`seenOf` against 10 pixels and 0.6), set the view that the app chooses (`viewOfMovement`) and asked again. Window 380 by 719, view 380 by 253. Then real drags of the sliders with the mouse: both sliders of the left collarbone at 380 by 719, 768 by 1024 and 1280 by 800; the right collarbone, the jaw and the neck's bending at 380 by 719; "Show" clicked at the right collarbone.
Result: Passed with three named exceptions. At 380 pixels 43 of the 60 movements could not be seen from the front with the whole body in the view, and the view goes to each. In the view it goes to, 57 cross 10 pixels or more with 0.6 or more of their way across the screen: lowering the shoulder 15 pixels, raising it 44, drawing it forwards 20, back 15. The view is the front for the raising and the side of the body for the drawing forwards. Seen by eye: the lowered left collarbone beside the right one at all three sizes; the shoulder drawn forwards and back from the side; the opened mouth and the bent neck from the side; the right side from the right. At 1280 by 800 the view stays wider, with the head and the chest in it. A view that shows the movement stays where it is: raising the right shoulder while looking from its side did not turn the view.
Exceptions, under 10 pixels also in the near view at 380: straightening the knee (1 degree in this model, 1 pixel), drawing the small toes together (4 degrees, 5 pixels), drawing the big toe to the others (8 degrees, 8 pixels). The turning of the trunk stays in the whole-body view at 10 to 11 pixels.
Limitations: the browser pane was not on screen while the agent worked; some screenshots came cut at the right edge, and those views were judged by the numbers. No look at a phone. The right side by eye at the collarbone alone; the left and right reaches agree within a centimetre by test. The measure knows nothing of what hides what: a knee bent with the body seen from the front counts as seen, though the shin goes behind the thigh.

Check: what a drag reaches.
Basis: `tests/look.test.ts`, which applies the rule of the drag to the measured joints with the body seen from the front, and holds the list; real drags in the agent's browser.
Result: the list is in the briefing. From the front a drag makes 13 of the 32 pairs, 7 more from another side, and 12 have their slider alone. By hand: from the front the elbow and the knee bend as before, and the view does not move; from the left side a drag on the left shoulder went forwards (protraction -20 to 20) and then up (elevation -9.5 to 16.8), each without the other; from above a drag on the upper arm bent the shoulder forwards by 26 degrees with 1 degree sideways.
Limitations: 4 of the 20 pairs that can be dragged were dragged by hand; the rest is the rule, tested on the axes.

Check: `npm run check` and `npm run smoke`.
Basis: typecheck, 231 tests, build; the built site served and read by the smoke script.
Scope: 2026-12-04, development machine, the tree of `b8a1fa5`.
Result: Passed.
Limitations: the host's runs for this commit are Pending in this file; ask the host.

Check: a slider never moves the view; "Show" stands out where it would help (the owner session's decisions of 2026-12-04, after the human's second look).
Basis: agent browser, `74371e2`. Window 380 by 719, view 380 by 253, joint "Left collarbone". Real drags with the mouse: the first slider to "Lower the shoulder" (-10), the second to "Draw the shoulder forwards" (20); a click on "Show" beside the first; a drag beside the body to turn the view; the first slider again (to 19). The view was read before and after each. Then a script in the page, for the 32 pairs of the left side and the middle: whether "Show" stands out with the whole body seen from the front, and in the view that "Show" goes to; the same at 1280 by 800.
Result: Passed. Both sliders moved the collarbone and the view stayed exactly where it was. "Show" flew to the collarbones from the front; after it the first button stood calm and the second, whose movement runs towards the viewer there, still stood out. After the turn by hand the slider moved the joint and the view stayed exactly as the hand had left it. With the whole body from the front "Show" stands out at 26 of the 32 sliders at 380 by 719 (not: bending the knee, the knee's turn, which has no range at rest, the hip to the side, the trunk to the side, the trunk's turning, the neck to the side) and at 16 at 1280 by 800; in the view of its own "Show" at none. The button changes its border and its colour and not its size.
Limitations: the browser pane was not on screen; a hidden page draws slowly, so the script read the rule without waiting for pictures. The last change, one line that makes the measure take the camera as it stands, was made after the real drags; the script ran on it. Only the collarbone by hand. Whether the outline is "a little" is a judgement of the eye: one picture at 380 by 719 was looked at.

Check: `npm run check` and `npm run smoke`.
Basis: typecheck, 233 tests, build; the built site served and read by the smoke script.
Scope: 2026-12-04, development machine, the tree of `74371e2`.
Result: Passed.
Limitations: the host's runs for this commit are Pending in this file; ask the host.
