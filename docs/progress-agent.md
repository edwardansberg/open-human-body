# Active workstream: feat-arms-core-back

State revision: build-4
Status: Implementing
Current gate: Slices 1 and 2 built; slice 0 waits for the human's answer on fetching; slices 3 to 5 for plan-2
Next action: Agent: none until an answer. Owner session: the ribs' miss at the breastbone, 10.2 to 12.9 mm, over plan-1's 10 (keep, or a new way of turn in the file); the human's answer on fetching, quoted, when it comes.
Workspace: /docs/workstreams/active/feat-arms-core-back/
Repository / branch: `open-human-body`, `dev/feat-arms-core-back`, begun at `879037a`; main brought in after the release of 0.9.0
Implementation base: `879037a`
Snapshot observation: 2026-12-16, agent, at `8833179`, clean.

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
- The owner session, 2026-12-16, at `8833179`: plan-1 approved for slices 1 and 2; yes to the change of the rows' form, the speed work (stop and ask if no change in sight brings a pose to 70 ms), the builder's yardsticks, and 0.10.0; Wikipedia's "Running" not as a source of angles or times. Its words and its watcher's sample: [approval](/docs/workstreams/active/feat-arms-core-back/approval.md), [sample](/docs/workstreams/active/feat-arms-core-back/watcher-sample.md).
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
- [x] Plan-1 approved for slices 1 and 2, 2026-12-16.
- [x] Slice 1, the deep breath by the paper of 2001: built and measured, [evidence](/docs/workstreams/active/feat-arms-core-back/evidence.md), "Slice 1". The front ends of ribs one to seven miss the breastbone's way by 10.2 to 12.9 mm: to the owner, as plan-1 says.
- [x] Slice 2, the groundwork.
  - [x] The speed work: [evidence](/docs/workstreams/active/feat-arms-core-back/evidence.md), "Slice 2: the speed work". With legs, arms and a held lean a pose takes 30 to 38 ms to work out, and 16 to 17 are drawn a second; with the trunk and the neck turning, 68 ms and 10.
  - [x] The rows of the arms and the trunk, running's tool, the test of W3 to W5, the measure of W2, the guides: [evidence](/docs/workstreams/active/feat-arms-core-back/evidence.md), "Slice 2" sections.
- [ ] Slices 3 to 5: wait for plan-2.

## Evidence and unresolved risks

- Observation, 2026-12-16, at the code of `879037a`: a pose of walking took 58.3 ms to work out, 79.0 ms with swinging arms, and 164.6 ms with a trunk that turns. A held lean cost nothing measurable.
- Risk: no text read so far gives the arms' angles by per cent of the stride, or the times of the arm, belly and back muscles.
- Check, 2026-12-16, slice 2 before its last commit, this machine: `npm run check` Passed, 469 tests, again after the readers' fix; `npm run smoke` Passed. The time to the first pose before the speed work: not measured.
- Check, 2026-12-16, slice 1 before its commit, this machine: `npm run check` Passed, 459 tests; `npm run smoke` Passed; goal 7's deep breath measures at 380 by 719 in the dev server: as in the evidence, the fifth mark Failed as before (39 of 3,392). Not run at 1280 by 800.

## Human review and next gate

Walking's handover after slice 3, for the owner session's look. Before it, the human's answer on fetching and plan-2's approval.
