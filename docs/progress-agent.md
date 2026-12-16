# Active workstream: feat-processes

State revision: build-17
Status: Implementing
Current gate: none; the build of the deep breath stopped at the builder's usage limit, saved unfinished
Next action: Builder: finish slice 6 and slice 7, in the order under "Human review and next gate".
Workspace: /docs/workstreams/active/feat-processes/
Repository / branch: `open-human-body`, `dev/feat-processes`, begun at the closeout of goal 9 on `dev/feat-running`
Implementation base: `5a98c2f17c37a5f25303e13ae7862fa55104c418`
Snapshot observation: 2026-12-15, agent, local checkout: clean when slice 0 began.

## Goal and scope

Goal 7 of the [roadmap](/docs/roadmap.md): breathing, the heart's beat and metabolism play in the app, each from one data file, and each names the parts that take part. The human's words and the exit evidence are in the roadmap.

Excluded: two processes at once; sound; the heart's electrical spread; a second trial of the guide by a new agent (goal 8).

## Decisions and authorization

- The human's message of 2026-12-08 in [context](/docs/context.md#standing-working-agreement) names this goal after running and makes the owner session's approval, acceptance and word to merge and release the human's, for every release before 1.0. A download beyond the named ones is the human's; none is asked. A refused step stops and its text goes to the owner session.
- The owner session approved the plan at `0f3f708` on 2026-12-15 up to slice 0's result, and on that result at `77106d2` gave its word for slices 1 and 2: [approval](/docs/workstreams/active/feat-processes/approval.md). Standing: after every slice a list of what entered the repository from a text or a data set. Slice 2 accepted at `2470382`. At `7cac735`: the heart's beat accepted; "After a meal" accepted with one repair, the second mark. At `f60550f`, 2026-12-16: the deep breath as way A, the muscles in words, the dome 30 mm, a wider band tried, the fifth mark Failed stays Failed and is said in the app; the stomach "works"; the quiet ribs stand still; way B to the debt register; the deep breath, the meal's repair and the goal handed over together. Standing: breathing out is not stated as fact; nothing of the 2001 table in a file of the app until the human answers; the [plan](/docs/workstreams/active/feat-processes/plan.md)'s P5 as worded anew; metabolism as "After a meal", fat in words only.
- Running, accepted at `13d81ad` with one point open for the human: its [archive](/docs/workstreams/archive/2026/2026-12-10-feat-running/workstream.md). The owner session, 2026-12-10, of running's pull request: "Do not merge it before my word." A change that the human's answer brings to running must be brought here too.
- OpenStax, the owner session, 2026-12-15: "no source, and no further reading of it, to compare or otherwise, until the human says otherwise." A row needs a text; "set by the builder" is for keys, changes and times.

## Acceptance criteria and plan

Criteria P1 to P13, each with its instrument, the sources and the slices: the [plan](/docs/workstreams/active/feat-processes/plan.md).

- [x] Slice 0: OpenStax out of the guides; the sources read; a trial of the chest; no change of the app.
- [x] Slice 1: the form and the player made general, nothing new to see; the released movements compared.
- [x] Slice 2: quiet breathing shown; accepted.
- [x] Slice 3: the owner's repairs; "Not shown"; the guide's first version for a process.
- [x] Slices 4 and 4b: the heart's beat, made readable; accepted.
- [x] Slice 5: metabolism, "After a meal"; one repair open, the second mark.
- [ ] Slice 6: the deep breath. Built and measured at one size; not reviewed.
- [ ] Slice 7: the documents written; the evidence and the handover open.

Kept from goals 6 and 9: the view never moves by itself; evidence at both sizes; what reaches a released movement goes to the owner under its own heading.

## Evidence and unresolved risks

All of it in the [evidence](/docs/workstreams/active/feat-processes/evidence.md); what was read, in the [notes](/docs/workstreams/active/feat-processes/sources.md).

- Slices 0 to 3, 2026-12-15: TD-006; quiet breathing accepted at `2470382`, P5's fifth mark Failed by one point of 3,392, the owner's named exception.
- Slice 5, "After a meal", at `7cac735`: its criteria Passed at both sizes.
- The second mark, 2026-12-16, at `f60550f`: two readers, eighteen findings repaired; 0 wrong at both sizes; the owner decided its three marks.
- The deep breath built as way A on the owner's word (in the approval file), 2026-12-16, not yet reviewed: a new kind of change, "turn"; the file from Gray alone. At 1280 by 800: Gray's 30, 30 and 14 mm drawn; four of P5's marks Passed; the fifth Failed with 36 of 3,392 at the band 4 to 75 (185 at 40; 13 at 80 with the dome at 29.7); a pose 18.7 ms at most.
- The stomach "works": 0 wrong at both sizes. P9 at 380 by 719: the same but for the line "Processes"; both links byte for byte. 433 tests Passed.
- Not verified by the owner: Play, Pause, the clocks, the drawn poses.
- Risk: the 2001 table's numbers stand in the trial's script and notes, in no file of the app.
- Pull request 13, 2026-12-15 by `gh`: open draft.

## Human review and next gate

Left to do, in order: (1) two readers, code and content: their run was stopped before it reported, start it again; (2) repairs; (3) the deep breath by `trial/deep-measures.js` at both sizes, records saved, and its clock; (4) evidence: slice 6 built, the stomach, P9, slice 7, what entered the repository, P1 to P13; (5) `npm run check` and `npm run smoke`; (6) the briefing, the pull request's text, the handover. To name to the owner: the muscles' layer is on and faint, since the diaphragm lies in it; the fifth mark; the organs under the dome drawn out of shape; the worst place: `#layers=skeleton,muscles,organs&view=-0.3,1.15,0.6,-0.0874,1.2389,0.1664&move=rest&stride=deep-breath:50`. Written, not reviewed: guide, scripting page, README, architecture, TD-007.
