# Briefing: goal 8, the agent handbook, stopped: round 3 failed

Date: 2026-12-16. Status: Implementing, stopped at a missing decision.

Versions 0.7.0 (running) and 0.8.0 (the processes) are released and verified on the public site, with receipts `live-2026-12-16` and `live-2026-12-16.2`. Main is merged into `dev/feat-agent-handbook`. The runbook's note on the two releases is in draft pull request 17, for your word.

Round 3 failed: one of its two agents had two stumbles classed "the documents were false or silent". Both stumbles are about the same rule. I stopped as you said: I did not read H4 again, did not start slice 5 or version 0.9.0, did not run a fourth round, and did not plan goal 10.

## What changed before round 3

- `749b115`: the handbook now names the build's warning about chunks over 900 kB, which the agent did not cause, and the smoke test's own server address and port. It says when the state's numbers are true and when the picture and the page's text follow. The process guide says that a part marked by a row is drawn solid in the mark's colour, and where the changes are worked out.
- `a6f4cf4`: H4's 28 rules that were stated again in the guides now each have one home, and the other places link to it. The contradiction about reading the state after a frame is gone. A sub-agent made the edits; I read the diff and checked each fact it names.
- At `a6f4cf4`, `npm run check` (454 tests) and `npm run smoke` both passed.

## Round 3

Two new agents, each new to the repository, each with a new made-up text. The lists of what each could read and change were fixed and committed (`ceb65b3`) before either agent started.

- Walking backwards, a predefined movement: Passed.
  - In its copy, `npm run check` (461 tests) and `npm run smoke` passed.
  - It read and changed only files on its lists, and used no network.
  - Its handover holds all 7 items of the handbook's list.
  - Readers classed its 7 stumbles: 4 the documents answered, 3 came from the text. None was false or silent.
  - Its floor numbers, which I read in the app, show the made-up angles do not set the feet on the floor where the text says. It changed no number and asked, as the guide says.
- Chewing, a process: Failed.
  - In its copy, check (460 tests) and smoke passed.
  - It read and changed only files on its lists, and used no network.
  - Its handover holds 7 of 7.
  - Readers classed its 13 stumbles: 8 the documents answered, 3 came from the text, and 2 were false or silent, both by both readers alone.
  - The 2 are one matter. The handbook says a process is named in "the sentences that list what the body does, in the README's opening and in its Status line". The README's opening names no process, only walking and running. I checked this in the files.

Round 2 compared with round 3: 26 stumbles became 20, and 4 reads outside the list became none. The false or silent count stayed at 2, but now both are on one matter.

## The criteria

H1, H2, H3, H6 and H7 Passed. H6: the app's files equal the released main, and the trials' content is not in the branch. H4: Pending; it was mended but not read again. H5: Failed on chewing.

## Decision for you

What follows round 3. As you said, there is no fourth round without your word.

1. Recommended: I mend the one rule (either the README's opening names the processes, or the handbook asks only for the Status line), then read H4 again and close with slice 5 at 0.9.0. Round 3 stands as Failed in the evidence, with the mend named. It costs no new round. Goal 10's plan would follow.
2. A fourth round after the mend, with two new agents, read and classed as before. It costs one more round of the same size.
3. Accept the goal with round 3 named as failed, the mend left as debt, and go on to plan goal 10.

## Not verified

- No agent read a real text: every trial text was made up.
- One agent per task is no sample.
- The trials' plays were not timed.
- I looked at each trial's file at both sizes and at a few places in its round or stride. I did not step through the whole round or stride.
