# Active workstream: feat-arms-core-back

State revision: plan-0
Status: Planning
Current gate: Investigation and plan
Next action: Owner: say whether the builder may search the web and read pages, saving nothing, to find goal 10's sources. Agent: then find the sources, write the plan and hand it over for approval.
Workspace: /docs/workstreams/active/feat-arms-core-back/
Repository / branch: `open-human-body`, `dev/feat-arms-core-back`, begun at `879037a`, goal 8's handover on `dev/feat-agent-handbook`
Implementation base: `879037a`
Snapshot observation: 2026-12-16, agent, checkout at `879037a`, clean. Goal 8's own record stays on its branch, Ready for user validation; its close, merge and release of 0.9.0 wait for the owner's acceptance and are done there.

## Goal and scope

Goal 10 of the [roadmap](/docs/roadmap.md): the arms, the core and the back in running and in walking. The plan is to cover, as the owner session listed them on 2026-12-16:

- the arms' swing and the trunk's turn and lean in both movements;
- the muscles of the arms, the shoulders, the belly and the back marked at work, with their texts;
- the sources for these, with what each costs; the running data set holds the lower body only;
- the deep breath's rib angles from Wilson, Legrand, Gevenois and De Troyer 2001 in place of the builder's;
- a yardstick that a person watching a runner and a walker would use, not only a paper's.

## Decisions and authorization

- Standing agreement and the human's message of 2026-12-08: [context](/docs/context.md#standing-working-agreement). The owner session's approval, acceptance and word to merge and release are the human's, for every release before 1.0. A download beyond the named ones is the human's.
- The human, 2026-12-16, in the owner session, as the owner session quotes it. At 20:30, on the sixteen rib angles of Wilson, Legrand, Gevenois and De Troyer (J Physiol 530(2), 2001) in the app as facts with the paper named, no copy kept, and on the running data's other numbers in the repository: "yes, on both." At 20:30: "also, i noticed that running only shows how leg muscles work. but in real life it is hands, core and back muscles are activated as well. i consider it as a gap in our current implementation that has to be filled." At 20:40, on walking: "Yes, walking too".
- The owner session, 2026-12-16: plan this goal by the plan playbook and hand the plan over for approval; any download goes through it to the human. "The gap was found by the human's eye after a paper's yardstick had passed."
- Still in force: OpenStax is not read; a text not under an open licence is cited for facts, no copy kept; a new text needs the owner's word before it is read for the app; "ask before you fetch anything" ([handbook](/docs/dev/handbook.md)). The owner session, goal 8's decision 3: if a later goal needs the line between reading and downloading drawn, put it to the owner session, which asks the human.

## Acceptance criteria and plan

- [x] The repository read for this goal: what a file can say, what the model has, what the texts give, what the code and tests pin, the ribs: [ground](/docs/workstreams/active/feat-arms-core-back/ground.md).
- [ ] The sources found and named, with licence, size and cost. Blocked on the owner session's word on fetching, asked 2026-12-16.
- [ ] The plan written, attacked by a reader, published, handed over: Awaiting plan approval.

## Evidence and unresolved risks

- Observation: no text read so far gives an arm's or the trunk's angle with its moment in the stride, or when an arm, shoulder, belly or back muscle works in running. Without new sources the goal can mark little and move nothing: [ground](/docs/workstreams/active/feat-arms-core-back/ground.md).
- Risk: the trunk turned at every pose was never timed; 43 ms a turn at `45e249e`.

## Human review and next gate

The owner session's word on fetching; then its approval of the plan.
