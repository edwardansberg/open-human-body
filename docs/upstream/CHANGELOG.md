# Changelog

Versions of the framework. An application records the version it adopted in its `docs/context.md`. Each entry says what changes for an existing project, so an update can be planned from this page.

## 0.9.0

The first tagged version. It is experimental: its rules ran in one small live test, the corrections from that test have not run yet, and a field test in a real project follows. Almost every path moved: read "Review before updating" and use the "Moved" map.

### For agents

- Everything the framework owns is in one folder, `docs/framework/`: six playbooks, five short definition files, the guides, the scaffold and the optional features. An application reads the folder and never edits it; an update replaces it. The project's own memory stays in `docs/`: the record, the briefing, context, roadmap and debt.
- `AGENTS.md` is the complete contract for routine work. One playbook per step holds the procedure: plan, build, publish, checkpoint, close, release. Five definition files hold what needs more room: authority, statuses, evidence, documents, collaboration. A session opens one only when it needs it; there is no single reference file any more.
- The first session of a new project has its own page, `docs/framework/start.md`. The adoption guide covers existing projects and updates only.
- New rule: tracked documents record decisions and revision-bound observations. They never state whether work is pushed, merged or deployed.
- Release state lives in release receipts: by default an annotated `live-<date>` tag on the released commit. No commit announces a release, and no file says what is live now; a dated note that a release was made and verified is allowed. Before a release, the agent names the rollback target.
- After a release, the agent writes down what the release established, such as a new live environment, as a documents-only change. It needs no acceptance of its own; merging it needs the human's word.
- A message relayed by another session or agent is not the human's own. Its facts are used as unconfirmed, and a human-only action needs the human's own message.
- Checkpoints are proportional. A new saved briefing is needed when the status, the result, the evidence or the human's next step changed. A small confirmation gets a line in the record. The pull request description is written once and points to the record.
- The checkpoint message may end with a `Status now:` line that is not saved. The rest still equals the saved briefing.
- Briefings use the human's language and plain words. Where a tool offers reply buttons, the agent offers none for acceptance, merge, release or deletion.
- The work record and context have a size limit of 6,000 bytes each. Settled detail moves to the workspace.
- After a context compaction or summary, the agent repeats the session-start steps.
- Context names a review path: how the human tries a result.
- Workstream records use root-relative links, so archiving needs no link rewriting.
- Commit attribution is no longer tied to one tool; a project records its own policy in context.
- Sub-agents are routine. The earlier rule allowed delegation only when it was "permitted"; that gate is gone. A sub-agent adds no authority, and its report is reported evidence.

### For humans

- The README is a landing page with a shorter kickoff prompt. `docs/framework/guide.md` explains the steps, what to say, the permissions and the vocabulary, and holds the adoption prompt.
- Your `docs/` folder holds your project's own files plus one folder with the rulebook.
- You accept, merge and release in your own words. The agent offers no one-click button for them.
- The framework is licensed under MIT. The notice travels inside the folder as `docs/framework/LICENSE`; your product's own licence stays your choice.
- Framework provenance moved from the product README to `docs/context.md`. The framework no longer requires anything in a product's README.

### Review before updating

- Default agreement: a draft pull request for the workstream branch is now routine. Deploying to a test environment is routine only when the agreement names that environment. An existing agreement is never widened by an update; these defaults apply to new agreements.
- Kickoff prompt: it now asks the agent to show the plan before building. The previous prompt authorized direct execution.
- Closeout: `progress.md`, the roadmap and the archived record no longer carry "delivery pending" wording. They state the accepted candidate and the release plan.
- Statuses: `Completed` is the normal end. The variation that kept a workstream open through deployment is gone, and with it `Awaiting release approval` and `Released` as current statuses. Existing records keep those words as written, and a workstream that is open under the older rules finishes under them. A human who wants to see live behavior first accepts the candidate for release; a failed live check is then a failed release.
- Runbooks and security documents: their conventions moved into the document contracts. The framework ships no `docs/ops/README.md` and no `docs/security/README.md` any more; existing copies belong to the project.
- Application experience: the first-slice rule is part of the plan playbook. The detailed interaction and accessibility protocol is optional and off unless the human asks for it.
- The execution and review loop is gone. Remove `Loop control` lines from records. If a project ever recorded a loop grant, close it with the human first.
- Handoff: the published work record is the handoff. The handoff packet and the session bootstrap are gone.
- Project Blueprint: the framework no longer describes it. An existing `docs/project-blueprint.html` stays in your project as your own file.
- Legacy empty anchors were removed from the README and the old core.

### Removed

- The optional execution and review loop (`autonomous-review-loop.md`). It specified a controller that was never built, permitted only manual relay between two named tools, and was never run. Review by sub-agents inside one session covers the same need.
- The optional Project Blueprint: its contract and its HTML renderer template. The contract itself called its benefits untested, and the visual-explanation rules cover a one-off picture of a project. Its last version is in this repository's history at `a2468a3`, under `docs/framework/optional/`.
- The handoff packet, the task-request shape and the optional session bootstrap. They served manual relay between tools.
- `docs/old/` as a convention. Git history and the workstream archive hold history.
- The second copy of the routine and human-only action lists. `AGENTS.md` is their one home.
- The source note with its tool-specific link, and the tool-specific references in the adoption guide.
- The fictional exchange in the adoption guide; the checkpoint examples cover it.
- The "sprint" definition and the name of the writing style. The rules themselves remain.
- The detailed delivery-state vocabulary. A release has a receipt, marked verified or reported, or it has none.

