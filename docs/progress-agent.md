# Active workstream: feat-walking-running

State revision: plan-0
Status: Planning
Current gate: Investigation and plan
Next action: Agent: read sources for the angles of the joints and the timing of the muscles in walking and running, measure the time of a frame, finish the [plan](/docs/workstreams/active/feat-walking-running/plan.md) and hand it to the owner session. Then stop at "Awaiting plan approval".
Workspace: /docs/workstreams/active/feat-walking-running/
Repository / branch: `open-human-body`, `dev/feat-walking-running`
Implementation base: `2e2fb79` (the main version after the release of 0.5.0 and its documents)
Snapshot observation: 2026-12-04, agent, local checkout; nothing uncommitted before this record.

## Goal and scope

Goal 6 of the [roadmap](/docs/roadmap.md): walking and running play on the model and show the active muscles through the cycle; an animation is one data file described by a document; where a joint that they need cannot be moved, the app says so.

Excluded: anything of goal 7 (breathing, the heart, metabolism).

## Decisions and authorization

- Request: the owner session's message of 2026-12-04: begin goal 6 with the planning step, hand over a plan and stop at "Awaiting plan approval". No direct execution. Agreement: [context](/docs/context.md#standing-working-agreement).
- The owner session's conditions for the plan, 2026-12-04:
  - Beside play and pause, a slider over the stride, by which a person steps through it by hand and sees the marks change; a speed slower than the real one. From the human, 2026-12-01: "users should be able to move manually body parts and see how muscles work."
  - The view never moves by itself (the human, 2026-12-04). The body walks on the spot; views from the side and from the front are offered by buttons, on a click.
  - Angles of the joints and the part of the stride in which each muscle works come from named sources with page or table, and each row says which. Numbers read from a published table and cited are not a download. A data set copied into the repository needs the human's word: name it with licence and size, and the owner session asks.
  - For the pelvis that stands still, the arms that neither hang nor swing, and the trunk's step of 0.12 s: build, simplify, or leave and say so in the app. The time of one frame while a movement plays is measured and is on the list of evidence.
  - The first slice is walking, seen from the side, with the marks, handed over before running is begun. Every slice ends in a pushed commit with the record true.
  - Evidence at every handover: the window sizes tried, 380 by 719 always and a wide one, and what was not tried.
  - The right longus colli (TD-002): taken from Z-Anatomy if it has the right side as a part of its own, under the licence already credited, as a commit of its own before the first slice. If not, the gap stays listed.
  - The document that describes an animation's data file is written for an agent with no other context; goal 8 will test that.
- "Show": the human answered on 2026-12-04 with "Turn to the movement". "Show" stays as built; the open point of the last goal is closed.
- The sub-agents' three working folders under `.claude/worktrees` stay; removing them is the human's.

## Acceptance criteria and plan

To be written: the [plan](/docs/workstreams/active/feat-walking-running/plan.md) is an outline at this revision.

## Evidence and unresolved risks

None yet.

## Human review and next gate

Next review: the owner session reads the plan and approves it or says what to change. Nothing is built before that.
