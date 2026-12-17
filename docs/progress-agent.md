# Active workstream: feat-running-trunk

State revision: build-0
Status: Implementing
Current gate: Slice 1, the spine's bend on the graphics card, and its gate
Next action: Agent: slice 1 in its own commits: the spine's bend on the graphics card and the pelvis's turn plumbing; prove pictures unchanged (points, normals, pictures), then the gate. Stop and report if the gate fails or picking or hover cannot be kept.
Workspace: /docs/workstreams/active/feat-running-trunk/
Repository / branch: `open-human-body`, `dev/feat-running-trunk`, from main
Implementation base: `aea9d7a52d4612f745649861803980bf7edfa784`
Snapshot observation: 2026-12-17, agent, checkout at `aea9d7a`, clean.

## Goal and scope

Goal 12 of the [roadmap](/docs/roadmap.md): a living trunk in running. The pelvis turns, tilts and drops, and the trunk moves against it, by subject 01's columns for the pelvis and the lumbar joint in Hamner and Delp's study (2013), worked out into this model's angles. The aim is the fresh reader's first complaint, the trunk "square to the front" while the limbs swing.

In it, to be planned: the pelvis's joint (TD-012) and the legs' angles under it (TD-003); the trunk shared over the spine's pins; the lean; the head (TD-010); the speed of the play, as the first slice; walking's trunk turn, if the speed holds.

Not in it: a new download; this runner's legs (the legs stay the 39 runners' of the other data set).

## Decisions and authorization

- Standing agreement: [context](/docs/context.md#standing-working-agreement).
- The human, 2026-12-17, in the owner session, asked whether the app may also use the runner's trunk and pelvis movement from the SimTK file: "yes, absolutely". The question and the words: [approval](/docs/workstreams/active/feat-running-trunk/approval.md).
- The owner session, 2026-12-17, the task, word for word there: a plan by the plan playbook, then stop; draw nothing in the app before its approval; only this runner's file and the texts already read, one bounded round for a further text, no download, no sign-in, no way around a bot check; the data outside the repository; version 0.12.0 at the release, never 1.0.
- Still in force: OpenStax is not read; closed texts are cited for facts; two readers at most for a review; a number that moves a part is never chosen to make a mark pass.

## Acceptance criteria and plan

Plan-1, 2026-12-18, reviewed by two readers ([review](/docs/workstreams/active/feat-running-trunk/review.md)): [plan](/docs/workstreams/active/feat-running-trunk/plan.md). The pelvis as a turn of the whole body; the lumbar columns on the trunk joint; this runner's lean as his changes from standing recommended; the neck holds the head level; the spine's bend on the graphics card as slice 1; walking's turn and rock if its gate holds. Approved by the owner session at `e2b5ad2`, 2026-12-18, with all six recommendations and conditions: [approval](/docs/workstreams/active/feat-running-trunk/approval.md).

## Evidence and unresolved risks

- 2026-12-18, `32a6e22`, in the page: a moving trunk takes running from 63 to 101 ms a frame, about 16 to 10 poses a second; walking 48 to 93 ms. Not counted on screen: Pending. [Evidence](/docs/workstreams/active/feat-running-trunk/evidence.md).
- The runner's angles, read and checked against his markers: [sources](/docs/workstreams/active/feat-running-trunk/sources.md).
- Risk: one runner's pelvis over 39 runners' hips; tested early in slice 2.

## Human review and next gate

The owner session's approval of plan-1.
