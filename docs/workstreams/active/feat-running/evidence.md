# Running: what was measured

Measures of goal 9, slice by slice, each with its date, its revision and what it does not cover. The plan is [plan.md](/docs/workstreams/active/feat-running/plan.md).

## Slice 1, the float in the player

Built before slice 0 because it needs none of the data set. Measured on 2026-12-04 by the builder, on the working tree that became the commit after `f404607`, in the app's browser pane at 380 by 719 unless said.

### The made-up movement

No real movement with a float exists yet. The trial used [hop-test.json](/docs/workstreams/active/feat-running/trial/hop-test.json): walking's angles and rows, a stride of 0.7 seconds, and `ground` from 0 to 35. It is not a movement of a body; walking's legs do not push off. It was put into the app's list for the trial and taken out again before the checks and the commit.

- Read by script at every whole per cent, 0 to 99: no foot under the floor anywhere (the lowest `clearance` is 0).
- In stance, 0 to 34 and 50 to 84: the lower foot at 0, as in walking.
- In the two floats, 35 to 49 and 85 to 99, 30 per cents: both feet above the floor at 28 of them. The two others are the first per cent of each float, where the arc begins on the foot that leaves.
- The arc of the first float: the lift 2.3 mm at the leaving, minus 8.4 mm at the landing, 11 mm at its top at 41 per cent. Reckoned by hand for 0.105 seconds in the air: 13.5 mm above the straight line between the two ends at the middle. The two agree.
- The panel under the slider: "Right foot on the ground", "No foot on the ground", "Left foot on the ground" in turn; the slider's spoken value carries the same words. No sideways overflow.

Not covered: a float longer than this one; a movement whose angles would put a foot under the floor in the float (the code then lets the foot win over the arc; a unit test covers the reckoning, no drawn pose does); a wide window for the made-up movement; the body's rise against the ground's force, which needs the data set.

### Walking, measured again

Walking has no `ground`, so nothing of it should have changed.

- By script at every per cent: the right foot 28.4 mm at 0; it stands from 7 to 30 and from 39 to 56, leaves at 57, comes to the floor's height from 80 to 88; 7.3 mm at 34 and 8.4 mm at 58; the lower foot on the floor at every per cent. These are the numbers of goal 6's handover.
- By real clicks, after the made-up movement was removed: "Walking", "Play", "Pause", "From the side", "Leave". Played from 0 to 72 per cent; the view did not change while it played or paused and changed on the click "From the side"; no line about the ground in the panel; no sideways overflow; "Leave" ended the movement and cleared it from the address; no error in the console.

Not covered: walking in a wide window after this change (only the checks ran there); a drawn rate.

### Checks

- `npm run check`: Passed, 261 tests, on the tree that was committed.
- `npm run smoke`: Passed, same tree.

Not covered: the line under "Sources" that says the arc is the app's reckoning was added after the trial with the made-up movement. No movement in the app has a float, so that line has not been seen drawn. Slice 2 sees it.
