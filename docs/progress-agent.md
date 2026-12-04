# Active workstream: feat-walking-running

State revision: plan-1
Status: Awaiting plan approval
Current gate: Plan approval by the owner session
Next action: Owner session: read the [plan](/docs/workstreams/active/feat-walking-running/plan.md), answer its four questions, and approve it or say what to change. Agent: nothing is built before that.
Workspace: /docs/workstreams/active/feat-walking-running/
Repository / branch: `open-human-body`, `dev/feat-walking-running`
Implementation base: `2e2fb79` (the main version after the release of 0.5.0 and its documents)
Snapshot observation: 2026-12-04, agent, local checkout; only this record, the briefing and a field note uncommitted when it was written.

## Goal and scope

Goal 6 of the [roadmap](/docs/roadmap.md): walking and running play on the model and show the active muscles through the cycle; an animation is one data file described by a document; where a joint that they need cannot be moved, the app says so.

Excluded: anything of goal 7 (breathing, the heart, metabolism); a pelvis that moves; a floor; the other doubts of TD-002.

## Decisions and authorization

- Request: the owner session's message of 2026-12-04: begin goal 6 with the planning step, hand over a plan and stop at "Awaiting plan approval". No direct execution. Agreement: [context](/docs/context.md#standing-working-agreement).
- The owner session's conditions, 2026-12-04, which the plan follows: a slider over the stride and a slower speed beside play and pause (the human, 2026-12-01: "users should be able to move manually body parts and see how muscles work."); the view never moves by itself, the body walks on the spot, views from the side and the front by buttons (the human, 2026-12-04); every row names its source with page or table; a data set copied in needs the human's word; for the pelvis, the arms and the trunk's step: build, simplify, or leave and say so; the time of a frame is measured; the first slice is walking from the side with the marks, handed over before running; every slice ends in a pushed commit; evidence at 380 by 719 and a wide window; the right longus colli from Z-Anatomy as a commit of its own before the first slice; the animation's document is written for an agent with no other context.
- "Show": the human answered on 2026-12-04 with "Turn to the movement". It stays as built; the point is closed.
- The sub-agents' three working folders under `.claude/worktrees` stay; removing them is the human's.
- Not decided, asked in the plan: the two sources for walking; the pelvis left, the trunk not moved, the arms still until a source is read; running decided after the look at walking; TD-002's other doubts left.

## Acceptance criteria and plan

Proposed, not approved. Details and slices: the [plan](/docs/workstreams/active/feat-walking-running/plan.md).

- AC1: the right longus colli is in the model from Z-Anatomy, the audit counts it truly, and the README's paragraph on it is gone; or the build could not take it, and the gap stays listed.
- AC2: "Walking" can be chosen, played, paused and stepped by a slider over the stride, at the speed of life, half and a quarter; the marked muscles change with the stride on both legs.
- AC3: while a movement is chosen, only "From the side", "From the front" and the person's hand move the view.
- AC4: every angle and every row of muscles names its source with heading or table, or says "set by the builder"; a test fails otherwise; the handover counts both.
- AC5: the app lists what the movement needs and the model cannot do: the pelvis, the rise and fall, the floor, and the arms while they are still.
- AC6: an animation is one data file; its document lets an agent with nothing else add one, tried by a sub-agent.
- AC7: poses a second are measured at every handover; the aim is 12 at the speed of life with "skeleton" and "muscles"; a miss is said.
- AC8: running as walking, if a readable source gives its angles or the human allows a data set; else not built, and the roadmap and the README say why.
- AC9: `npm run check` and `npm run smoke` pass; tried at 380 by 719 and 1280 by 800.

Slices: 0 the longus colli; 1 walking from the side with the marks, then the owner session's look; 2 from the front; 3 running, sources first; 4 the document's trial and the handover.

## Evidence and unresolved risks

- Measured, 2026-12-04, at `45e249e`, builder's machine, the app's browser pane, "skeleton" and "muscles": one pose of both legs by six calls of `setJointAngle` takes 239 ms (four poses a second); with shoulders and elbows 331 ms. A limb bent once takes about 20 ms (leg) and 11 ms (arm); the marks 12 ms. The drawing was not measured: the pane was hidden.
- Read, 2026-12-04, through fetching sub-agents: Perry's chapter and Thompson's page, text only, no figures. Not my own reading of the pages; each passage is read again when its row is written.
- Risk: no source for the angles of running or of the arms has been read. PubMed Central, Figshare, PeerJ, MDPI and core.ac.uk refused automated reading and were left alone.
- Risk: 16 poses a second with one call for a pose is reckoned, not measured; it is the first test of slice 1.
- Not checked: whether the data build runs on this machine from the local copy of Z-Anatomy.
- Checks: none run at this revision; only documents changed.

## Human review and next gate

Next review: the owner session approves the plan or says what to change.
