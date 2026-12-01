# Project work record

State revision: closed-2
Status: No active workstream
Current gate: None
Next action: A fresh agent session, started by the owner session: plan roadmap goal 3, "Movement". The owner session confirmed it as the next goal on 2026-12-01.

## Last outcome

The complete body, roadmap goal 2: lobes of the lungs, 200 nerves and ganglia and the spinal cord from Z-Anatomy, fitted to the body; a hand-made middle and inner ear, marked as schematic; every source with its own files, licence and credit. Accepted candidate `80234f3375443736b0f1b47f2493b30e18b4038e`, accepted by the owner session on 2026-12-01. Record, evidence and release plan: [archive](/docs/workstreams/archive/2026/2026-12-01-feat-complete-body/workstream.md).

Before it: the explorable body, goal 1, [archive](/docs/workstreams/archive/2026/2026-12-01-feat-explorable-body-viewer/workstream.md).

## Scope and authority

No workstream is active. The [standing agreement](/docs/context.md#standing-working-agreement) holds: the session that starts the agent's session is the owner and accepts results; the agent is the builder; the human kept six kinds of decision.

## For the session that takes the next goal

Read [AGENTS.md](/AGENTS.md), [context](/docs/context.md) and the [roadmap](/docs/roadmap.md) first; then [architecture](/docs/dev/architecture.md). What the last session learned and a new one cannot see in the code:

- State that Git and the host hold, ask them: `git tag --list "live-*" --sort=-creatordate` for what is released, `gh pr list` for open pull requests. After a release the agent writes a documents-only change on a branch of its own ([release playbook](/docs/framework/release.md), step 3); one may be open and wait for the owner session's word to merge.
- This project is a field test of the framework. Go on with the [field notes](/docs/field-notes.md): a new dated section for each session.
- The local Git identity of this clone is set on purpose ([context](/docs/context.md#build-verification-and-release)); a new clone needs it again.
- Rebuilding the data needs the downloads and Blender in `.cache/`, which Git ignores ([data sources](/docs/data-sources.md), [data pipeline](/docs/dev/data-pipeline.md)). Running and changing the app does not.
- The agent's browser draws a small picture, and a hidden pane draws few frames. Use the [scripting API](/docs/dev/scripting-api.md) and `whenLoaded()`; measure what a user would see, do not judge fine shape by eye.
- Have the result reviewed by a sub-agent before the handover. Both reviews so far found real defects that the builder's own checks had missed.

Proposals for "Movement", not decisions:

- Parts are separate meshes with stable ids, and `BodyModel` owns how they look; a pose can be a matrix per part. Bones would move rigidly at joints described as data (pivot, axis, limits, the parts that follow); muscles, vessels, nerves and skin need to follow the bones they lie along, for which the landmark idea of `tools/data/zanatomy/fit.mjs` is a starting point.
- "Which muscles work and which are stretched" is knowledge, not geometry: a table per joint movement, with a source for each entry, or a measure of each muscle's length between its ends. Say in the app which it is.
- BodyParts3D splits some muscles into heads and has no tendons for most; check what a joint needs before promising it.

Not checked so far, open as proposals: Firefox, Safari, a weak laptop, a phone with touch, a screen reader; anatomy by a trained person.

[Debt](/docs/techdebt.md). The [briefing](/docs/progress.md) derives from closed-2.
