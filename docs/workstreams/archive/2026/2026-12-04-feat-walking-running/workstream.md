# Active workstream: feat-walking-running

State revision: closed-1
Status: Completed
Current gate: None; closed
Next action: None for this goal. The owner session named the next one: goal 9, running.
Workspace: /docs/workstreams/archive/2026/2026-12-04-feat-walking-running/
Repository / branch: `open-human-body`, `dev/feat-walking-running`
Implementation base: `2e2fb79` (the main version after the release of 0.5.0 and its documents)
Accepted result: `e46ef4d`; its code is that of `5096198`, and the two commits after it change documents only.
Snapshot observation: 2026-12-04, agent, local checkout at `e46ef4d` with the closeout uncommitted.

## Goal and scope

Goal 6 of the [roadmap](/docs/roadmap.md), as the owner session rescoped it on 2026-12-04: walking plays on the model and shows the active muscles through the stride; an animation is one data file described by a guide that an agent with nothing else has tried; the right longus colli is in the model; where a joint that walking needs cannot be moved, the app says so.

Excluded: running, now goal 9 of the roadmap; goal 7; a pelvis that moves; TD-002's other doubts.

## Decisions and authorization

- Approval: the owner session, 2026-12-04: "I approve the plan for walking and running at plan-1 (`d168d2a`)". Its answers and additions: the workspace's `approval.md`.
- The owner session, 2026-12-04, after its looks at `21aa416` and `2efd9ea`: slices 1 and 2 pass; the floor stays; confirmed: the hip 10 less than the chapter, the 4 degrees sideways not drawn, the arms still. Slice 4's movement is not shipped.
- The same message: it means to accept walking alone and have it released as 0.6.0; running becomes a goal of its own, begun when its angles and its muscles both have a source; AC8 moves there; the documents change with this handover. Its acceptance and its words to merge and to release came after the handover: below, "Human review and outcome".
- The data set for running: the human allowed its download on 2026-12-04, as the owner session reports; it belongs to goal 9, and nothing was downloaded in this goal.
- Standing: the view never moves by itself; the sub-agents' three working folders stay.

## Acceptance criteria

Approved at plan-1; details: the [plan](/docs/workstreams/archive/2026/2026-12-04-feat-walking-running/plan.md). Each is built; what was checked is below.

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

- Check: `npm run check` (255 tests) and `npm run smoke`. Basis: `5096198` with the handover's documents, local; again `npm run check` at `e46ef4d`; both again with the closeout, version 0.6.0. Result: Passed. The host's jobs: ask the host.
- Check: real clicks in the builder's pane at `5096198`, "skeleton" and "muscles", at 380 by 719 and 1280 by 800: "Move", "Walking", "From the side", "Play", "Pause", "Leave"; the view the same before and after the play; no sideways overflow; a link at 40 per cent opens at 40. Result: Passed; no error in the console. Tried earlier, not again: "From the front" (`c571519`); the speeds and a drag of the slider (`b26794b`).
- Check: poses a second, drawn, 380 by 719. Result: Passed by the owner session, 21 at `21aa416` and 22 at `2efd9ea`. Not measured at `5096198`, whose floor reckons with more bones; the builder's pane is not on a screen.
- Check, AC6: a sub-agent with the guide at `5288779` and an invented text added "Marching on the spot" in about ten minutes without reading code; checks passed at its first run. Result: Passed with a qualification: it wrote down 24 stumbles. One was a fault of the app: a movement opened by link with one leg straight drew the body 35 cm through the floor; mended and tried again by link. The guide is mended and was not tried again.
- The hip: no readable text states from where the chapter counts; its keys are the chapter's less 10, set by the builder. Measured: the landing foot 28 mm above the floor at the landing, standing from 8 per cent; it leaves at about 57 where the texts have 62; no foot further than 36 mm from the floor.
- Count: 29 keys of angles: 15 from the chapter, 4 with the chapter's angle at a per cent set by the builder, 10 set by the builder (6 of the hip, 4 of the toes). 7 parts of the stride: 4 from Thompson, 3 set by the builder. 20 rows of muscles, none set by the builder: 12 on both texts, 7 on the chapter, 1 on Thompson alone. The time of a stride: set by the builder.
- Not verified: anatomy by anyone trained; the skin and the other layers by hand; a phone; a weak machine.
- Left, and said: a link pasted into a tab that already shows the app changes nothing until the page is loaded again. The arms stay still; the 4 degrees sideways are not drawn.

