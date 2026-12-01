# No active workstream

State revision: closed-3
Status: Completed
Next action: Agent: plan the next goal, Movement, and hand the plan to the owner session before building.

Last outcome: the second pass of the complete body. An audit of the model against all of Z-Anatomy and against the standard list; 1,331 parts from Z-Anatomy, among them the muscles of the face and all twelve cranial nerves; 32 parts drawn by hand; a search that finds a structure under its other names. Accepted candidate `ce4f33ae02866de5f1f353a0ab127c5407127004`, accepted by the owner session on 2026-12-01 after the human's look. Archive: [workstream](/docs/workstreams/archive/2026/2026-12-01-feat-complete-body-second-pass/workstream.md), [verification](/docs/workstreams/archive/2026/2026-12-01-feat-complete-body-second-pass/verification.md).

Release plan of that outcome: the public site, version 0.3.0, by the [release runbook](/docs/ops/release.md), on the owner session's word of 2026-12-01. Release receipts: annotated `live-*` tags; ask Git what is live.

## For the next goal

The owner session's request of 2026-12-01, with the human's words in it, defines Movement:

- The human: "movement should clearly visualize working and disabled muscles and ligaments. users should be able to move manually body parts and see how muscles work. i think movement should be enabled by toggle as another mode, so that the free fly mode remained usable."
- The owner session: the plan is a review point, handed over before building. It must say which joints and movements are in, how parts follow a moving bone, where the table of muscles and ligaments for each movement comes from, and how a person without training reads the display. It must name an outside reference for which muscles work and which ligaments tighten; a new download needs the human's word. Movements, limits and roles belong in documented data files that another agent can extend. Typical and measured must be told apart. The owner session accepts with its own sample of movements, written before it reads the table.

What the model gives to build on: every part is one mesh with a name, a side, a group and a box; no part has a skeleton or weights; bones, muscles, vessels and nerves of a limb are separate meshes that do not know of one another. `docs/dev/architecture.md` and `docs/dev/data-pipeline.md` describe app and data.

Open postponed problems: [debt register](/docs/techdebt.md).
