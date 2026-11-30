# Active workstream: feat-explorable-body-viewer

State revision: candidate-1.1
Status: Ready for user validation
Current gate: Acceptance by the owner session
Next action: Owner session: accept the result or return it, and decide how to fill the gaps of the source data. Then agent: close out; merge and release on the owner session's word.
Workspace: /docs/workstreams/active/feat-explorable-body-viewer/
Repository / branch: `open-human-body`, `dev/feat-explorable-body-viewer`
Implementation base: `9c8dc2589727a9733305a420cc6e2720ad1f5b4f`
Candidate: `70d200a245e6dd6d2980355cb91de5caf9bcf515`

## Goal and scope

[Roadmap](/docs/roadmap.md) goal 1, the explorable body: the whole body from open data in the browser, with layers, search, selection and a camera that flies anywhere.

Included: project initialization as [start](/docs/framework/start.md) describes; a repeatable data build from BodyParts3D; the viewer; installation from the repository link on any operating system; automatic checks; the first release to the public site.

Excluded: moving body parts and animations (goals 2 and 3); any data source other than BodyParts3D.

## Decisions and authorization

- Request: the owner's kickoff task, 2026-11-30, relayed by the starting session; direct execution without plan approval. Agreement: [context](/docs/context.md#standing-working-agreement).
- Agreement: corrected by the human's own message in this session, 2026-12-01. The starting session is the project's owner and accepts results; the agent is the builder ([context](/docs/context.md#standing-working-agreement)). This closes the question of the relayed agreement.
- Open, owner session: how to fill the gaps of the source data. Proposal, not a decision: stay with credit-only data and let the agent add the missing structures as simplified, clearly marked drawings. The alternative, share-alike data (Z-Anatomy or the Open 3D Model, CC BY-SA 4.0, read on their pages 2026-11-30), needs the owner session's word and, as a download beyond the named ones, the human's; its inner ear is non-commercial and would stay out.
- Open, owner session: confirm the goals of the [roadmap](/docs/roadmap.md) and their order; they are the agent's proposal.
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
- [ ] Release 0.1.0 to GitHub Pages and its receipt: after acceptance, on the owner session's word.

Agent execution after acceptance: record it as the owner session's, with its date; [close](/docs/framework/close.md) on this branch. On the owner session's word to merge: mark the pull request ready and merge. On its word to release: enable GitHub Pages with the Actions source, release with the [runbook](/docs/ops/release.md), check criterion 6 on the public site, tag the receipt. Then plan roadmap goal 2.

## Evidence and unresolved risks

Detail: [verification](/docs/workstreams/active/feat-explorable-body-viewer/verification.md). Summary for the candidate:

- Criterion 1: Passed on GitHub's Linux, Windows and macOS machines (install, type check, 62 tests, build, serving) for `0f7088a`, which is the candidate plus documents only. In the candidate's own run GitHub cancelled the queued macOS job before it started. `npm install` and `npm run dev` from a fresh clone: Passed on the development machine (Windows) for `4243f11`.
- Criteria 2, 3 and 5: Passed in the agent's browser with real clicks and keys.
- Criterion 4: Passed with a limit: the source has no eardrum or inner ear, so "inside the ear" is the bony canal.
- Criterion 6: Pending; nothing is released.
- Independent review by a sub-agent of `a682908`, read-only: criteria met by reading; 11 defects, none in the data build or in security. All supported ones are fixed in the candidate and re-checked; reported evidence, see the verification file.
- Pending: Firefox, Safari, a weak laptop, a phone with touch, a screen reader. Drawing speed was measured on a strong graphics card only (3.9 ms a frame).
- Verified current behavior: BodyParts3D 4.0 has no nerves outside the head, no spinal cord, no lung tissue, no middle or inner ear. The app and the README say so.

Downloads and tools: [data sources](/docs/data-sources.md). Framework observations: [field notes](/docs/field-notes.md).

## Human review and next gate

The owner session's acceptance and its answer on the data gaps. The agent tried the result in its own browser: layers, search for "heart", the places "Inside the nose" and "Brain". To try it before the release: clone the branch, run `npm install` and `npm run dev`, open the printed address.
