# Active workstream: feat-walking-running

State revision: handover-1
Status: Ready for user validation
Current gate: Walking, the guide and the right longus colli are handed over. The result waits for the owner session's acceptance, after the human has had the chance to look.
Next action: Owner session: its look at slice 4 and at the rescoped documents; then acceptance and its words to merge and to release. Human: a look, if wanted. Agent: nothing on this result until then.
Workspace: /docs/workstreams/active/feat-walking-running/
Repository / branch: `open-human-body`, `dev/feat-walking-running`
Implementation base: `2e2fb79` (the main version after the release of 0.5.0 and its documents)
Result under review: the code at `5096198`; the commit that carries this record adds documents only.
Snapshot observation: 2026-12-04, agent, local checkout at `5096198`, this handover's documents uncommitted.

## Goal and scope

Goal 6 of the [roadmap](/docs/roadmap.md), as the owner session rescoped it on 2026-12-04: walking plays on the model and shows the active muscles through the stride; an animation is one data file described by a guide that an agent with nothing else has tried; the right longus colli is in the model; where a joint that walking needs cannot be moved, the app says so.

Excluded: running, now goal 9 of the roadmap; goal 7; a pelvis that moves; TD-002's other doubts.

## Decisions and authorization

- Approval: the owner session, 2026-12-04: "I approve the plan for walking and running at plan-1 (`d168d2a`)". Its answers and additions: the workspace's `approval.md`.
- The owner session, 2026-12-04, after its looks at `21aa416` and `2efd9ea`: slices 1 and 2 pass; the floor stays; confirmed: the hip 10 less than the chapter, the 4 degrees sideways not drawn, the arms still. Slice 4's movement is not shipped.
- The same message: it means to accept walking alone and have it released as 0.6.0; running becomes a goal of its own, begun when its angles and its muscles both have a source; AC8 moves there; the documents change with this handover. Its acceptance and its words to merge and to release come after this handover and after the human has had the chance to look. None is given yet.
- No download: the human's word on the data set has not come.
- Standing: the view never moves by itself; the sub-agents' three working folders stay.

## Acceptance criteria

Approved at plan-1; details: the [plan](/docs/workstreams/active/feat-walking-running/plan.md). Each is built; what was checked is below.

- AC1: the right longus colli is in the model from Z-Anatomy; the audit counts it truly.
- AC2: "Walking" can be chosen, played, paused and stepped by a slider, at the speed of life, half and a quarter; the marked muscles change with the stride on both legs.
- AC3: while a movement is chosen, only the view buttons and the person's hand move the view.
- AC4: every angle and row of muscles names its source with heading or table, or says "set by the builder"; a test fails otherwise.
- AC5: the app lists what walking needs and the model cannot do.
- AC6: an animation is one data file with a guide; tried once by a sub-agent with nothing else.
- AC7: poses a second are measured, drawn, at 380 by 719; the aim is 12.
- AC8: moved to goal 9 with what was learned (`sources.md`, "Running: what goal 9 takes over").
- AC9: `npm run check` and `npm run smoke` pass; tried at 380 by 719 and 1280 by 800.

## Evidence and unresolved risks

2026-12-04. Measures and what was read: `sources.md`; the trial: `guide-trial.md`. Earlier lines: Git.

- Check: `npm run check` (255 tests) and `npm run smoke`. Basis: `5096198` with this handover's documents, local. Result: Passed. The host's jobs: ask the host.
- Check: real clicks in the builder's pane at `5096198`, "skeleton" and "muscles", at 380 by 719 and 1280 by 800: "Move", "Walking", "From the side", "Play", "Pause", "Leave"; the view the same before and after the play; no sideways overflow; a link at 40 per cent opens at 40. Result: Passed; no error in the console. Tried earlier, not again: "From the front" (`c571519`); the speeds and a drag of the slider (`b26794b`).
- Check: poses a second, drawn, 380 by 719. Result: Passed by the owner session, 21 at `21aa416` and 22 at `2efd9ea`. Not measured at `5096198`, whose floor reckons with more bones; the builder's pane is not on a screen.
- Check, AC6: a sub-agent with the guide at `5288779` and an invented text added "Marching on the spot" in about ten minutes without reading code; checks passed at its first run. Result: Passed with a qualification: it wrote down 24 stumbles. One was a fault of the app: a movement opened by link with one leg straight drew the body 35 cm through the floor; mended and tried again by link. The guide is mended and was not tried again.
- The hip: no readable text states from where the chapter counts; its keys are the chapter's less 10, set by the builder. Measured: the landing foot 28 mm above the floor at the landing, standing from 8 per cent; it leaves at about 57 where the texts have 62; no foot further than 36 mm from the floor.
- Count: 29 keys of angles: 15 from the chapter, 4 with the chapter's angle at a per cent set by the builder, 10 set by the builder (6 of the hip, 4 of the toes). 7 parts of the stride: 4 from Thompson, 3 set by the builder. 20 rows of muscles, none set by the builder: 12 on both texts, 7 on the chapter, 1 on Thompson alone. The time of a stride: set by the builder.
- Not verified: anatomy by anyone trained; the skin and the other layers by hand; a phone; a weak machine.
- Left, and said: a link pasted into a tab that already shows the app changes nothing until the page is loaded again. The arms stay still; the 4 degrees sideways are not drawn.

## Human review and next gate

Next review: the owner session's look, the human's chance to look, then the owner session's acceptance. Merging and a release wait for its words.
