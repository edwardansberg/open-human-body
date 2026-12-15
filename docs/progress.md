# Briefing: the heart's beat is ready for your look

Date: 2026-12-16. Status: Implementing; slice 4 of the goal "the body's processes" is handed over for the owner session's look.

The heart's beat plays in the app from one file, with both ways to show the walls. Your four repairs to quiet breathing are done and the guide has its first version for a process. One thing I could not measure: the played clock, because the pane drew its pictures unevenly while I worked.

## How to look

Start the app from the branch `dev/feat-processes` and put one of these after the address. In the Move panel the line "Processes" now holds "The heart's beat"; "Go to the heart" frames it.

- The first way, the walls marked while they work. The atria at work: `#layers=skeleton,muscles,organs&move=rest&stride=heartbeat:6`. The ventricles at work: the same with `heartbeat:30`. The ventricles emptiest: `heartbeat:50`.
- The second way, the walls see-through through the whole beat: the same three with `heartbeat-plain` in place of `heartbeat`. It is opened by link only and is not on the panel's list.

## What is drawn

A beat of 0.8 seconds: the atria contract for the first tenth of a second, the ventricles for the next three, then the whole heart rests (Gray). The blood of each chamber is a part of the model, drawn solid; it grows smaller and larger again, and the walls, the valves' leaflets and the papillary muscles follow it. The left ventricle gives up 64 per cent of its blood and the right 58 (one open paper); the atria 59 and 56 per cent in all, of which 35 and 36 before they contract (a second open paper). The aorta, the pulmonary artery and the six veins follow the wall at their roots, so that no gap opens.

For this the form has a third kind of change: a part shrinks toward its own middle by a share of its volume.

## The two ways to show the walls

- Marked: you see at once which wall works, but the wall is then solid in the mark's colour and hides the blood inside it just while that blood is pressed out. The emptying is seen only as the whole heart growing smaller.
- Not marked: the blood is seen shrinking inside the see-through walls through the whole beat; which wall works is said only in the panel's list and in the line under the slider.

Recommended: the second way, since the process is about the blood being pressed out. A third way is possible and not built: the working wall tinted in the mark's colour and still see-through. That needs a new way to draw a mark.

## What the measures say

- Passed: the atria's walls are at work only from 0 to 12.5 per cent, the ventricles' wall only from 12.5 to 50, never both, at all 200 places.
- Passed: the left ventricle's blood at its smallest has 0.36 of its largest volume, as the file gives it.
- Passed: no point of either ventricle's blood stands beyond the wall; the atria's stand no farther beyond than at rest (14.3 and 16.4 mm against 14.3 and 16.5).
- Passed: the 32 parts the text names take part and no other moves; the controls by real clicks at 380 by 719; nothing is left behind after "Leave" and the view never moves by itself; a pose takes 3 thousandths of a second.
- The look of a part, as the plan words it: Failed for the first way on the three walls, which change between see-through and the mark's colour; Passed for the second way. This is the choice you kept open.
- Walking and running show what they showed before at all 200 places; the one difference is the line "Processes".
- The project's check passed with 409 tests, and the smoke check passed, on the tree that is handed over.

## What the two readers found

Sixteen findings; I checked each one myself and repaired all. The ones that matter for your look: three sentences on the living heart, that it shortens from base to tip, twists and thickens, were written from memory with no text in the notes, and are out; the wall between the two ventricles is drawn 2 to 8 mm thicker as they empty, because each side follows its own ventricle, and the panel now says so; when an atrium is largest stood under the wrong paper's name; the line under the slider now gives Gray's whole sentence on the rest. Two shrinkings of one part are now refused by a rule. The repairs changed words, one rule and tests, and no number that moves a part.

## Your four repairs to quiet breathing

The liver's number is said; a row's note has three sentences at most, by a rule; the legend in a process shows only the marks that the process uses. The fourth: with the layer of vessels on, at the end of breathing in the heart lies 12.5 mm lower and the vessels stand still, so their roots come away from it by up to 12 mm. Breathing does not switch the vessels on. This is now said under "Not shown" with its number.

## For your decision

These are separate decisions.

1. Which way to show the walls stays: marked, not marked, or the third way built first.
2. The gap at the great vessels in quiet breathing: said under "Not shown", as now, or the roots follow, which switches the layer of vessels on in a process you accepted.
3. The panel for one beat holds about 11,600 characters, the one for a breath 9,500. Recommended: "Takes part", "How it is drawn", "Not shown" and the sources stand folded until a learner opens them. I have not built this.
4. The row of the intercostal muscles has the same kind of difference as the belly's row: Gray has them probably not move the ribs, the text of today has the outer ones raise them. It carries no mark "1918 and today differ", because you named the belly's row alone.
5. My own choices in the heart's file, each marked as mine: the model's chambers are taken as fullest; each blood space shrinks toward its own middle, the same in every direction, and no text read gives how the living wall moves; the vessels stand still 30 mm from the wall; "the veins" of Gray's passage are counted as the two venae cavae and the four pulmonary veins.

## Not verified

The played clock of the beat and the pictures drawn a second: while I worked the pane drew about two pictures a second in bursts, walking too, so every clock ran slow by the same share. The beat's time comes from the file by the code that gave quiet breathing 4.2692 seconds against 4.27. Pictures at 1280 by 800 beyond one, and real clicks there. The host's check on macOS did not run for the last two pushes: the host found no runner and cancelled it; Ubuntu and Windows passed.

## Your next step

Look at the heart's beat in both ways at 380 by 719 and at 1280 by 800, and give your word on the five points. Then I go on to metabolism, beginning with its sources. Details: [evidence](workstreams/active/feat-processes/evidence.md), [notes on the texts](workstreams/active/feat-processes/sources.md).

Source: [the work record](progress-agent.md), build-10.
