# Active workstream: feat-processes

State revision: closed-1
Status: Completed
Current gate: None; closed
Next action: None for this goal. The next goal by the human's order of 2026-12-08 is goal 8, the agent handbook, which begins with a plan for the owner session.
Workspace: /docs/workstreams/archive/2026/2026-12-16-feat-processes/
Repository / branch: `open-human-body`, `dev/feat-processes`, begun at `5a98c2f`, the closeout of goal 9 on `dev/feat-running`
Implementation base: `5a98c2f17c37a5f25303e13ae7862fa55104c418`
Accepted result: `1a9caca7de77a316cdaa6e830eb6b173dee2bd30`
Snapshot observation: 2026-12-16, agent, local checkout at `1a9caca` with the closeout uncommitted.

## Goal and scope

Goal 7 of the [roadmap](/docs/roadmap.md): breathing, the heart's beat and metabolism play in the app, each from one data file, and each names the parts that take part. The human's words and the exit evidence are in the roadmap.

Excluded: two processes at once; sound; the heart's electrical spread; the guide's trial by a new agent (goal 8).

## Decisions and authorization

- The human's message of 2026-12-08 in [context](/docs/context.md#standing-working-agreement) names this goal after running and makes the owner session's approval, acceptance and word to merge and release the human's, for every release before 1.0. A download beyond the named ones is the human's; none was asked and none was made. A refused step stops and its text goes to the owner session.
- The owner session's words, each whole: [approval](/docs/workstreams/archive/2026/2026-12-16-feat-processes/approval.md). It approved the plan at `0f3f708` on 2026-12-15 up to slice 0's result, and on that result at `77106d2` gave its word for slices 1 and 2. Slice 2 accepted at `2470382`. At `7cac735`: the heart's beat accepted; "After a meal" accepted with one repair, the second mark. At `f60550f`, 2026-12-16: the deep breath as way A, the dome 30 mm, a fifth mark that fails stays Failed and is said in the app; the stomach "works"; the quiet ribs still; way B to the debt register; all handed over together.
- Standing through the goal: after every slice a list of what entered the repository from a text or a data set; breathing out is not stated as fact; nothing of the table of the paper of 2001 in a file of the app until the human answers; the [plan](/docs/workstreams/archive/2026/2026-12-16-feat-processes/plan.md)'s P5 as worded anew on 2026-12-15; metabolism as "After a meal", fat in words only; if a mark fails in a slice the builder asks before building further; a number of the builder's that moves a part is never chosen to make a mark pass; a row needs a text, and "set by the builder" is for keys, changes and times.
- OpenStax, the owner session, 2026-12-15: "no source, and no further reading of it, to compare or otherwise, until the human says otherwise." It was not read after that word; before it, on 2026-12-10, a sub-agent read three of its numbers, which were taken out of the notes on 2026-12-15, as the evidence's first section says.
- Running, accepted at `13d81ad` with one point left open for the human on 2026-12-10: its [archive](/docs/workstreams/archive/2026/2026-12-10-feat-running/workstream.md). The owner session, 2026-12-10, of running's pull request: "Do not merge it before my word." This goal's branch stands on running's. A change that the human's answer brings to running must be brought here too.

## Acceptance criteria and plan

Criteria P1 to P13, each with its instrument, the sources and the slices: the [plan](/docs/workstreams/archive/2026/2026-12-16-feat-processes/plan.md).

- [x] Slice 0: OpenStax out of the guides; the sources read; a trial of the chest; no change of the app.
- [x] Slice 1: the form and the player made general, nothing new to see; the released movements compared.
- [x] Slice 2: quiet breathing shown; accepted.
- [x] Slice 3: the owner's repairs; "Not shown"; the guide's first version for a process.
- [x] Slices 4 and 4b: the heart's beat, made readable; accepted.
- [x] Slice 5: metabolism, "After a meal", and its second mark.
- [x] Slice 6: the deep breath as way A, reviewed and measured at both sizes; the stomach's mark.
- [x] Slice 7: guide, scripting page, README, architecture, TD-007, the evidence with P1 to P13.

Kept from goals 6 and 9: the view never moves by itself; evidence at both sizes; what reaches a released movement goes to the owner.

