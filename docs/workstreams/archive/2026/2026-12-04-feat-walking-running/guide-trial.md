# The guide tried by an agent with nothing else, 2026-12-04

Slice 4. The guide, `docs/dev/add-an-animation.md`, as it stood at `5288779`, was given to a sub-agent with this task and no other context: add the movement "Marching on the spot" from a text of five short sections. The text was invented for the trial and said so; it gave a cycle, angles of hip, knee, ankle, shoulder and elbow, a tilt of the pelvis, groups of muscles without their parts, and no time for a cycle. The sub-agent was told to read no other page and none of the app's code unless the guide left it no other way, to write down every stumble, and to ask nothing.

Its movement is not shipped. Its file is kept beside this note, `trial/marching-on-the-spot.json`, as what an agent wrote from the guide alone.

## What it did

In about ten minutes it wrote the file and the line in the list; `npm run check` (then 260 tests, with its file in the list) and `npm run smoke` passed at the first run; it looked at the movement in the app at 1280 by 800 and 380 by 719 and found by itself, through the floor, that it had pointed a foot down before the foot had left the floor, and moved the key. It opened none of the app's code. It tried the test with eight errors put in on purpose; all eight failed as they should.

## What it stumbled on, and what was changed

A fault of the app, not of the guide:

- A link that opened its movement at a place where one leg stood straight drew the body 35 cm through the floor. Cause: a bone that had never been bent has no points of its own, and the floor's reckoning passed such bones over, so the body sank until the lifted foot met the floor. Walking never showed it, because both of its legs are bent in every pose. Mended in `src/app.ts`: such a bone lies where it lies at rest. Tried again with the trial's file: lift 0 at 75 per cent, opened by link.

What an eye could not check, now in `state().stride`:

- `pose`, the angle of every joint the file moves; `marked`, the names of the marked parts; `clearance`, how high each foot is above the floor. The guide's "Prove it" gives a loop that reads `clearance` at every per cent.
- `chooseAnimation` now resolves when the body stands in the first pose, and a link opens at its place in that first pose. Before, a script that stepped at once after choosing read a body still at rest.

The guide, mended:

- One rule for what the model lacks, in three cases: a `says` track when the text gives angles for a joint the model has not, an entry of `notShown` when it gives none, "stop and ask" only when the movement makes no sense without it. The pelvis as the example. What keys a `says` track needs, and that `says` on a joint the model has is not shown.
- What the list of a named group's parts may rest on: the app's tables of the joints and earlier animations, said in `note`; never memory; else ask.
- Small facts that were missing: the rule for `id`; `builder` is allowed in `notShown`; the limits lie under `pairs`; at least two keys; a joint that keeps one angle; a fact that holds over a stretch; an arm given by the other side's leg; the key of a source is shown to the user as the text's name; names for the parts of the stride when the text has none; the time of a stride when no text gives it; how to count for the handover; the command that runs the test alone; that a link is read when the page loads.
- Two sentences of the test that said only "expected true to be false" now say what is wrong.

Left as it is, and said in the guide or here:

- A link pasted into a tab that already shows the app changes nothing until the page is loaded again. That is so for every field of a link since the first release; the guide now says it. Changing it is not part of this goal.
- The trial's agent could not watch the play with its pane on a screen; it read the place advance by the clock.
- The time of a stride without a text stays a builder's setting with nothing under it but a look.

## What the trial does not show

One agent, one invented text, one movement of the kind the file can say. It does not show that a real text with its own traps is read rightly; walking's hip is the example of one that was not. The agent's questions for the owner, which it wrote down and did not ask, were the right ones: the pelvis, the parts of "iliopsoas" and "hamstrings", from where the hip's 5 degrees are counted, the time of a cycle, the places it set itself.
