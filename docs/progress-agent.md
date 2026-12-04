# Active workstream: feat-walking-running

State revision: build-5
Status: Implementing
Current gate: Slice 4, the guide tried by a sub-agent, then the handover of walking alone
Next action: Agent: slice 4; with its handover, rescope the documents to walking, the guide and the right longus colli, running a goal of its own.
Workspace: /docs/workstreams/active/feat-walking-running/
Repository / branch: `open-human-body`, `dev/feat-walking-running`
Implementation base: `2e2fb79` (the main version after the release of 0.5.0 and its documents)
Snapshot observation: 2026-12-04, agent, local checkout at `c571519`; only the record, the briefing and the field notes uncommitted when it was written.

## Goal and scope

Goal 6 of the [roadmap](/docs/roadmap.md): walking and running play on the model and show the active muscles through the cycle; an animation is one data file described by a document; where a joint that they need cannot be moved, the app says so.

Excluded: goal 7; a pelvis that moves; TD-002's other doubts.

## Decisions and authorization

- Approval: the owner session, 2026-12-04: "I approve the plan for walking and running at plan-1 (`d168d2a`)". Begin with slice 0, then slice 1, and hand slice 1 over before running is begun.
- Its four answers and five additions, in full: the workspace's `approval.md`.
- The owner session, 2026-12-04, after its looks at `21aa416` and `2efd9ea`: slices 1 and 2 pass; the floor stays; the hip 10 less than the chapter, the 4 degrees sideways not drawn and the arms still are confirmed. Slice 4 now; its movement is not shipped. It means to accept walking alone as 0.6.0, with running a goal of its own, begun when its angles and its muscles both have a source; the documents change with the handover after slice 4, and its acceptance and its words to merge and release come after that. No download: the human's word on the data set has not come.
- Standing: the view never moves by itself; a slider over the stride; every slice ends in a pushed commit; evidence at 380 by 719 and a wide window; the sub-agents' three working folders stay.

## Acceptance criteria and plan

Approved at plan-1. Details and slices: the [plan](/docs/workstreams/active/feat-walking-running/plan.md).

- AC1, built: the right longus colli is in the model from Z-Anatomy, the audit counts it truly, the README's paragraph on the gap is gone.
- AC2, built: "Walking" can be chosen, played, paused and stepped by a slider over the stride, at the speed of life, half and a quarter; the marked muscles change with the stride on both legs.
- AC3, built: while a movement is chosen, only the view buttons and the person's hand move the view.
- AC4, built for walking: every angle and row of muscles names its source with heading or table, or says "set by the builder"; a test fails otherwise; the handover counts both.
- AC5, built for walking: the app lists what the movement needs and the model cannot do.
- AC6, written, not tried by a sub-agent yet: an animation is one data file with a guide for an agent that has nothing else.
- AC7, met for slice 1 by the owner's measure: poses a second are measured at every handover, drawn, at 380 by 719; the aim is 12 at the speed of life with "skeleton" and "muscles"; a miss is said.
- AC8: running as walking, if a source gives its angles; else not built, and said.
- AC9: `npm run check` and `npm run smoke` pass; tried at 380 by 719 and 1280 by 800.

Slices: 0 the longus colli; 1 walking from the side with the marks, then the look; 2 from the front; 3 running, sources first; 4 the document's trial and the handover.

## Evidence and unresolved risks

Slices 1 and 2, 2026-12-04, candidate `c571519`. Measures and what was read: `sources.md`. Earlier lines: Git.

- The hip: no readable text states from where the chapter counts it; its keys are the chapter's less 10, set by the builder, 17 behind where that gives 20 (the model's limit). Measured: the landing foot 28 mm above the floor at the landing, standing from 8 per cent; it leaves at about 57 where the texts have 62; no foot further than 36 mm from the floor.
- Slice 2: the hip's 4 degrees towards the middle are not drawn; the chapter gives them to the pelvis's drop, which this pelvis lacks; said under "Not shown". The arms stay still: no text read gives their angles. A change from the plan, the builder's.
- Check: `npm run check` (255 tests) and `npm run smoke`. Basis: `c571519`, local. Result: Passed.
- Check: tried by hand in the builder's pane, 380 by 719 and 1280 by 800, "skeleton" and "muscles". At `b26794b`: real clicks on every button, the speed, a drag of the slider, a link. At `c571519`: "From the front", "From the side", "Play", "Pause" by clicks; the stride stepped by script; the view the same before and after play. Result: Passed; no error in the console. Not tried: the skin and the other layers by hand, "A quarter", a phone, a weak machine.
- Check: poses a second, drawn, 380 by 719. Result: Passed at `21aa416` by the owner session: 21. Not measured again after the hip's keys changed (the work of a pose is the same); the builder's pane is not on a screen.
- Count: 29 keys of angles: 15 from the chapter, 4 with the chapter's angle at a per cent set by the builder, 10 set by the builder (6 of the hip, the chapter's less 10; 4 of the toes). 7 parts of the stride: 4 from Thompson, 3 set by the builder. 20 rows of muscles, none set by the builder: 12 on both texts, 7 on the chapter, 1 on Thompson alone.
- Risk: running has no source for its muscles (nothing read carries rows) and none for its angles but the data set, which waits for the human. The arms have none.

## Human review and next gate

Next review: the owner session, after slice 4.
