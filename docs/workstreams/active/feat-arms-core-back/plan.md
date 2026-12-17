# Plan: the arms, the core and the back, in walking and running

The detailed plan for `feat-arms-core-back`, goal 10 of the [roadmap](/docs/roadmap.md). The [work record](/docs/progress-agent.md) carries the summary and the state. Written on 2026-12-16 on `dev/feat-arms-core-back`. What the repository already says is in [ground](ground.md), the measures in [evidence](evidence.md), and two readers' 38 findings with their answers in [review](review.md).

Slices 3 to 5 are revised in [plan-2](plan-2.md), written on 2026-12-17 after slice 0. This plan is written before any new text was found. Until the human answers on fetching, nothing is searched or read on the web. So the angles and the rows of muscles are planned by what they need, not by what a text gives. When the sources are found, the plan is revised as plan-2. A new text, a download, or a change of scope then comes back to you.

## What the user gets

- In "Walking" and in "Running", the arms swing and the elbows bend as the texts found in slice 0 say.
- The trunk:
  - in walking it stays upright, as Perry's chapter says (Functional Elements), unless a text found in slice 0 says otherwise;
  - in running it leans forward by a text's angle;
  - a lean to the side, and the trunk's turn, are drawn only if a text gives them; for the turn see "Speed" below.
- The head follows a text. If none speaks of it, the head goes with the trunk, and the owner session decides whether the builder may hold it level.
- The muscles of the arms, the shoulders, the belly and the back are marked while a text says that they work. The panel lists them under their own headings, not under a leg.
- The goal may fill the human's gap only in part. Perry calls the arms' swing passive, and no text read so far gives the times of these muscles. If slice 0 finds no such text for a movement, you decide what that movement shows before its slice begins.
- "A deep breath" turns ribs two to nine by the angles of Wilson, Legrand, Gevenois and De Troyer (2001), with the paper named. The panel says:
  - that the paper measured people lying on their backs, the chest filled passively to the deepest breath;
  - that the turning lines and their order are the builder's;
  - that the model's ribs rest at other slopes than the paper's;
  - that the other ribs' turns are the builder's.

## What the model has

- Joints and axes a movement's file can move:
  - `shoulder`: flexion, abduction, medial rotation;
  - `elbow`: flexion;
  - `forearm`: pronation;
  - `wrist`: flexion, abduction;
  - `clavicle`: elevation, protraction;
  - `scapula`: upward rotation;
  - `trunk` and `neck`: flexion, lateral flexion, rotation.
- The trunk joint turns seventeen pins of the spine, from the disc under the fifth lumbar vertebra to the disc under the first thoracic. Each pin takes its share of the angle (`public/data/joints.json`, `shares`). So the line from the pelvis to the shoulders leans by less than the file's angle: by about two thirds, by one reader's reckoning, to be measured.
- The head goes with `neck`; it has no joint of its own. The pelvis cannot move.
- Limits that bear on a swing:
  - shoulder flexion 90, set by eye at a right angle, as for raising the arm sideways;
  - shoulder extension 45, adduction 15 and both rotations, set by eye;
  - elbow 145;
  - trunk flexion 90, extension 30, turn 30 each way.
- An arm is written for the right side and played on the left half a stride later.
- Muscles on both sides:
  - arm: both heads of biceps, three of triceps, brachialis, and the forearm's muscles;
  - shoulder: three parts of deltoid, the rotator cuff, three of pectoralis major, latissimus dorsi, teres major;
  - girdle: three parts of trapezius, the rhomboids, serratus anterior;
  - belly: rectus abdominis, the two obliques, transversus abdominis;
  - back: nine parts of erector spinae, multifidus, quadratus lumborum.
  The tables of the shoulder, shoulder blade and collarbone name them for each movement, from Gray 1918. Some parts cannot be marked as rows, because the model has them on one side only or with no side: `spinalis`, `linea alba`, the thoracic rotators, the interspinales.
- Measured: at rest the right hand hangs about 65 mm outside the thigh's muscles. A turn of the trunk carries the arms ([evidence](evidence.md)).

## Rules for the whole goal

- Every angle and every row has a text, or an angle says "set by the builder" with its reason. A row never rests on the builder alone.
- An angle that a text gives only in words is shaped by the builder and marked so. It is never raised, moved or timed to make W1, W2, W4, W5 or any other mark pass. A mark that fails is reported Failed.
- A key from words stops at the joint's limit, and the app says so. A measured key beyond a limit needs a `beyond` entry and your yes.
- A watcher's point that a text contradicts goes to you with the text and the picture. A watcher's point never moves an angle or a row that a text gives. A key shaped by the builder changes for a watcher's point only on your word, and it stays marked as the builder's.
- No number of the builder's that moves a part is chosen to make a mark pass.

## Speed

