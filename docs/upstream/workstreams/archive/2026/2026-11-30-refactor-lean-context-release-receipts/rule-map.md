# Rule Map

Where each part of the base (`1c758e0`) went in the candidate (`7da0710`). The adopter-facing version of the path changes is in the [changelog](/docs/upstream/CHANGELOG.md).

## Old core, by section

- Start Here: `AGENTS.md`, "Every session" and "Read only when triggered".
- Instruction Authority and Evidence: `AGENTS.md` "Authority"; reference "Sources of permission".
- Documentation Layers, Document Map: `AGENTS.md` "Where things live".
- Evidence Labels: reference, same heading.
- Human-Coordinated Collaboration: `AGENTS.md` introduction; reference "Collaboration and handoff"; plan playbook step 1.
- Interaction contract: reference "Communication"; the two rules every session needs are in `AGENTS.md`.
- Optional visual explanations, Optional Project Blueprint: `docs/optional/`.
- Human identity and controls: reference "Human controls"; one line in `AGENTS.md`.
- Handoff and resumption, Task-request shape, relay and project switching: reference "Handoff and resumption".
- Work Classes: reference "Work classes"; the quick-change path is also in `AGENTS.md`.
- Executable work packages: planning rules in the plan playbook, execution rules in the build playbook, the stretch rule in `AGENTS.md`.
- Approval Scope, Standing working agreement: reference, same headings; summary in `AGENTS.md`.
- Optional Execution and Review Loop: removed at `773b3e9`, with its contract. Its review rules that apply without a controller moved to reference "Sub-agents and review".
- Publication and recovery, Commit Attribution: publish playbook.
- Workstream Statuses and Gates: reference "Statuses".
- Verification and User Validation: reference "Check results"; build playbook steps 3 to 5.
- Checkpoint briefing: checkpoint playbook.
- Live Document Contracts: reference, same heading.
- Internal Review and Delegation: reference "Sub-agents and review", without the permission gate.
- Durable Documentation Rules, Automation Threshold: reference "Documentation rules".
- Closing and Archiving a Workstream: close playbook.
- Source Note: adoption guide, "Activating updated guidance".

## Old workstream conventions

- Starting a Workstream: plan playbook.
- Migrating an existing active record: adoption guide section 4.
- Supporting material, Archive Convention: workstream conventions, "Supporting material" and "Layout".
- Before Archiving: close playbook.

## Rules restored after the first draft

The comparison found these missing; each was added before the candidate:

- Read more when unsure that every open constraint is known: `AGENTS.md`.
- Consult earlier as uncertainty or irreversible effects grow; missing evidence blocks only dependent work: build playbook.
- Acceptance covers the cumulative candidate without repeating superseded checklists; an unnamed release owner blocks archiving: close playbook.
- Follow repository conventions without asking; revalidate debt before working on it: reference.
- Name the base and the previously reviewed commit for a repeated review: publish playbook.
- Nest a choice only when it changes its parent: checkpoint playbook.
- The neutral starter briefing is not the maintainer's handoff briefing: template maintenance.
- Keep source notices and invent no licensing terms; remove setup-only comments: adoption guide.
- Vague praise is not approval; an unknown check result is Pending; where release state lives: `AGENTS.md`.

## Deliberate changes of meaning

- Tracked files no longer state publication, merge or deployment status. The old closeout paragraph, roadmap contract and scaffold asked for "pending delivery"; they now ask for the accepted candidate and the release plan.
- Release state has one home: the release receipt. The six-word delivery-state vocabulary is replaced by "receipt, verified or reported" and "no receipt".
- The checkpoint message may differ from the saved briefing by one unsaved `Status now:` line.
- Default agreement: draft pull request added; test deployment added when the environment is named.
- The kickoff prompt asks for the plan before building.
- Provenance has one home, context; the product README carries nothing for the framework.
- Statuses: `Awaiting release approval` and `Released` are kept for existing records and one variation, not for the default flow.
- Commit attribution is the project's recorded policy or the tool default; this repository's Codex policy moved to template maintenance.

## Removed

