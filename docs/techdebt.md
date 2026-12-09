# Technical Debt Register

Status: Three items, 2026-12-09

Last substantive update: 2026-12-09, TD-003 added: the pelvis's lean in running is one number set by the builder

Authority: Accepted deferred recommendations; not implementation authorization

Contract: [Document Contracts](framework/documents.md#techdebtmd)

## Active Debt

### TD-001: The model is not complete

State: Deferred
Area: model data
Date: 2026-12-01
Problem and impact: the model lacks structures of the body. The audit counts them against Terminologia Anatomica: at model `e731ab26d628`, 1,407 of 2,975 structures, about 440 of them named branches of nerves and vessels; besides these, everything of a female body, the inside of the kidney and the finer parts of the brain. A user who looks for one of them finds nothing, or finds the part that holds it.
Accepted remedy: none now. The list is the audit, [docs/audit](audit/README.md), regenerated with every change of the data; the README states the lack with the audit's numbers, and both must be true at every release.
Reason for postponement: the human, 2026-12-01: "it is enough to keep those small missing pieces noted and their lack communicated"; movement comes first. No third pass by hand now (owner session, 2026-12-01).
Revisit trigger: a new open source of data; a user who needs a missing structure; before version 1.0.
Evidence: `docs/audit/standard-list.md`; `tools/data/other-names.json`, section `notDrawn`; [archive](workstreams/archive/2026/2026-12-01-feat-complete-body-second-pass/workstream.md).
Dependencies and cautions: for about a dozen structures the reason given is only "neither source has it", which says why it was not taken and not why it was not drawn (owner session). The organs of a female body need a second variant of the model. Drawing by hand without a source to follow is a guess; say so on the part.

### TD-002: Doubts about single parts and pairs

State: Deferred
Area: model data, audit
Date: 2026-12-01
Problem and impact: the owner session's notes from its acceptance check, none of which blocked. (1) The inferior papillary muscle of the left ventricle, taken from Z-Anatomy, lies 49 % on the lateral papillary muscle from BodyParts3D and may be the same muscle; `other-names.json` calls the superior one "lateral". (2) Three reviewed pairs are doubted: right superior lobar bronchus = right main bronchus proper; parieto-occipital artery = medial occipital artery; uvula of palate = uvular muscle. (3) The hand-made patellar ligament widens toward the tibia; a real one narrows. (4) The audit prints "Left atrium, left", the side twice. (5) Seen by the owner session on 2026-12-02: "left flexor pollicis brevis" lies on the body's right side and "right flexor pollicis brevis" on its left, while the two heads of each are on their own sides; and "right fibular vein" is one part that reaches across both legs. The Move mode goes by where a point lies, not by the name, so both move rightly; the search and the list show the wrong side.
Accepted remedy: look at each when the data is next worked on; change the pair, the part or the print.
Reason for postponement: none changes what a user sees much, and movement comes first (owner session, 2026-12-01).
Revisit trigger: the next change to `tools/audit/` or `tools/data/` after 2026-12-04. That moment came once, on 2026-12-04, when the right longus colli was taken from Z-Anatomy; the owner session's word of that day: the other doubts stay as they are, they are no part of walking and running.
Evidence: the owner session's message of 2026-12-01, quoted in the [archive](workstreams/archive/2026/2026-12-01-feat-complete-body-second-pass/workstream.md); `tools/audit/same-as.json`; `docs/audit/same-place.md`.
Dependencies and cautions: nobody with anatomical training has read the pairs.

### TD-003: Running's hip is counted by one number that is not measured

State: Deferred
Area: predefined movements, running
Date: 2026-12-09
Problem and impact: the data set counts the hip as the thigh against the pelvis, a runner's pelvis leans forward, and the model's stands upright. `src/content/animations/running.json` takes 14 degrees off the hip's whole curve, a number set by the builder (`tools/running/keys.mjs`, `COUNT`). With it the drawn body's height differs from the height that the runners' force gives by up to 35 mm through stance, the body rises and falls 30 mm in a stride where the force says 80, and the heel is drawn 17 to 18 mm off the floor in the middle of stance. The thigh goes 3.5 degrees past the model's hip limit, which the file says. A user sees a runner whose body hardly rises and whose heel hangs; the app says so under "Not shown".
Accepted remedy: none now. The way to replace the number by a measure: the marker files of the same data set at 3.5 m/s and its standing trials, 164 MB, same licence, and a tool that works the pelvis's lean at every per cent out of the markers, proved by finding the processed files' angles again. Then the count is a curve of these runners and not a number. The download is the human's to allow.
Reason for postponement: the owner session, 2026-12-09: "One number now, not the marker files", with "the marker files into the debt register as the way to replace the number by a measure. No new download is asked of the human." What the marker files would gain is not measured. Two sub-agents reckoned a pelvis whose lean changes, in stiff-links models of their own and with the hip held: their variants gave 19.6 to 68 mm for the height's largest difference, and the one whose swing of the lean lies inside the study that was read gave 24.1 mm. That reckoning is not comparable with the 35 mm measured in the app.
Revisit trigger: the pelvis becomes a joint of the model; a user or the owner finds the running body's height misleading; before version 1.0.
Evidence: [evidence](workstreams/active/feat-running/evidence.md), "Slice 2, the hip's count"; `docs/workstreams/active/feat-running/trial/running-file-rows.txt`.
Dependencies and cautions: why the height does not fit is not established: no shoe, a pelvis that neither leans more at the landing nor drops to the side, the body's centre against the pelvis, and the ankle's zero were not told apart. A measured lean may leave most of the misfit. The paths in this entry move when the workstream is archived.

## Resolved or Closed Debt

No items yet.
