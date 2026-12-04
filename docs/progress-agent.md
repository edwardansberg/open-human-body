# Active workstream: feat-walking-running

State revision: build-3
Status: Implementing
Current gate: Slice 2, walking from the front, handed over when done
Next action: Agent: slice 2; look meanwhile for texts on the arms' swing and on the muscles of a running stride. Running is built only when its angles and its muscles both have a source.
Workspace: /docs/workstreams/active/feat-walking-running/
Repository / branch: `open-human-body`, `dev/feat-walking-running`
Implementation base: `2e2fb79` (the main version after the release of 0.5.0 and its documents)
Snapshot observation: 2026-12-04, agent, local checkout at `b26794b`; only the record, the briefing and the field notes uncommitted when it was written.

## Goal and scope

Goal 6 of the [roadmap](/docs/roadmap.md): walking and running play on the model and show the active muscles through the cycle; an animation is one data file described by a document; where a joint that they need cannot be moved, the app says so.

Excluded: goal 7; a pelvis that moves; TD-002's other doubts.

## Decisions and authorization

- Approval: the owner session, 2026-12-04: "I approve the plan for walking and running at plan-1 (`d168d2a`)". Begin with slice 0, then slice 1, and hand slice 1 over before running is begun.
- Its answers: both sources for walking, facts only, each row citing heading or table; the pelvis, the trunk and the arms left and said under "Not shown"; running decided after its look at walking, no download now; TD-002's other doubts stay.
- Its additions, in full in the workspace's `approval.md`: a floor as a wish, the builder's to decline; poses a second measured drawn, at 380 by 719; five passages read with special care; `does` says where a muscle brakes; three links of a paused stride at the handover.
- The owner session, 2026-12-04, after its look at `21aa416`: slice 1 is good; the floor stays; the hip by a readable text if one is found in half an hour, else every key 10 less, set by the builder; then slice 2. It read 21 poses a second, drawn, at 380 by 719. It asks the human for the data set of running (770 MB, CC BY 4.0); no download until that word.
- Standing: the view never moves by itself; a slider over the stride; every slice ends in a pushed commit; evidence at 380 by 719 and a wide window; the sub-agents' three working folders stay.

## Acceptance criteria and plan

Approved at plan-1. Details and slices: the [plan](/docs/workstreams/active/feat-walking-running/plan.md).

- AC1, built: the right longus colli is in the model from Z-Anatomy, the audit counts it truly, the README's paragraph on the gap is gone.
- AC2, built: "Walking" can be chosen, played, paused and stepped by a slider over the stride, at the speed of life, half and a quarter; the marked muscles change with the stride on both legs.
- AC3, built: while a movement is chosen, only the view buttons and the person's hand move the view.
- AC4, built for walking: every angle and row of muscles names its source with heading or table, or says "set by the builder"; a test fails otherwise; the handover counts both.
- AC5, built for walking: the app lists what the movement needs and the model cannot do.
- AC6, written, not tried by a sub-agent yet: an animation is one data file; its document lets an agent with nothing else add one.
- AC7, met for slice 1 by the owner's measure: poses a second are measured at every handover, drawn, at 380 by 719; the aim is 12 at the speed of life with "skeleton" and "muscles"; a miss is said.
- AC8: running as walking, if a source gives its angles; else not built, and said.
- AC9: `npm run check` and `npm run smoke` pass; tried at 380 by 719 and 1280 by 800.

Slices: 0 the longus colli; 1 walking from the side with the marks, then the look; 2 from the front; 3 running, sources first; 4 the document's trial and the handover.

## Evidence and unresolved risks

Slice 1, 2026-12-04, at `b26794b`. Earlier lines: `sources.md` and Git.

- The hip, 2026-12-04: no readable text states from where the hip is counted (list in `sources.md`); the keys of the hip are the chapter's less 10, set by the builder, 17 behind where that gives 20 (the model's limit). Measured: the landing foot 28 mm above the floor at the landing, standing from 8 per cent; no foot further than 36 mm from the floor.
- Check: `npm run check` (255 tests) and `npm run smoke`. Basis: `b26794b`, local. Result: Passed.
- Check: tried by hand in the builder's browser pane. Scope: 380 by 719 and 1280 by 800, "skeleton" and "muscles"; real clicks on "Move", "Walking", "From the side", "Play", "Pause", "From the front", "Leave", the speed, a drag of the stride's slider; a link with a stride opened. Result: Passed; no error in the console; no sideways overflow. The view read before and after six seconds of play and after the drag: the same. Not tried: the skin and the other layers by hand, "A quarter", a phone, a weak machine. No reader trained in anatomy.
- Check: poses a second, drawn, 380 by 719, "skeleton" and "muscles". Result: Passed, by the owner session at `21aa416`: 21. The builder's pane is not on a screen and cannot measure it; with the skin not measured drawn (a pose takes 62 ms there, so at most 16).
- Count: 29 keys of angles: 19 from the chapter, 6 with the chapter's angle at a per cent set by the builder, 4 set by the builder (the toes after the heel has risen). 7 parts of the stride: 4 from Thompson, 3 of swing set by the builder. 20 rows of muscles, none set by the builder: 12 on both texts, 7 on the chapter, 1 on Thompson alone; 10 say how the muscle works, 5 of them braking. The time of a stride: set by the builder.
- Slice 0 looked at in the app, 1280 by 800: the right longus colli is found by search, before the neck's spine.
- Risk: no source for the angles of running or of the arms has been read.

## Human review and next gate

Next review: the owner session looks at slice 1 and answers the briefing's question.
