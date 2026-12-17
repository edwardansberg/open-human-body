# Active workstream: feat-running-arms

State revision: closed-1
Status: Completed
Current gate: Closed: accepted by the owner session at `b7cdccc`
Next action: None in this workstream. The next goal is the owner session's to name.
Workspace: /docs/workstreams/archive/2026/2026-12-17-feat-running-arms/
Repository / branch: `open-human-body`, `dev/feat-running-arms`, from main
Implementation base: `a4565eeb4e93bb2149ca84f410fc736646190e42`
Snapshot observation: 2026-12-17, agent, at the close, on top of `b7cdccc` and the two small things that the owner session asked for.

## Goal and scope

Goal 11 of the [roadmap](/docs/roadmap.md): running's arm swing, [debt register](/docs/techdebt.md) TD-009. The shoulder's swing, and if the data gives them the elbow's and the forearm's, from Hamner and Delp's measured runners (2013).

Not in it: any other number of that data, the legs, the trunk, the pelvis, other speeds.

## Decisions and authorization

- Standing agreement: [context](/docs/context.md#standing-working-agreement).
- The human, 2026-12-17, in the owner session, asked about this download, its use agreement, and the arm angles worked out from it in the app: "yes, absolutely, go ahead". The question and the words: [approval](/docs/workstreams/archive/2026/2026-12-17-feat-running-arms/approval.md).
- The owner session, 2026-12-17, the task and its limits, word for word there:
  - read the use agreement first; stop if it forbids derived numbers in an MIT project or asks for more than naming the study;
  - no account, no sign-in, no personal detail; stop if asked;
  - one runner first; the others only for a mean, under 5 GB in all;
  - the files outside the repository, untrusted, run nothing of them, delete nothing;
  - a refused permission is stopped, not gone around;
  - a plan, then stop. Version 0.11.0 at the release, never 1.0.
- The owner session approved plan-1, 2026-12-17, at `87decda`: one runner; W1 a named exception; the mean of both arms; his elbow; one more search for the arm's muscles, rows only as proposed; the trunk's and pelvis's columns into the register as open. Stops: an arm in the body, under 12 poses a second, something plainly wrong in the pictures.
- Still in force: OpenStax is not read; closed texts are cited for facts; two readers at most for a review; a number that moves a part is never chosen to make a mark pass.

## Acceptance criteria and plan

[Plan-1](/docs/workstreams/archive/2026/2026-12-17-feat-running-arms/plan.md): five arm angles of one runner, the mean of both arms at 3 and 4 m/s, in running's file; three slices, the tool, the file and its words, the proof. Criteria A1 to A4 stand there.

## Evidence and unresolved risks

- The use agreement, read 2026-12-17 on the project page: the MIT licence, Stanford University; nothing in it forbids worked-out angles in an MIT project: [sources](/docs/workstreams/archive/2026/2026-12-17-feat-running-arms/sources.md).
- The human fetched subject 01's file, 2026-12-17: `Subject01-latest.zip`, 207,415,296 bytes, SHA-256 `80b5a346…cdaa0`. A copy with the same sum lies outside the repository; the owner session has the path.
- Read 2026-12-17, plain data, nothing run: five to six strides an arm at 3 and at 4 m/s, 1 to 3 degrees apart (once 7); right and left up to 11 apart in the mean; the zero uncertain by about 5 degrees: [sources](/docs/workstreams/archive/2026/2026-12-17-feat-running-arms/sources.md), [means](/docs/workstreams/archive/2026/2026-12-17-feat-running-arms/trial/arm-means.json).
- Trial outside the app, 2026-12-17, real meshes at every second per cent: nothing in the body beyond rest, hands 65 mm or more from the middle, hand's travel 17 cm. W1 as written would fail, 8 per cent apart for 5: the right arm alone 4 to 5 off, the left 14.
- Plan-1 reviewed by two readers, 2026-12-17: 22 findings, all answered in the plan or the notes; the fixes were not read again by them.
- Slice 1, 2026-12-17: `tools/running/arms.mjs`, written anew and solving another way than the trial, gives the trial's means again within 0.05 degrees, the trial's rounding: Passed; its own 7 tests: Passed.
- Slice 2, 2026-12-17: the five angles, the words and the credits are in; the whole suite, 484 tests, the watcher's among them: Passed. A pose takes about 60 ms in the hidden page, goal 10's trial with swinging arms about 72 in the same page.
- The search for the arm's muscles, 2026-12-17: one text gives times in words, the abstract of Hinrichs' thesis (1982), read by the builder. Four rows stand in the file; built as proposed, accepted by the owner session: [sources](/docs/workstreams/archive/2026/2026-12-17-feat-running-arms/sources.md).
- Slice 3, 2026-12-17, at version 0.11.0: types, 485 tests, build, smoke: Passed. W2 to W4, W6, W7: Passed. W1: 8 apart at the front, the accepted exception. W5: as TD-010. A fresh reader of 32 pictures: "Nothing is plainly wrong". A second reader of the change: ten findings, all answered: [evidence](/docs/workstreams/archive/2026/2026-12-17-feat-running-arms/evidence.md).
- Check: the owner session, on a clean copy of `b7cdccc` after `npm ci`, 2026-12-17: `npm run check`, 485 tests, and `npm run smoke`: Passed; in the page at 380 by 719 and 1280 by 800, at 25, 50 and 90 per cent: each arm with the other leg, nothing seen through the body, no console error.
- W8, the poses a second on the screen: Pending, accepted so. A pose takes 63 ms at `b7cdccc` in a hidden page and 54 with running's file of 0.10.0, which drew 16.4 a second on screen; from that the owner session expects about 14. It measures W8 once the page is on a screen; under 12, it comes back as a fix.
- The olive wisp between the thighs, 2026-12-17: the skin nerve at the back of the thigh, hanging free at rest too; nothing repaired; TD-014.
- Limit: only the arm's angles enter the notes, the plan or the app; no trunk number.

## Human review and next gate

Accepted by the owner session at `b7cdccc`, 2026-12-17, with all four rows of the arm's muscles and these named exceptions: W1, the arm and the opposite thigh furthest forward 8 per cent of the stride apart; the elbows that open and close, and the hand that stays in front of the hip, against the owner's sample; the head, W5 not met by 1.1 (TD-010); W8 Pending with its estimate. The words: [approval](/docs/workstreams/archive/2026/2026-12-17-feat-running-arms/approval.md). Follow-ups: TD-013, what the study holds of the trunk and the pelvis, which the owner session puts to the human; TD-014, the nerve.

Development outcome: in running each arm swings opposite its leg, by five angles of shoulder, elbow and forearm of one measured runner, the mean of both his arms at 3 and 4 m/s (Hamner and Delp 2013, SimTK, MIT licence); four rows of the arm's muscles are marked from the abstract of Hinrichs' thesis of 1982; what one runner cannot say stands under "Not shown". Version 0.11.0. Result `b7cdccc`, accepted by the owner session, 2026-12-17, with the exceptions above.
Release plan: the public site on GitHub Pages, version 0.11.0. The agent releases on the owner session's word of 2026-12-17, given with the acceptance, with the [release runbook](/docs/ops/release.md) and its checks, the check for 0.11.0 among them. The receipt names the accepted exceptions. After the receipt the owner session checks the public site itself.
Release receipts: annotated `live-*` tags.
