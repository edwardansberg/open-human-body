# Active workstream: fix-ready-for-1-0

State revision: close-1
Status: Completed
Current gate: Closed: accepted at `572976a`, archived 2026-12-19
Next action: None in this workstream. Merge and release: by the release plan below, on the owner session's word of 2026-12-19.
Workspace: /docs/workstreams/archive/2026/2026-12-19-fix-ready-for-1-0/
Repository / branch: edwardansberg/open-human-body, `dev/fix-ready-for-1-0`
Implementation base: `55965dd` (main, the merge of pull request 26)
Snapshot observation: 2026-12-18, builder: branch made from `origin/main` at `55965dd`. The human's `.claude/settings.local.json` is ignored by Git and is not edited.

## Goal and scope

Goal 14: getting ready for version 1.0. Find what stands between the app and a release one can call finished: a review of every open debt item, a fresh reader's first ten minutes with the whole app, the items to repair in this goal, and the human's questions grouped. Then repair what the owner session approves. Excluded: version 1.0 itself, which is the human's word alone; W8, which the owner session counts on screen.

## Decisions and authorization

- The owner session's task of 2026-12-18 and the human's words of that day, saved word for word in the [approval](/docs/workstreams/archive/2026/2026-12-19-fix-ready-for-1-0/approval.md). Standing agreement: [context](/docs/context.md#standing-working-agreement).
- Plan-1 approved by the owner session at `99a6205`, 2026-12-18, with one change: fault 3 takes the alternative, no change to the view and a line under the process's name to go to its place; the rule that only the view buttons move the view stays. Faults 6, 9, 10 and 11 are not added; TD-004 is left; TD-011 after 1.0; slice 4 is the cut. Saved word for word in the approval.
- The human's answers to the three questions, 2026-12-19, word for word in the approval: no new measured data before 1.0; 1.0 not called finished now; OpenStax stays open. Nothing in this goal changed.
- The owner session accepted the goal at `572976a` and `bda2ed3` on 2026-12-19, word for word in the approval, with its word to close, merge and release 0.14.0; exceptions: the big toe not built and the small toes' limit not raised by eye, TD-017 open, the 13 parts left for a reader with anatomical training, and the unreproduced faults and the reader's four "confuses" as sorted.
- Not authorized: any download or new source without the owner's word; the version before the close; 1.0.
- At this goal's merge: `gh pr ready` and `gh pr merge` as two separate commands, pinned to the head; if either is refused, stop and tell the owner session the words.

## Acceptance criteria and plan

[Plan-1](/docs/workstreams/archive/2026/2026-12-19-fix-ready-for-1-0/plan.md), 2026-12-18. Human-facing: after this goal a first-time user meets in ten minutes no fault ranked "blocks", "nearly blocks" or "misleads"; what remains is stated; 1.0 waits on the human's three questions, answered on 2026-12-19 (above).

- [x] Slice 1: the first ten minutes: Move's controls in view, Help and About open at the top with "First steps", fault 3 by a line to go to the process's place, the phone's drawer, the rate's words, wrapped lines, capitals, the search box, pinch, alignment.
- [x] Slice 2: no muscle through the skin, measured first; the skin's nerves not drawn in a movement or process with the skin off (TD-014).
- [x] Slice 3: the big toe within its own 60; TD-017 by a trial with two gates set before it, built only if both hold.
- [x] Slice 4: the stray piece of the right fibular vein, a test for sides, the audit's doubled side, the search's "not in this model" (TD-002, TD-001); the cut if time runs short.
- [x] Slice 5: the words made true (TD-003, TD-005, TD-006's test, TD-008, TD-012, TD-016, the roadmap).
- [x] Slice 6: a new fresh reader's ten minutes; two readers; handover.

Agent execution: slice 1 first after approval; a slice that fails its gate is recorded and left; only slice 5's TD-003 figures wait on slice 3.

## Evidence and unresolved risks

- The [review](/docs/workstreams/archive/2026/2026-12-19-fix-ready-for-1-0/review.md), 2026-12-18 on `55965dd`: the debt items, the toes, and a fresh reader's 21 faults. Readers are models, not people. A reader's ten findings against plan-1 are answered in the plan.
- Slices 1 to 5, 2026-12-19, builder, in the page at both sizes, each with check and smoke Passed; details, figures and limits in the [evidence](/docs/workstreams/archive/2026/2026-12-19-fix-ready-for-1-0/evidence.md).
  - 1, 2, 4, 5: Passed. 4's parts revision `fa21c8b9f687`. Seen once in 5, not reproduced: walking not lifted in a page with a chosen part; Pending.
  - 3: both parts tried, neither built, each failing a gate set before it.
- Slice 6, 2026-12-19, on `9cec73d`: a fresh reader at both sizes ranked nothing "blocks", "nearly blocks" or "misleads". Of six "confuses", two were new and are mended in `572976a`: Help trapped on a phone, and Leave moving under the finger (caused by slice 1's wrapped lines). Four fall under faults 3, 5, 8 and 14, which the plan or the owner session left; fault 8's is the builder's reading. Two reviewers' eight findings all mended, among them the skin's lead on its inner faces and TD-014's stale text. Checked in the page at both sizes; check (529 tests) and smoke Passed. No second fresh reader after the mends.

## Human review and next gate

Accepted by the owner session on 2026-12-19 at `572976a`, handover `bda2ed3`. W8 counted by it on screen: running 19.2 frames a second, walking 25.7, against 12: Passed, as reported.

Checks on the closeout tree, 2026-12-19, by the builder: typecheck, 529 tests in 28 files, the build and the smoke check on the tree of `f8b5448`, with version 0.14.0: Passed; every link of the bundle and the records resolves.

Follow-ups: TD-017 and the 13 parts across the middle line, for a reader with anatomical training (TD-002), in the [debt register](/docs/techdebt.md); the small toes' limit, left by the owner session's word, not raised by eye; the two faults seen once and not reproduced; the fresh reader's faults that the plan left: 5, 6, 8 to 12, 21 and the cosmetic ones of slice 6.

Development outcome: goal 14 as planned in plan-1 with the owner's change to fault 3, accepted at `572976a` (handover `bda2ed3`) by the owner session on 2026-12-19; version 0.14.0 set at the closeout.
Release plan: GitHub Pages, released by the agent on the owner session's word with `docs/ops/release.md`, and its checks after the release.
Release receipts: annotated `live-*` tags.
