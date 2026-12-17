# Active workstream: feat-running-arms

State revision: plan-0
Status: Planning
Current gate: A decision on SimTK's sign-in, then plan-1
Next action: Owner session and the human: SimTK gives its files only to a signed-in account; decide how the first runner's file, `subject01.zip`, is fetched. Agent then: note its size, read it, write plan-1. Nothing is downloaded.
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

- The use agreement, read 2026-12-17 on the project page: the MIT licence, Stanford University; nothing in it forbids worked-out angles in an MIT project: [sources](/docs/workstreams/active/feat-running-arms/sources.md).
- Blocked, 2026-12-17: the download's confirmation page asks for a SimTK account. The builder stopped there, by the owner session's limits.
- Open: whether a runner's file holds worked-out joint angles or only markers; the sizes; what the confirmation page asks.

## Human review and next gate

Now: who signs in to SimTK, or another way. Then the owner session's approval of plan-1.
