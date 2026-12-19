# Active workstream: feat-ui-polish

State revision: close-1
Status: Completed
Current gate: Closed: accepted at `7e046e2` on one repair, archived 2026-12-19
Next action: None in this workstream. Merge and release: by the release plan below, on the owner session's word of 2026-12-19.
Workspace: /docs/workstreams/archive/2026/2026-12-19-feat-ui-polish/
Repository / branch: edwardansberg/open-human-body, `dev/feat-ui-polish`
Implementation base: `b5a6c3a` (main, the merge of pull request 28)
Snapshot observation: 2026-12-19, builder: branch made from `origin/main` at `b5a6c3a`. Version 0.14.0 was released from `4dcbebb`, receipt `live-2026-12-19`. Goal 15 is parked as Blocked on `dev/fix-statpearls-rows` at `834a0a1`, after NCBI's robot check; its record lives there. The human's `.claude/settings.local.json` is ignored by Git and is not edited.

## Goal and scope

Goal 16: polish the interface, with UX research first; not a rework. In scope: the left panel's spacing, grouping and alignment; the movement and process buttons; the sliders' rows; where the explanations sit; the legend; type sizes; contrast. Phones stay at least as good as before. Excluded: a new framework or a full redesign; any new package or font download; any change to the rule that only the view buttons move the view; goal 15.

## Decisions and authorization

- The human's answer of 2026-12-19 and the owner session's task and change of order of that day, word for word in the [approval](/docs/workstreams/archive/2026/2026-12-19-feat-ui-polish/approval.md). Standing agreement: [context](/docs/context.md#standing-working-agreement).
- Research read public pages only; a refusal or a robot check stopped that reading, and no other way was tried.
- 2026-12-19: plan-1 approved at `7eb289f` by the owner session, after the human's "Build it"; questions 1 to 4 answered yes, 5 open and not blocking (the 1024 pictures stand in), 6 noted. Word for word in the approval.
- 2026-12-19: the owner session accepted the goal at `7e046e2` on one repair, the step of space between "How Move works" and "Movements", with its word to close, merge and release as 0.15.0; goal 15 takes the next number. Exceptions accepted: no screen reader and no Safari; the rest mark in Safari; Chrome reading a slider's value as a number; question 5 open; the fresh reader's eleven findings outside the goal as notes; W8 not counted, as its pane was hidden, to be counted on the public site. Word for word in the approval.
- Not authorized: any download, package or font; 1.0.
- At this goal's merge: `gh pr ready` and `gh pr merge` as two separate commands, pinned to the head; if either is refused, stop and tell the owner session the words.

## Acceptance criteria and plan

[Plan-1](/docs/workstreams/archive/2026/2026-12-19-feat-ui-polish/plan.md): ten changes (C1 to C10) in four slices, its acceptance, and six questions. Research first: [research](/docs/workstreams/archive/2026/2026-12-19-feat-ui-polish/research.md). The trial in `trial/` changes no file of the app; it was laid over the dev server for the pictures only, and its scripts took the checks in the page.

- [x] Slice 1: the panel's width, the sections' step, type sizes and contrast (C1, C2, C9).
- [x] Slice 2: one line and a fold for Move, the chooser in groups, sliders as cards, folds that stay open (C3 to C6, C8).
- [x] Slice 3: a movement's line, "About" folded, one "Go to" button, a phone's larger targets (C7, C10).
- [x] Slice 4: the keyboard alone, Chrome's accessibility tree, the pictures as built, the fresh reader, one code reviewer.

## Evidence and unresolved risks

- 2026-12-19, builder: five readers read 92 public pages (NN/g, Material 3, Apple's guidelines, WCAG 2.2 and the ARIA practices, other viewers' help pages). BioDigital's help site refused with HTTP 403; that reader stopped there. No robot check was met.
- 2026-12-19, builder: pictures before and after at 380 by 719, 1024 by 640, 1280 by 800 and 1780 by 1900, 14 states, taken with a headless Chrome on a throwaway profile against the dev server at `87453be`; one reader tried to refute the first draft, 14 findings answered in the plan.
- 2026-12-19, builder: slices 1 to 4, all gates Passed: `npm run check` (543 tests) and `npm run smoke`; the keyboard alone and Chrome's accessibility tree at 1280 and 380; contrast by test and every visible text at 12 pixels or more in the page; the runbook's interface lines at 380. Details in the [evidence](/docs/workstreams/archive/2026/2026-12-19-feat-ui-polish/evidence.md). Three older faults mended on the way (focus after "Rest position"; a slider's ends unheard; Move opening scrolled down on a phone). No screen reader was run.
- 2026-12-19: a fresh reader, a model, found nothing that blocks in the changed panels; its eleven faults outside the goal are TD-018. One code reviewer, a model: twelve findings, ten mended, two left with reasons.
- 2026-12-19, the repair at the acceptance: the step from "How Move works" to "Movements" is 12 pixels at 1280, 1024 and 1780, as between the other headings, measured in the page; "Walking" stands 132 below Move's heading. Details in the evidence.
- Open: the human's screen breaks a slider title that none of the builder's pictures do (zoom, scaling or another font); question 5 of the plan.

## Human review and next gate

Accepted by the owner session on 2026-12-19 at `7e046e2`, on one repair, made in the closeout. The owner's own checks on a clean copy at `7e046e2`, as reported: `npm ci`, typecheck, 543 tests in 30 files, build and smoke Passed; in the page at 1280 and 380 it matched the plan's after-pictures. W8 not counted: the owner's pane was hidden; it is to be counted on the public site.

Checks on the closeout tree, 2026-12-19, by the builder: `npm run check` and `npm run smoke` with version 0.15.0; every link of the bundle and the records resolves. The results are in the closeout commit's message.

Follow-ups: TD-018, the fresh reader's faults outside the goal; question 5, the human's browser and zoom; a screen reader and Safari; W8 on the public site.

Development outcome: goal 16 as planned in plan-1, accepted at `7e046e2` by the owner session on 2026-12-19, with the repair of the step under "How Move works" made in the closeout; version 0.15.0 set at the closeout.
Release plan: GitHub Pages, released by the agent on the owner session's word with `docs/ops/release.md`, and its checks after the release.
Release receipts: annotated `live-*` tags.
