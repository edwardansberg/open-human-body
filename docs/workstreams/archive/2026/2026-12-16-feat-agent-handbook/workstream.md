# Active workstream: feat-agent-handbook

State revision: closed-1
Status: Completed
Current gate: Closed: accepted by the owner session at `879037a`
Next action: None in this workstream. Goal 10's plan is to be written on `dev/feat-arms-core-back`.
Workspace: /docs/workstreams/archive/2026/2026-12-16-feat-agent-handbook/
Repository / branch: `open-human-body`, `dev/feat-agent-handbook`, begun at `0792fab`, the closeout of goal 7 on `dev/feat-processes`
Implementation base: `0792fab57f880975bba7c84d4dddc5fb91105295`
Snapshot observation: 2026-12-16, agent, checkout at `879037a`, clean, at the close.

## Goal and scope

Goal 8 of the [roadmap](/docs/roadmap.md): an AI agent extends the app from the repository's documents alone. Exit evidence: an agent with no other context adds a new movement or animation by following the documents.

Included, as proposed: a handbook page that an agent finds from `AGENTS.md` and the README; the guides made true to the code; a test that keeps the documents true; the help dialog naming the four processes; two rounds of trials by sub-agents given only the repository. Excluded: a new movement, animation or process in the app; a change of a file's form or of the player; a release.

## Decisions and authorization

- The human's message of 2026-12-08 in [context](/docs/context.md#standing-working-agreement) names this goal after goal 7; the owner session's approval, acceptance and word to merge and release are the human's, for every release before 1.0. A download beyond the named ones is the human's. A refused step stops and its text goes to the owner session.
- The owner session, 2026-12-16, in its acceptance of goal 7: plan goal 8 on a branch that stands on goal 7's; a sub-agent given only the repository can stand for the agent with no other context; say what it is given and what not; what it adds is a trial and does not enter the app unless the owner session says so. Its words: goal 7's [approval](/docs/workstreams/archive/2026/2026-12-16-feat-processes/approval.md), "The owner session's acceptance of the goal".
- Still in force: OpenStax is no source and is not read, by the builder or a sub-agent, until the human says otherwise; a text not under an open licence is cited for facts, no copy kept; two readers at most for a review.
- The human, 2026-12-16, in the owner session, as the owner session quotes it. At 20:30, on the running data's other numbers in the repository and on the sixteen rib angles of Wilson, Legrand, Gevenois and De Troyer (J Physiol 530(2), 2001) in the app as facts with the paper named, no copy kept: "yes, on both." At 20:30: "also, i noticed that running only shows how leg muscles work. but in real life it is hands, core and back muscles are activated as well. i consider it as a gap in our current implementation that has to be filled." At 20:40, on walking: "Yes, walking too".
- The owner session, 2026-12-16: release 0.7.0 and 0.8.0 (done that day); goal 8 by way 1, a third round, no fourth without its word.
- The owner session, 2026-12-16 after 21:40, having checked both releases on the public site: goal 8 at `7ef80b5` by way 1; merge pull request 17 with a merge commit, no release; the README's opening names the four processes, and a docs check holds it to the lists both ways, failed once on purpose; H4 read again; round 3 stands Failed for chewing with its mend named, walking backwards the exit evidence; slice 5 at 0.9.0 handed over before the close; on acceptance close, merge and release 0.9.0, never 1.0; then goal 10's plan for approval.
- The owner session approved the plan at `4eb3625` on 2026-12-16, through all its slices, with all seven decisions as recommended but decision 3, which is not put to the human: the handbook says "ask before you fetch anything". TD-008 into the register; transcripts read for network and outside paths; version 0.9.0 at the close; stop with numbers if round 2 cannot succeed. Its words: [approval](/docs/workstreams/archive/2026/2026-12-16-feat-agent-handbook/approval.md).
- The owner session accepted the goal at `879037a` on 2026-12-16, having run `npm run check` (455 tests) and `npm run smoke` on a clean copy and read the difference from main, with the exceptions of the handover: H4 failed as read and then mended, the 8 mends read by no reader; H5 failed as worded for rounds 2 and 3, and walking backwards' clean pass is the exit evidence. Close, merge pull request 16 with a merge commit and release 0.9.0, never 1.0. Its words: [approval](/docs/workstreams/archive/2026/2026-12-16-feat-agent-handbook/approval.md), "The owner session's acceptance of the goal".

