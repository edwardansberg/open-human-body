# Active workstream: feat-arms-core-back

State revision: build-9
Status: Implementing
Current gate: Slice 4, running without the arm swing, then its handover
Next action: Agent: slice 4, running's file: elbow 92; lean 3.1 file degrees (Carson's 4.9 on the sacrum-C7 line, which leans 3.12 at rest and turns 0.570 a file degree); Bach's and Engeler's rows. A lean that costs time goes to the owner first.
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
- The owner session, 2026-12-17, at `aab9a39`: walking seen, 8.5 poses a second drawn; the trunk held upright, its rocking under "Not shown"; Pontzer in the note is fine: [approval](/docs/workstreams/active/feat-arms-core-back/approval.md).
- The owner session, 2026-12-17, at `359d48f`: plan-2 approved for slices 3 and 4, except running's arm swing, which waits for the human on the SimTK download. Its eight answers, among them its own word on Mazaheri 2016 and Engeler 2025 (CC BY-NC) for facts in the app's words, which it tells the human: [approval](/docs/workstreams/active/feat-arms-core-back/approval.md).
- The human, 2026-12-17, in the owner session, asked whether the builder may search the web and read pages to find sources: "yes, of course, it can even save the found relevant data in the notes or conspectus or something like that." The rule is in the [handbook](/docs/dev/handbook.md).
- The owner session, 2026-12-16, at `b99280e`: slices 1 and 2 accepted; the ribs' miss of 10.2 to 12.9 mm a named exception.
- The owner session, 2026-12-16, at `8833179`: plan-1 approved for slices 1 and 2; yes to the change of the rows' form, the speed work (stop and ask if no change in sight brings a pose to 70 ms), the builder's yardsticks, and 0.10.0; Wikipedia's "Running" not as a source of angles or times. Its words and its watcher's sample: [approval](/docs/workstreams/active/feat-arms-core-back/approval.md), [sample](/docs/workstreams/active/feat-arms-core-back/watcher-sample.md).
- Still in force:
  - OpenStax is not read;
  - a text not under an open licence is cited for facts, no copy kept;
  - a new text needs the owner's word before it is read for the app;
  - two readers at most for a review.

## Acceptance criteria and plan

Criteria A1 to A9, the watcher's yardstick W1 to W11, slices 0 to 5 and seven questions: the [plan](/docs/workstreams/active/feat-arms-core-back/plan.md).

- [x] [Ground](/docs/workstreams/active/feat-arms-core-back/ground.md), first measures, plan-1 and its [review](/docs/workstreams/active/feat-arms-core-back/review.md) of 38 findings.
- [x] Slice 0, the sources, 2026-12-17: [sources](/docs/workstreams/active/feat-arms-core-back/sources.md).
- [x] [Plan-2](/docs/workstreams/active/feat-arms-core-back/plan-2.md) approved, 2026-12-17.
- [x] Plan-1 approved for slices 1 and 2, 2026-12-16.
- [x] Slice 1, the deep breath by the paper of 2001: [evidence](/docs/workstreams/active/feat-arms-core-back/evidence.md), "Slice 1". The ribs' miss of 10.2 to 12.9 mm: Failed against the 10 mm yardstick, a named exception; the same at 1280 by 800.
- [x] Slice 2, the groundwork: [evidence](/docs/workstreams/active/feat-arms-core-back/evidence.md), "Slice 2" sections. With legs, arms and a held lean 16 to 17 poses a second drawn; with the trunk and the neck turning, 10. The picture's difference after it: the same as between two draws of one scene with see-through parts, 2026-12-17.
- [x] Slice 3, walking, 2026-12-17: [evidence](/docs/workstreams/active/feat-arms-core-back/evidence.md), "Slice 3". The trunk held upright by the owner's word: 42 ms a pose; drawn rate the owner's to measure. W10 Pending, with running.
- [ ] Slice 4, running without the arm swing; slice 5.

## Evidence and unresolved risks

- Risk, 2026-12-17: no text that could be read gives running's shoulder swing in degrees, its lean, or any running muscle's per cent; plan-2 puts the choices to the owner.
- Check, 2026-12-17, slice 3's working tree, this machine: `npm run check` Passed, 472 tests; `npm run smoke` Passed.
- The deep breath's fifth mark: Failed as before, 39 of 3,392 (TD-008).

## Human review and next gate

Walking's handover after slice 3, for the owner session's look; running's after slice 4.
