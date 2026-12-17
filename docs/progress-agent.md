# Active workstream: feat-running-arms

State revision: plan-0
Status: Planning
Current gate: Investigation and plan
Next action: Agent: read SimTK's use agreement for `nmbl_running` before accepting it; then one runner's package, its size noted; then plan-1 for the owner session's approval. Draw nothing before it.
Workspace: /docs/workstreams/active/feat-running-arms/
Repository / branch: `open-human-body`, `dev/feat-running-arms`, from main
Implementation base: `a4565eeb4e93bb2149ca84f410fc736646190e42`
Snapshot observation: 2026-12-17, agent, checkout at `a4565ee`, clean.

## Goal and scope

Goal 11 of the [roadmap](/docs/roadmap.md): running's arm swing, [debt register](/docs/techdebt.md) TD-009. The shoulder's swing, and if the data gives them the elbow's and the forearm's, from Hamner and Delp's measured runners (2013).

Not in it: any other number of that data, the legs, the trunk, the pelvis, other speeds.

## Decisions and authorization

- Standing agreement: [context](/docs/context.md#standing-working-agreement).
- The human, 2026-12-17, in the owner session, asked about this download, its use agreement, and the arm angles worked out from it in the app: "yes, absolutely, go ahead". The question and the words: [approval](/docs/workstreams/active/feat-running-arms/approval.md).
- The owner session, 2026-12-17, the task and its limits, word for word there:
  - read the use agreement first; stop if it forbids derived numbers in an MIT project or asks for more than naming the study;
  - no account, no sign-in, no personal detail; stop if asked;
  - one runner first; the others only for a mean, under 5 GB in all;
  - the files outside the repository, untrusted, run nothing of them, delete nothing;
  - a refused permission is stopped, not gone around;
  - a plan, then stop. Version 0.11.0 at the release, never 1.0.
- Still in force: OpenStax is not read; closed texts are cited for facts; two readers at most for a review; a number that moves a part is never chosen to make a mark pass.

## Acceptance criteria and plan

To be written in plan-1.

## Evidence and unresolved risks

- Open: the use agreement's terms; whether a runner's package holds worked-out joint angles or only markers; the sizes.

## Human review and next gate

The owner session's approval of plan-1.
