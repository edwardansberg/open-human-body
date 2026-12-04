# Active workstream: feat-running

State revision: build-2
Status: Implementing
Current gate: Slice 0 needs 40 files of the data set. The builder's session refused their download twice, the second time after the human's word was passed on. Only the human can end that: at the builder's keyboard, or by fetching the files themselves.
Next action: Human, through the owner session: choose how the download and the merge of goal 6 are to happen. Agent: nothing on slices 0, 2 and 3 until the files are there; neither step is tried again, by any route, until something has changed.
Workspace: /docs/workstreams/active/feat-running/
Repository / branch: `open-human-body`, `dev/feat-running`, begun at `7251498`, the closeout of goal 6
Implementation base: `7251498a17f1e011be1da34783109310bb64fdff`
Snapshot observation: 2026-12-04, agent, local checkout at `f7a9ba7` with documents uncommitted.

## Goal and scope

Goal 9 of the [roadmap](/docs/roadmap.md): running plays on the model and shows the active muscles through the stride, as walking does, from one data file, every row with its source. New with it: a body that leaves the ground.

Excluded: a pelvis that moves; other speeds than one; a second trial of the guide by a new agent (goal 8); goal 7.

## Decisions and authorization

- The owner session approved the plan at plan-1 (`f404607`) on 2026-12-04: "Begin with slice 0." Its words: [approval](/docs/workstreams/active/feat-running/approval.md).
- Its six answers: the 39 processed files and `RBDSinfo.txt` into `.cache/rbds/`, the marker files only on a later word; the hip's count by the floor, the marker files only on its word if that fails 2 centimetres through stance; the arms hang, said; the trunk is not leaned, said; the marks follow the measured activity, with one line on the push after it; tensor fasciae latae and adductor magnus are left out, with the reason.
- Its additions: if the builder's permission check refuses the download, stop and say so; look how the standing trial was used, since the knee and the ankle may not count from the standing body either, and come to it if one number a joint does not do; before slice 0's first commit show by Git that nothing under `.cache/` is tracked or staged.
- The data set: allowed by the human on 2026-12-04 in the owner session, this one only (doi 10.6084/m9.figshare.4543435), kept outside the repository; only worked-out angles go in, with the credit.
- Novacheck's paper: cited as the paper, with where it was read; no copy kept anywhere.
- The conditions of goal 6 hold: the view never moves by itself; every row its source; evidence at 380 by 719 and in a wide window; every slice ends in a pushed commit.
- Observed 2026-12-04: the builder's session refused the download, as it had refused the merge of goal 6. The builder stopped both times and asked nobody to act in its place.
- Later that day the owner session passed on the human's word for both, typed in the owner session, and said: try each once in the ordinary way; if refused, stop and report the text. The builder tried the merge once and the download once. Both were refused with the same text as before. Pull request 12 is untouched, nothing was released, nothing was fetched. When goal 6 is merged, this branch takes the main version in by a merge.
- The builder's own decision: slice 1 before slice 0, because it needs none of the data.

## Acceptance criteria and plan

Criteria R1 to R9, sources and slices: the [plan](/docs/workstreams/active/feat-running/plan.md).

- Slice 0, the numbers: waits for the files.
- Slice 1, the float in the player: built at `f7a9ba7`. Covers R8, and of R2 and R6 what can be shown without running.
- Slice 2, running from the side with the hip's count, then the owner session's look with links of a paused stride at the landing, in the float and at toe-off: waits.
- Slice 3, muscles, texts, credit, handover: waits.

## Evidence and unresolved risks

Measures and what they do not cover: [evidence](/docs/workstreams/active/feat-running/evidence.md). Sources: [notes](/docs/workstreams/active/feat-running/sources.md).

- Check: `npm run check` (261 tests) and `npm run smoke`. Basis: run by the agent, 2026-12-04, at `f7a9ba7`; the host's three jobs on it, read once by the agent. Result: Passed.
- Check: a made-up movement with a float, every per cent, at 380 by 719 and at 1280 by 800. Basis: script and look by the agent. Result: Passed. No foot under the floor; both feet off it in the floats; the arc as reckoned by hand; both lines under "Sources" drawn. Scope: one made-up file.
- Check: walking unchanged. Basis: script at every per cent, then real clicks. Result: Passed. Scope: 380 by 719.
- Check: nothing of the data set in Git. Basis: `git ls-files .cache` and `git status --short .cache` print nothing; `git check-ignore -v .cache/rbds/x.txt` prints `.gitignore:3:.cache/`; `.cache/rbds/` does not exist. Result: Passed, 2026-12-04.
- Risk: the zero of the knee and of the ankle. The paper calls the standing trial a calibration and does not say the standing body reads zero; `RBDSinfo.txt` is unread. The floor may have three numbers to find.
- Risk: the hip's count; the muscles as coarse as Novacheck's text; no numbers for arms and trunk.
- Not verified: nothing of the data set; the float with legs that really push off.

## Human review and next gate

Next: the human's choice, through the owner session. Then slice 0, and after slice 2 the owner session's look in the preview at 380 by 719.
