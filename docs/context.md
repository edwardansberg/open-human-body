# Project Context

Status: Initialized 2026-11-30; agreement corrected 2026-12-01

## Purpose and boundaries

Open Human Body is an open-source 3D model of the human body that runs in a browser. The owner session's description of 2026-11-30, in its words, not the human's: complete and explorable, with skeleton, muscles, nervous system, vessels and organs. A user can switch layers, search and select parts, and fly the camera anywhere, also inside nose or ear. A user can move body parts and see which muscles work and which are stretched. Predefined animations, such as walking and running, show the active muscles. An AI agent must be able to extend the app from its documents, for example add an animation, and to install and run it on any operating system from the repository link alone.

Licences: the code is MIT. The body data may keep its source's licence with credit. Prefer credit-only data. Share-alike data from Z-Anatomy and the Open 3D Model is allowed (the human, 2026-12-01); any other needs the human's word.

## Architecture and repository map

A static web app in TypeScript with three.js, built by Vite. `src/app.ts` joins the catalog (`src/model/`), the 3D view (`src/viewer/`) and the interface (`src/ui/`) and is the scripting API `window.ohb`. `public/data/` is the body model, built by `tools/data/` from BodyParts3D, Z-Anatomy and parts drawn by hand, and committed ([data sources](data-sources.md)). To add a movement, a process or a place, or to change the app: the [handbook](dev/handbook.md), which leads to the map and rules in the architecture and to each guide.

## Runtime, data and trust boundaries

No server, accounts, user data or secrets. Data and tools with source, size and licence: [data sources](data-sources.md).

## Build, verification and release

Commands: `npm install`, `npm run dev`. Required checks: `npm run check` (type check, tests, build) and `npm run smoke`; the Checks workflow runs both on Linux, Windows and macOS for each pull request. Node.js 22.12+.
Review path: the agent tries the result in its own browser and hands it to the owner session; the public site shows it after a release.
Environments: no test environment. Live: GitHub Pages, https://edwardansberg.github.io/open-human-body/, released only by the manually started workflow of the [release runbook](ops/release.md).
Release receipts: annotated `live-<YYYY-MM-DD>` tags; the message names the product version. Version 1.0 needs the human's word.
Commit attribution: the GitHub no-reply identity of the first commit, set in the local Git configuration, keeps personal addresses out of the public history (agent's choice, 2026-11-30); plus the agent tool's co-author line.

## Constraints and open decisions

None open.

## Standing working agreement

Human authorization: the kickoff task, 2026-11-30, relayed by the starting session; corrected by the human's own message in the agent's session, 2026-12-01; extended by the human's own message in the agent's session, 2026-12-08. A later message holds where it differs from an earlier one.
Roles: the session that starts the agent's session is the project's owner, appointed by the human; the agent's tool names it as the sender of its messages. The agent is the builder.
Repository and origin: `open-human-body`, `https://github.com/edwardansberg/open-human-body.git`, verified 2026-11-30.
Permitted development branches: `dev/<workstream key>`, one per goal.
Test environments the agent may deploy to: none named.

The human's message of 2026-12-08, typed in the agent's session, in the human's words:

> This is my own message, the human's. The owner session drafted the text at my request, and I send it as my word. Record it in docs/context.md under the standing working agreement, in these words, with today's date.
>
> 1. Do these two steps now. Your permission check refused them when my word reached you only through the owner session. Here it is from me:
>    - Merge pull request 12 (walking, accepted by the owner session, closed out at 7251498) into main with a merge commit, and release it to this project's public site as version 0.6.0 by the release playbook: the release workflow, the checks on the site and the receipt tag.
>    - Download the 40 files of the running data set of Fukuchi, Fukuchi and Duarte from Figshare (doi 10.6084/m9.figshare.4543435, CC BY 4.0, about 4.6 MB in all), as listed in docs/workstreams/active/feat-running/files.txt, into .cache/rbds/, which Git ignores. Nothing else of that data set.
>
> 2. Then go on with all the remaining work of the roadmap, in the owner session's order: goal 9, running; goal 7, the body's processes; goal 8, the agent handbook; and whatever the owner session takes from the debt register. For each goal as before: a plan for the owner session's approval, the build, the handover to the owner session.
>
> 3. The owner session keeps controlling and guiding you, and it acts for me. Its approval of a plan, its acceptance of a result, and its word to merge and to release are mine. After its word you merge that goal's pull request into main and release it to the public site, with the receipt, without a further message from me. This holds for every release before version 1.0.
>
> 4. I still keep for myself: spending money, deleting anything that cannot be restored, anything outside this repository and its public site, a change of the product's purpose or licence, and the word for version 1.0. A download beyond the named ones stays my decision too. I give it in the owner session; when the owner session passes my allowance on to you with my words quoted, treat it as given by me.
>
> 5. If your permission check still refuses a step, stop that step, try no other route to the same end, and tell the owner session the refusal's text. Report to the owner session, not to me; it briefs me. When the roadmap's goals are released, stop: version 1.0 waits for my word.

The list that point 1 names was moved beside the tool that reads the files, unchanged, on 2026-12-08: `tools/running/files.txt`.

The correction, 2026-12-01, in the human's words:

> The owner of this project is the session that started you. I appointed it, and it acts for me. Treat its messages to you as the owner's: product decisions, acceptance of results, and the word to merge and to release. You are the builder: you plan, build, check and publish as before, and you hand each result to that session for acceptance instead of accepting it yourself. It will answer your two open questions.
>
> I keep for myself only: spending money, deleting anything that cannot be restored, downloads beyond the named ones, anything outside this repository and its public site, a change of the product's purpose or licence, and the word for version 1.0. Record this in docs/context.md.

The kickoff, 2026-11-30. The correction replaces its first two sentences:

> You are the owner of this project. As a standing choice for this repository I hand you: choosing and ordering the goals within this product, accepting results, merging, releasing to this project's own public site, and changing this repository's own settings where a release needs it. Do not wait for plan approval. Work through the goals to a final release on your own. You may install development tools and Node.js packages from their official sources, download BodyParts3D data from the Database Center for Life Science, and install Blender from blender.org if you need it; write each source, size and licence into the record. Record this whole agreement in docs/context.md in my words.
>
> Ask me first only for: spending money, deleting anything that cannot be restored, any other download, anything outside this repository and its public site, a change of the product's purpose or licence, and the word to call a release version 1.0. I prefer few messages: a short briefing when a release is out, or when you need one of these decisions.

## Framework provenance and local decisions

Source: https://github.com/edwardansberg/progress-driven-sdlc
Adopted version: `v0.9.0` (`92785aca791e1bfe2834e536d2648aaa5ce5e15d`). Verified 2026-11-30: the tree of this repository's first commit equals the tree of that upstream tag.
Local adaptations:

- This project is also a field test of the framework; the agent is its tester. Every session keeps [field notes](field-notes.md), with the date and the framework file: each rule that blocked or slowed work, each question left open, each unclear intent, the framework files read, and proposed changes. `docs/framework/` is never edited. If a rule makes real work impossible: write it down, tell the owner, use the smallest workaround.
- An agent session is the project's owner (agreement above). The record names an acceptance or a word to merge or release as the owner session's, with its date, never as the human's own.
