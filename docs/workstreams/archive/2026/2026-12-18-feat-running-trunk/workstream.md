# Active workstream: feat-running-trunk

State revision: close-1
Status: Completed
Current gate: Closed: accepted at `53c5329`, archived 2026-12-18
Next action: None in this workstream. The merge and the release follow the release plan below, on the owner session's word of 2026-12-18.
Workspace: /docs/workstreams/archive/2026/2026-12-18-feat-running-trunk/
Repository / branch: `open-human-body`, `dev/feat-running-trunk`, from main
Implementation base: `aea9d7a52d4612f745649861803980bf7edfa784`
Snapshot observation: 2026-12-17, agent, checkout at `aea9d7a`, clean.

## Goal and scope

Goal 12 of the [roadmap](/docs/roadmap.md): a living trunk in running. The pelvis turns, tilts and drops, and the trunk moves against it, by subject 01's columns for the pelvis and the lumbar joint in Hamner and Delp's study (2013), worked out into this model's angles. The aim is the fresh reader's first complaint, the trunk "square to the front" while the limbs swing.

In it, to be planned: the pelvis's joint (TD-012) and the legs' angles under it (TD-003); the trunk shared over the spine's pins; the lean; the head (TD-010); the speed of the play, as the first slice; walking's trunk turn, if the speed holds.

Not in it: a new download; this runner's legs (the legs stay the 39 runners' of the other data set).

## Decisions and authorization

- Standing agreement: [context](/docs/context.md#standing-working-agreement).
- The human, 2026-12-17, in the owner session, asked whether the app may also use the runner's trunk and pelvis movement from the SimTK file: "yes, absolutely". The question and the words: [approval](/docs/workstreams/archive/2026/2026-12-18-feat-running-trunk/approval.md).
- The owner session, 2026-12-17, the task, word for word there: a plan by the plan playbook, then stop; draw nothing in the app before its approval; only this runner's file and the texts already read, one bounded round for a further text, no download, no sign-in, no way around a bot check; the data outside the repository; version 0.12.0 at the release, never 1.0.
- Still in force: OpenStax is not read; closed texts are cited for facts; two readers at most for a review; a number that moves a part is never chosen to make a mark pass.

## Acceptance criteria and plan

Plan-1, 2026-12-18, reviewed by two readers ([review](/docs/workstreams/archive/2026/2026-12-18-feat-running-trunk/review.md)): [plan](/docs/workstreams/archive/2026/2026-12-18-feat-running-trunk/plan.md). The pelvis as a turn of the whole body; the lumbar columns on the trunk joint; this runner's lean as his changes from standing recommended; the neck holds the head level; the spine's bend on the graphics card as slice 1; walking's turn and rock if its gate holds. Approved by the owner session at `e2b5ad2`, 2026-12-18, with all six recommendations and conditions: [approval](/docs/workstreams/archive/2026/2026-12-18-feat-running-trunk/approval.md).

## Evidence and unresolved risks

All in the [evidence](/docs/workstreams/archive/2026/2026-12-18-feat-running-trunk/evidence.md); figures measured in the page, 2026-12-18.
- Slice 1: the spine's bend on the graphics card; a frame with a moving trunk 55.8 ms running, 48.5 walking, against the gate of 63: Passed in the page.
- Slice 2: the pelvis tilts as one runner's; the hip counts 7.5. No sign of hipAngX and Y met the owner's gate (least 86 mm, 6.4 degrees), so the tilt alone; TD-015. Slide 9 mm, pivot 0.8; W3 leg against leg Passed.
- Slice 3, `6259106`: the trunk plays his lumbar joint; the neck holds the head. Lean 10.1 (his 10.9, Carson 4.9), shoulders 7.5 each way, head within 0.1.
- Slice 4, `389aee2`: walking's trunk turns 3 each way and rocks 1.5 on Ceccato's thorax line; head turn 0.3 at most, bend 1.6 (W5 2).
- Slice 5, `4ade40d` and the handover's commit: the guide, the architecture page and the debt register brought up to the goal (TD-010 and TD-013 promoted and remedied). A fresh reader of six sheets: every movement and view named, nothing plainly through; its "no moment with both feet in the air" is TD-003 and the floats, and its "trunk upright" is contradicted by the bones (lean 9.0 to 11.0, against 4.9 as released). Two readers of the change: no wrong number; 13 findings, all answered.
- Checks on the handover's tree: typecheck, 495 tests, build, smoke, both tools' check: Passed.
- W8, on screen at 380 by 719, the owner session's count, 2026-12-18: running 19.5 poses a second, walking 23.0, bar 12: Passed.

## Human review and next gate

The owner session accepted goal 12 at `53c5329` for 0.12.0 on 2026-12-18, with its own checks and the exceptions it accepted, word for word in [approval](/docs/workstreams/archive/2026/2026-12-18-feat-running-trunk/approval.md): the pelvis's drop and turn not drawn (TD-015); the trunk 9.2 each way against the room, his about 13; the lean read as upright (TD-016); no moment with both feet off the ground (TD-003); the hip's count of 7.5 the builder's.

Development outcome: goal 12 as planned in plan-1 with the owner's choice of 2026-12-18 for the pelvis, accepted at `53c5329` by the owner session on 2026-12-18; version 0.12.0 set at the closeout.
Release plan: GitHub Pages, released by the agent on the owner session's word with `docs/ops/release.md`, and its checks after the release.
Release receipts: annotated `live-*` tags.
