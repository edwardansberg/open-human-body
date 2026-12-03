# Technical Debt Register

Status: Two items, 2026-12-01

Last substantive update: 2026-12-04, the longus colli added to TD-002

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
Problem and impact: the owner session's notes from its acceptance check, none of which blocked. (1) The inferior papillary muscle of the left ventricle, taken from Z-Anatomy, lies 49 % on the lateral papillary muscle from BodyParts3D and may be the same muscle; `other-names.json` calls the superior one "lateral". (2) Three reviewed pairs are doubted: right superior lobar bronchus = right main bronchus proper; parieto-occipital artery = medial occipital artery; uvula of palate = uvular muscle. (3) The hand-made patellar ligament widens toward the tibia; a real one narrows. (4) The audit prints "Left atrium, left", the side twice. (5) Seen by the owner session on 2026-12-02: "left flexor pollicis brevis" lies on the body's right side and "right flexor pollicis brevis" on its left, while the two heads of each are on their own sides; and "right fibular vein" is one part that reaches across both legs. The Move mode goes by where a point lies, not by the name, so both move rightly; the search and the list show the wrong side. (6) Owner session, 2026-12-04: the model has the longus colli on the left side only (three parts of BodyParts3D; the set "zone of longus colli" has no side). The pair "Longus colli muscle" = "zone of longus colli" in `same-as.json` makes the audit count the right one as in the model, so the right one was never taken from Z-Anatomy. The README names the gap by hand; the neck's rows leave the muscle out. Not ordered; the owner session decides it with the next goal ([archive](workstreams/archive/2026/2026-12-04-feat-movement-second-part/workstream.md)).
Accepted remedy: look at each when the data is next worked on; change the pair, the part or the print.
Reason for postponement: none changes what a user sees much, and movement comes first (owner session, 2026-12-01).
Revisit trigger: the next change to `tools/audit/` or `tools/data/`.
Evidence: the owner session's message of 2026-12-01, quoted in the [archive](workstreams/archive/2026/2026-12-01-feat-complete-body-second-pass/workstream.md); `tools/audit/same-as.json`; `docs/audit/same-place.md`.
Dependencies and cautions: nobody with anatomical training has read the pairs.

## Resolved or Closed Debt

No items yet.
