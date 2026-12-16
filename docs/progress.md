# Briefing: goal 7 is handed over: the deep breath, the meal's repair and the documents

Date: 2026-12-16. Status: Ready for user validation.

"A deep breath" is built as your way A and plays beside quiet breathing, the heart's beat and "After a meal"; the stomach is now marked as at work; the guide, the scripting page, the README, the architecture and the debt register are written. The project's check and the smoke check pass, two readers reviewed the work, and the measures hold at 380 by 719 and at 1280 by 800, with one exception: the fifth mark of the chest fails in the deep breath, at Gray's 30 mm and with every band tried, and the app says so. Your next step is your look, at the four points below, and then your acceptance or your repairs.

## How to look

Start the app from the branch `dev/feat-processes` (`npm run dev`) and add to its address:

- The deep breath at its deepest: `#layers=skeleton,muscles,organs&move=rest&stride=deep-breath:50`, then "Go to the chest", then "Play".
- The worst place of the fifth mark, the right front of the chest: `#layers=skeleton,muscles,organs&view=-0.3,1.15,0.6,-0.0874,1.2389,0.1664&move=rest&stride=deep-breath:50`. The picture from there: [the worst place](workstreams/active/feat-processes/pictures/deep-worst-place-1280.png).
- The stomach at work: `#layers=skeleton,organs&move=rest&stride=after-a-meal:18`, then "Go to the belly's organs".

Pictures of the chest [at rest](workstreams/active/feat-processes/pictures/deep-rest-380.png) and [at the deepest](workstreams/active/feat-processes/pictures/deep-deepest-380.png), at 380 by 719.

## Four points for your word

These are separate; each needs its own answer.

1. The fifth mark fails in the deep breath. At the deepest, 36 of 3,392 tested points of the diaphragm lie inside the liver, against 7 at rest. I tried a wider band, as you asked: 185 points at 4 to 40 mm, 110 at 60, 36 at 75, 13 at 80, 8 at 96. From 76 mm on the band takes from the dome's way: at 80 the dome sinks 29.7 mm, at 96 only 26. So I set 75, the widest band that leaves Gray's 30 mm whole; that is a reason and not the mark, which fails with it. "How it is drawn" says in plain words that near its edge the sheet is drawn through the liver's surface, with the number. Recommended: your look at the worst place, and then a named exception, as for the quiet breath's one point.
2. The muscles' layer is switched on and drawn faint. Your word was "left off, as the heart's beat does". The model keeps the diaphragm among the muscles, and a file can only switch a whole layer on. So every muscle but the diaphragm is drawn faint, as the heart's beat draws the ribs, and the panel says why. The other way is a change of the viewer, to show single parts of a layer; it stands as a trigger in the new debt item. Recommended: as built.
3. The liver, the stomach, the spleen and the heart are drawn out of their shape. They follow the diaphragm point by point, and its edge rises with the ribs while its dome sinks: half of the liver's points rise, and 6 of 100 of the heart's. No text says that they rise. I measured the other way, each as one stiff piece carried down: 91 points of the sheet inside the organs against 36, and 151 inside the pericardium against 85. Each organ's line in the panel says what is drawn. Recommended: as built.
4. Criterion P2 as worded fails for the deep breath: the muscles that Gray names and the model has, other than the diaphragm, stand in rows in words and not under "Takes part". That is your way A; a test holds exactly this. Recommended: named as an exception of the goal.

## What was asked, and the answer

- A pose above 50 ms: none. A pose of the deep breath takes 12 ms in the middle and 21.3 at the most, with the pane shown.
- The deep breath's time: 8 seconds, mine and marked so; the first speed reads "As played".
- The dome goes down Gray's 30 mm; the breastbone 30 up and 14 forward. Each rib's angle is mine, set so that its front end goes where Gray puts the breastbone; the ends miss it by up to 4.3 mm. The collarbones turn to stay at the breastbone, where Gray has them held; they miss it by 4.0 mm.
- Under "Not shown": Gray's 26 mm of widening, the chest's muscles and the skin, whose the angles are, and seven more lines.
- Way B is in the debt register as TD-007. The quiet breath's ribs stand still.
- Walking and running, measured again after the deep breath and after the review: the same as before the goal at all 200 places, but for the planned line "Processes"; both links byte for byte.

## What the checks and the readers say

- `npm run check`: Passed, 436 tests. `npm run smoke`: Passed. Both on the tree handed over.
- The deep breath at every half per cent, at both sizes: 0 wrong rows and marks; the lungs grow from 3.13 to 3.86 litres with no step back; the joints hold within 0.4 mm; no part switches its look; after "Leave" nothing is left behind. The controls by real clicks at 380 by 719: Passed.
- "After a meal" with the stomach at work: 0 wrong at both sizes.
- Two readers, 23 findings, each checked by me and true. 22 are repaired. The ones that matter: the heart's line said that the heart goes down nearly as one piece, which is not so in a deep breath; a turned part that is then shrunk was drawn aslant, and is now refused by a rule; one test could not fail and now does when the code is broken; the README said that the heart's valves do not move. One finding is named and not repaired: a rib's hinge is the middle of the model's points near the spine, so left and right differ by a few millimetres.
- Every criterion with its result, and every exception: the last sections of the [evidence](workstreams/active/feat-processes/evidence.md).

## Not verified

- The deep breath's pose time with the pane hidden.
- At 1280 by 800 by real clicks: the deep breath's slider, speeds and link. The choice, "Play" and "Pause" were clicked there.
- The clicks, the played clock and the pictures were taken before the review's repairs. The round measured after them gives the same numbers to the last digit.
- Gray's page was not read again for one reader's doubt; the file now says only what the notes hold.
- Nobody with anatomical or medical training has checked the files.

## Your next step

Look at the deep breath, at the worst place and at the stomach, and give your word on the four points. Then accept the goal or name repairs. Merging and the release wait for your word, as before. Details: [evidence](workstreams/active/feat-processes/evidence.md), [notes on the texts](workstreams/active/feat-processes/sources.md), [debt register](techdebt.md).

Source: [the work record](progress-agent.md), build-18.
