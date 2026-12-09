# Active workstream: feat-running

State revision: build-6
Status: Implementing
Current gate: none. The owner session answered on 2026-12-09 ([approval](/docs/workstreams/active/feat-running/approval.md), last section): count 14, hip and ankle may pass their limits where the track says so, toes bent. Slice 2 is begun and unfinished: `tools/running/keys.mjs` and `src/content/animations/running.json` exist; the file is not yet in the list `ANIMATIONS`, its "Not shown" is empty, the rule for a pass is not yet in the test, the app or the guide, nothing is measured or looked at. Next: those, the debt item for the marker files, the measure at every per cent, the handover.
Next action: Owner session: the three decisions of the [briefing](/docs/progress.md), and its word on the release documents' pull request 14. Agent: then slice 2.
Workspace: /docs/workstreams/active/feat-running/
Repository / branch: `open-human-body`, `dev/feat-running`, begun at `7251498`, the closeout of goal 6
Implementation base: `7251498a17f1e011be1da34783109310bb64fdff`
Snapshot observation: 2026-12-09, agent, local checkout on top of `07f0fa0`.

## Goal and scope

Goal 9 of the [roadmap](/docs/roadmap.md): running plays on the model and shows the active muscles through the stride, as walking does, from one data file, every row with its source. New with it: a body that leaves the ground.

Excluded: a pelvis that moves; other speeds than one; a second trial of the guide by a new agent (goal 8); goal 7.

## Decisions and authorization

- The human's own message of 2026-12-08 is in [context](/docs/context.md#standing-working-agreement) in its words: the owner session's approval, acceptance and word to merge and release are the human's, for every release before 1.0; a download beyond the 40 named files stays the human's, given in the owner session. A refused step is stopped and its text goes to the owner session.
- The owner session approved the plan at plan-1 (`f404607`) on 2026-12-04: [approval](/docs/workstreams/active/feat-running/approval.md). The hip's count: way 1, one number found by the floor; way 2, the marker files, "only on my word if way 1 fails its measure of 2 centimetres through stance". "Come to me if one number per joint does not do."
- The conditions of goal 6 hold: the view never moves by itself; every row its source; evidence at 380 by 719 and in a wide window; every slice ends in a pushed commit.
- Novacheck's paper: cited as the paper, with where it was read; no copy kept anywhere.
- Observed 2026-12-08: the builder merged pull request 12 into the main version as `f4e129d` and released it as 0.6.0; the checks on the public site passed; the receipt is the tag `live-2026-12-08`. Observed 2026-12-09: the release's documents are on `dev/docs-release-0.6.0`, pull request 14, a draft.
- The builder's own decisions: slice 1 before slice 0; the foot's leaving taken as the data set's upper end; on 2026-12-09, the knee and the ankle as the data set counts them, and to ask before the file is built although R5's own measure is met.

## Acceptance criteria and plan

Criteria R1 to R9, sources and slices: the [plan](/docs/workstreams/active/feat-running/plan.md).

- Slice 0, the numbers: done at `75a894e`.
- Slice 1, the float in the player: built at `f7a9ba7`.
- Slice 2, running from the side: the count is measured and waits for the three decisions. Then the file, the tests and the owner session's look, with links of a paused stride at the landing, in the float and at toe-off.
- Slice 3, muscles, texts, credit, handover: after it. The test of the files asks every movement for a row of muscles, so slice 2's file needs its first rows.

## Evidence and unresolved risks

The measure: [evidence](/docs/workstreams/active/feat-running/evidence.md), "Slice 2, the hip's count". What was read: [notes](/docs/workstreams/active/feat-running/sources.md).

- Check: R5, the hip's count by the floor. Basis: the agent, 2026-12-09, 107 runs of 100 poses; [script](/docs/workstreams/active/feat-running/trial/floor-measure.js), [rows](/docs/workstreams/active/feat-running/trial/floor-results.txt). Scope: the tree on top of `07f0fa0`, code of `75a894e`, in the preview; the mean curve at every per cent. Result: R5's own measure Passed with 0 mm from 6 to 18, so it picks no count. The count is Pending the decisions: by the float 14 with the hip as measured and the toes bent, 18 with the hip held or the toes stiff, none with both as approved. Limitations: no file with keys; 26 rows not kept; the write-up's third form was not attacked.
- Check: the body's height against the force, which R4 asks to be said. Same basis and scope. Result: Pending until the handover. Observed: 35 mm off at the landing at count 14; a rise and fall of 31 mm against 80; within 20 mm at no count.
- Reported by sub-agents, not the builder's check: two estimates that did not see the measure, 12 (7 to 19) and 17 (13 to 21); three sceptics on the first report and two on the second, whose supported defects were corrected.
- Check: `npm run check` (272 tests). Basis: the agent, 2026-12-09. Scope: the tree of this commit; its code is that of `75a894e`. Result: Passed.
- Check: nothing under `.cache/` is tracked or staged. Basis: `git ls-files .cache`, `git status --short .cache`, the agent, 2026-12-09. Result: Passed.
- Risk: why the height does not fit is not established: the shoe, the pelvis, the centre against the pelvis, the ankle's zero.
- Risk: at 14 a foot is drawn at the floor for 4 per cents after each leaving while the words will say that no foot is on the ground (R2).
- Risk: the ankle's zero is unsure by 3 to 5 degrees; the foot's leaving is an upper end.
- Not verified: anything drawn or clicked as running.

## Human review and next gate

Next: the owner session answers the three decisions. Then slice 2 and its look at 380 by 719.
