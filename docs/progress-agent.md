# Active workstream: feat-ui-polish

State revision: plan-1
Status: Awaiting plan approval
Current gate: The owner session shows plan-1's pictures to the human, then approves it, changes it, or answers its six questions
Next action: Owner session: approve [plan-1](/docs/workstreams/active/feat-ui-polish/plan.md) or ask for changes. Builder: nothing of the app until then.
Workspace: /docs/workstreams/active/feat-ui-polish/
Repository / branch: edwardansberg/open-human-body, `dev/feat-ui-polish`
Implementation base: `b5a6c3a` (main, the merge of pull request 28)
Snapshot observation: 2026-12-19, builder: branch made from `origin/main` at `b5a6c3a`; nothing uncommitted. Version 0.14.0 released from `4dcbebb`, receipt `live-2026-12-19`. Goal 15 is parked as Blocked on `dev/fix-statpearls-rows` at `834a0a1`, after NCBI's robot check; its record lives there. The human's `.claude/settings.local.json` is ignored by Git and is not edited.

## Goal and scope

Goal 16: polish the interface, with UX research first; not a rework. In scope: the left panel's spacing, grouping and alignment; the movement and process buttons; the sliders' rows; where the explanations sit; the legend; type sizes; contrast. Phones stay at least as good as now. Excluded: a new framework or a full redesign; any new package or font download (a question for the human, if needed); any change to the rule that only the view buttons move the view; goal 15.

## Decisions and authorization

- The human's answer of 2026-12-19 and the owner session's task and change of order of that day, word for word in the [approval](/docs/workstreams/active/feat-ui-polish/approval.md). Standing agreement: [context](/docs/context.md#standing-working-agreement).
- Research reads public pages only; a refusal or a robot check stops that reading, and no other way is tried.
- Not yet authorized: changing the app before the owner session approves a plan (a trial in the workspace, for pictures, changes no file of the app); any download; the version before the close (at most 0.16.0, never 1.0).
- When goal 15 resumes, main is merged into its branch; no history is rewritten.
- At this goal's merge: `gh pr ready` and `gh pr merge` as two separate commands, pinned to the head; if either is refused, stop and tell the owner session the words.

## Acceptance criteria and plan

[Plan-1](/docs/workstreams/active/feat-ui-polish/plan.md): ten changes (C1 to C10) in four slices, its acceptance, and six questions. Research first: [research](/docs/workstreams/active/feat-ui-polish/research.md). The trial in `trial/` changes no file of the app; it is laid over the dev server for the pictures only.

## Evidence and unresolved risks

- 2026-12-19, builder: five readers read 92 public pages (NN/g, Material 3, Apple's guidelines, WCAG 2.2 and the ARIA practices, other viewers' help pages). BioDigital's help site refused with HTTP 403; that reader stopped there. No robot check was met.
- 2026-12-19, builder: pictures before and after at 380 by 719, 1024 by 640, 1280 by 800 and 1780 by 1900, 14 states, taken with a headless Chrome on a throwaway profile against the dev server at `87453be`; numbers measured in the page.
- 2026-12-19: one reader tried to refute the first draft; 14 findings, two blocking, each answered in the plan's last section, with the trial and the pictures taken again.
- Open: the human's screen breaks a slider title that none of the builder's pictures do (zoom, scaling or another font); question 5 of the plan.

## Human review and next gate

The owner session shows plan-1's pictures to the human, then approves the plan or asks for changes.