Goal 6 aimed at 12 poses a second, drawn. Measured on 2026-12-16 ([evidence](evidence.md), second set), the time to work out one pose:

- walking as released: 58.3 ms;
- with swinging arms: 79.0 ms;
- with swinging arms and the trunk held at a lean: 85.2 ms;
- running with a held lean and swinging arms: 90.9 ms;
- with a trunk that turns and a neck turned back: 164.6 ms.

A held lean costs nothing that these measures can tell. Drawing adds several milliseconds a pose. So the arms alone bring the play near or below 12 a second, and a turning trunk would bring it to about 6.

The cause, read in the code by a reader: each chain is bent on its own, so a part that two chains carry is bent twice in a pose (`src/viewer/mover.ts:121-123`, `:164`). The spine carries the arms whole.

The speed work, in slice 2:

1. First step: count how often each part is bent in a pose of walking with swinging arms. Try bending each part once per pose.
2. The aim: 12 poses a second drawn, with the page in front at 380 by 719 (W8). For working out alone, 70 ms a pose or less, with legs, arms and a held lean.
3. If after the first step no change in sight brings that pose to 70 ms, the work stops and comes to you with the numbers. The choice would then be fewer poses a second, or a smaller part of the arm moved.

The trunk's turn: only if slice 0 finds a text that gives it. Its cost is then measured on the faster mover. Then you choose:

- way 1: the turn is drawn, and the speed allows it;
- way 2: the turn stands under "Not shown" with its angle from the text;
- way 3: the turn is drawn at fewer poses a second.

## Sources

Needed, for walking and for running each:

- the shoulder's angle forward and back, and the elbow's bend, through the stride, by per cent, with the speed named;
- the trunk's lean forward and to the side, and its turn;
- when the muscles of the arm, the shoulder, the belly and the back work;
- the head; whether the hands cross the body's middle.

Known already, with what each gives, its licence, its cost and the builder's use:

- Perry, "Normal Gait" (1992), in the O&P Virtual Library; free to read, no open licence. The arms' swing passive, the trunk erect, in words. Cost: none, already read. Use: walking's upright trunk; the arms' swing as passive, in words.
- Thompson, the course page on muscle activity in gait (2001); free to read, no open licence. It names the erector spinae, and nothing of the arms or the belly. Cost: none, already read. Use: walking's row of the back, as now.
- Novacheck, "The biomechanics of running" (1998), Elsevier; read as text from a copy not the publisher's. The trunk leans further forward with speed, and the arms' role, both in words, no degrees. Cost: none to read again; no copy is kept. Use: words only.
- Wikipedia, "Running", CC BY-SA 4.0. In words: the elbow at about 90 degrees and the upper arm back to about 45. No moments of the stride. Cost: none. Use: only if slice 0 finds nothing better, and only on your word. A fact cited in this app's own words carries no share-alike.
- Kang, Jung, Kholinne, Jeon and Kwak, Clinics in Shoulder and Elbow 26(2), 2023, CC BY-NC 4.0. An elbow range in walking, and a shoulder figure at odds with itself. No moments of the stride. Use: none.
- The running data set's marker files at 3.5 m/s and its standing trials: 164 MB, CC BY 4.0, a download that is the human's. They measure the pelvis and the legs and nothing above the pelvis. Use: none in this goal.
- Kovse and others, Frontiers in Sports and Active Living (2026): the pelvis's lean in running. Its licence is not recorded. Use: none in this goal; the pelvis cannot move.

To look for in slice 0, when fetching is allowed: papers under an open licence that measured the upper body in walking or running; the electrical activity of the trunk's and the arm's muscles in either; open data sets with markers on the upper body. For each the plan-2 names author, title, year, where it can be read, licence, size and cost. A text that costs money, and any download, are the human's.

## The deep breath by the paper of 2001

The human allowed it: "yes, on both" (20:30). The sixteen numbers stand on goal 7's reading of the paper's Table 1, by the builder in its session on 2026-12-15, in goal 7's [sources](/docs/workstreams/archive/2026/2026-12-16-feat-processes/sources.md). Two ends of each column are in the paper's text. The six between were worked out by the builder from the table's two columns, and the file says so. They need no new reading, so this slice needs no fetching.