- After the handover, two texts on running were read on the owner session's word: `sources.md`, "Two texts read on 2026-12-04". They belong to goal 9.

## Human review and outcome

The owner session accepted the result on 2026-12-04: "I accept walking at `e46ef4d`, and give you the word to merge and the word to release as version 0.6.0; the human has allowed the data set; running is next, as goal 9, after the release." And of the acceptance: "Goal 6, which is walking, the guide and the right longus colli, is accepted at `e46ef4d`; the code is that of `5096198`, and the two commits after it change documents only, which I checked."

Its basis, as it gives it: its own checks at `b0d1b11` on a clean copy, `npm run check` (255 tests) and `npm run smoke`. At 380 by 719 by real clicks: play, pause, a click and a drag of the stride's slider; the view unchanged. At 1280 by 800: play, pause and "Leave", which brought the body to rest and the joints' sliders back; nothing over the side. Drawn poses a second: not measured at this commit, because its pane was not on a screen; working out one pose took 49 ms, so at most 20 a second, and 22 were drawn at `2efd9ea`. Not tried by the owner session, in its words: the skin, the two slower speeds, a phone. Of the human: "The human has had the preview since slice 2 and was told that I do not wait for a look; no objection came."

Development outcome: walking in the Move mode with the working muscles marked through the stride and a floor under the feet; the guide for a new animation, tried once by an agent with nothing else; the right longus colli. Running was taken out by the owner session and is goal 9. Result `e46ef4d33f1c0a1355ba06835f290fb45e828462` (the code of `5096198`), accepted by the owner session, 2026-12-04.
Release plan: the public site on GitHub Pages, version 0.6.0. The agent releases on the owner session's word of 2026-12-04, with the [release runbook](/docs/ops/release.md) and its checks, and names in the receipt what is known to be poor or unproven: the list "Not shown"; the hip counted 10 degrees less than the chapter, with nothing under it but the floor; the count of angles and parts set by the builder; that the mended guide was not tried again; that no drawn rate was measured at the released commit; that nobody trained in anatomy has read the rows.
Release receipts: annotated `live-*` tags.

Follow-ups, none of them authorized by this record:

- Running: goal 9 of the [roadmap](/docs/roadmap.md), named next by the owner session. What this goal learned of its sources: `sources.md`, "Running: what goal 9 takes over".
- Not shown, and the app says so: the pelvis stands still; the body walks on the spot; the feet meet the floor only nearly (the landing foot about 3 centimetres above it at the landing, toe-off at about 57 per cent where the texts have 62); the arms do not swing; the trunk and the head do not move; the leg moves forwards and back only.
- Set by the builder, without a text under it: the hip's six angles, the chapter's less 10 degrees, checked by the floor alone; the toes' four angles; the per cent of four more angles; three of the seven parts of the stride; the time of a stride, 1.1 seconds.
- A text that says by how much the hip against the pelvis and the thigh against the upright differ in walking was not found. Novacheck's review names both counts and gives no number.
- The mended guide was not tried again by a new agent. The trial's movement is kept in `trial/` and is not shipped.
- A link pasted into a tab that already shows the app changes nothing until the page is loaded again. So for every field of a link since the first release; a small change of its own.
- Poses a second, drawn, were not measured at the accepted commit.
- The sub-agents' three working folders under `.claude/worktrees`: removing them is the human's.
- A phone; a weak machine; the skin and the other layers while walking; a look by someone trained in anatomy.
