# Workstream: fix-statpearls-rows

State revision: closed-1
Status: Completed
Next action: none; the workstream is closed.
Workspace: /docs/workstreams/archive/2026/2026-12-19-fix-statpearls-rows/
Repository / branch: edwardansberg/open-human-body, `dev/fix-statpearls-rows`
Implementation base: `b5a6c3a` (main, the merge of pull request 28); main at `1bcf5fb` merged in as `5e08bbc`
Snapshot observation: 2026-12-19, builder: branch made from `origin/main` at `b5a6c3a`; goal 16 then closed, and version 0.15.0 was released from `78f5558`, receipt `live-2026-12-19.2`; main merged into this branch on resuming, no history rewritten. The human's `.claude/settings.local.json` is ignored by Git and is not edited.

## Goal and scope

Goal 15: the 24 rows of `src/content/movements/` that name OpenStax as today's text (TD-006) carried over to StatPearls. Where a StatPearls article says the same, the row names it; where no readable source does, the row loses its "1918 and today differ" mark or its place, and the counts in the README and the test change with it. Release as 0.16.0, by the owner session's word of 2026-12-19 (goal 16 took 0.15.0). Excluded: OpenStax, which stays unread; any other row.

## Decisions and authorization

- The human's answer of 2026-12-19, "move to statpearls", and the owner session's task of that day, word for word in the [approval](/docs/workstreams/archive/2026/2026-12-19-fix-statpearls-rows/approval.md). Standing agreement: [context](/docs/context.md#standing-working-agreement).
- First the terms: if StatPearls' or NCBI Bookshelf's terms forbid this use, stop and report before any article is read.
- 2026-12-19: the human, "I'll pass the check"; the owner session read the terms in its own pane and decided that reading the named articles to compare one claim each is a citation. Read only in the builder's browser pane, one article at a time; no script, fetch tool, downloader, PDF or FTP; Bookshelf's own search box allowed. Word for word in the approval.
- 2026-12-19: after NCBI's check came up again, the owner session refused a human's click and its own pane, and chose Europe PMC, terms first, its REST API if the terms name it, "via Europe PMC" in `today.source`; the fallback, if that fails, is that the rows lose their mark. Word for word in the approval.
- A refusal or a robot check stops the reading at once, and no other way is tried. No quoted passages and no whole copies kept; facts in the project's own words, with the article's title, NBK number and date in `today.source`.
- 2026-12-19: the owner session approved plan-1 at `4a7c46e`, with answers 1 to 3 as recommended, and a debt line for the twelve older StatPearls rows. A fresh reader checks the changed rows and the counts; the owner session checks a sample against Europe PMC at the handover. Word for word in the approval.
- Not authorized: any download; 1.0. Version 0.16.0 set at the close.
- At this goal's merge: `gh pr ready` and `gh pr merge` as two separate commands, pinned to the head; if either is refused, stop and tell the owner session the words.

## Acceptance criteria and plan

[Plan-1](/docs/workstreams/archive/2026/2026-12-19-fix-statpearls-rows/plan.md), 2026-12-19: 20 rows keep their mark with a StatPearls article; 2 lose it, since StatPearls agrees with Gray; 2 lose their place. 32 rows differ, 9 are not named by Gray. Version 0.16.0. Three questions for the owner session in the plan.

## Evidence and unresolved risks

- 2026-12-19: NCBI Bookshelf showed a reCAPTCHA check twice in the builder's pane, at its copyright page and at `NBK430685`; nothing was clicked and no other address was tried. The owner session's pane met no check. Details in the [approval](/docs/workstreams/archive/2026/2026-12-19-fix-statpearls-rows/approval.md) and at `2427fce`.
- 2026-12-19, builder: Europe PMC's terms read, with no check or refusal: its copyright page names the REST, SOAP, OAI and bulk services as the only routes for automated reading; nothing names AI or books. Details in [terms](/docs/workstreams/archive/2026/2026-12-19-fix-statpearls-rows/terms.md).
- 2026-12-19, builder, slice 1: the 24 rows as plan-1 says, the two tests and the README count. `npm run check` Passed, 544 tests in 30 files; `npm run smoke` Passed. No row of `src/` names OpenStax.
- 2026-12-19, builder, slice 2: movement guide, handbook, TD-019, and one dated section at the end of `gray-passages.md` for the 24 rows, since the elbow and the knee's bending have no passage there to sit under. `npm run check` Passed, 544 tests.
- 2026-12-19, builder, slice 3: the app looked at in a headless Chrome at 1280 by 800 and 380 by 719, seven movements; the working semispinalis capitis shows "runs against its role" (1 per cent longer at 40 degrees), and no number was changed. The fresh reader confirmed rows, counts and tests and found two documentary faults, mended. `npm run check` Passed, 544 tests. [Evidence](/docs/workstreams/archive/2026/2026-12-19-fix-statpearls-rows/evidence.md).
- 2026-12-19, builder, in its own pane, Europe PMC's REST search and `bookXML`, one article at a time: no check and no refusal. Two ankle articles answered with a server error and were left alone. The builder's notes, in its own words, lie outside the repository; what each article says of each row is in the plan.

## Human review and next gate

Accepted by the owner session on 2026-12-19 at `632b283`, word for word in the [approval](/docs/workstreams/archive/2026/2026-12-19-fix-statpearls-rows/approval.md). The owner's own checks on a clean copy at `632b283`, as reported: `npm ci`, typecheck, 544 tests in 30 files, build and smoke Passed; no file under `src` names OpenStax. Its sample through Europe PMC's REST API: the tensor fasciae latae (NBK499870), the lateral pterygoid (NBK549799) and the calcaneofibular ligament (NBK557378) match their rows. Accepted as shown: the working semispinalis capitis "runs against its role" by 1 per cent at 40 degrees.

Checks on the closeout tree, 2026-12-19, by the builder: `npm run check` and `npm run smoke` with version 0.16.0; the results are in the closeout commit's message.

Follow-ups: TD-019, the twelve older StatPearls rows; the two ankle articles that answered with a server error, if the outer side's turning is ever compared again.

Development outcome: goal 15 as planned in plan-1, accepted at `632b283` by the owner session on 2026-12-19; version 0.16.0 set at the closeout.
Release plan: GitHub Pages, released by the agent on the owner session's word with `docs/ops/release.md`, and its checks after the release.
Release receipts: annotated `live-*` tags.