- Ribs two to nine: first a turn forward ("pump") about the line from left to right through the rib's hinge, by the paper's change for that rib. Then a turn sideways ("bucket") about the forward line through the same hinge, by the paper's change, the outer part of each rib going up. One change can say it for both sides. The turning lines and their order are the builder's; the paper does not say where a rib's axis lies. Both new changes come before the cartilages' changes that follow the ribs.
- Goal 7's trial turned the second time about the rib's own forward line, which the file cannot say. The two ways are measured against each other, and the difference is said.
- Ribs one and ten: as two and nine, the builder's, as goal 7's trial set them. Rib eleven: half of ten in both turns, the builder's, because Gray (p. 408) has all the ribs raised but the last. Rib twelve: still.
- The breastbone stays Gray's: 30 mm up and 14 forward. One reader reckons that the sideways turn will swing each rib's front end out by about a centimetre; it is measured. If any front end misses the breastbone's way by more than 10 mm, it comes to you before the handover. Today the misses are 0.1 to 4.3 mm.
- Measured again, with the file's words following:
  - the lungs' gain;
  - points inside bone;
  - the gaps of rib and cartilage;
  - the diaphragm's rim;
  - the fifth mark, today 36 of 3,392;
  - the organs' lines;
  - the runbook's 36 mm of the first ribs;
  - the rest slopes of the model's ribs against the paper's.
- Changed with it:
  - the test that keeps the file to Gray alone;
  - the rib turn's test;
  - "Not shown";
  - the README and its Status line, and About;
  - the runbook;
  - TD-007 and TD-008 where they give the deep breath's numbers.

## The watcher's yardstick

The gap was found by the human's eye after a paper's measures had passed. So each criterion below is something a person watching a walker or a runner would see, made into a measure where one can be made. A number that is the builder's says so, and none of them moves a part.

- W1, opposite arm and leg. When the right shoulder is furthest forward, against when the left hip is, from the file at every per cent. The builder's yardstick: within 5 per cent of the stride, unless the text says otherwise. Where an arm is keyed from the leg of the other side, as the guide shows, W1 only shows that the rule was applied.
- W2, the swing is seen. The hand's travel forward and back, read in the page from the mover's box of the moved hand, in millimetres. It is turned into pixels at 380 by 719 from the side view's scale, with the reckoning given. The builder's yardstick: at least 10 pixels. Below that, the swing is said to be too small to see at that size.
- W3, nothing passes through. A test with the real meshes and the real mover, as `tests/tear.test.ts` does, at every per cent:
  - the humerus, the forearm's bones and the hand's bones against the bones of the trunk, the pelvis and the legs;
  - the arm's muscles against the trunk's and the thigh's muscles, counted against rest.
  It uses a point-in-mesh helper with a box test first, after the one in `tools/data/build.mjs`.
- W4, the hands stay on their side. The hand's place sideways at every per cent. If no text says that the hands cross, no point of a hand passes the body's middle line.
- W5, the head. Its direction, measured with the mover's own axes for the neck, in all three ways: turn, side bend, and bend forward and back. It faces as the text says, or the result is reported as measured. The builder's yardstick for "level and forward": within 2 degrees.
- W6, the elbows. Their bend through the stride as the text gives it.
- W7, the trunk. Upright in walking, as Perry says, unless a text says otherwise. In running, leaning forward by the text's angle. The angle is measured on the line that the text measures, named in plan-2, at the model's spine. The factor from the text's angle to the file's is the builder's, and it is said.
- W8, smooth. Poses a second, drawn, with the page in front at 380 by 719; the aim of 12 holds. The time from choosing a movement, and from opening a link with a stride, to its first pose, before and after, at both sizes. The builder measures with the pane on screen, and the owner session measures as it did for running.
- W9, the marks. While a text says that a muscle of the arms or the trunk works, it is marked, on the side that works. The panel lists it under its own heading. Each marked muscle can be seen at 380 by 719 in one of the views that the buttons give, or the panel says where to look. The body never flickers between solid and see-through.
- W10, a watcher's own look:
  - You write, before you see the files, what a person watching a walker and a runner expects of the arms, the trunk and the head. At the handover each point is set beside what was built.
  - A reader who has not seen the files looks at pictures at eight places of each stride, from the side and from the front, at 380 by 719. It says what a person watching would find wrong, including how the arms are carried, whether the two sides match, and how walking's arms differ from running's. Each finding is answered under the rules above.
- W11, the trunk's turn, if a text gives it. Its direction and timing are as the text gives them, against the arms. It is seen as a movement of the shoulders' line, in pixels at 380 by 719 from the front. Under way 2, the turn and its angle stand under "Not shown" in both movements.

The paper's yardstick stays beside it:

- P1. Every angle cites its text, or says "set by the builder" with the reason.
- P2. Every row cites its text and passage.
- P3. Each number is checked against its source before the handover, and each difference is said.

## Criteria

