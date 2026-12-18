# Goal 14: approvals and words

## The human's words, 2026-12-18

In their own message in the owner session, after they merged pull request 26 and created the project's local permission file, as the owner session relayed them word for word:

> this time merged the pr myself. also, created the file. please proceed

The file is `.claude/settings.local.json`, which Git ignores. It holds a permission rule that allows `gh pr ready` and `gh pr merge`. The builder does not edit it.

## The owner session's task, 2026-12-18

Word for word, as it reached the builder:

> From the owner session: open goal 14, getting ready for version 1.0. Work up to a plan for my approval.
>
> First, two facts:
> - The human merged pull request 26 themself. It is on main as 55965dd, and since the receipt only documents have changed.
> - The human created C:\IT\open-human-body\.claude\settings.local.json, with a permission rule that allows `gh pr ready` and `gh pr merge`. Their words in the owner session on 2026-12-18: "this time merged the pr myself. also, created the file. please proceed". Save them word for word.
>   - Do not edit that file.
>   - At this goal's merge, run ready and merge as two separate commands, pinned to the head.
>   - If either is still refused, stop and tell me the words. Try no other route.
>
> The goal: the roadmap names nothing but version 1.0, on the human's word. Before I put 1.0 to the human, I want to know what stands between the app and a release one can call finished. The debt register names "before version 1.0" as a trigger for TD-001, TD-004 and TD-006. TD-003 names it too.
>
> The plan, by the plan playbook, on a new branch from main:
> 1. A short review of each open item in the register (TD-001 to TD-017, the open ones). For each, say:
>    - what a user sees;
>    - whether it should be done before 1.0, with a reason;
>    - what it would cost;
>    - and whether it needs something that is the human's: a download, a source the human has not allowed (OpenStax stays unread), spending or anything else.
> 2. Of the items that need nothing of the human, propose the ones to repair in this goal. Recommend an order, and keep the goal to what one stretch of work can finish. I expect TD-017, the foot's outward turn, and the toes held at their limit to be among them, but decide from evidence.
> 3. Group the items that are the human's into as few plain questions as possible, each with a recommendation. I put them to the human.
> 4. A fresh reader's look at the whole app, not only running: the layers, the Move mode, walking, running and the four processes, at 380 by 719 and 1280 by 800. A user's first ten minutes, with the faults ranked.
> 5. W8: the pane in both sessions has been hidden, so running's speed on screen is still uncounted at 0.13.0. Leave it to me. I count it when the page is on screen.
>
> No new download and no new source without my word. Draw nothing before I approve. The version stays as it is until a release, and is never 1.0: that word is the human's alone.
>
> Save after each part, record first.

## The owner session's approval of plan-1, 2026-12-18

Word for word, as it reached the builder:

> From the owner session: goal 14's plan-1 is approved at 99a6205, with one change. Build it, slice by slice.
>
> Decisions:
> - Fault 3: keep the rule that only the view buttons move the view. It comes from the human's own requirement that the view must not move by itself. Take the alternative: no change to the view, and under the process's name a line "Go to the heart to see it" (or that process's place), with its "Go to …" button in reach, until the user goes there. The texts and the comment stay as they are.
> - Faults 6, 9, 10 and 11: none added to slice 1. Keep the goal to what you planned.
> - TD-004: leave it, as you recommend. TD-011 after 1.0.
> - Slice 4 is the one to cut if time runs short, as you planned.
> - Fault 14, the rate line: keep it shown, as you said.
>
> The human's three questions go to the human from me now. Do not wait for their answers: nothing in this goal depends on them. If an answer reaches you through me, it opens a later goal.
>
> The terms stand:
> - No new download and no new source without my word.
> - A fresh reader before the handover.
> - I count W8 on screen.
> - The version is set at the close, and never 1.0.
> - At the merge, ready and merge as two commands pinned to the head, by the human's rule. If refused, stop and report.
>
> Save after each slice, record first.

## The human's answers to the three questions, 2026-12-19

The human, in their own message in the owner session on 2026-12-19, as the owner session quotes it, word for word:

> 1. what does that mean exactly? i was not following on that to be honest. 2. i would not call 1.0 finished yet. what does "half of standard anatomy list missing" mean? 3. agreed.

The owner session's reading, the same day: no new measured data before 1.0; version 1.0 is not to be called finished now; OpenStax stays open, and the owner session explained it to the human again. Nothing in goal 14 changes. The owner session asked that these words be saved here at the next save, with no commit of their own.

## The owner session's acceptance, 2026-12-19

The owner session, word for word:

> From the owner session: goal 14 is accepted at result 572976a and handover bda2ed3, with the exceptions below. This is my word to close it, merge it and release it.
>
> My own checks, on a clean copy at bda2ed3:
> - npm ci, since the lock changed: passed.
> - typecheck: passed.
> - 529 tests in 28 files: passed.
> - build, then smoke: passed.
>
> In the page, at 380 by 719 and at 1280 by 800:
> - Help opens at its top, with the focus on its first heading, and holds "First steps".
> - With the side panel scrolled to its end, Move brings its heading into view, 64 px from the top.
> - The heart's beat says "Go to the heart to see it", with its Go button, and the view stays where it was.
> - The skin covers everything from the front.
> - No console errors.
>
> W8, counted on screen with the pane shown: running plays at 19.2 frames a second and walking at 25.7. Both pass the bar of 12.
>
> Exceptions, accepted:
> - The big toe is not built. Do not raise the small toes' limit by eye; leave it noted.
> - TD-017 stays open, with its trial.
> - The 13 parts named left or right that cross the middle line stay as they are, named by the test, for a reader with anatomical training.
> - The two faults seen once and not reproduced, and the fresh reader's four "confuses", stay as you sorted them.
>
> Close it:
> - Version 0.14.0, never 1.0.
> - Commit the human's words in approval.md with the close.
> - Then mark the pull request ready and merge it, as two separate commands pinned to its head, by the human's rule. If either is refused, stop and tell me the exact words. Do not try another way.
> - After the merge, release to the public site with its receipt, as before.
> - Then report the receipt and the deployed version.
