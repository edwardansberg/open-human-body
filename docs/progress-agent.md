# No active workstream

State revision: closed-2
Status: Completed
Next action: Owner session: name the next goal, or none; goal 15 may resume.

Last outcome: polishing the interface, goal 16. The left panel made calmer without a new framework: wider, its sections apart, Move opening with one line and folds, the chooser in two columns under headings, sliders as cards with "Show" beside the track, a movement's controls on one line, no text under 12 pixels and every text at AA, phones keeping their view. Accepted result: `7e046e2`, by the owner session on 2026-12-19, on one repair made in the closeout (the step under "How Move works"); version 0.15.0 set at the closeout. [Archive](/docs/workstreams/archive/2026/2026-12-19-feat-ui-polish/workstream.md).

The exceptions that the owner session accepted: no screen reader and no Safari tried; the rest mark may sit a few pixels off in Safari; Chrome reads a slider's value as its number; question 5, the human's browser and zoom, open; the fresh reader's eleven faults outside the goal, now TD-018. W8 not counted: the owner's pane was hidden; it counts it on the public site.

Release plan of that outcome: the public site, version 0.15.0, by the [release runbook](/docs/ops/release.md), on the owner session's word; the archive's "Release plan" names what the receipt says. Release receipts: annotated `live-*` tags.

Released on 2026-12-19 and checked against the public address: `78f5558`, version 0.15.0, receipt `live-2026-12-19.2`, rollback target `live-2026-12-19`; every check of the runbook passed, with goal 16's panel added. Pull request 29 was marked ready and merged by the agent on the owner session's word, two commands pinned to its head `b0f1d24`. The runbook's note of this release is a documents-only change on its own branch.

## For a person at a screen

What no instrument and no session has closed; none of it is authorized work:

- The app on a real phone, with a screen reader, in Safari, and read by a person trained in anatomy: still open from goals 6, 7, 9 and 16.
- The speed on screen of goal 16's build (W8), and why the human's screen breaks a slider title that the builder's pictures do not (question 5).
- Whether running's trunk reads as leaning to a person (TD-016), and whether its small rise shows the times in the air (TD-003).

## For the next goal

- Goal 15 is parked as Blocked on `dev/fix-statpearls-rows` at `834a0a1`, after NCBI's robot check; its record there says "Release as 0.15.0", and by the owner session's word of 2026-12-19 it takes the next number. When it resumes, main is merged into its branch; no history is rewritten.
- The human's message of 2026-12-08 in [context](/docs/context.md#standing-working-agreement) governs: the owner session's approval, acceptance and word to merge and release are the human's, for every release before 1.0. Version 1.0 is the human's word. A download beyond the named ones is the human's.
- OpenStax is no source and is not read. A text not under an open licence is cited for facts, no copy kept. Two readers at most for a review. A number that moves a part is never chosen to make a mark pass.
- The sub-agents' worktree folders under `.claude/worktrees` stay; removing them is the human's.

To build on: `docs/dev/handbook.md`, `tests/contrast.test.ts`, `tests/move-panel.test.ts`, and goal 16's picture tool, `docs/workstreams/archive/2026/2026-12-19-feat-ui-polish/trial/shoot.mjs`, which drives a headless Chrome over its debugging protocol.

Open postponed problems: [debt register](/docs/techdebt.md), TD-001 to TD-008, TD-011, TD-012, TD-016 to TD-018.
