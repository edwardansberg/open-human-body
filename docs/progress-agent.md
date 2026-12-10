# Active workstream: feat-running

State revision: build-9
Status: Ready for user validation
Current gate: the owner session's acceptance of goal 9. The result is `13d81ad` on `dev/feat-running`.
Next action: Owner session: accept the result or name changes, and answer walking's hip, in the [briefing](/docs/progress.md). Agent, after acceptance: the close.
Workspace: /docs/workstreams/active/feat-running/
Repository / branch: `open-human-body`, `dev/feat-running`, begun at `7251498`, the closeout of goal 6
Implementation base: `7251498a17f1e011be1da34783109310bb64fdff`
Snapshot observation: 2026-12-10, agent, local checkout: the result is `13d81ad`; this record's commit adds the record, the briefing and one check.

## Goal and scope

Goal 9 of the [roadmap](/docs/roadmap.md): running plays on the model and shows the active muscles through the stride, as walking does, from one data file, every row with its source. New with it: a body that leaves the ground.

Excluded: a pelvis that moves; other speeds than one; a second trial of the guide by a new agent (goal 8); goal 7.

## Decisions and authorization

- The human's own message of 2026-12-08 is in [context](/docs/context.md#standing-working-agreement): the owner session's approval, acceptance and word to merge and release are the human's, for every release before 1.0; a download beyond the 40 named files stays the human's. A refused step is stopped and its text goes to the owner session.
- The owner session approved the plan at plan-1 (`f404607`) on 2026-12-04, answered at build-6 on 2026-12-09 and passed slice 2 at `f447496` on 2026-12-10 with four answers: [approval](/docs/workstreams/active/feat-running/approval.md). In force: count 14; hip and ankle may pass their limits, a further pass needs the owner's yes; one fixed sentence under "Not shown", named in the release's notes as a change of walking's panel; "From the side" frames the body anew in a wide window under three conditions; tensor fasciae latae and adductor magnus left out; nothing changed in walking before the owner's word.
- The conditions of goal 6 hold: the view never moves by itself; every row its source; evidence at 380 by 719 and in a wide window; every slice ends in a pushed commit.
- Novacheck's paper: cited as the paper, with where it was read; no copy kept anywhere.
- The builder's own decisions in slice 3, put to the owner session in the briefing: the calf begins at 87 per cent with the quadriceps, not at 68; the hip's extensors are gluteus maximus alone beside the hamstrings' row; the iliacus is marked with the psoas on the app's table; the hamstrings and gluteus maximus keep the paper's halves; the drawing is unchanged, since every per cent has a mark; both view buttons draw the body smaller only where the feet would come under the legend's box, which changes walking's "From the front" in some windows.
- Open, the owner session's: walking's hip, held as released or let go to 20 degrees.

## Acceptance criteria and plan

Criteria R1 to R9, sources and slices: the [plan](/docs/workstreams/active/feat-running/plan.md). Slices 0 to 3 are built.

The close, after acceptance: version 0.7.0; the roadmap, with its line on the download narrowed on 2026-12-08; a check for running in the release's runbook; the release's notes from the evidence, "For the release's receipt"; the archive.

## Evidence and unresolved risks

[Evidence](/docs/workstreams/active/feat-running/evidence.md), "Slice 3".

- Check: `npm run check` and `npm run smoke`. Basis: the agent, 2026-12-10. Scope: `13d81ad`; the smoke check on `7038517`. Result: Passed; 314 tests.
- Check: the floor at every half per cent, R2 and R5. Basis: the agent, 2026-12-10, 200 poses, tree of `2364dee`; the keys are unchanged since. Result: Passed: no foot under the floor, the standing foot on it.
- Check: the body's height against the force, R4. Result: Failed, and said in the file: a rise and fall of 29.6 mm against 79.7; 35.3 mm off at the landing. The cause is not established.
- Check: by clicks at 380 by 719 and 1280 by 800, R1, R6, R9. Basis: the agent, 2026-12-10, the app's hidden browser pane. Result: Passed for what the evidence lists under "Looked at". Limitations: pictures only; no keyboard, phone or other browser.
- Check: no part of the body under the legend after either view button. Basis: the agent, 2026-12-10, picks under the legend at every half per cent, seven window sizes from 380 by 719 to 1600 by 800. Result: Passed. Limitations: no window wider than 1600; the floor can lie under the legend.
- Check: walking unchanged, R6. Basis: the agent, 2026-12-10. Result: Passed for its file, byte for byte the release tag's, and its 200 rows. Limitations: its panel's fixed sentence and the two buttons' framing in a wide window differ from the release.
- Check: nothing under `.cache/` is tracked or staged. Basis: `git ls-files .cache`, `git status --short .cache`, 2026-12-10. Result: Passed, both empty.
- Reported by sub-agents, not the builder's check: four sceptics and four checkers on the tree of `ca3f231`; 53 of 63 findings held, eight ranked serious. The builder checked and changed each held finding, or names it as left.
- Risk: every end of a row but one, the quadriceps' beginning, is the builder's reckoning or choice from the paper's words; its figures were not read.
- Risk: for 5 per cent after each leaving the foot stays 1 to 3 mm above the floor while the words say that no foot is on the ground. The owner session accepted it as named.
- Risk: R7's "only worked-out angles" is not met to the letter: the mean force, the spreads, the leaving and a few counts are in the repository too.
- Risk: one pose takes 41 ms to work out in the hidden pane.
- Not verified: no test covers the floats' second measure or the feet's reach in `showStride`; how the play looks to a person.

## Human review and next gate

The owner session accepts goal 9 or names changes. Merge and release wait for its word after the close.
