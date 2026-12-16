# Active workstream: feat-running

State revision: closed-1
Status: Completed
Current gate: None; closed
Next action: None for this goal. The next goal by the human's order of 2026-12-08 is goal 7, which begins with a plan for the owner session.
Workspace: /docs/workstreams/archive/2026/2026-12-10-feat-running/
Repository / branch: `open-human-body`, `dev/feat-running`, begun at `7251498`, the closeout of goal 6
Implementation base: `7251498a17f1e011be1da34783109310bb64fdff`
Accepted result: `13d81ad924b9a2fd4962e561e4b18039243e4c03`; the two commits after it up to `af94bd8` change documents only: the record, the briefing, one check in the evidence and a field note.
Snapshot observation: 2026-12-10, agent, local checkout at `af94bd8` with the closeout uncommitted.

## Goal and scope

Goal 9 of the [roadmap](/docs/roadmap.md): running plays on the model and shows the active muscles through the stride, as walking does, from one data file, every row with its source. New with it: a body that leaves the ground.

Excluded: a pelvis that moves; other speeds than one; a second trial of the guide by a new agent (goal 8); goal 7.

## Decisions and authorization

- The human's own message of 2026-12-08 is in [context](/docs/context.md#standing-working-agreement): the owner session's approval, acceptance and word to merge and release are the human's, for every release before 1.0; a download beyond the 40 named files stays the human's. A refused step is stopped and its text goes to the owner session.
- The owner session approved the plan at plan-1 (`f404607`) on 2026-12-04, answered at build-6 on 2026-12-09 and passed slice 2 at `f447496` on 2026-12-10 with four answers: [approval](/docs/workstreams/archive/2026/2026-12-10-feat-running/approval.md). In force: count 14; hip and ankle may pass their limits, a further pass needs the owner's yes; one fixed sentence under "Not shown", named in the release's notes as a change of walking's panel; "From the side" frames the body anew in a wide window under three conditions; tensor fasciae latae and adductor magnus left out; nothing changed in walking before the owner's word.
- The conditions of goal 6 hold: the view never moves by itself; every row its source; evidence at 380 by 719 and in a wide window; every slice ends in a pushed commit.
- Novacheck's paper: cited as the paper, with where it was read; no copy kept anywhere.
- The builder's own decisions in slice 3, put to the owner session in the briefing: the calf begins at 87 per cent with the quadriceps, not at 68; the hip's extensors are gluteus maximus alone beside the hamstrings' row; the iliacus is marked with the psoas on the app's table; the hamstrings and gluteus maximus keep the paper's halves; the drawing is unchanged, since every per cent has a mark; both view buttons draw the body smaller only where the feet would come under the legend's box, which changes walking's "From the front" in some windows.
- Walking's hip: the owner session, 2026-12-10: "alternative 1, walking stays as released". Its other answers of that day: "From the front" framed anew stays and is named with "From the side" in the release's notes; the seven points where the builder left the plan are agreed, "each as its note says it"; two items go into the debt register.

## Acceptance criteria and plan

Criteria R1 to R9, sources and slices: the [plan](/docs/workstreams/archive/2026/2026-12-10-feat-running/plan.md). Slices 0 to 3 are built.

The close, made on 2026-12-10 on the owner session's word: version 0.7.0; the roadmap, with its line on the download as the human allowed it on 2026-12-04 and 2026-12-08; a check for running in the release's runbook; what the release's receipt names, below; the debt register; this archive. Nothing under `src`, `tests`, `tools` or `public` was changed in the close; the version stands in `package.json` and `package-lock.json`.

## Evidence and unresolved risks

[Evidence](/docs/workstreams/archive/2026/2026-12-10-feat-running/evidence.md), "Slice 3".

- Check: `npm run check` and `npm run smoke`. Basis: the agent, 2026-12-10. Scope: `13d81ad`; the smoke check on `7038517`; both again on the tree of the closeout, version 0.7.0. Result: Passed; 314 tests. The host's jobs: ask the host.
- Check: the floor at every half per cent, R2 and R5. Basis: the agent, 2026-12-10, 200 poses, tree of `2364dee`; the keys are unchanged since. Result: Passed: no foot under the floor, the standing foot on it.
- Check: the body's height against the force, R4. Result: Failed, and said in the file: a rise and fall of 29.6 mm against 79.7; 35.3 mm off at the landing. The cause is not established. R4 asks that each difference be said, which it is, so this misfit did not hold up the close: the owner session knew it from 2026-12-09, it is TD-003 in the debt register, and the release plan below names it.
- Check: by clicks at 380 by 719 and 1280 by 800, R1, R6, R9. Basis: the agent, 2026-12-10, the app's hidden browser pane. Result: Passed for what the evidence lists under "Looked at". Limitations: pictures only; no keyboard, phone or other browser.
- Check: no part of the body under the legend after either view button. Basis: the agent, 2026-12-10, picks under the legend at every half per cent, seven window sizes from 380 by 719 to 1600 by 800. Result: Passed. Limitations: no window wider than 1600; the floor can lie under the legend.
- Check: walking unchanged, R6. Basis: the agent, 2026-12-10. Result: Passed for its file, byte for byte the release tag's, and its 200 rows. Limitations: its panel's fixed sentence and the two buttons' framing in a wide window differ from the release.
- Check: nothing under `.cache/` is tracked or staged. Basis: `git ls-files .cache`, `git status --short .cache`, 2026-12-10. Result: Passed, both empty.
- Reported by sub-agents, not the builder's check: four sceptics and four checkers on the tree of `ca3f231`; 53 of 63 findings held, eight ranked serious. The builder checked and changed each held finding, or names it as left.
- Reported by sub-agents, not the builder's check: two readers of the closeout before its commit, 2026-12-10; 18 findings, four ranked serious. The builder checked and repaired each in the closeout.
- Risk: every end of a row but one, the quadriceps' beginning, is the builder's reckoning or choice from the paper's words; its figures were not read.
- Risk: for 5 per cent after each leaving the foot stays 1 to 3 mm above the floor while the words say that no foot is on the ground. The owner session accepted it as named.
- Risk: R7's "only worked-out angles" is not met to the letter: the mean force, the spreads, the leaving and a few counts are in the repository too. Left open at the acceptance on 2026-12-10, for the human: see the outcome below.
- Risk: one pose takes 41 ms to work out in the hidden pane.
- Not verified: no test covers the floats' second measure or the feet's reach in `showStride`; how the play looks to a person.

