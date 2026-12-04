# Active workstream: feat-walking-running

State revision: build-1
Status: Implementing
Current gate: Slice 0, then slice 1, handed over for the owner session's look
Next action: Agent: slice 1, walking from the side with the marks, beginning with the pose in one call; hand it over before running is begun.
Workspace: /docs/workstreams/active/feat-walking-running/
Repository / branch: `open-human-body`, `dev/feat-walking-running`
Implementation base: `2e2fb79` (the main version after the release of 0.5.0 and its documents)
Snapshot observation: 2026-12-04, agent, local checkout at `d168d2a`; only this record uncommitted when it was written.

## Goal and scope

Goal 6 of the [roadmap](/docs/roadmap.md): walking and running play on the model and show the active muscles through the cycle; an animation is one data file described by a document; where a joint that they need cannot be moved, the app says so.

Excluded: anything of goal 7; a pelvis that moves; the other doubts of TD-002.

## Decisions and authorization

- Approval: the owner session, 2026-12-04: "I approve the plan for walking and running at plan-1 (`d168d2a`)". Begin with slice 0, then slice 1, and hand slice 1 over before running is begun. Agreement: [context](/docs/context.md#standing-working-agreement).
- Its answers: (1) Perry's chapter and Thompson's page: yes, for walking; only numbers and which muscle works when, each row citing heading or table; a row on Thompson alone says so; the README names both as free to read, not under an open licence, cited for facts. (2) The pelvis left, the trunk not moved, the arms still until a source is read, each under "Not shown". (3) Running is decided after its look at walking; no download now; it reads a data set's licence and size itself. (4) TD-002's other doubts stay; the register says the moment came and passed on its word.
- Its additions: a floor as a wish, the builder's to decline: try whether lifting the whole body so that the lower foot stands on a line is small; the amount is the app's and the README says so; else keep "no floor" under "Not shown" and report. Poses a second measured with the page in front and drawn, at 380 by 719. Read with special care, heading beside each: where iliacus works; tibialis posterior and the peroneals before terminal stance; the long flexors of the toes; rectus femoris about toe-off; the toes' angle in preswing. Where the source says a muscle works while it lengthens, `does` says so. At the handover: the link of a paused stride at three places.
- Standing: the view never moves by itself (the human, 2026-12-04); a slider over the stride (the human, 2026-12-01); every slice ends in a pushed commit; evidence at 380 by 719 and a wide window; the sub-agents' three working folders stay.

## Acceptance criteria and plan

Approved at plan-1. Details and slices: the [plan](/docs/workstreams/active/feat-walking-running/plan.md).

- AC1, built: the right longus colli is in the model from Z-Anatomy, the audit counts it truly, the README's paragraph on the gap is gone.
- AC2: "Walking" can be chosen, played, paused and stepped by a slider over the stride, at the speed of life, half and a quarter; the marked muscles change with the stride on both legs.
- AC3: while a movement is chosen, only the view buttons and the person's hand move the view.
- AC4: every angle and row of muscles names its source with heading or table, or says "set by the builder"; a test fails otherwise; the handover counts both.
- AC5: the app lists what the movement needs and the model cannot do.
- AC6: an animation is one data file; its document lets an agent with nothing else add one, tried by a sub-agent.
- AC7: poses a second are measured at every handover, drawn, at 380 by 719; the aim is 12 at the speed of life with "skeleton" and "muscles"; a miss is said.
- AC8: running as walking, if a readable source gives its angles or the human allows a data set; else not built, and said.
- AC9: `npm run check` and `npm run smoke` pass; tried at 380 by 719 and 1280 by 800.

Slices: 0 the longus colli; 1 walking from the side with the marks, then the look; 2 from the front; 3 running, sources first; 4 the document's trial and the handover.

## Evidence and unresolved risks

- Measured, 2026-12-04, at `45e249e`, hidden pane, "skeleton" and "muscles": a pose of both legs by six calls takes 239 ms; a limb bent once about 20 ms (leg), 11 ms (arm). Not the evidence for AC7.
- Risk: no source for the angles of running or of the arms has been read.
- Slice 0, 2026-12-04, in the commit that carries this line: the right longus colli taken from Z-Anatomy with the Blender in the local cache, no download; model 3,022 parts, parts revision `5b95150a4ca3`. Its box mirrors the three left parts (y 1.390 to 1.551 m). The audit's pair now holds for the left side only; the neck's bending forwards has a row for each side, cited from `gray-passages.md` (p. 292), not from the book, and not compared with a book of today. Check: `npm run check` (233 tests) and `npm run smoke`, local, Passed. Not looked at in the app yet.
- Not checked yet: the pose in one call.

## Human review and next gate

Next review: the owner session looks at slice 1.
