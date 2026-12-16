# Briefing: the heart's repair and "After a meal" are ready for your one look

Date: 2026-12-16. Status: Implementing; slices 4b and 5 of the goal "the body's processes" are handed over together for the owner session's look.

The heart's beat is now readable: the blood blue and red inside see-through walls, the surroundings fainter, the muscles' layer left off, the panel folded. Metabolism plays as "After a meal", from one file written from Gray and one open review of 2021. The beat's clock, which I could not measure last time, is measured: 0.799 seconds a beat against 0.8.

## How to look

Start the app from the branch `dev/feat-processes` and put one of these after the address.

- The heart, the ventricles emptiest: `#layers=skeleton,organs&move=rest&stride=heartbeat:50`, then "Go to the heart". The atria at work: `heartbeat:6`. At rest and full: `heartbeat:0`.
- After a meal, the meal's way: `#layers=skeleton,organs&move=rest&stride=after-a-meal:18`, then "Go to the belly's organs". The fed state: `after-a-meal:40`. The fasting state: `after-a-meal:80`.
- Quiet breathing with the new mark on the intercostal row: `#layers=skeleton,muscles,organs&move=rest&stride=breathing:20`.

The pictures I took are in the evidence: the heart before and after at 0 and 50 per cent, one far view, and "After a meal" at 18, 40 and 80 per cent.

## The heart's repair

- The walls are see-through and unmarked through the whole beat. The marked way is out of the app.
- Blue is the blood from the body, red the blood from the lungs. The legend names the two, and "How it is drawn" says that the blue is a convention and that in life this blood is dark red.
- The heart's beat no longer switches the muscles' layer on. From your link with skeleton and organs alone, the layers afterwards are skeleton, vessels and organs. The papillary muscles needed nothing: the model holds them with the organs.
- What takes no part is drawn fainter than see-through: one value, 0.04 against 0.1, by my eye, the same at every distance. In the far view the skeleton is still seen; the picture is in the evidence.
- The panel of a process is folded: "Takes part", "How it is drawn", "Not shown" and "Sources" stand closed until opened and stay as the learner left them. Walking's and running's panels are untouched.
- The intercostal row carries "1918 and today differ". The gap at the great vessels stays under "Not shown".

Measured again after the repair, every number of the beat is what it was in the build you accepted: the order, the left ventricle's 0.36, the nesting, the roots. No part changes its look within the beat, which is the plan's mark that failed on the marked way.

## "After a meal"

A round of three parts, played in 24 seconds; life's time, about twelve hours, is said in words, and the first speed is called "As played".

- The meal's way: the stomach, the duodenum with the bile's and the pancreas's ducts, the jejunum and the ileum, the portal vein to the liver (Gray).
- The fed state, the first hours: the pancreas gives out insulin, the liver stores about half of the meal's glucose as glycogen, the skeletal muscles take glucose up (the review of 2021).
- The fasting state, 6 to 12 hours after the meal: the liver gives out about 80 per cent of the glucose that enters the blood and the kidneys about 20; the muscles burn fatty acids.
- The brain is marked through the whole round.

Nothing moves: the organs are marked in their turn, and the panel says so. Body fat is in words only, in two rows without a part, and "Not shown" says first that the model has no body fat as a part. The skeletal muscles are marked on arms and legs only, 180 parts, with the reason under "How it is drawn".

The order of the organs was listed from the two texts, with each place, before a row was written; a test holds the file to that list.

My own choices, each marked as mine in the panel: the 24 seconds; where the three parts begin and end; how long the stomach, the intestine and the portal vein are marked, since no text read gives the meal's stay; which parts of the model stand for the liver, the bile's way, the brain and the muscles.

## What the measures say

- Passed, the heart: the controls by real clicks; the look of every part at all 200 places; nothing left behind after "Leave" but the vessels' layer that the process switched on; the view never moves by itself; the clock.
- Passed, "After a meal", at 380 by 719 and at 1280 by 800: at all 200 places the rows at work and the mark of every part are the file's; no part switches between solid and see-through; the controls by real clicks; a round played in 23.996 seconds against 24; the speeds read "As played", "Half speed", "A quarter"; after "Leave" only the two layers that the process switched on stay on.
- Walking and running show what they showed before at all 200 places; the one difference is the line "Processes", which now names three.
- The project's check passed with 417 tests, and the smoke check passed, on the tree that is handed over. The host's check that failed on macOS for the last push had found no runner and ran no test; run once more on your word, it passed.

## What the two readers found

Eighteen findings; I checked each one myself, each was true, and all are repaired. The ones that matter for your look:

- Four sentences of "After a meal" were mine and not in the notes, against your word not to write from memory: a "basal rate" of insulin, muscle giving up protein in a long fast, the heart and the skin among the tissues that take glucose, and who was studied. They are out or replaced by what the notes hold.
- A blood space in blue or red stayed solid under "See through" and lost its colour under the pointer. Both repaired and tried in the page.
- The folds were built anew three times in a beat, so a click could miss while the heart played. They are now built once; I opened one by a click during play.
- After a link to a process without bones and muscles, "Leave" and then "Walking" played on an empty view. Walking now switches its two layers on.
- The legend said of "After a meal" that which part works when is from a text. It now says that the order is from the texts and where a row begins and ends is with its source.

The repairs changed words, one rule, the panel and the model's materials; no row's stretch and no number. Both rounds and walking and running were measured again afterwards, with the same results.

## For your decision

One point. On the meal's way the ducts of the liver and the pancreas are marked from 6 per cent, with the duodenum, while the two glands themselves are marked only from 24 and 27 per cent, where the review says what they do with the meal's glucose. A reader found that misleading. The other way: mark the liver and the pancreas with the duodenum's row too, since they make the bile and the juice; then the liver is marked from 6 per cent to the round's end, and its coming to work in the fed state is no longer seen. Recommended: as built, with the note that the row now carries.

## Not verified

The round of the heart was measured at 380 by 719 only; at 1280 by 800 I read the link, the layers, the legend and the folds. Pictures drawn a second were not measured. Your own look in the page is still to come.

## Your next step

Look at the heart's beat and at "After a meal" in the page, at 380 by 719 and at 1280 by 800, and give your word on both and on the one point above. Then I go on to the deep breath, slice 6. Details: [evidence](workstreams/active/feat-processes/evidence.md), [notes on the texts](workstreams/active/feat-processes/sources.md).

Source: [the work record](progress-agent.md), build-13.