- A1. Walking and running: the arms swing and the elbows bend, by W1, W2, W3, W4 and W6, with P1 and P3.
- A2. The trunk by W7 and W11; the head by W5.
- A3. The muscles of the arms, the shoulders, the belly and the back are marked by W9, with P2. A muscle that works on both sides at once is marked so, once.
- A4. Speed by W8.
- A5. The watcher's look, W10: every point answered.
- A6. The deep breath by the paper of 2001, as above. Every measure of goal 7 is taken again and said.
- A7. The view never moves by itself. "From the side" and "From the front" show the whole swing of the arms, and no part lies under the legend. Checked with real clicks at both sizes in slices 3 and 4. `showStride` changes only if this check fails.
- A8. The documents say what changed:
  - the README, with its Status line;
  - the help dialog's entries for walking, running and the deep breath, and About;
  - both "Not shown" lists;
  - the guides: `add-an-animation.md` (lines 11, 90 and 228 among them), `add-a-process.md`, `architecture.md`, the scripting page;
  - the debt register;
  - the runbook, with the checks for 0.10.0.
  The docs test holds what it holds today.
- A9. `npm run check` and `npm run smoke` pass, and so do the host's jobs. Real clicks at 380 by 719 and 1280 by 800, with what was not tried named.

## The change of the file's form, asked of you

A row of muscles can today say nothing but which muscles and when, and the panel heads every row by leg. For this goal:

- A row says what it is of: a leg (the default, as today), an arm, or the trunk.
- The panel lists rows under "Right leg", "Left leg", "Right arm", "Left arm" and "Trunk". A one-sided trunk row is headed "Trunk, right side" or "Trunk, left side".
- A trunk row may say that it works on both sides at once. Today such a row is listed once under each leg, and work on both sides once a stride cannot be said at all.
- `state().stride.working` and the scripting page say the same.

This changes what a movement's file can say and what the state shows. It is reversible, but it is the form that goal 8's trials taught agents to write, so it is yours to approve.

With it change:

- the guide;
- the scripting page;
- `tests/stride.test.ts`, its rule that a row's parts exist on both sides and its place-by-place test among them;
- running's tool: it keeps the tracks it does not write, and so do its `--check` and its write guard (`tools/running/keys.mjs:244-261`). Its test compares only the five tracks it writes;
- the tests that pin today's tracks, rows and what goes beyond (`tests/stride.test.ts:440-444`, `:479`, `:494-498`, `:524-638`), each saying what it now pins;
- the runbook's check of running (`docs/ops/release.md:47`).

## Slices

Each ends in a pushed commit with the record true.

0. Sources, when the human allows fetching. It may run beside slices 1 and 2.
   - Find, read to judge, and list for you, with licence, size and cost.
   - Your word on each text; the human's on any download.
   - Then plan-2, with the angles and rows that the texts give.
   - If no text gives the muscles' times for a movement, you decide before its slice.
1. The deep breath by the paper of 2001. It needs no new text and can begin on your approval.
2. The groundwork, with nothing that walking and running show changed. It needs no new text and can begin on your approval.
   - the speed work and its measure;
   - the form's change, the panel and the state;
   - running's tool and its tests;
   - the test of W3, W4 and W5;
   - the page measure of W2.
   The released movements are measured before and after, to show that nothing moved.
3. Walking: the arms, the trunk as plan-2 allows, the rows, "Not shown". Then the handover for your look, because the eye judges here.
4. Running: the same, with the lean.
5. The goal's handover: every criterion, the watcher's look, version 0.10.0.

Not in this goal:

- the pelvis as a joint;
- the head as a joint apart from the neck;
- a change of the legs' angles or rows;
- other speeds;
- the skin;
- the chest's muscles following the ribs (TD-007);
- the organs under the diaphragm (TD-008), beyond measuring them again.

## Assumptions, and a cheap test of each

- A held lean costs nothing at play. Measured: 55.1 ms against 58.3 upright.
- Swinging arms cost 20 to 40 ms a pose. Measured. Whether bending each part once brings that down is the speed work's first step.
- A swing does not reach the thigh: at rest the hand hangs 65 mm outside the thigh's muscles. Measured at rest; W3's test tells for every per cent.
- The trunk carries the arms when it turns. Measured: 37 mm at 10 degrees.
- One change can turn both sides' ribs outward and up. The guide's turn and a reader's reckoning say so. The slice's first build shows it.
- A text exists that gives the arms by per cent. Not known until slice 0.

## Asked of you

1. Fetching: with the human, as you said. Not asked again here.
2. The change of the file's form, the panel and the state, as above: yes, or not.
3. The speed work in slice 2, with its aim and its stop: yes, or other terms. The trunk's turn is asked after slice 0, with measures.
4. W10: will you write your watcher's sample before you see the files? It is the measure that I cannot take.
5. The builder's yardsticks: W1's 5 per cent, W2's 10 pixels, W5's 2 degrees, and the ribs' 10 mm that sends a miss back to you. Yes, or other numbers.
6. Wikipedia's "Running" for the running arm, only if slice 0 finds nothing better: yes, or not.
7. Version 0.10.0 at the close.

Decided by the builder, and said so that you can stop it: the sixteen rib angles stand on goal 7's reading of the paper, and slice 1 needs no new reading.
