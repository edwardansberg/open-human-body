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
Limitations: the OpenStax reading is the sub-agents' report and not the agent's own check; of section 11.6 and of the forearm's muscles only descriptions of pictures could be read. One sub-agent reported that the page's footer names the licence CC BY-NC-SA 4.0 and asks that the content not be used to train language models, where the repository's documents say CC BY 4.0; this was not verified, and nothing of OpenStax is stored. Not compared with any text of today: the ligament rows of the finger joints; the share of the extensor digitorum brevis. Seen and not followed: OpenStax has the plantar interossei abduct. Nobody with anatomical training has read the tables.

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
