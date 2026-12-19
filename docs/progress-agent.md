# Active workstream: feat-ui-polish

State revision: build-3
Status: Implementing
Current gate: Slices 1 to 4 of plan-1, each saved with the record first; then W8 for the owner session
Next action: Builder: slice 4, the gates: keyboard, the accessibility tree, contrast, a fresh reader; then the pictures and W8.
Workspace: /docs/workstreams/active/feat-ui-polish/
Repository / branch: edwardansberg/open-human-body, `dev/feat-ui-polish`
Implementation base: `b5a6c3a` (main, the merge of pull request 28)
Snapshot observation: 2026-12-19, builder: branch made from `origin/main` at `b5a6c3a`; nothing uncommitted. Version 0.14.0 released from `4dcbebb`, receipt `live-2026-12-19`. Goal 15 is parked as Blocked on `dev/fix-statpearls-rows` at `834a0a1`, after NCBI's robot check; its record lives there. The human's `.claude/settings.local.json` is ignored by Git and is not edited.

## Goal and scope

Goal 16: polish the interface, with UX research first; not a rework. In scope: the left panel's spacing, grouping and alignment; the movement and process buttons; the sliders' rows; where the explanations sit; the legend; type sizes; contrast. Phones stay at least as good as now. Excluded: a new framework or a full redesign; any new package or font download (a question for the human, if needed); any change to the rule that only the view buttons move the view; goal 15.

## Decisions and authorization

- The human's answer of 2026-12-19 and the owner session's task and change of order of that day, word for word in the [approval](/docs/workstreams/active/feat-ui-polish/approval.md). Standing agreement: [context](/docs/context.md#standing-working-agreement).
- Research reads public pages only; a refusal or a robot check stops that reading, and no other way is tried.
- 2026-12-19: plan-1 approved at `7eb289f` by the owner session, after the human's "Build it"; questions 1 to 4 answered yes, 5 open and not blocking (the 1024 pictures stand in), 6 noted. Word for word in the approval.
- Not authorized: any download, package or font; the version before the close (at most 0.16.0, never 1.0; 0.15.0 allowed).
- When goal 15 resumes, main is merged into its branch; no history is rewritten.
- At this goal's merge: `gh pr ready` and `gh pr merge` as two separate commands, pinned to the head; if either is refused, stop and tell the owner session the words.

## Acceptance criteria and plan

[Plan-1](/docs/workstreams/active/feat-ui-polish/plan.md): ten changes (C1 to C10) in four slices, its acceptance, and six questions. Research first: [research](/docs/workstreams/active/feat-ui-polish/research.md). The trial in `trial/` changes no file of the app; it is laid over the dev server for the pictures only.

## Evidence and unresolved risks

- 2026-12-19, builder: five readers read 92 public pages (NN/g, Material 3, Apple's guidelines, WCAG 2.2 and the ARIA practices, other viewers' help pages). BioDigital's help site refused with HTTP 403; that reader stopped there. No robot check was met.
- 2026-12-19, builder: pictures before and after at 380 by 719, 1024 by 640, 1280 by 800 and 1780 by 1900, 14 states, taken with a headless Chrome on a throwaway profile against the dev server at `87453be`; numbers measured in the page.
- 2026-12-19: one reader tried to refute the first draft; 14 findings, two blocking, each answered in the plan's last section, with the trial and the pictures taken again.
- Slice 1 (C1, C2, C9), builder, 2026-12-19, on the branch with the dev server and a headless Chrome: `npm run check` Passed (535 tests, with `tests/contrast.test.ts`, which reads the colours from `src/styles.css`); `npm run smoke` Passed. Measured: panel 307 at 1280, 300 at 1024, 340 at 1780; view 723, 474, 1150; no text under 12 pixels; phone view 250, no sideways scroll, Show 24. "Walking" now stands 228 below Move's heading (199 before): the hint's lines are taller until slice 2 folds it.
- Slice 2 (C3 to C6, C8), builder, 2026-12-19, same environment: `npm run check` Passed (541 tests, with `tests/move-panel.test.ts`); `npm run smoke` Passed. In the page ([checks](/docs/workstreams/active/feat-ui-polish/trial/checks.py)), at 1280 and 380: the live line keeps `role="status"`, is shown and empty when ready; both chooser groups are named by their headings; each slider keeps its label, ends and value text; each Show its name; an opened fold stays open and keeps the focus when its part is drawn anew (roles, "Takes part"); the focus goes to Play after a choice and back to its button after Leave. Measured: "Walking" 120 below Move's heading; the neck's titles take 1, 2, 1 lines at 1024, 1280 and 1780.
- Slice 3 (C7, C10), builder, 2026-12-19, same environment: `npm run check` Passed (542 tests); `npm run smoke` Passed. A process's "Go to …" is its button alone (question 1); the runbook's line for 0.14.0 says so. Measured: for all six movements at 1024, 1280, 1780 and 380, the name, Play and the speed stand on one line and the buttons on one line; at 380 with the neck: top bar 152, view 250, panel 402 to 693, first slider whole (ends at 674), next title at 686, chooser and Show 32, no sideways scroll.
- Open: the human's screen breaks a slider title that none of the builder's pictures do (zoom, scaling or another font); question 5 of the plan.

## Human review and next gate

W8, the owner session's: after slice 4, the pictures before and after and the gates' results.
