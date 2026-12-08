# Active workstream: feat-running

State revision: build-3
Status: Implementing
Current gate: Slice 2, running from the side with the hip's count; then the owner session's look.
Next action: Agent: release walking as 0.6.0 as soon as the host's three jobs have passed on the main version, with the receipt; build slice 2 and hand it to the owner session.
Workspace: /docs/workstreams/active/feat-running/
Repository / branch: `open-human-body`, `dev/feat-running`, begun at `7251498`, the closeout of goal 6
Implementation base: `7251498a17f1e011be1da34783109310bb64fdff`
Snapshot observation: 2026-12-08, agent, local checkout at `75a894e`, slice 0, with this record uncommitted.

## Goal and scope

Goal 9 of the [roadmap](/docs/roadmap.md): running plays on the model and shows the active muscles through the stride, as walking does, from one data file, every row with its source. New with it: a body that leaves the ground.

Excluded: a pelvis that moves; other speeds than one; a second trial of the guide by a new agent (goal 8); goal 7.

## Decisions and authorization

- The human's own message of 2026-12-08, typed in the builder's session, is in [context](/docs/context.md#standing-working-agreement) in its words. It gives: the merge and release of walking; the download of the 40 named files; the roadmap's remaining goals in the owner session's order; the owner session's approval, acceptance and word to merge and release as the human's, for every release before 1.0; what the human keeps. A refused step is stopped and its text goes to the owner session.
- The owner session approved the plan at plan-1 (`f404607`) on 2026-12-04: [approval](/docs/workstreams/active/feat-running/approval.md). Its six answers: the 39 processed files and `RBDSinfo.txt` only; the hip's count by the floor, the marker files only on its word if that fails 2 centimetres through stance; the arms hang, said; the trunk is not leaned, said; the marks follow the measured activity, with one line on the push after it; tensor fasciae latae and adductor magnus are left out, with the reason.
- Its additions: look how the standing trial was used, and come to it if one number a joint does not do; show by Git that nothing under `.cache/` is tracked or staged.
- Novacheck's paper: cited as the paper, with where it was read; no copy kept anywhere.
- The conditions of goal 6 hold: the view never moves by itself; every row its source; evidence at 380 by 719 and in a wide window; every slice ends in a pushed commit.
- Observed 2026-12-08: on the human's word the builder merged pull request 12 into the main version as `f4e129d` and took the main version into this branch. The host's macOS job on `f4e129d` was cancelled twice in the host's queue, Linux and Windows passed; the release waits for all three.
- The builder's own decisions: slice 1 before slice 0, while the download was refused; the foot's leaving is taken as the data set's upper end.

## Acceptance criteria and plan

Criteria R1 to R9, sources and slices: the [plan](/docs/workstreams/active/feat-running/plan.md).

- Slice 0, the numbers: done at `75a894e`. Covers R4 except the body's rise against the drawing, and R7's "none of its files".
- Slice 1, the float in the player: built at `f7a9ba7`. Covers R8, and of R2 and R6 what can be shown without running.
- Slice 2, running from the side with the hip's count, then the owner session's look with links of a paused stride at the landing, in the float and at toe-off: next.
- Slice 3, muscles, texts, credit, handover: after it.

## Evidence and unresolved risks

Measures and what they do not cover: [evidence](/docs/workstreams/active/feat-running/evidence.md). Sources and the numbers: [notes](/docs/workstreams/active/feat-running/sources.md).

- Check: `npm run check` (272 tests). Basis: run by the agent, 2026-12-08, on the tree of `75a894e`. Result: Passed.
- Check: the 40 files against Figshare's listing, size and checksum. Basis: the agent, 2026-12-08. Result: Passed. Nothing under `.cache/` is tracked or staged: `git ls-files .cache` and `git status --short .cache` print nothing.
- Check: the paper's Table 4 found again in the files to the last digit. Basis: `node tools/running/measures.mjs --check`, the agent. Result: Passed.
- Check: the means worked out three times independently, then attacked by a fourth working. Basis: the tool; three sub-agents' reports. Result: Passed; three claims made less sure, named in the evidence.
- Check: the float with a made-up movement at 380 by 719 and 1280 by 800; walking unchanged. Basis: the agent, 2026-12-04. Result: Passed.
- Risk: the hip's count. The files do not give it; the floor has to find it.
- Risk: the ankle's zero is unsure by 3 to 5 degrees; the knee's by a few.
- Risk: the foot's leaving is known as an upper end, 36.5 per cent; a sub-agent estimates 34.8.
- Risk: the muscles as coarse as Novacheck's text; his knee is 11 degrees more bent in the push and 17 less in swing than the data set's; no numbers for arms and trunk.
- Not verified: the float with legs that really push off; the model file and the standing trials, which are not among the allowed files.

## Human review and next gate

Next: the owner session's look after slice 2, in the preview at 380 by 719. The release report of 0.6.0 goes to the owner session with the receipt's name.
