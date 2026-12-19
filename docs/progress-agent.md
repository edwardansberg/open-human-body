# Active workstream: feat-ui-polish

State revision: plan-0
Status: Planning
Current gate: UX research, then plan-1 with pictures before and after
Next action: Builder: look at the app at three sizes, read the named guidance and other viewers' public pages, try the changes as a trial, write plan-1 with its pictures for the owner session.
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

Plan-1 is being written in the workspace.

## Evidence and unresolved risks

None yet.

## Human review and next gate

The owner session shows plan-1's pictures to the human, then approves the plan or asks for changes.
