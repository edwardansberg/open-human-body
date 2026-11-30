# Active workstream: feat-explorable-body-viewer

State revision: plan-1
Status: Implementing
Current gate: Build and check the explorable body
Next action: Agent: finish the viewer, its checks and documents; then hand over at the acceptance point below.
Repository / branch: `open-human-body`, `dev/feat-explorable-body-viewer`
Implementation base: `9c8dc2589727a9733305a420cc6e2720ad1f5b4f`
Snapshot observation: 2026-11-30, agent, local checkout. HEAD `9c8dc25` on `main`, clean, no other branch or worktree; the tree equals the framework template `v0.9.0`.

## Goal and scope

[Roadmap](/docs/roadmap.md) goal 1, the explorable body: the whole body from open data in the browser, with layers, search, selection and a camera that flies anywhere.

Included: project initialization as [start](/docs/framework/start.md) describes; a repeatable data build from BodyParts3D; the viewer; installation from the repository link on any operating system; automatic checks; the first release to the public site.

Excluded: moving body parts and animations (goals 2 and 3); any data source other than BodyParts3D.

## Decisions and authorization

- Request: the owner's kickoff task, 2026-11-30, relayed by the starting session. It asks for direct execution without plan approval. Agreement: [context](/docs/context.md#standing-working-agreement).
- Open, owner: confirm the agreement in this session. Until then the agent does not accept, merge, release or change repository settings ([context](/docs/context.md#constraints-and-open-decisions)).
- Open, owner: the gaps of the source data, see "Evidence".
- Decided by the agent, reversible: TypeScript, Vite and three.js; plain HTML interface without a framework; the built model (about 7 MB) is committed, so that installing needs no data download; the 145 MB source download is needed only to rebuild.
- Data licence: BodyParts3D 4.0 is CC BY 4.0, credit only (licence page of the Life Science Database Archive, updated 2025-02-27, read 2026-11-30). No share-alike data is used.

## Acceptance criteria and plan

Human-facing scope. The result is acceptable when:

1. A fresh clone runs with `npm install` and `npm run dev` on Windows, macOS and Linux.
2. Each of the layers skeleton, muscles, nervous system, vessels and organs switches on and off.
3. A part found by search can be selected; a click in the view selects the part under the cursor.
4. The camera reaches the inside of the nose and of the ear canal.
5. The app names the data source and its licence.
6. The released site shows the same result.

Packages:

- [ ] Initialization: upstream files removed, context, agreement, roadmap, field notes. Evidence: this branch.
- [ ] Data build: `npm run data:fetch`, `npm run data:build`. Evidence: build log, index integrity test.
- [ ] Viewer: layers, search, selection, navigation, places, link state, scripting API. Evidence: checks in the agent's browser.
- [ ] Checks: type check, unit tests, build; a workflow that runs them on three operating systems.
- [ ] Documents: README, architecture, data pipeline, scripting API, data sources.
- [ ] Release 0.1.0 to GitHub Pages by a manually started workflow; receipt `live-<date>`.

Agent execution: next, tests and documents, then the cross-platform workflow on the draft pull request. Assumption: 1,650 separate meshes draw fast enough on an ordinary laptop; test: frame time in the browser; fallback: merge parts per group into batches. Recovery: every step is a commit on this branch.

## Evidence and unresolved risks

- Verified current behavior, 2026-11-30: the source has 2,234 mesh files with 6,681,030 triangles; the build derives 1,658 named parts and 989,958 triangles in six layer files, 7.3 MB.
- Verified current behavior: BodyParts3D 4.0 has no peripheral nerves and no spinal cord (the nervous layer is the brain and the nerves of the eye), no lung tissue (airways and lung vessels only) and no middle or inner ear (outer ear and the bony canal only). The model is of one adult male.
- Open decision, owner: how to fill these gaps. Other open data needs a new download and, for the most complete set (Z-Anatomy), a share-alike licence.

Downloads and tools, with source, size and licence: [data sources](/docs/data-sources.md).

## Human review and next gate

Next: the agent's acceptance check against the six criteria, once the owner has confirmed the agreement. The owner tries the result on the public site after the release.
