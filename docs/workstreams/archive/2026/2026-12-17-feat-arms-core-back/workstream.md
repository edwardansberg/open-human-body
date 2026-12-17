# Active workstream: feat-arms-core-back

State revision: closed-1
Status: Completed
Current gate: Closed: accepted by the owner session at `64ac685`
Next action: None in this workstream. The next goal is the owner session's to name.
Workspace: /docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/
Repository / branch: `open-human-body`, `dev/feat-arms-core-back`, begun at `879037a`
Implementation base: `879037a`
Snapshot observation: 2026-12-17, agent, checkout at `09bb96b`, clean, at the close.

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
- The owner session, 2026-12-17, at `aab9a39`: walking seen, 8.5 poses a second drawn; the trunk held upright, its rocking under "Not shown"; Pontzer in the note is fine: [approval](/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/approval.md).
- The owner session, 2026-12-17, at `359d48f`: plan-2 approved for slices 3 and 4, except running's arm swing, which waits for the human on the SimTK download. Its eight answers, among them its own word on Mazaheri 2016 and Engeler 2025 (CC BY-NC) for facts in the app's words, which it tells the human: [approval](/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/approval.md).
- The human, 2026-12-17, in the owner session, asked whether the builder may search the web and read pages to find sources: "yes, of course, it can even save the found relevant data in the notes or conspectus or something like that." The rule is in the [handbook](/docs/dev/handbook.md).
- The owner session, 2026-12-16, at `b99280e`: slices 1 and 2 accepted; the ribs' miss of 10.2 to 12.9 mm a named exception.
- The owner session, 2026-12-16, at `8833179`: plan-1 approved for slices 1 and 2; yes to the change of the rows' form, the speed work (stop and ask if no change in sight brings a pose to 70 ms), the builder's yardsticks, and 0.10.0; Wikipedia's "Running" not as a source of angles or times. Its words and its watcher's sample: [approval](/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/approval.md), [sample](/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/watcher-sample.md).
- The owner session, 2026-12-17, at `64ac685`: goal 10 accepted for 0.10.0 with named exceptions; the 39 points accepted as part of TD-008; a debt item for the pelvis; the word to close, to merge pull request 18 with a merge commit only when all three host checks have passed at the merged head, and to release 0.10.0, not 1.0: [approval](/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/approval.md).
- The owner session, 2026-12-17, at `f1bfa47`: choice A, the head left as measured and W5 named as not met by 1.1 in running; running's shoulder swing stays at rest; slice 5 as plan-1 says: [approval](/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/approval.md).
- Still in force:
  - OpenStax is not read;
  - a text not under an open licence is cited for facts, no copy kept;
  - a new text needs the owner's word before it is read for the app;
  - two readers at most for a review.

## Acceptance criteria and plan

Criteria A1 to A9, the watcher's yardstick W1 to W11, slices 0 to 5 and seven questions: the [plan](/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/plan.md).

- [x] [Ground](/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/ground.md), first measures, plan-1 and its [review](/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/review.md) of 38 findings.
- [x] Slice 0, the sources, 2026-12-17: [sources](/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/sources.md).
- [x] [Plan-2](/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/plan-2.md) approved, 2026-12-17.
- [x] Plan-1 approved for slices 1 and 2, 2026-12-16.
- [x] Slice 1, the deep breath by the paper of 2001: [evidence](/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/evidence.md), "Slice 1". The ribs' miss of 10.2 to 12.9 mm: Failed against the 10 mm yardstick, a named exception; the same at 1280 by 800.
- [x] Slice 2, the groundwork: [evidence](/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/evidence.md), "Slice 2" sections, 2026-12-17.
- [x] Slice 3, walking, 2026-12-17: [evidence](/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/evidence.md), "Slice 3". The trunk held upright by the owner's word: 42 ms a pose; the owner measured 15.4 poses a second.
- [x] Slice 4, running, 2026-12-17: [evidence](/docs/workstreams/archive/2026/2026-12-17-feat-arms-core-back/evidence.md), "Slice 4". Elbow 92, lean on Carson's line 4.88 in the page, 25 to 27 ms a pose; two readers' 15 findings fixed. W5 not met by 1.1, the owner's choice A.
- [x] Slice 5, the handover, 2026-12-17: evidence, "Slice 5". Walking's arm counted from rest; W10, P3, A6; TD-009 to TD-011.

## Evidence and unresolved risks

- Risk, 2026-12-17: no text that could be read gives running's shoulder swing in degrees; the SimTK download is with the human.
- Check, 2026-12-17, slice 5's working tree, this machine: `npm run check` Passed, 475 tests; `npm run smoke` Passed.
- The deep breath's fifth mark: Failed as before, 39 of 3,392; accepted by the owner session as part of TD-008, 2026-12-17.
- Check: the handover, `npm run check` and `npm run smoke`. Basis: the agent, and the owner session on a clean copy after `npm ci`, 2026-12-17. Scope: `64ac685`. Result: Passed, 475 tests.
- Check: the owner session on screen at 380 by 719, 2026-12-17, at `64ac685`: from a link to walking at 20 per cent, "Working" gone about 2.7 s after the page began; the arms hang near the body; at 1280 by 800 the panel and the body as before. Not measured by anyone: the deep breath's played clock and drawn rate.
- Check: the host's jobs on `64ac685`, read 2026-12-17 at the close. Result: Ubuntu and Windows Passed; macOS Pending. The owner session's word makes all three host jobs Passed at the merged head the merge's condition; the close was written with macOS Pending, and the merge waits for it.
- Risk: the time to the first pose grew to about 1.5 s of work, up to 2.5 s when running comes first, from about 0.85 s at slice 2; no aim was set. Accepted as a named exception.

## Human review and next gate

Accepted by the owner session at `64ac685`, 2026-12-17, with these named exceptions: running's arms do not swing (TD-009); the head bends with running's lean, W5 not met by 1.1 (TD-010); the ribs' miss (TD-011) and the 39 points (TD-008); the first pose takes longer than at slice 2, with no aim set; the deep breath's drawn rate not measured. Its follow-ups: the SimTK question, with the human; TD-012, the pelvis.

Development outcome: in walking the arms swing from the shoulder, each opposite its leg, with the elbows bending (Kahn 2019, De Blasiis 2022); in running the elbows are bent to 92 degrees (Yegian 2019) and the trunk leans by 4.9 degrees (Carson 2024); the front and back of the deltoid in walking, and the muscles of the belly and the back in both, are marked at work by measured papers; the deep breath's ribs turn by the sixteen angles of Wilson, Legrand, Gevenois and De Troyer (2001); a watcher's yardstick, W1 to W11, held by `tests/watcher.test.ts` where a test can; what is not drawn is said under "Not shown". Version 0.10.0. Result `64ac685`, accepted by the owner session, 2026-12-17, with the exceptions above.
Release plan: the public site on GitHub Pages, version 0.10.0. The agent releases on the owner session's word of 2026-12-17, given with the acceptance, with the [release runbook](/docs/ops/release.md) and its checks, the check for 0.10.0 among them. The receipt names the accepted exceptions. After the receipt the owner session checks the public site itself.
Release receipts: annotated `live-*` tags.
