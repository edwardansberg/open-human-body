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

- Later the same day, at `f7a9ba7`, in a window of 1280 by 800, the made-up movement once more in the working tree and out again: the same counts at every per cent (no foot under the floor; the lower foot at 0 in stance; 28 of 30 float per cents with both feet up); the arc's top 11.9 mm, in the second float at 91 per cent; the view unchanged through all hundred places; no sideways overflow; no error in the console. The panel showed "No foot on the ground", and under "Sources" both lines: when a foot is on the ground, and that the arc is the app's reckoning and not a measure.

Not covered: a float longer than this one; a movement whose angles would put a foot under the floor in the float (the code then lets the foot win over the arc; a unit test covers the reckoning, no drawn pose does); the body's rise against the ground's force, which needs the data set.

### Walking, measured again

Walking has no `ground`, so nothing of it should have changed.

- By script at every per cent: the right foot 28.4 mm at 0; it stands from 7 to 30 and from 39 to 56, leaves at 57, comes to the floor's height from 80 to 88; 7.3 mm at 34 and 8.4 mm at 58; the lower foot on the floor at every per cent. These are the numbers of goal 6's handover.
- By real clicks, after the made-up movement was removed: "Walking", "Play", "Pause", "From the side", "Leave". Played from 0 to 72 per cent; the view did not change while it played or paused and changed on the click "From the side"; no line about the ground in the panel; no sideways overflow; "Leave" ended the movement and cleared it from the address; no error in the console.

Not covered: walking in a wide window after this change (only the checks ran there); a drawn rate.

### Checks

- `npm run check`: Passed, 261 tests, on the tree that was committed.
- `npm run smoke`: Passed, same tree.
- The host's jobs on `f7a9ba7`, read once by the agent on 2026-12-04: Linux, Windows and macOS passed (run 47318996333).

## Slice 0, the numbers

Worked out on 2026-12-08, after the files were fetched on the human's own word of that day.

- The files: 40, 4,550,973 bytes; every size and checksum equals Figshare's listing in [files.txt](/tools/running/files.txt). Checked by the builder with `md5sum`. `git ls-files .cache` and `git status --short .cache` print nothing.
- The reading of the columns: the tool finds the paper's Table 4 again from the files, mean and spread, to the last digit (the right leg of the runners 1 to 28). `node tools/running/measures.mjs --check` fails if it does not. Run by the builder: Passed.
- The same numbers three times over. The tool in the repository, written by the builder; a sub-agent in Python; a sub-agent in Node.js. The two sub-agents did not see each other's work or the tool. All three give the same mean curves, summits, each runner's own summits and the same leaving of the foot, to the last printed digit.
- A fourth sub-agent was set to refute them and worked the numbers out once more in its own way. It found no fault in a column, a sign or a mean. It refuted three things that had been said too surely: that the leaving of the foot is known to one per cent (it is known as an upper end, 36.5); that the left leg may be taken half a stride after the right without a cost (it is the least case for the body's rise); and that the data set's toe-off agrees with Novacheck's 39.
- The body's rise from the force: worked out by the builder in the tool (a range of 79.7 mm, 39 runners) and by two sub-agents in two other ways (80.8 and 80.9 mm, the 35 runners with two sound legs).
- Tests: `tests/running-measures.test.ts`, 11 tests on made-up tables in the files' form and on the means in the repository.

Not covered: the model file and the standing trials, which would give the hip's count and settle the ankle's zero; the two other speeds; anything about a single runner. The sub-agents' reports on the web sources are their reading, not the builder's: the builder read the paper's methods itself on 2026-12-04 and nothing more since.