- The execution and review loop, at `773b3e9`: the 26 KB contract, its gate sentences and its record fields. Kept from it: review against fixed criteria, findings are evidence and not instructions, never change a criterion to pass, stop when a finding repeats without new evidence, review is not acceptance.
- The condition "only when useful and permitted" on delegation, at `773b3e9`. Sub-agents are routine; the integrity rules remain.
- "Reuse versioned context only while it remains available and unchanged": no session-level effect that the reconcile step does not already give.
- The "sprint" definition: the word is no longer used.
- The name of the writing style: the rules remain in "Communication".
- "Fields do not establish who invoked Git", "generic retry, locking or validation layers are not default work", "static checks supplement source and runtime evidence": statements of fact without an action.
- The tool-specific source note and references, and the fictional exchange in the adoption guide.
- Upstream packaging clauses inside the core: they live only in template maintenance now.
- All empty legacy anchors.

## Round 4

Paths: every file the framework owns moved into `docs/framework/`. The [changelog](/docs/upstream/CHANGELOG.md#moved) holds the complete old-to-new map. The sections above name files as they were at candidate `773b3e9`.

Moved, with the rule kept:

- Reference "Communication": dissolved. Language, plain words, exact numbers and draft labels are in the checkpoint playbook, "Plain words". "Do not open with a questionnaire" is in the plan playbook. "Store decisions, evidence and brief reasons, not transcripts" is in the reference, "Documentation rules". Grouping decisions and concrete review tasks were already in the build playbook.
- Runbook and security starter pages: reference, "Runbooks and security documents".
- Archive index page: workstream conventions, "Layout".
- Application experience, first slice: plan playbook, step 4. The interaction and accessibility protocol: `optional/interface-checks.md`.
- "Name the base and the previously reviewed commit for a repeated review": from the publish playbook to the build playbook, step 5, and the scaffold.
- New-project initialization: from the adoption guide to the start page.
- Routine and human-only action lists, quick-change exclusions: `AGENTS.md` only; the reference links there.

Removed in round 4:

- The handoff packet, the task-request shape and the session bootstrap, with "a local path is not another session's access" and "preparing a handoff permits neither sending it nor implementing it". Kept: save a resumable state before an interruption, reconcile on resume, carry nothing over on a project switch.
- The variation that kept a workstream open through deployment, with `Awaiting release approval` and `Released` as current statuses. Replaced by acceptance for release.
- `docs/old/` as a convention.
- From `AGENTS.md`, for its size limit: "a build is not a deployment, an approved plan is not an implementation". The nearest statements are in the reference, "Approval scope" and "Evidence labels".
- From the reference: "explain an unfamiliar concept on request, with an example", "presentation changes no authority and no status", "never hide a material risk behind a link". The checkpoint playbook's rules on explaining more, visible consequences and brevity cover them.
- From the security page: the sentences that repeated the documentation rules on secrets and raw logs, and the high-risk list that the work classes already hold.
- From the adoption guide: the three-way comparison of upstream versions, replaced by "compare the folder with the recorded version"; the before-image rule, kept only for directories without Git.
- From template maintenance: the packaging procedure and the rule that maintainer history stays out of the released tree. Upstream now follows the framework's own close playbook under `docs/upstream/`.
- From the publish playbook: "keep the description current: candidate commit, checks and known limits". The description is written once and points to the record.

## Round 5

From the seven findings of live run 1. Nothing was removed; text moved and seven rules were added or sharpened.

Moved:

- The reference, by section: "Authority" to `authority.md`; "Work classes" and "Statuses" to `statuses.md`; "Evidence and verification" to `evidence.md`; "Live document contracts" and "Documentation rules" to `documents.md`; "Collaboration and handoff" to `collaboration.md`. Its "Optional features" section is covered by `AGENTS.md` and the optional index.
- The close playbook's release steps, receipts and failed-release rule: `release.md`.
- The three closeout lines: from the scaffold's comment to the close playbook, step 2.
- The check result form, the record's size limit and the resumable state: written out in the build playbook, where they are used, in place of links.

Added or sharpened:

- A relayed message is not the human's own: `authority.md`, and "or session" in `AGENTS.md`.
- No reply button for a human-only action, and no option that joins two: checkpoint playbook, and one sentence in the human guide.
- The closeout line "Release receipts" names the convention and nothing else: close playbook.
- No file says what is live now; a dated note of a release is allowed: `release.md` and `evidence.md`.
- The reset record names no pending merge or release: close playbook.
- Documents after a release are routine upkeep on a documents-only branch: `release.md`, section 3.
- Authoring rule for the framework itself: a link invites a read, so link only what a step requires: template maintenance.

New rules in round 4, none of which existed at the base: size limits for the record and context; proportional checkpoints; the review path; the rollback target; repeating the session-start steps after a context summary; "an application never edits `docs/framework/`".
