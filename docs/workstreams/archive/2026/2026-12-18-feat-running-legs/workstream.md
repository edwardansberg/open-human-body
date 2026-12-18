# Active workstream: feat-running-legs

State revision: close-1
Status: Completed
Current gate: Closed: accepted at `c00a38e`, archived 2026-12-18
Next action: None in this workstream. Merge and release: by the release plan below, on the owner session's word of 2026-12-18.
Workspace: /docs/workstreams/archive/2026/2026-12-18-feat-running-legs/
Repository / branch: `open-human-body`, `dev/feat-running-legs`, from main
Implementation base: `c06f755c546669532e60de2c93009ac53007b0d7`
Snapshot observation: 2026-12-18, agent, checkout at `c06f755`, clean; version 0.12.0 released from `47cb174`, receipt `live-2026-12-18`.

## Goal and scope

Goal 13: one runner's matched pelvis and legs in running. Subject 01's columns of Hamner and Delp (2013) for the hip (bending, sideways, turn), the knee and the ankle, both sides, with the pelvis's drop and turn (TD-015), in this model's angles, in the app and the repository, with the study named.

Not in it: a new download; the study's data beyond small files of means; walking. The 39 runners' data stays as a comparison.

## Decisions and authorization

- Standing agreement: [context](/docs/context.md#standing-working-agreement).
- The human, 2026-12-18, in the owner session: "Yes, use his legs", saved in [approval](/docs/workstreams/archive/2026/2026-12-18-feat-running-legs/approval.md).
- The owner session, 2026-12-18, the task and its limits, word for word in the same file; version 0.13.0 at the release, never 1.0.
- The owner session accepted goal 13 at `c00a38e` for 0.13.0 on 2026-12-18, word for word in the same file, with its word to close, merge and release: W8 Pending, its estimate about 18.8; W12 read as his pelvis drawn as his model draws it; the accepted exceptions; TD-015 resolved.
- The owner session approved plan-1 at `109d9d2`, word for word in the same file: the floor gate while the heel is down, slide at most 25 mm, pivot against 0.12.0 at most 4; the hip's count 7.01; the sway not drawn; his events; muscle rows moved only by a reason the text gives.
- Still in force: OpenStax is not read; closed texts are cited for facts; two readers at most for a review; a number that moves a part is never chosen to make a mark pass.

## Acceptance criteria and plan

Plan-1: [plan](/docs/workstreams/archive/2026/2026-12-18-feat-running-legs/plan.md); facts: [sources](/docs/workstreams/archive/2026/2026-12-18-feat-running-legs/sources.md); review: [review](/docs/workstreams/archive/2026/2026-12-18-feat-running-legs/review.md). Five slices, all built; the yardstick W1 to W13 and the floor gate.

## Evidence and unresolved risks

All in [evidence](/docs/workstreams/archive/2026/2026-12-18-feat-running-legs/evidence.md), by the builder, 2026-12-18, slices 1 to 5:
- The floor gate passed: while the heel is down, slide 23.3 mm, pivot 3.2 degrees. Feet never cross, least gap 45.5 mm; W3 leg against leg passed. Legs' bones at least 25 mm apart.
- TD-003 against his force: rise and fall 43.2 mm drawn, 81.3 by his force; lands 5.2 lower, his 12.7; heel 7.7 to 12.8 mm up in mid-stance.
- W1 4 per cent, W2 21.4 and 19.3 pixels, W3, W4, W5 0.1 degrees, W6, W9, W13 12.1 degrees: Passed. W7 lean 10.0. W12: Passed as the owner reads it, his pelvis drawn as his model draws it.
- W8: Pending, the owner's estimate about 18.8 poses a second. In the hidden pane, frame 75.7 ms against 0.12.0's 72.8.
- The count keeps the thigh in the room within 0.8 degrees; the words say so.
- Fresh reader: no flight seen; the feet are 5 to 37 mm up in the air, 2 to 4 pixels. Knees pass close, not through.
- Two readers of the change: every finding answered; thirteen corrected, three answered without a change.
- At `245a925` and after the corrections: `npm run check` (503 tests), `npm run smoke`, every tool's `--check`: Passed.
- Risk: this model's ankle axis lies about 24 degrees from his; the foot turns outward about 15 degrees late in stance where his turned inward about 16. Under "Not shown".

## Human review and next gate

The owner session accepted goal 13 at `c00a38e` for 0.13.0 on 2026-12-18, with its own checks and the exceptions it accepted, word for word in [approval](/docs/workstreams/archive/2026/2026-12-18-feat-running-legs/approval.md): the rise and fall, 43 mm against his force's 81 (TD-003); the foot turning outward late in stance where his turned inward, by the ankle's axis (TD-017); the toes held at their limit at 35 per cent; the hip's count of 7.01 keeping his thigh in the room within 0.8 degrees; W8 pending, its estimate about 18.8 poses a second, counted by it the next time the page is on screen. W12 read as his pelvis drawn as his model draws it. TD-015 resolved.

A departure from the close playbook, named: it asks every required check Passed before a close. W8, the play's poses a second on screen, is Pending; the close goes on with it Pending on the owner session's acceptance of 2026-12-18, which accepted W8 as Pending with its estimate and keeps the count for itself.

Checks on the closeout tree, 2026-12-18, by the builder: typecheck, 503 tests in 24 files, the build and the smoke check on the tree of `1aa9359`, with version 0.13.0: Passed; every link of the bundle resolves.

Follow-ups: W8 counted on screen by the owner session, under 12 a fix; TD-003, TD-016 and TD-017 in the [debt register](/docs/techdebt.md).

Development outcome: goal 13 as planned in plan-1 with the owner's changed floor gate, accepted at `c00a38e` by the owner session on 2026-12-18; version 0.13.0 set at the closeout.
Release plan: GitHub Pages, released by the agent on the owner session's word with `docs/ops/release.md`, and its checks after the release.
Release receipts: annotated `live-*` tags.