The close, made on 2026-12-16 on the owner session's word: version 0.8.0; the roadmap; a check for the processes in the release's runbook; the debt register's links into this archive; one item proposed and held out of the register until the owner session's word, [proposed-debt.md](/docs/workstreams/archive/2026/2026-12-16-feat-processes/proposed-debt.md); this archive, with the pointers into it rewritten. Under `src`, `tests`, `tools` and `public` nothing was changed in the close but two comments in `tests/process.test.ts` that name where the notes now lie; the version stands in `package.json` and `package-lock.json`.

## Evidence and unresolved risks

All of it in the [evidence](/docs/workstreams/archive/2026/2026-12-16-feat-processes/evidence.md), whose last sections are the deep breath as built, the review by two readers, and "The goal's handover: every criterion, and every exception"; what was read, in the [notes](/docs/workstreams/archive/2026/2026-12-16-feat-processes/sources.md).

- Check: `npm run check` and `npm run smoke`. Basis: the agent, 2026-12-16. Scope: `1a9caca`, and both again on the tree of the closeout, version 0.8.0. Result: Passed; 17 test files, 436 tests. The host's jobs: ask the host. Read by `gh` on 2026-12-16 for `1a9caca`: Ubuntu and Windows Passed. macOS: Pending when first read; read again at the close, the host had cancelled the job after 15 minutes with no step run, "The job was not acquired by Runner of type hosted even after multiple attempts", and reports it as failed. So macOS is Skipped for `1a9caca`: the host never ran it. The closeout's own commit, with the same code, starts the three jobs again.
- Check: each process at every half per cent of its round, P1 to P8 and P10. Basis: the agent, in the page of its preview; records under `trial/`. Scope: "After a meal" and the deep breath at 380 by 719 and 1280 by 800, the pane shown; the heart's round at 380 by 719, and at 1280 by 800 its link, layers, legend and folds read; quiet breathing at 380 by 719 unless another size is named, with the pane hidden for most of the measures, and at 1280 by 800 a few numbers read. Result: Passed, but for the exceptions below. Limitations: the deep breath's clicks, clock and pictures were taken before the review's repairs, which changed no number of its round.
- Check: the chest stays whole, P5. Result: four marks Passed for both breaths. The fifth Failed for both: in the quiet breath 8 of 3,392 tested points of the diaphragm inside the organs under it against 7 at rest; in the deep breath 36 against 7, with the band at 4 to 75 mm, and with no band tried does it hold at Gray's 30 mm. The deep breath's panel says so under "How it is drawn"; the quiet breath's point stands in the evidence, as the owner session asked on 2026-12-15. Both are the owner session's named exceptions, of 2026-12-15 and 2026-12-16.
- Check: the parts that take part, P2. Result: Passed for three processes; for the deep breath Passed as its test holds it and Failed as the criterion is worded: the muscles that Gray names and the model has, other than the diaphragm, stand in rows in words. The owner session's named exception, 2026-12-16.
- Check: the released movements are as released, P9. Basis: the agent, 2026-12-16, after the review's repairs, at 380 by 719. Result: Passed, but for the planned line "Processes" in the chooser; both links byte for byte.
- Check: a pose is fast enough, P11. Result: quiet breathing 13.2 ms in the middle with the pane hidden; the heart 3.3; the meal 0.4; the deep breath 12 in the middle and 21.3 at most, pane shown. Limitations: the deep breath's pose with the pane hidden was not measured.
- Reported by sub-agents, not the builder's check: two readers on each of slices 2, 4 and 5, on the second mark and on the deep breath; for the deep breath 23 findings, each checked by the builder and true, 22 repaired, 1 named. Two readers of the closeout before its commit.
- Risk: the numbers of the table of the paper of 2001 stand in the first trial's script and in the notes, in no file of the app.
- Risk: each rib's angle, the collarbones' angles, the band of the sheet, the deep breath's 8 seconds and the meal's 24 are the builder's and marked so in the panel.
- Risk: a rib's hinge is the middle of the model's points near the spine; left and right of a pair differ by up to a few millimetres.
- Risk: the liver, the stomach, the spleen and the heart are drawn out of their shape in the deep breath, where the diaphragm's edge rises with the ribs; the stiff ways were measured and are worse.
- Not verified: Gray's page 408 was not read again for one reader's doubt on from where the breastbone's measures are counted; the file says only what the notes hold.

## Human review and outcome

The owner session accepted the result on 2026-12-16: "at commit 1a9caca I accept goal 7, the body's processes, with the exceptions your evidence names. Close it as you closed running, without merge or release, and then plan goal 8." By the human's own message of 2026-12-08 the owner session's acceptance is the human's. The whole message: [approval](/docs/workstreams/archive/2026/2026-12-16-feat-processes/approval.md), "The owner session's acceptance of the goal".

