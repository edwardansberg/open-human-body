# No active workstream

State revision: closed-2
Status: Completed
Next action: Owner session: name the next goal, or none.

Last outcome: StatPearls for the 24 rows that named OpenStax, goal 15 (TD-006). Each row compared again with an article of StatPearls, read one at a time through Europe PMC's REST API: 20 rows keep their "1918 and today differ" mark and name their article, its NBK number, its date and "via Europe PMC"; the two semispinalis capitis rows lose their mark; two rows go; the outer-ankle row keeps only the calcaneofibular ligament. 32 rows differ, 9 are not named by Gray; no row names OpenStax. Accepted result: `632b283`, by the owner session on 2026-12-19, after its own checks and a sample of three rows against their articles; version 0.16.0 set at the closeout. [Archive](/docs/workstreams/archive/2026/2026-12-19-fix-statpearls-rows/workstream.md).

The exceptions that the owner session accepted: two ankle articles not read, as Europe PMC answered with a server error; the hip's sideways row follows the joint's article where the sartorius's says otherwise; the working semispinalis capitis drawn 1 per cent longer at 40 degrees, which the panel says runs against its role.

Release plan of that outcome: the public site, version 0.16.0, by the [release runbook](/docs/ops/release.md), on the owner session's word; the archive's "Release plan" names what the receipt says. Release receipts: annotated `live-*` tags.

Released on 2026-12-19 and checked against the public address: `f98ca94`, version 0.16.0, receipt `live-2026-12-19.3`, rollback target `live-2026-12-19.2`; every check of the runbook passed, with four of goal 15's rows added. Pull request 31 was marked ready and merged by the agent on the owner session's word, two commands pinned to its head `4736378`. The runbook's note of this release is a documents-only change on its own branch, to be merged on the owner session's word given in advance once its checks pass.

## For a person at a screen

What no instrument and no session has closed; none of it is authorized work:

- The app on a real phone, with a screen reader, in Safari, and read by a person trained in anatomy: still open from goals 6, 7, 9 and 16.
- The speed on screen of goal 16's build (W8), and why the human's screen breaks a slider title that the builder's pictures do not (question 5).
- Whether running's trunk reads as leaning to a person (TD-016), and whether its small rise shows the times in the air (TD-003).

## For the next goal

- The human's message of 2026-12-08 in [context](/docs/context.md#standing-working-agreement) governs: the owner session's approval, acceptance and word to merge and release are the human's, for every release before 1.0. Version 1.0 is the human's word. A download beyond the named ones is the human's.
- OpenStax is no source and is not read. StatPearls is read through Europe PMC's REST API, one article at a time; a robot check or a refusal stops the reading, and no other way is tried. A text not under an open licence is cited for facts, no copy kept. Two readers at most for a review. A number that moves a part is never chosen to make a mark pass.
- The sub-agents' worktree folders under `.claude/worktrees` stay; removing them is the human's.

To build on: `docs/dev/handbook.md`, `docs/dev/add-a-movement.md` (the form of `today.source`), `tests/movement.test.ts`, and goal 16's picture tool, `docs/workstreams/archive/2026/2026-12-19-feat-ui-polish/trial/shoot.mjs`, which drives a headless Chrome over its debugging protocol.

Open postponed problems: [debt register](/docs/techdebt.md), TD-001 to TD-005, TD-007, TD-008, TD-011, TD-012, TD-016 to TD-019.
