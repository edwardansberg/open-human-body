# Briefing: goal 8, the agent handbook, stopped: round 2 failed

Date: 2026-12-16. Status: Implementing, stopped at a missing decision.

Round 2, the exit evidence, failed, and I stopped as your approval says: no slice 5, no version 0.9.0, no third round. One of its two agents had two stumbles classed "the documents were false or silent", and the reader of H4 found the handbook's rules stated again in the guides. Everything is on `dev/feat-agent-handbook`; nothing is merged or released.

## What stands

- Slices 1 and 2: the docs test, the guides made true to the code, the handbook, the way in from `AGENTS.md`, the README and `docs/context.md`, and the help dialog naming the four processes.
- Slice 3, round 1 (heel flicks, blinking): both done; the handbook mended where both agents were left without an answer.
- Round 2 (alternating forward lunges, a repeated swallow): both agents finished. In their copies I ran `npm run check` and `npm run smoke`, and both passed. I looked at both files in the app at 380 by 719 and 1280 by 800. Neither used the network or read outside its copy. Both handovers hold all seven items of the handbook's list.

## Why round 2 failed

Readers who are not me listed and classed every stumble, given the documents as the agents were given them, the stumble and the transcript, and not my view.

- Lunges: 11 stumbles. 5 the documents answered, 5 the text's own gaps, 1 the task's; none false or silent.
- Swallow: 15 stumbles; 2 classed "false or silent" by both readers, each alone. I checked both in the files:
  - `npm run check` prints a warning that the bundle is over 900 kB, before any change. No document names it, so the agent could not tell whether it had caused it.
  - No document says how a see-through part looks while a row marks it; the guide says so only for parts with a colour. The agent searched the app's code to find out.
- Both agents also read files outside the list fixed before the round: lunges one, `tools/smoke.mjs`, for its port; swallow three searches of the viewer and the interface. By the plan's words that fails H5 for both.

## H4, one home

H4 Failed. One reader found 48 rules in the handbook, 28 of them stated again in a guide. Most agree. Five narrow the handbook. One contradicts it: the handbook says read the state after a frame is drawn, and the animation guide says you need not wait.

## The other criteria

H1, H2, H3, H6 and H7 Passed. H6: walking, running and the four processes are byte for byte as released. The branch passes `npm run check` (454 tests) and `npm run smoke`, and the host's checks on three systems for `1b925a3`.

## Decision for you

What follows the failed round. I did not mend the documents: round 2 was taken on them as they stand.

1. Recommended: I mend the two silences, the guides' repeats of the handbook and the contradiction, and run a third round with two new agents and new texts, read and classed as round 2 was. It costs one more round of the same size.
2. Accept the goal with round 2 and H4 named as failed, the mends left as debt.
3. Stop the goal here and hold the branch.

## Not verified

- No agent read a real text; every trial text was made up, so reading a real one is untried.
- One agent per task is no sample.
- Installing the packages in a trial is untried; the copies linked them.
- The "small change" reading of `AGENTS.md` for a new file with its line is mine.
- The plays were not timed: my browser pane was hidden.
