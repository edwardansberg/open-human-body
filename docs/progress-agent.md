# Active workstream: feat-agent-handbook

State revision: plan-1
Status: Awaiting plan approval
Current gate: The owner session's approval of the plan and its seven decisions
Next action: Owner session: approve the [plan](/docs/workstreams/active/feat-agent-handbook/plan.md), answer its seven decisions, or change it. Decision 3, reading against downloading, is the human's, through the owner session. Agent: nothing until then; on approval, slice 1, the docs test first.
Workspace: /docs/workstreams/active/feat-agent-handbook/
Repository / branch: `open-human-body`, `dev/feat-agent-handbook`, begun at `0792fab`, the closeout of goal 7 on `dev/feat-processes`
Implementation base: `0792fab57f880975bba7c84d4dddc5fb91105295`
Snapshot observation: 2026-12-16, agent, local checkout at `6fa4885`, the plan's first draft, with its reviewed form uncommitted.

## Goal and scope

Goal 8 of the [roadmap](/docs/roadmap.md): an AI agent extends the app from the repository's documents alone. Exit evidence: an agent with no other context adds a new movement or animation by following the documents.

Included, as proposed: a handbook page that an agent finds from `AGENTS.md` and the README; the guides made true to the code; a test that keeps the documents true; the help dialog naming the four processes; two rounds of trials by sub-agents given only the repository. Excluded: a new movement, animation or process in the app; a change of a file's form or of the player; a release.

## Decisions and authorization

- The human's message of 2026-12-08 in [context](/docs/context.md#standing-working-agreement) names this goal after goal 7; the owner session's approval, acceptance and word to merge and release are the human's, for every release before 1.0. A download beyond the named ones is the human's. A refused step stops and its text goes to the owner session.
- The owner session, 2026-12-16, in its acceptance of goal 7: plan goal 8 on a branch that stands on goal 7's; a sub-agent given only the repository can stand for the agent with no other context; say what it is given and what not; what it adds is a trial and does not enter the app unless the owner session says so. Its words: goal 7's [approval](/docs/workstreams/archive/2026/2026-12-16-feat-processes/approval.md), "The owner session's acceptance of the goal".
- Still in force: OpenStax is no source and is not read, by the builder or a sub-agent, until the human says otherwise; nothing of the table of the paper of 2001 in a file of the app until the human answers; a text not under an open licence is cited for facts, no copy kept; two readers at most for a review.
- Goals 9 and 7: merge and release held. Goal 9 waits for the human's answer on the data set's other numbers; goal 7 stands on it. One debt item proposed at goal 7's close waits for the owner session's word: [proposed-debt.md](/docs/workstreams/archive/2026/2026-12-16-feat-processes/proposed-debt.md).
- Proposed, not decided: the seven decisions of the plan, "Decisions for you". The builder's own choices, stated there: two kinds in each round, nobody answers a trial agent, one agent at a time.

## Acceptance criteria and plan

H1 to H7, each with its instrument, and the slices: the [plan](/docs/workstreams/active/feat-agent-handbook/plan.md).

- [x] Plan written; the documents read by two sub-agents and checked in part by the builder; the plan attacked by two readers, 22 of 23 findings held and answered: [evidence](/docs/workstreams/active/feat-agent-handbook/evidence.md).
- [ ] Slice 1: the docs test, failing first; the guides made true.
- [ ] Slice 2: the handbook, the way in from `AGENTS.md` and the README, the help dialog.
- [ ] Slice 3: round 1 of the trials; the documents mended.
- [ ] Slice 4: round 2, the exit evidence.
- [ ] Slice 5: the handover.

## Evidence and unresolved risks

- Check: goal 7's closeout, `npm run check` and `npm run smoke`. Basis: the agent, 2026-12-16. Scope: `0792fab`. Result: Passed, 17 files, 436 tests. The host's jobs: ask the host; read once on 2026-12-16 after the upload, Ubuntu, Windows and macOS Passed for `0792fab`, whose code is that of `1a9caca`, where the macOS job had never run.
- Risk: a trial agent cannot read a real text without the network and the owner's word; texts written for the trial leave reading a real text untried.
- Risk: the agent tool gives every sub-agent `AGENTS.md`, the user's memory index (which names the 380 by 719 window), the checkout's Git state and the builder's scratch path; the trial's report names them. A trial copy is an export with no history and no remote, so the plan and earlier rounds cannot be read from Git.
- Risk: one agent per task is no sample.

## Human review and next gate

The owner session reads the plan and answers its decisions. The candidate is the commit that brings this record. The plan names how the owner sees each slice: the handbook and the guides as documents; the trials by their files, handovers and pictures at 380 by 719 and 1280 by 800 in the evidence.
