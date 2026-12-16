# Active workstream: feat-arms-core-back

State revision: plan-1
Status: Awaiting plan approval
Current gate: The owner session's approval of plan-1; the human's answer on fetching
Next action: Owner session: the human's answer on searching the web and reading pages, quoted; approve plan-1 or change it, with its seven questions. Agent: on approval, slices 1 and 2; slice 0 only after the human's answer.
Workspace: /docs/workstreams/active/feat-arms-core-back/
Repository / branch: `open-human-body`, `dev/feat-arms-core-back`, begun at `879037a`; main brought in after the release of 0.9.0
Implementation base: `879037a`
Snapshot observation: 2026-12-16, agent, checkout after main was merged in, clean but for this plan.

## Goal and scope

Goal 10 of the [roadmap](/docs/roadmap.md): the arms, the core and the back in running and in walking. As the owner session listed it on 2026-12-16:
- the arms' swing and the trunk's turn and lean in both movements;
- the muscles of the arms, shoulders, belly and back marked at work, with their texts;
- the sources, with what each costs;
- the deep breath's rib angles from Wilson, Legrand, Gevenois and De Troyer 2001;
- a yardstick that a person watching a runner and a walker would use.

Plan-1 says that the goal may fill the gap only in part, as the texts allow.

## Decisions and authorization

- Standing agreement and the human's message of 2026-12-08: [context](/docs/context.md#standing-working-agreement). The owner session's approval, acceptance and word to merge and release are the human's, for every release before 1.0. A download beyond the named ones is the human's.
- The human, 2026-12-16, in the owner session, as the owner session quotes it:
  - at 20:30, on the sixteen rib angles of Wilson, Legrand, Gevenois and De Troyer (J Physiol 530(2), 2001) in the app as facts with the paper named, no copy kept, and on the running data's other numbers in the repository: "yes, on both.";
  - at 20:30: "also, i noticed that running only shows how leg muscles work. but in real life it is hands, core and back muscles are activated as well. i consider it as a gap in our current implementation that has to be filled.";
  - at 20:40, on walking: "Yes, walking too".
- The owner session, 2026-12-16: plan this goal by the plan playbook for its approval; any download goes through it to the human.
- The owner session, 2026-12-16, with its acceptance of goal 8: "Do not search the web for goal 10 until the human answers; I have put that question to them. ... Until their answer reaches you through me, quoted, fetch nothing". Meanwhile, plan what needs no new text. "If the angles must be read again from the paper, that waits with the rest."
- Decided by the builder, in plan-1: the sixteen angles stand on goal 7's reading of the paper on 2026-12-15 and need no new reading.
- Still in force:
  - OpenStax is not read;
  - a text not under an open licence is cited for facts, no copy kept;
  - a new text needs the owner's word before it is read for the app;
  - two readers at most for a review.

## Acceptance criteria and plan

Criteria A1 to A9, the watcher's yardstick W1 to W11, slices 0 to 5 and seven questions: the [plan](/docs/workstreams/active/feat-arms-core-back/plan.md).

- [x] The repository read for this goal: [ground](/docs/workstreams/active/feat-arms-core-back/ground.md).
- [x] Cheap measures of speed and of the hand's place: [evidence](/docs/workstreams/active/feat-arms-core-back/evidence.md).
- [x] Plan-1 written and read by two readers; their 38 findings answered: [review](/docs/workstreams/active/feat-arms-core-back/review.md).
- [ ] Slice 0, the sources: waits for the human's answer on fetching.
- [ ] Slices 1 to 5, on approval.

## Evidence and unresolved risks

- Observation, 2026-12-16, at the code of `879037a`: a pose of walking took 58.3 ms to work out, 79.0 ms with swinging arms, and 164.6 ms with a trunk that turns. A held lean cost nothing measurable.
- Risk: no text read so far gives the arms' angles by per cent of the stride, or the times of the arm, belly and back muscles.
- Risk: the arms alone bring the play near or below 12 poses a second.

## Human review and next gate

The owner session's approval of plan-1, and the human's answer on fetching. Plan-1's candidate is the commit that carries it on `dev/feat-arms-core-back`.
