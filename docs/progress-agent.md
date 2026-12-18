# Active workstream: fix-ready-for-1-0

State revision: plan-1, approved
Status: Implementing
Current gate: Slice 5, the words
Next action: Builder: slice 5, then 6; save after each slice, record first.
Workspace: /docs/workstreams/active/fix-ready-for-1-0/
Repository / branch: edwardansberg/open-human-body, `dev/fix-ready-for-1-0`
Implementation base: `55965dd` (main, the merge of pull request 26)
Snapshot observation: 2026-12-18, builder: branch made from `origin/main` at `55965dd`; nothing uncommitted. Since the receipt `live-2026-12-18.2` on `0dea5d4`, only documents changed. The human's `.claude/settings.local.json` is ignored by Git and is not edited.

## Goal and scope

Goal 14: getting ready for version 1.0. Find what stands between the app and a release one can call finished: a review of every open debt item, a fresh reader's first ten minutes with the whole app, the items to repair in this goal, and the human's questions grouped. Then repair what the owner session approves. Excluded: version 1.0 itself, which is the human's word alone; W8, which the owner session counts on screen.

## Decisions and authorization

- The owner session's task of 2026-12-18 and the human's words of that day, saved word for word in the [approval](/docs/workstreams/active/fix-ready-for-1-0/approval.md). Standing agreement: [context](/docs/context.md#standing-working-agreement).
- Plan-1 approved by the owner session at `99a6205`, 2026-12-18, with one change: fault 3 takes the alternative, no change to the view and a line under the process's name to go to its place; the rule that only the view buttons move the view stays. Faults 6, 9, 10 and 11 are not added; TD-004 is left; TD-011 after 1.0; slice 4 is the cut. Saved word for word in the approval.
- The human's three questions went to the human from the owner session; nothing in this goal waits on them.
- Not authorized: any download or new source without the owner's word; the version before the close; 1.0.
- At this goal's merge: `gh pr ready` and `gh pr merge` as two separate commands, pinned to the head; if either is refused, stop and tell the owner session the words.

## Acceptance criteria and plan

[Plan-1](/docs/workstreams/active/fix-ready-for-1-0/plan.md), 2026-12-18. Human-facing: after this goal a first-time user meets in ten minutes no fault ranked "blocks", "nearly blocks" or "misleads"; what remains is stated; 1.0 waits on the human's three questions.

- [x] Slice 1: the first ten minutes: Move's controls in view, Help and About open at the top with "First steps", fault 3 by a line to go to the process's place, the phone's drawer, the rate's words, wrapped lines, capitals, the search box, pinch, alignment.
- [x] Slice 2: no muscle through the skin, measured first; the skin's nerves not drawn in a movement or process with the skin off (TD-014).
- [x] Slice 3: the big toe within its own 60; TD-017 by a trial with two gates set before it, built only if both hold.
- [x] Slice 4: the stray piece of the right fibular vein, a test for sides, the audit's doubled side, the search's "not in this model" (TD-002, TD-001); the cut if time runs short.
- [ ] Slice 5: the words made true (TD-003, TD-005, TD-006's test, TD-008, TD-012, TD-016, the roadmap).
- [ ] Slice 6: a new fresh reader's ten minutes; two readers; handover.

Agent execution: slice 1 first after approval; a slice that fails its gate is recorded and left; only slice 5's TD-003 figures wait on slice 3.

## Evidence and unresolved risks

- The [review](/docs/workstreams/active/fix-ready-for-1-0/review.md), 2026-12-18 on `55965dd`: every open debt item and the toes; open things the register does not hold; a fresh reader's first ten minutes at 1280 by 800 and 380 by 719, with 21 faults ranked. Four readers, one checker who agreed with all fourteen reviews and corrected six; the builder checked four faults in the page. Readers are models, not people.
- A reader tried to refute plan-1 on 2026-12-18; its ten findings are answered in the plan, among them fault 3's conflict with the recorded rule that nothing else moves the view.
- Slices 1 and 2, 2026-12-19, builder, in the page at 1280 by 800 and 380 by 719: Passed; details and limits in the [evidence](/docs/workstreams/active/fix-ready-for-1-0/evidence.md). Slice 2: the skin's outer faces drawn 20 mm nearer the viewer (the largest reach measured, 16.6 mm, rounded up) and nothing drawn beyond the skin's outline while it is solid; whole-body pictures from four sides show nothing through it. Decided from the measure: TD-014's list is the nerves that stand more than 20 mm from every other part, the two posterior femoral cutaneous nerves, not "the nerves at the skin" of the plan; a test holds it. `npm run check` and `npm run smoke` passed at each slice.
- Slice 3, 2026-12-19, builder, in the page at 1280 by 800: both parts tried, neither built, each failing a test set before it. The big toe to its own 60: Failed, the foot then leaves on its second toe's tip; taken back. TD-017, his ankle's axis in memory: heading 7.8 degrees outward against the gate of 5, Failed; floor gates Passed. Recorded in the evidence and in TD-017.
- Slice 4, 2026-12-19, builder, in the page at both sizes: Passed. The right fibular vein's third file, in the left thigh, left out by the build; parts revision `fa21c8b9f687`. A sides test found 13 other parts across the middle line, not judged and not cut, for the owner session. The audit's doubled sides mended; the search answers the 41 structures not drawn. Check and smoke passed.

## Human review and next gate

The owner session accepts the result after slice 6's handover. A fresh reader looks before the handover; the owner session counts W8 on screen.