## Acceptance criteria and plan

H1 to H7, each with its instrument, and the slices: the [plan](/docs/workstreams/archive/2026/2026-12-16-feat-agent-handbook/plan.md).

- [x] Plan approved at `4eb3625`. Plan written; the documents read by two sub-agents and checked in part by the builder; the plan attacked by two readers, 22 of 23 findings held and answered: [evidence](/docs/workstreams/archive/2026/2026-12-16-feat-agent-handbook/evidence.md).
- [x] Slices 1 and 2, built together: TD-008 in the register; `tests/docs.test.ts`, failing first, nineteen mutations each failing; the guides made true; the handbook; the way in; the help dialog seen at 380 by 719 and 1280 by 800; two readers, 30 findings answered: [evidence](/docs/workstreams/archive/2026/2026-12-16-feat-agent-handbook/evidence.md).
- [x] Slice 3: round 1, heel flicks and blinking, from `66b82b0`: both files pass `npm run check` and `npm run smoke` in their copies, run by the builder; three silences of the handbook mended.
- [x] Slice 4: round 2 Failed; mends; round 3: walking backwards Passed, chewing Failed on one rule, since mended.
- [x] Slice 5: the README's opening mended and held by the docs test; H4 read again, 8 small findings mended; version 0.9.0; the handover: [evidence](/docs/workstreams/archive/2026/2026-12-16-feat-agent-handbook/evidence.md).

## Evidence and unresolved risks

- Check: the trials of round 3 in their copies, `npm run check` and `npm run smoke`. Basis: the agent, 2026-12-16. Result: Passed, 461 and 460 tests.
- Check: the mends, `npm run check` and `npm run smoke`. Basis: the agent, 2026-12-16. Scope: `a6f4cf4`. Result: Passed, 18 files, 454 tests.
- Check: the handover, `npm run check` and `npm run smoke`. Basis: the agent, and the owner session on a clean copy, 2026-12-16. Scope: `879037a`. Result: Passed, 455 tests.
- Check: the host's jobs on `879037a`, read 2026-12-16 at the close. Result: Ubuntu and Windows Passed; macOS Skipped: the host cancelled it after 15 minutes queued for want of a runner, and no step ran. The owner session accepted on its own clean copy and these two.
- Check: the host's jobs on the close commit `bff4546`, 2026-12-16. Result: Ubuntu and Windows Failed: the docs test found the handbook naming `docs/workstreams/active/`, a folder that holds no file once the workspace is archived, so a fresh checkout lacks it while the builder's had it empty. Mended in the next commit: the handbook names the plan playbook instead. With the folder taken away, the old line failed the docs test and the new one passed.
- Risk: the agent tool gives every sub-agent `AGENTS.md`, the memory index and the scratch path.
- Risk: one agent per task is no sample; no trial read a real text.

## Human review and next gate

Accepted by the owner session at `879037a`, 2026-12-16. Its follow-ups: goal 10, the arms, the core and the back, to be planned on `dev/feat-arms-core-back`, with main brought into that branch after the release.

Development outcome: a handbook for agents, `docs/dev/handbook.md`, that an agent finds from `AGENTS.md` and the README; the guides made true to the code and linked to the handbook instead of restating its rules; `tests/docs.test.ts`, which holds the documents to the code and the README's opening to the lists; the help dialog naming the four processes beside walking and running. A sub-agent given the repository and no other context of its task added a new movement, walking backwards, with no stumble against the documents; its tool also gave it the builder's memory index and a scratch path. Result `879037a`, accepted by the owner session, 2026-12-16, with the exceptions that the evidence names.
Release plan: the public site on GitHub Pages, version 0.9.0. The agent releases on the owner session's word of 2026-12-16, given with the acceptance, with the [release runbook](/docs/ops/release.md) and its checks, the check for 0.9.0 among them. The released app changes only in the help dialog. The receipt names what is known to be poor or unproven: H4's 8 mends read by no reader; H5 failed as worded for rounds 2 and 3; one agent per trial, no sample, and no trial read a real text. After the receipt the owner session checks the public site itself.
Release receipts: annotated `live-*` tags.