### Moved

Files, from the layout before this release:

- `docs/README.md`: split into five files in `docs/framework/`: `authority.md`, `statuses.md`, `evidence.md`, `documents.md` and `collaboration.md`. The anchor list below says which.
- `docs/workstreams/README.md`: `docs/framework/workstreams.md`.
- `docs/workstreams/WORKSTREAM_TEMPLATE.md`: `docs/framework/workstream-template.md`.
- `docs/workstreams/archive/README.md`: removed; its rules are in `docs/framework/workstreams.md#layout`. Your archive stays where it is.
- `docs/ops/adopt-framework.md`: `docs/framework/adopt.md`. The first session of a new project: `docs/framework/start.md`. Upstream keeps a signpost at the old path for prompts from older versions.
- `docs/ops/application-experience.md`: `docs/framework/plan.md#4-write-the-plan` for the first slice, `docs/framework/optional/interface-checks.md` for the rest.
- `docs/ops/checkpoint-examples.md`: `docs/framework/examples.md`.
- `docs/ops/README.md`, `docs/security/README.md`: `docs/framework/documents.md#runbooks-and-security-documents`.
- `docs/old/README.md`: removed.
- `docs/ops/maintain-template.md`: `docs/upstream/maintain-template.md`. Applications do not keep it.
- `docs/ops/project-blueprint.md`, `docs/ops/project-blueprint-template.html`: removed.
- `docs/ops/autonomous-review-loop.md`: removed.
- The licence notice: `docs/framework/LICENSE`.

Anchors of the old `docs/README.md`:

- `#start-here`, `#documentation-layers`, `#document-map`: `AGENTS.md`.
- `#instruction-authority-and-evidence`: `docs/framework/authority.md#sources-of-permission`.
- `#standing-working-agreement`, `#approval-scope`: the same anchors in `docs/framework/authority.md`.
- `#human-identity-and-controls`: `docs/framework/authority.md#human-controls`.
- `#work-classes`, `#quick-change`, `#standard-workstream`, `#high-risk-workstream`: `docs/framework/statuses.md#work-classes`.
- `#workstream-statuses-and-gates`: `docs/framework/statuses.md#statuses`.
- `#evidence-labels`: `docs/framework/evidence.md#evidence-labels`.
- `#verification-and-user-validation`: `docs/framework/evidence.md#check-results` and `docs/framework/build.md`.
- `#live-document-contracts`: `docs/framework/documents.md`.
- `#durable-documentation-rules`, `#automation-threshold`: `docs/framework/documents.md#documentation-rules`.
- `#human-coordinated-collaboration`: `docs/framework/collaboration.md`.
- `#internal-review-and-delegation`: `docs/framework/collaboration.md#sub-agents-and-review`.
- `#handoff-and-resumption`: the same anchor in `docs/framework/collaboration.md`.
- `#task-request-shape`, `#normal-relay-and-project-switching`: removed; what remains is `docs/framework/collaboration.md#handoff-and-resumption`.
- `#interaction-contract`: `docs/framework/checkpoint.md#plain-words`.
- `#executable-work-packages`: `docs/framework/plan.md` and `docs/framework/build.md`.
- `#publication-and-recovery`, `#review-publication`, `#commit-attribution`: `docs/framework/publish.md`.
- `#checkpoint-briefing`: `docs/framework/checkpoint.md`.
- `#closing-and-archiving-a-workstream`: `docs/framework/close.md`, and `docs/framework/release.md` for the release.
- `#optional-visual-explanations`: `docs/framework/optional/README.md#visual-explanations`.
- `#optional-project-blueprint`: removed with the Project Blueprint.
- `#optional-execution-and-review-loop`, `#run-authorization`, `#review-and-stopping-invariants`: removed with the loop.
- `#source-note`: `docs/framework/adopt.md#6-hand-back-and-activate`.

Other anchors:

- `docs/workstreams/README.md#starting-a-workstream`: `docs/framework/plan.md`.
- `docs/workstreams/README.md#before-archiving`: `docs/framework/close.md`.
- `docs/workstreams/README.md#archive-convention`: `docs/framework/workstreams.md#layout`.
- `docs/ops/adopt-framework.md#optional-session-bootstrap`: removed.
- `docs/ops/adopt-framework.md#activating-updated-guidance`: `docs/framework/adopt.md#6-hand-back-and-activate`.
- `README.md#framework-provenance`: `docs/context.md#framework-provenance-and-local-decisions`.
- `README.md#add-to-or-update-an-existing-project`: `docs/framework/guide.md#adopt-or-update`.

## Earlier history

Before version tags, a change was released by merging its pull request into `main`:

- 2026-11-08, pull request 10: compact decision briefings and autonomous work packages.
- 2026-11-07, pull request 9: standing working agreements and autonomous work packages.
- 2026-10-27, pull request 8: simpler workstream storage and closeout.
- 2026-10-07, pull request 7: optional Project Blueprint.
- 2026-10-03, pull requests 4 to 6: clearer communication, framework provenance and adaptive adoption.
- 2026-09-26, pull request 3: reduced routine reading.
- 2026-09-25, pull request 2: neutral solo-first template.
- 2026-09-24, pull request 1: restored accepted baseline.
