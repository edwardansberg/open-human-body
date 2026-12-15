# Briefing: quiet breathing is ready for your look

Date: 2026-12-15. Status: Implementing; slice 2 of the goal "the body's processes" is handed over for the owner session's look.

Quiet breathing plays in the app and is ready for your look at both window sizes. Its measures hold, with the one failure of criterion P5 that you accepted as a named exception; two readers attacked the work, and what they found wrong is repaired. Your look decides the ribs, the organs under the dome, the deep breath and three smaller points below.

## How to look

Start the app from the branch `dev/feat-processes` and put one of these after the address:

- At rest: `#layers=skeleton,muscles,organs&move=rest&stride=breathing:0`
- At the deepest place: `#layers=skeleton,muscles,organs&move=rest&stride=breathing:43`. At exactly 43 the panel already says "Breathing out" and the diaphragm's mark is off; at 42.5 it is still marked.
- The first way to mark is the file as it stands, by the two links above: only the diaphragm is marked while it works, and the panel names the intercostal muscles in words.
- The second way to mark: `#layers=skeleton,muscles,organs&move=rest&stride=breathing-marked:20`. The two intercostal sheets are marked through the whole breath; they are then drawn solid in the mark's colour and stand in front of the lungs, which are seen through the gaps between the ribs and from below.
- The place of the failing point, seen from behind and from the right: `#layers=skeleton,muscles,organs&view=-0.2,1.16,-0.28,-0.037,1.211,0.059&move=rest&stride=breathing:43`

In the Move panel the new line "Processes" holds "Quiet breathing"; "Go to the chest" frames the chest above the legend.

## What is drawn

The dome goes down 12.5 mm (Gray) in a breath of 4.27 seconds, with breathing in to 43 per cent (one open paper). The lungs' base follows it. The liver, the stomach, the spleen and the heart in its pericardium follow the dome point by point; the app says that this is drawn and not measured. The ribs stand still, and "Not shown" says that in life they rise.

## What the measures say

- Passed: the controls by real clicks at 380 by 719; the parts that take part; no part switches between solid and see-through at any of 200 places; every number's origin; nothing left behind after "Leave"; a pose takes 13 thousandths of a second.
- Passed: the dome is lowest at 43 per cent, 12.5 mm down. The play's clock, measured with the pane shown: 4.2692 seconds a breath against 4.27.
- P5: the lungs gain 0.211 litre and never step back; no bone moves; the rim stays at the bones; the lungs' base stays at the diaphragm on 98.9 of 100 points. The fifth mark stays Failed as worded: 8 of 3,392 points of the diaphragm lie inside the liver, against 7 at rest. The eighth point lies on the back slope of the dome's right half, beside the spine, 37 mm right of the midline and about 34 mm above the twelfth thoracic vertebra; it is inside the liver's segment viii from 34 to 55 per cent.
- Walking and running show what they showed before, at all 200 places, in the panel, by their links and by the clock; the one difference is the planned line "Processes" in the chooser.
- The project's check passed with 394 tests, and the smoke check passed, on the tree that is handed over.

## Breathing out

As you said, the file no longer gives it as a fact that the belly's muscles help. The row is named "by Gray in 1918", gives his sentence with its page, and then what the text of today says: StatPearls calls breathing out at rest passive. Nothing is marked. A text of today was found, so no debt item was written. Its pages at the bookshelf answered with a check against automated reading, and I stopped there; I read the same articles through Europe PMC's public interface, as this project has read StatPearls before.

## What the two readers found

Ten findings; I checked each one myself. Repaired: while the skeleton was still loading, the diaphragm and the lungs went down as one block, and now a change waits until what holds it has arrived; the light on a reshaped part was wrong at some points; one rule and its tests were missing; seven sentences of the file were held to their texts again, and one that Gray's page does not bear is out; the scripting page said the wrong thing about which parts are solid. Left and named in the evidence: small folds in the light at the deepest place, on 44 of 85,050 points; and the liver, which is pressed more than "a little".

## For your decision

These are separate decisions.

1. The ribs in a quiet breath: still, as now, or a share of the deep breath's rise.
2. The organs under the dome. They follow point by point. At the deepest place the liver's right lower segments have gone only 2.7 to 4.1 mm while its top has gone 12.5 mm, so the liver is pressed by up to 10 mm. If that looks wrong, the other way is open: the organs hidden while breathing plays.
3. The deep breath, and with it the human's answer on the table of the paper of 2001. Nothing of that table is in a file of the app.
4. The intercostal muscles. StatPearls has the outer ones tighten in breathing in and raise the ribs; it does not say whether in a quiet breath. The row marks nothing, as you agreed before this text was read. Recommended: leave it unmarked while the ribs stand still.
5. The row of the belly's muscles still stands in breathing out, from 43 to 100 per cent, under its name with Gray's year. Recommended: keep it, since the panel says plainly that it is not given as a fact; the other way is to move the sentence under "Not shown".
6. Which of the two ways to mark stays.

## Not verified

Real clicks and pictures at 1280 by 800, which your look covers. Your own measure of the clock and of the poses drawn a second; I read 16 a second at 380 by 719, against 11 for walking in the same window.

## Your next step

Look at quiet breathing at 380 by 719 and at 1280 by 800, and give your word on the six points. Details: [evidence](workstreams/active/feat-processes/evidence.md), [notes on the texts](workstreams/active/feat-processes/sources.md).

Source: [the work record](progress-agent.md), build-7.
