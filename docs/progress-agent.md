# Active workstream: feat-agent-handbook

State revision: stop-1
Status: Implementing, stopped at a missing decision
Current gate: The owner's decision after round 2 failed
Next action: Owner: decide what follows round 2, which failed on two stumbles classed "the documents were false or silent" (the build's chunk warning; how a see-through part looks while marked), with H4 failed too: mend the documents and run a third round, or another way. The builder does nothing more of the goal until then.
Workspace: /docs/workstreams/active/feat-agent-handbook/
Repository / branch: `open-human-body`, `dev/feat-agent-handbook`, begun at `0792fab`, the closeout of goal 7 on `dev/feat-processes`
Implementation base: `0792fab57f880975bba7c84d4dddc5fb91105295`
Snapshot observation: 2026-12-16, agent, local checkout at `1b925a3` with the stop's papers uncommitted.

## Goal and scope

Goal 8 of the [roadmap](/docs/roadmap.md): an AI agent extends the app from the repository's documents alone. Exit evidence: an agent with no other context adds a new movement or animation by following the documents.

Included, as proposed: a handbook page that an agent finds from `AGENTS.md` and the README; the guides made true to the code; a test that keeps the documents true; the help dialog naming the four processes; two rounds of trials by sub-agents given only the repository. Excluded: a new movement, animation or process in the app; a change of a file's form or of the player; a release.

## Decisions and authorization

- The human's message of 2026-12-08 in [context](/docs/context.md#standing-working-agreement) names this goal after goal 7; the owner session's approval, acceptance and word to merge and release are the human's, for every release before 1.0. A download beyond the named ones is the human's. A refused step stops and its text goes to the owner session.
- The owner session, 2026-12-16, in its acceptance of goal 7: plan goal 8 on a branch that stands on goal 7's; a sub-agent given only the repository can stand for the agent with no other context; say what it is given and what not; what it adds is a trial and does not enter the app unless the owner session says so. Its words: goal 7's [approval](/docs/workstreams/archive/2026/2026-12-16-feat-processes/approval.md), "The owner session's acceptance of the goal".
- Still in force: OpenStax is no source and is not read, by the builder or a sub-agent, until the human says otherwise; nothing of the table of the paper of 2001 in a file of the app until the human answers; a text not under an open licence is cited for facts, no copy kept; two readers at most for a review.
- Goals 9 and 7: merge and release held. Goal 9 waits for the human's answer on the data set's other numbers; goal 7 stands on it. 
- The owner session approved the plan at `4eb3625` on 2026-12-16, through all its slices, with all seven decisions as recommended but decision 3, which is not put to the human: the handbook says "ask before you fetch anything". TD-008 into the register; transcripts read for network and outside paths; version 0.9.0 at the close; stop with numbers if round 2 cannot succeed. Its words: [approval](/docs/workstreams/active/feat-agent-handbook/approval.md).

## Acceptance criteria and plan

H1 to H7, each with its instrument, and the slices: the [plan](/docs/workstreams/active/feat-agent-handbook/plan.md).

- [x] Plan approved at `4eb3625`. Plan written; the documents read by two sub-agents and checked in part by the builder; the plan attacked by two readers, 22 of 23 findings held and answered: [evidence](/docs/workstreams/active/feat-agent-handbook/evidence.md).
- [x] Slices 1 and 2, built together: TD-008 in the register; `tests/docs.test.ts`, failing first, nineteen mutations each failing; the guides made true; the handbook; the way in; the help dialog seen at 380 by 719 and 1280 by 800; two readers, 30 findings answered: [evidence](/docs/workstreams/active/feat-agent-handbook/evidence.md).
- [x] Slice 3: round 1, heel flicks and blinking, from `66b82b0`: both files pass `npm run check` and `npm run smoke` in their copies, run by the builder; three silences of the handbook mended.
- [ ] Slice 4: round 2 Failed: swallow, 2 of 15 stumbles false or silent; lunges, none; both with reads outside the list. H4 Failed, 28 of 48 rules stated again: [evidence](/docs/workstreams/active/feat-agent-handbook/evidence.md).
- [ ] Slice 5: not begun; the owner's approval says to stop with numbers if round 2 fails.

## Evidence and unresolved risks

- Check: the branch at the stop, `npm run check` and `npm run smoke`. Basis: the agent, 2026-12-16. Scope: `1b925a3`. Result: Passed, 18 files, 454 tests; the host's three jobs read once, Passed.
- Check: slices 1 and 2, `npm run check` and `npm run smoke`. Basis: the agent, 2026-12-16. Scope: the slices' tree on `feaece1`. Result: Passed, 18 files, 454 tests. The three cheap tests before round 1: Passed.
- Risk: a trial agent cannot read a real text without the network and the owner's word; texts written for the trial leave reading a real text untried.
- Risk: the agent tool gives every sub-agent `AGENTS.md`, the user's memory index (which names the 380 by 719 window), the checkout's Git state and the builder's scratch path; the trial's report names them. A trial copy is an export with no history and no remote, so the plan and earlier rounds cannot be read from Git.
- Risk: one agent per task is no sample.

## Human review and next gate

The owner session: what follows the failed round 2. The builder's recommendation, in the briefing: mend the two silences and the guides' repeats of the handbook, then a third round with two new agents, on the owner's word.
