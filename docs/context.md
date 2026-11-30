# Project Context

Status: Initialized 2026-11-30 from the owner's kickoff task and repository evidence

## Purpose and boundaries

Open Human Body is an open-source 3D model of the human body that runs in a web browser. The owner's description, 2026-11-30: complete and explorable, with skeleton, muscles, nervous system, vessels and organs. A user can switch layers, search for parts and select them, and fly the camera anywhere, also inside the nose or the ear. A user can move body parts and see which muscles work and which are stretched. A few predefined animations, such as walking and running, show the active muscles. An AI agent must be able to extend the app from its own documents, for example to add an animation, and to install and run it on any operating system from the repository link alone.

Licences: the code is MIT. The body data may keep its source's licence with credit. Prefer data that asks for credit only; share-alike data needs the owner's word first.

## Architecture and repository map

A static web app in TypeScript with three.js, built by Vite; no server. `src/model/` is the catalog and search, `src/viewer/` the 3D view and camera, `src/ui/` the interface, `src/app.ts` joins them and is the scripting API `window.ohb`. `public/data/` is the built body model, made by `tools/data/` from BodyParts3D and committed. Map and rules: [architecture](dev/architecture.md).

## Runtime, data and trust boundaries

A static web app: no server, accounts, user data or secrets. Third-party data and tools, each with source, size and licence: [data sources](data-sources.md).

## Build, verification and release

Commands: `npm install`, `npm run dev`. Required check: `npm run check` (type check, tests, build); the Checks workflow runs it on Linux, Windows and macOS for each pull request. Node.js 22.12 or newer.
Review path: the agent starts the app and tries the result in its own browser; the owner tries the public site after a release.
Environments: no test environment. Live: this repository's public site on GitHub Pages, https://edwardansberg.github.io/open-human-body/, released only by the manually started workflow in the [release runbook](ops/release.md).
Release receipts: annotated `live-<YYYY-MM-DD>` tags; the message also names the product version. Version 1.0 needs the owner's word.
Commit attribution: commits use the GitHub no-reply identity of the repository's first commit, set in the local Git configuration, so that no personal address enters the public history (agent's choice, 2026-11-30). The agent tool's co-author line is added.
Organizational controls: none recorded.

## Constraints and open decisions

Open, 2026-11-30: the agreement below reached the agent through the session that started it, not by the owner's own message. Under [authority](framework/authority.md#sources-of-permission) the agent does routine work on it, and takes the handed-over human-only actions (accept, merge, release, repository settings) only after the owner confirms the agreement in the agent's session.

## Standing working agreement

Human authorization (reference and date): the owner's kickoff task, 2026-11-30, relayed by the starting session; see the open decision above.
Repository and origin: `open-human-body`, `https://github.com/edwardansberg/open-human-body.git`, verified 2026-11-30.
Permitted development branches: `dev/<workstream key>`, one per goal.
Test environments the agent may deploy to: none named.
Covered actions and exceptions, in the owner's words:

> You are the owner of this project. As a standing choice for this repository I hand you: choosing and ordering the goals within this product, accepting results, merging, releasing to this project's own public site, and changing this repository's own settings where a release needs it. Do not wait for plan approval. Work through the goals to a final release on your own. You may install development tools and Node.js packages from their official sources, download BodyParts3D data from the Database Center for Life Science, and install Blender from blender.org if you need it; write each source, size and licence into the record. Record this whole agreement in docs/context.md in my words.
>
> Ask me first only for: spending money, deleting anything that cannot be restored, any other download, anything outside this repository and its public site, a change of the product's purpose or licence, and the word to call a release version 1.0. I prefer few messages: a short briefing when a release is out, or when you need one of these decisions.

## Framework provenance and local decisions

Source: https://github.com/edwardansberg/progress-driven-sdlc
Adopted version: `v0.9.0` (`92785aca791e1bfe2834e536d2648aaa5ce5e15d`). Verified 2026-11-30: the tree of this repository's first commit equals the tree of that upstream tag.
Local adaptations:

- This project is also a field test of the framework, and the agent is its tester. Every session keeps [field notes](field-notes.md): with the date and the framework file concerned, every rule that blocked or slowed the work, every question the framework left open, every place where its intent was unclear, the framework files read in the session, and what the tester would change. `docs/framework/` is never edited. If a framework rule makes real work impossible, the agent writes it down, tells the owner and uses the smallest workaround.
- The owner handed goal choice, acceptance, merging and releasing to the agent (agreement above). The record names such an action as taken by the agent under this agreement, never as the owner's own.
