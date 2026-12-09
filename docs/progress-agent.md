# Active workstream: feat-running

State revision: build-8
Status: Implementing
Current gate: slice 3, then the goal's handover to the owner session. The owner session's look at slice 2 passed at `f447496`; its answers of 2026-12-10 are in the [approval](/docs/workstreams/active/feat-running/approval.md), last section.
Next action: Agent: slice 3. Done so far: the paper read again, its notes in the [sources](/docs/workstreams/active/feat-running/sources.md), last section. Open: the rows of muscles from those notes; one look of the body through the stride; "From the side" in a wide window; credit, `DATA-LICENSE.md`, README, help text; walking's floor measure with its hip not held; evidence; the handover.
Workspace: /docs/workstreams/active/feat-running/
Repository / branch: `open-human-body`, `dev/feat-running`, begun at `7251498`, the closeout of goal 6
Implementation base: `7251498a17f1e011be1da34783109310bb64fdff`
Snapshot observation: 2026-12-09, agent, local checkout; the result for the look is the commit that holds this record.

## Goal and scope

Goal 9 of the [roadmap](/docs/roadmap.md): running plays on the model and shows the active muscles through the stride, as walking does, from one data file, every row with its source. New with it: a body that leaves the ground.

Excluded: a pelvis that moves; other speeds than one; a second trial of the guide by a new agent (goal 8); goal 7.

## Decisions and authorization

- The human's own message of 2026-12-08 is in [context](/docs/context.md#standing-working-agreement): the owner session's approval, acceptance and word to merge and release are the human's, for every release before 1.0; a download beyond the 40 named files stays the human's. A refused step is stopped and its text goes to the owner session.
- The owner session approved the plan at plan-1 (`f404607`) on 2026-12-04 and answered at build-6 on 2026-12-09: [approval](/docs/workstreams/active/feat-running/approval.md). Count 14, one number set by the builder; the hip and the ankle may pass their limits where the track says so; the toes bent by the floor; the marker files into the debt register; walking unchanged until the owner has the floor measure of walking with its hip not held, due in slice 3.
- The conditions of goal 6 hold: the view never moves by itself; every row its source; evidence at 380 by 719 and in a wide window; every slice ends in a pushed commit.
- Novacheck's paper: cited as the paper, with where it was read; no copy kept anywhere.
- Observed 2026-12-09: the builder merged pull request 14, the release's documents, into the main version as `efa904a` on the owner session's word, and merged the main version into this branch.
- The builder's own decisions in slice 2, put to the owner session in the briefing: the hip's keys cite the data set first and name the count as the builder's; the guide asks for the owner's yes before any further pass of a limit; the panel's fixed sentence under "Not shown" is reworded for every movement, walking's too. Not put: the foot leaves at 36 per cent; keys at every fifth per cent, at the turning points and where the curve would be off by more than 0.5 degrees; one row of muscles, from the notes of 2026-12-04.

## Acceptance criteria and plan

Criteria R1 to R9, sources and slices: the [plan](/docs/workstreams/active/feat-running/plan.md).

- Slice 0, the numbers: done at `75a894e`. Slice 1, the float in the player: built at `f7a9ba7`.
- Slice 2, running from the side: built; waits for the owner session's look.
- Slice 3: the other muscles with the paper read again, the parts of the stride, the credit, README, help text, the guide's rest, walking's floor measure with its hip not held, evidence, the handover of the goal.

## Evidence and unresolved risks

[Evidence](/docs/workstreams/active/feat-running/evidence.md), "Slice 2, the file"; the [rows](/docs/workstreams/active/feat-running/trial/running-file-rows.txt).

- Check: the file at every half per cent, R2 and R5. Basis: the agent, 2026-12-09, in the preview, 200 poses. Scope: this tree, the file with its keys. Result: Passed: the standing foot 0.0 mm above the floor through stance; no foot under the floor. Limitations: none known; all rows are kept.
- Check: the body's height against the force (R4). Same basis and scope. Result: Failed, and said in the file: lands 16.5 mm lower than it left (force 14.3); a rise and fall of 29.6 mm against 79.7; 35.3 mm off at the landing. The cause is not established.
- Check: `npm run check` and `npm run smoke`. Basis: the agent, 2026-12-09. Scope: this tree. Result: Passed, 301 tests; the smoke check passed.
- Check: by clicks at 380 by 719 and 1280 by 800. Basis: the agent, 2026-12-09, the app's hidden browser pane. Result: Passed for what the evidence lists. Limitations: no speed measured; "From the front", the three speeds and a phone not tried.
- Check: nothing under `.cache/` is tracked or staged. Basis: `git ls-files .cache`, `git status --short .cache`, 2026-12-09. Result: Passed, both empty.
- Reported by sub-agents, not the builder's check: four sceptics and four checkers on the tree of `fab2cc5`; 37 of 41 findings held, two serious, both wording. Each was changed and tested by the builder, or is named as left.
- Risk: for 5 per cent after each leaving the foot stays 1 to 3 mm above the floor while the words say that no foot is on the ground.
- Risk: at 1280 by 800 the legend hides the rear foot at the leaving; walking as released has the same.
- Risk: the muscle row is from notes, and its sentence on the push after the mark is not checked against the paper again; the ankle's zero is unsure by 3 to 5 degrees.
- Risk: the hip's pass is the builder's count on a measure; the test cannot tell it from a measured pass.
- Not verified: no test covers the floats' second measure; the play's smoothness; the final texts in the wide window.

## Human review and next gate

The owner session looks at running from the side at 380 by 719: the links are in the briefing.