## Human review and outcome

The owner session accepted the result on 2026-12-10: "I accept goal 9, running, at your result 13d81ad (handover 0bc58f5), with one point left open that is the human's. Do the close now; do not merge yet." By the human's own message of 2026-12-08 the owner session's acceptance is the human's. The whole message: [approval](/docs/workstreams/archive/2026/2026-12-10-feat-running/approval.md), "The owner session's acceptance of the goal".

Its basis, as it gives it: on a clean copy at `0bc58f5`, `npm run check` with 314 tests and `npm run smoke`; the host's three jobs passed when it read them. Walking's file byte for byte the release's, its landing foot 28.4 mm up at 0 per cent and 28.9 at 50. By the test hook at every half per cent: at least five rows at work in running, at least four in walking, no foot under the floor in either. By real clicks at 380 by 719: a link, Play, Pause, the two slower speeds, both view buttons, "Leave", then walking; the view never moved by itself, nothing overflowed, the console stayed empty. At 1280 by 800 and at 1024 by 768 the links' numbers after the click, the feet free of the legend. The nine rows against its own sample: they fit, except three ends, and "my sample does not overrule a source". Not done by it, in its words: the drawn poses a second at this commit (35 ms a pose worked out; 24 drawn at slice 2), the three speeds by the clock, the keyboard, a phone, the skin.

The point left open at the acceptance on 2026-12-10, for the human. The download was put to the human on 2026-12-04, as the owner session reports it, as: "only angles worked out from it go into the repository, with the credit." At the accepted result the repository also holds the mean force on the ground, the rise reckoned from it, the spread between the runners, the leaving of the foot with its least and greatest, and counts of the runners: all worked out, none a file of the data set. The owner session, 2026-12-10: "That is wider than the words the human answered, and a stricter recorded choice wins until the human widens it. I ask them now and recommend that it all stays." And: "My word to merge and to release follows the human's answer; if they say no, I come back with what goes out."

Development outcome: running in the Move mode, one stride at 3.5 metres a second with a body that leaves the ground twice, nine rows of muscles marked through the stride, each with its section of the paper, the angles worked out from an open data set of 39 measured runners, and the data set's credit in the app and in the repository. Result `13d81ad924b9a2fd4962e561e4b18039243e4c03` (the two commits after it change documents only), accepted by the owner session, 2026-12-10, with the point above left open for the human.
Release plan: the public site on GitHub Pages, version 0.7.0. The agent releases on the owner session's word, which the owner session gives after the human's answer on the point above, with the [release runbook](/docs/ops/release.md) and its checks. The receipt names what reaches walking: the fixed sentence under "Not shown" is reworded for every movement; "From the side" and "From the front" draw the body smaller, with the feet and the floor above the legend, in a wide window where the feet would otherwise come under the legend's box, and are as released elsewhere; a movement opened by a link is posed again when its layers arrive. And it names what is known to be poor or unproven: the list "Not shown"; the thigh drawn 14 degrees further back than measured, a number set by the builder, with which the body's height does not fit the runners' force; hip and ankle past their sliders' limits; the muscles' times as coarse as one paper's words; that no drawn rate was measured at the released commit; that nobody trained in anatomy has read the rows.
Release receipts: annotated `live-*` tags.

Follow-ups, none of them authorized by this record:

- Goal 7, the body's processes, is next by the human's message of 2026-12-08; it begins with a plan for the owner session.
- In the [debt register](/docs/techdebt.md): TD-003, the hip's count as one number; TD-004, the muscles' times from one paper's words; TD-005, walking's landing foot 28 mm above the floor at the landing.
- Not shown, and the app says so: the pelvis stands still, the trunk is not leaned, the arms hang, the body does not travel; the quadriceps and the calf are not marked in the push.
- For 5 per cent after each leaving the foot is 1 to 3 mm above the floor while the words say that no foot is on the ground.
- The feet's reach for the two view buttons is one fixed number in `showStride`, held by no test; a window wider than 1600 pixels was not tried.
- Poses a second, drawn, were not measured at the accepted commit. The keyboard, a phone, another browser, the skin and the other layers while running were not tried.
- The guide was changed in this goal and not tried again by a new agent; that trial is goal 8.
- The sub-agents' three working folders under `.claude/worktrees`: removing them is the human's.
