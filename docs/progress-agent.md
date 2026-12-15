# Active workstream: feat-processes

State revision: build-4
Status: Implementing
Current gate: slice 2 built and measured; its review and handover are open
Next action: Agent: run the review of slices 1 and 2 again, repair, measure the clock with the pane shown, then hand over. Stopped on 2026-12-15 at the usage limit.
Workspace: /docs/workstreams/active/feat-processes/
Repository / branch: `open-human-body`, `dev/feat-processes`, begun at the closeout of goal 9 on `dev/feat-running`
Implementation base: `5a98c2f17c37a5f25303e13ae7862fa55104c418`
Snapshot observation: 2026-12-15, agent, local checkout: clean when slice 0 began.

## Goal and scope

Goal 7 of the [roadmap](/docs/roadmap.md): breathing, the heart's beat and metabolism play in the app, each from one data file, and each names the parts that take part. The human's words and the exit evidence are in the roadmap.

Excluded: two processes at once; sound; the heart's electrical spread; a second trial of the guide by a new agent (goal 8).

## Decisions and authorization

- The human's message of 2026-12-08 in [context](/docs/context.md#standing-working-agreement) names this goal after running and makes the owner session's approval, acceptance and word to merge and release the human's, for every release before 1.0. A download beyond the named ones is the human's; none is asked. A refused step is stopped and its text goes to the owner session.
- The owner session approved the plan at `0f3f708` on 2026-12-15 up to slice 0's result, and on that result at `77106d2` gave its word for slices 1 and 2: [approval](/docs/workstreams/active/feat-processes/approval.md). Its standing conditions: after every slice a list of what entered the repository from a text or a data set; its look at the heart in slice 4. Decided: P5 worded anew in the [plan](/docs/workstreams/active/feat-processes/plan.md); the ribs stand still in slice 2 and are decided again after its look; liver, stomach, spleen and heart follow the dome, said to be drawn; the diaphragm's way is Gray's; nothing of the 2001 table goes into a file of the app until the human answers; metabolism as "After a meal", fat in words only.
- Running was accepted at `13d81ad` with one point left open for the human, on the runners' data: its [archive](/docs/workstreams/archive/2026/2026-12-10-feat-running/workstream.md). The owner session, 2026-12-10, of running's pull request: "Do not merge it before my word." A change that the human's answer brings to running must be brought here too.
- OpenStax, the owner session, 2026-12-15: "no source, and no further reading of it, to compare or otherwise, until the human says otherwise." A row needs a text; "set by the builder" is for keys, changes and times.

## Acceptance criteria and plan

Criteria P1 to P13, each with its instrument, the sources and the slices: the [plan](/docs/workstreams/active/feat-processes/plan.md).

- [x] Slice 0: OpenStax out of the two guides and looked for in the repository; the sources read by the builder; a trial of the chest and a measure of the heart at rest in the page's memory; no change of the app.
- [x] Slice 1: the form and the player made general, nothing new to see; the released movements compared.
- [ ] Slice 2: quiet breathing shown; then the owner session's look.
- [ ] Slice 3: breathing finished, with the deep breath as a second file.
- [ ] Slice 4: the heart's beat.
- [ ] Slice 5: metabolism in the form the owner session chooses, beginning with its sources.
- [ ] Slice 6: the guide, the documents, the evidence at both sizes, the handover.

Kept from goals 6 and 9: the view never moves by itself; evidence at 380 by 719 and in a wide window; every slice ends in a pushed commit; whatever reaches a released movement is put to the owner under its own heading.

## Evidence and unresolved risks

All of it in the [evidence](/docs/workstreams/active/feat-processes/evidence.md); what was read, in the [notes](/docs/workstreams/active/feat-processes/sources.md).

- Slice 0, 2026-12-15: OpenStax out of the two guides; Gray and four papers read by the builder; the trial of the chest. The lobes' points inside bone stay at 0.007; a pose takes 7 to 24 thousandths of a second. Found: the sinking dome runs into the liver; a rising chest needs collarbones and chest muscles to follow; the model's ribs lie otherwise than the 2001 table's.
- After the owner's word: OpenStax's quoted words out of two source lines of the neck (`384b73d`) and of the notes on Gray; debt item TD-006 for the 24 rows that name it.
- Slice 1, 2026-12-15: P9 Passed. Walking and running were recorded at `c4518f5` before a line changed (`f43951d`); a second record differed in nothing; after slice 1's code no difference at 200 half per cents in state, look and points, in the panel's words, the speeds, the clock, the state after "Leave" and the two links.
- Slice 1: 52 new tests of the rules on a made-up file, 41 broken copies each found. In the page with that file put in by hand: no part changes between solid and see-through over a round.
- Checks on slice 1's tree: `npm run check` Passed, 366 tests; `npm run smoke` Passed.
- Slice 2, 2026-12-15, `a9d4b6b`: quiet breathing drawn. P1, P2, P3, P8, P10, P11 Passed; P4's dome Passed (12.5 mm at 43 per cent), its clock Pending, the pane was hidden; P5 four marks Passed, the fifth Failed by one point of 3,392 (8 dome points inside the liver against 7 at rest); P9 the same but for the planned line "Processes" and the clock, Pending. For the owner: Gray names the belly's muscles in breathing out; the organs follow point by point.
- Not done: the review of slices 1 and 2, stopped unread at the usage limit; tests after the last change of `src/app.ts`.
- Risk: the numbers of the 2001 table come from a text without an open licence; they are in the trial's script and notes, in no file of the app.
- Pull request 13, read with `gh` on 2026-12-15: an open draft, not merged, its three checks passed.

## Human review and next gate

After slice 2 the owner session looks at quiet breathing at 380 by 719 and decides the ribs, the organs under the dome and the deep breath. How a result is tried: the builder's preview and links, as for goals 6 and 9.
