# Active workstream: feat-running-legs

State revision: impl-0
Status: Implementing
Current gate: Slice 1, the legs and the floor gate
Next action: Builder: slice 1. Write `tools/running/legs.mjs` and `leg-measures.json`, his legs and the pelvis's list and rotation into running.json by `keys.mjs`, then measure the floor in the page's meshes against the owner's gate (heel down: slide at most 25 mm, pivot against 0.12.0 at most 4 degrees; the feet never cross; nothing passes through). If it fails: stop and report with pictures.
Workspace: /docs/workstreams/active/feat-running-legs/
Repository / branch: `open-human-body`, `dev/feat-running-legs`, from main
Implementation base: `c06f755c546669532e60de2c93009ac53007b0d7`
Snapshot observation: 2026-12-18, agent, checkout at `c06f755`, clean; version 0.12.0 released from `47cb174`, receipt `live-2026-12-18`.

## Goal and scope

Goal 13: one runner's matched pelvis and legs in running. Subject 01's columns of Hamner and Delp (2013) for the hip (bending, sideways, turn), the knee and the ankle, both sides, with the pelvis's drop and turn (TD-015), worked out into this model's angles, in the app and the repository, with the study named. The aim: the pelvis's drop and turn drawn with the standing foot still, and the trunk turning against the room as he turned, about 13 degrees.

Not in it: a new download; the study's data in the repository beyond a small file of means; walking. The 39 runners' data stays as a comparison, not as the drawn legs.

## Decisions and authorization

- Standing agreement: [context](/docs/context.md#standing-working-agreement).
- The human, 2026-12-18, in the owner session: "Yes, use his legs", to the question and after the words saved in [approval](/docs/workstreams/active/feat-running-legs/approval.md).
- The owner session, 2026-12-18, the task, word for word in the same file: a plan by the plan playbook, then stop; the floor as the first slice and its gate; if the gate fails, stop and report with pictures, no fallback chosen by the builder; only this runner's file and the texts already read, one bounded round for a further text, no download, no sign-in, no way around a bot check, no route a permission check refused; version 0.13.0 at the release, never 1.0.
- The owner session, 2026-12-18, approved plan-1 at `109d9d2`, word for word in the same file: the gate while the heel is down, slide at most 25 mm (changed from its 20, which it called its own number, to his own 23.9 with a margin), pivot against 0.12.0 at most 4; the whole time on the ground reported with no gate; the hip's count 7.01; the foot by the arms' method as one trial if the pivot fails, shown before it is kept; the sway not drawn; his events; the muscles' rows moved only by a reason the text gives.
- Still in force: OpenStax is not read; closed texts are cited for facts; two readers at most for a review; a number that moves a part is never chosen to make a mark pass.

## Acceptance criteria and plan

Plan-1: [plan](/docs/workstreams/active/feat-running-legs/plan.md); its facts: [sources](/docs/workstreams/active/feat-running-legs/sources.md); its review: [review](/docs/workstreams/active/feat-running-legs/review.md). Five slices after approval: the legs and the floor (gate first); the pelvis's turn and the head; the events and the muscles' rows; the words; the yardstick W1 to W13, the fresh reader and the handover. Version 0.13.0 at the release.

## Evidence and unresolved risks

- 2026-12-18, builder, node outside the app, boxes not meshes (0.12.0 measured alike: within 2 to 9 mm of the page, heel heights 8 mm lower): this model's legs under his mean angles, the recommended count of 7.01, measured as goal 12 measured the floor. Over the time on the ground: slide 33.2 mm, pivot against 0.12.0 4.1 degrees. While the heel is down: 21.6 mm and 3.2. The feet do not cross (least gap 35.8 mm). Rise and fall 47.3 mm (0.12.0 alike 25.2; his force 84.3 and 80). Question 1 of the plan; no fallback chosen.
- 2026-12-18, his own foot by his markers: 37.1 mm and 15.7 degrees over the time on the ground; 23.9 mm and 1.6 while his heel is down.
- Review of plan-1 by two readers: 27 findings, answered in the review file; the plan's figures were measured again before the handover.
- Risk: this model's ankle axis lies about 24 degrees from his, seen from above; it likely adds to the pivot.
- Risk: the slide while the heel is down is at the gate's edge by a rough test; the page decides.

## Human review and next gate

The owner session approves the plan or sends it back. Nothing is drawn in the app before that.