Its basis, as it gives it: on a clean copy at `1a9caca`, `npm run check` with 436 tests and `npm run smoke`; walking's and running's files byte for byte as released, and by the hook their feet and hips; "quiet breathing gives 12.5 and 9.4 mm at 43 per cent; the heart's rows at 30 per cent are as before." The deep breath at 380 by 719 from skeleton and organs alone, with "Go to the chest" and "Leave" by real clicks and the slider "by a real drag to 25.5 per cent"; the rise of the ribs and of the breastbone plain to the eye; no overflow, no console error; at 1280 by 800 the chest clear of the legend's box. At the worst place, at 49.5 and at 50 per cent: "I see no organ come through the sheet there." "After a meal" in the far view at 18, 40 and 80 per cent: the two states told apart at a glance, the stomach yellow. No name of the paper of 2001 and none of OpenStax in the deep breath's file. Not verified by it, in its words: "Play, Pause, the clocks and the drawn poses of all four processes; my pane is hidden."

Its answers to the four points put to it: the fifth mark of P5 in the deep breath is "a named exception of the goal, as for the quiet breath. It stays Failed in the evidence with its number and stays said in the app"; the muscles' layer switched on and drawn faint, "as built"; the organs that follow the sheet point by point, "as built, with each organ's line"; P2 as worded, "a named exception of the goal".

### For a person at a screen

What no instrument and no session has closed, in one list; none of it is authorized work:

- The play of the four processes, seen by nobody's eye: "Play" and "Pause" as a person sees them, whether the motion reads, how many pictures a second are drawn. The builder measured clocks and pose times; the owner session's pane was hidden.
- A phone: touch, a small screen held upright, its browser. Every measure here was taken in one desktop browser pane, at 380 by 719 and at 1280 by 800.
- A reader trained in anatomy or medicine: the four files, row by row, against the texts; and whether the deep breath without its muscles, with organs out of shape near the ribs, teaches or misleads.
- The keyboard alone, and another browser.
- A phone and a trained reader were left open for walking and for running too: their archives name them.

Development outcome: four processes of the body in the Move mode, under "Processes": "Quiet breathing", "A deep breath", "The heart's beat" and "After a meal"; each from one data file, played, paused and stepped by a slider over its round, at three speeds, with a link that holds the process and the place; the parts that the text names stand out, the parts at work are marked, and each row names its passage; "How it is drawn" and "Not shown" say what the drawing does and leaves out. A guide by which a new process is one data file. Result `1a9caca7de77a316cdaa6e830eb6b173dee2bd30`, accepted by the owner session, 2026-12-16, with the exceptions that the evidence names.
Release plan: the public site on GitHub Pages, version 0.8.0. The agent releases on the owner session's word, with the [release runbook](/docs/ops/release.md) and its checks. This goal's branch stands on running's, so the owner session's word to merge and to release follows the human's answer on running's open point of 2026-12-10. The receipt names what reaches the released movements: after "Leave" the chooser shows a second line, "Processes", with four names. And it names what is known to be poor or unproven: each process's list "Not shown"; the fifth mark of P5 Failed in both breaths; the deep breath's muscles in words and drawn faint, with organs out of shape where the diaphragm's edge rises; the angles, bands and times that are the builder's; the 24 rows that name OpenStax, TD-006; the list "For a person at a screen" above.
Release receipts: annotated `live-*` tags.

Follow-ups, none of them authorized by this record:

- Goal 8, the agent handbook, is next by the human's message of 2026-12-08; it begins with a plan for the owner session.
- In the [debt register](/docs/techdebt.md): TD-006, the 24 rows that name OpenStax; TD-007, the chest's muscles do not follow the ribs. Proposed and not in it: the diaphragm drawn through the liver's surface and the organs under it out of shape, [proposed-debt.md](/docs/workstreams/archive/2026/2026-12-16-feat-processes/proposed-debt.md).
- Not shown, and the app says so: the quiet breath's ribs stand still; Gray's 26 mm of widening under the ribs; the heart's valves do not open or shut, and the gap at the great vessels; nothing flows; the body's fat in words only.
- The human's answer on the table of the paper of 2001 and on OpenStax is still to come; until then neither is used.
- The guide was changed in this goal and not tried by a new agent; that trial is goal 8.
- The sub-agents' three working folders under `.claude/worktrees`: removing them is the human's.
