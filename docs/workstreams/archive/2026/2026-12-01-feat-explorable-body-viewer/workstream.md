# Workstream: feat-explorable-body-viewer

State revision: closeout-1
Status: Completed
Current gate: None; closed on 2026-12-01
Next action: None for this workstream. Follow-ups are listed at the end.
Workspace: this directory
Repository / branch: `open-human-body`, `dev/feat-explorable-body-viewer`
Implementation base: `9c8dc2589727a9733305a420cc6e2720ad1f5b4f`
Accepted candidate: `70d200a245e6dd6d2980355cb91de5caf9bcf515`

## Goal and scope

[Roadmap](/docs/roadmap.md) goal 1, the explorable body: the whole body from open data in the browser, with layers, search, selection and a camera that flies anywhere.

Included: project initialization as [start](/docs/framework/start.md) describes; a repeatable data build from BodyParts3D; the viewer; installation from the repository link on any operating system; automatic checks; the first release to the public site.

Excluded: moving body parts and animations (goals 2 and 3); any data source other than BodyParts3D.

## Decisions and authorization

- Request: the owner's kickoff task, 2026-11-30, relayed by the starting session; direct execution without plan approval. Agreement: [context](/docs/context.md#standing-working-agreement).
- Agreement: corrected by the human's own message in this session, 2026-12-01. The starting session is the project's owner and accepts results; the agent is the builder ([context](/docs/context.md#standing-working-agreement)). This closes the question of the relayed agreement.
- Decided by the owner session, 2026-12-01: the gaps of the source data become a goal of their own, "Complete body": real shapes wherever open data has them, hand-made ones, marked as schematic, where it has none. Not part of this workstream.
- Decided by the owner session, 2026-12-01: the roadmap's goals and order are confirmed, with "Complete body" inserted as goal 2.
- Decided by the agent, reversible: TypeScript, Vite, three.js; plain HTML interface; the built model (14 MB) is committed, the 145 MB source download is needed only to rebuild; commits use the GitHub no-reply identity.
- Data licence: BodyParts3D 4.0 is CC BY 4.0, credit only (licence page updated 2025-02-27, read 2026-11-30).

## Acceptance criteria and plan

The result is acceptable when:

1. A fresh clone runs with `npm install` and `npm run dev` on Windows, macOS and Linux.
2. Each of the layers skeleton, muscles, nervous system, vessels and organs switches on and off.
3. A part found by search can be selected; a click in the view selects the part under the cursor.
4. The camera reaches the inside of the nose and of the ear canal.
5. The app names the data source and its licence.
6. The released site shows the same result.

- [x] Initialization: upstream files removed; context, agreement, roadmap, field notes.
- [x] Data build: 1,658 parts, 2.3 million triangles, six layer files.
- [x] Viewer: layers and groups, search, selection, see-through, navigation, places, link state, scripting API.
- [x] Checks: type check, tests, build and a serving check, on three operating systems.
- [x] Documents: README, architecture, scripting API, data pipeline, adding a place, data sources, release runbook.
- Release 0.1.0 to GitHub Pages and its receipt: moved to the release plan below; the owner session accepted the candidate for release.

Agent execution: complete. Closeout on this branch followed [close](/docs/framework/close.md).

## Evidence and unresolved risks

Detail: [verification](verification.md). Summary for the accepted candidate:

- Criterion 1: Passed on GitHub's Linux, Windows and macOS machines (install, type check, 62 tests, build, serving) for `0f7088a`, which is the candidate plus documents only. In the candidate's own run GitHub cancelled the queued macOS job before it started. `npm install` and `npm run dev` from a fresh clone: Passed on the development machine (Windows) for `4243f11`.
- Criteria 2, 3 and 5: Passed in the agent's browser with real clicks and keys.
- Criterion 4: Passed with a limit: the source has no eardrum or inner ear, so "inside the ear" is the bony canal.
- Criterion 6: a check on the live site, so it belongs to the release plan below, as [close](/docs/framework/close.md) provides.
- Independent review by a sub-agent of `a682908`, read-only: criteria met by reading; 11 defects, none in the data build or in security. All supported ones are fixed in the candidate and re-checked; reported evidence, see the verification file.
- Not checked, by the agent or the owner session: Firefox, Safari, a weak laptop, a phone with touch, a screen reader. Drawing speed was measured on a strong graphics card only (3.9 ms a frame).
- Verified current behavior: BodyParts3D 4.0 has no nerves outside the head, no spinal cord, no lung tissue, no middle or inner ear. The app and the README say so.

Downloads and tools: [data sources](/docs/data-sources.md). Framework observations: [field notes](/docs/field-notes.md).

## Acceptance and closeout

Accepted by the owner session on 2026-12-01, by its message to the agent. Reported by the owner session: it tried the result on Windows from a fresh clone of the branch at `654abf2`; `npm install` took 16 seconds, `npm run check` passed with 62 tests, and in `npm run dev` it switched layers, found and selected the left femur by search, selected a part by a click, and visited "Inside the nose" and "Inside the ear"; the app names its source and licence. It did not try other browsers, a phone or a weak computer.

Development outcome: the explorable body as scoped above, candidate `70d200a245e6dd6d2980355cb91de5caf9bcf515`, accepted by the owner session, 2026-12-01.
Release plan: the public site on GitHub Pages. The agent releases on the owner session's word of 2026-12-01, with the [release runbook](/docs/ops/release.md); the checks afterwards are the runbook's, which cover criterion 6.
Release receipts: annotated `live-*` tags.

Follow-ups, none of them authorized by this record:

- Roadmap goal 2, "Complete body".
- The unchecked browsers and devices above.
- A way to show depth inside cavities; the ear canal looks flat under the camera's lamp.
