# Active workstream: feat-walking-running

State revision: build-2
Status: Implementing
Current gate: The owner session's look at slice 1, and its word on the hip's angle
Next action: Owner session: look at slice 1 (the [briefing](/docs/progress.md)) and decide how the hip's angle is counted. Agent: nothing until then; running is not begun.
Workspace: /docs/workstreams/active/feat-walking-running/
Repository / branch: `open-human-body`, `dev/feat-walking-running`
Implementation base: `2e2fb79` (the main version after the release of 0.5.0 and its documents)
Snapshot observation: 2026-12-04, agent, local checkout at `b26794b`; only the record, the briefing and the field notes uncommitted when it was written.

## Goal and scope

Goal 6 of the [roadmap](/docs/roadmap.md): walking and running play on the model and show the active muscles through the cycle; an animation is one data file described by a document; where a joint that they need cannot be moved, the app says so.

Excluded: goal 7; a pelvis that moves; TD-002's other doubts.

## Decisions and authorization

- Approval: the owner session, 2026-12-04: "I approve the plan for walking and running at plan-1 (`d168d2a`)". Begin with slice 0, then slice 1, and hand slice 1 over before running is begun. Agreement: [context](/docs/context.md#standing-working-agreement).
- Its answers: both sources for walking, facts only, each row citing heading or table; the pelvis, the trunk and the arms left and said under "Not shown"; running decided after its look at walking, no download now; TD-002's other doubts stay.
- Its additions, in full in the workspace's `approval.md`: a floor as a wish, the builder's to decline; poses a second measured drawn, at 380 by 719; five passages read with special care; `does` says where a muscle brakes; three links of a paused stride at the handover.
- Standing: the view never moves by itself; a slider over the stride; every slice ends in a pushed commit; evidence at 380 by 719 and a wide window; the sub-agents' three working folders stay.

## Acceptance criteria and plan

Approved at plan-1. Details and slices: the [plan](/docs/workstreams/active/feat-walking-running/plan.md).

- AC1, built: the right longus colli is in the model from Z-Anatomy, the audit counts it truly, the README's paragraph on the gap is gone.
- AC2, built: "Walking" can be chosen, played, paused and stepped by a slider over the stride, at the speed of life, half and a quarter; the marked muscles change with the stride on both legs.
- AC3, built: while a movement is chosen, only the view buttons and the person's hand move the view.
- AC4, built for walking: every angle and row of muscles names its source with heading or table, or says "set by the builder"; a test fails otherwise; the handover counts both.
- AC5, built for walking: the app lists what the movement needs and the model cannot do.
- AC6, written, not tried by a sub-agent yet: an animation is one data file; its document lets an agent with nothing else add one.
- AC7, not met as worded: poses a second are measured at every handover, drawn, at 380 by 719; the aim is 12 at the speed of life with "skeleton" and "muscles"; a miss is said.
- AC8: running as walking, if a source gives its angles; else not built, and said.
- AC9: `npm run check` and `npm run smoke` pass; tried at 380 by 719 and 1280 by 800.

Slices: 0 the longus colli; 1 walking from the side with the marks, then the look; 2 from the front; 3 running, sources first; 4 the document's trial and the handover.

## Evidence and unresolved risks

Slice 1, 2026-12-04, candidate `b26794b`. Earlier lines: the workspace's `sources.md` and Git.

- Open, the owner's: the floor shows that for the first quarter of its stride the landing foot hangs (103 mm at the landing) while the leaving foot stands. The chapter gives 30 degrees of the hip at the landing and 10 behind at the end of stance and does not say from where it counts. With every key of the hip 10 less, tried in the page, no foot is further than 34 mm from the floor. No text read says which is right. The file is as the chapter has it; the fault stands under "Not shown" and in the README. Measures: `sources.md`, "The hip's angle and the floor".
- Check: `npm run check` (255 tests) and `npm run smoke`. Basis: `b26794b`, local. Result: Passed.
- Check: tried by hand in the builder's browser pane. Scope: 380 by 719 and 1280 by 800, "skeleton" and "muscles"; real clicks on "Move", "Walking", "From the side", "Play", "Pause", "From the front", "Leave", the speed, a drag of the stride's slider; a link with a stride opened. Result: Passed; no error in the console; no sideways overflow. The view read before and after six seconds of play and after the drag: the same. Not tried: the skin and the other layers by hand, "A quarter", a phone, a weak machine. No reader trained in anatomy.
- Check: poses a second. Result: Pending. The builder's pane is not on a screen and draws about 2 frames a second whatever the page does (2.3 and 2.5 read in the panel). Measured there, working out a pose without drawing: median 34 ms with "skeleton" and "muscles", 62 ms with the skin, so at most 29 and 16 a second. The panel shows the drawn rate in a window that is seen.
- Count: 29 keys of angles: 19 from the chapter, 6 with the chapter's angle at a per cent set by the builder, 4 set by the builder (the toes after the heel has risen). 7 parts of the stride: 4 from Thompson, 3 of swing set by the builder. 20 rows of muscles, none set by the builder: 12 on both texts, 7 on the chapter, 1 on Thompson alone; 10 say how the muscle works, 5 of them braking. The time of a stride: set by the builder.
- Slice 0 looked at in the app, 1280 by 800: the right longus colli is found by search, before the neck's spine.
- Risk: no source for the angles of running or of the arms has been read.

## Human review and next gate

Next review: the owner session looks at slice 1 and answers the briefing's question.
