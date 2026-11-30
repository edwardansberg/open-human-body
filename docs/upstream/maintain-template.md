# Maintain the Released Template

Scope: development of the upstream Progress-Driven SDLC repository only. Applications delete `docs/upstream/` at initialization and never import it. A solo adopter inherits no pull request requirement from this page. Verify the repository identity before you apply this procedure.

## Product and upstream project

The default branch is the product. On every branch, the files that a generated project keeps stay neutral: `AGENTS.md`, `docs/framework/` and the five starter files in `docs/`. They never hold the upstream project's own state.

The upstream project's live files sit in `docs/upstream/` under the same names:

- `docs/upstream/progress-agent.md`: the work record.
- `docs/upstream/progress.md`: the saved briefing.
- `docs/upstream/workstreams/`: the `active/<key>/` workspaces and the `archive/`.

Wherever `AGENTS.md` or a playbook names one of those files in `docs/`, upstream work uses the copy in `docs/upstream/`. Apart from the paths, upstream work follows the framework's own playbooks, closeout and archiving included. There is no packaging step and no second status system. Durable facts about this repository live on this page.

Topic branches carry framework work; do not develop on the default branch. Use reviewed pull requests. Commit and push follow the actual [standing agreement](../framework/authority.md#standing-working-agreement) and the [publish playbook](../framework/publish.md). Marking a pull request ready, review requests and merge need their own authority; implementation or a passing check grants none. Do not turn a maintainer plan into product policy without a deliberate design decision.

## Release checks

Run `python docs/upstream/check.py` from the repository root. The pipeline in `.github/workflows/framework-check.yml` runs the same script on every pull request. It checks:

- Links: every local link and fragment resolves, including root-relative links. Archived upstream records are skipped; they stay as written.
- Budget: sizes are inside the limits below.
- Neutral state: the starter files hold no project state, `docs/` holds no unexpected entry, the two licence files are identical and no file uses a Markdown table.

By hand:

- Stale references: no maintained file names a path or anchor that the changelog lists as moved.
- Inventory: classify the exact tree, including unexpected additions, against the list below.
- Scenarios: walk the [scenarios](scenarios.md) against the candidate. Before a release, run them live in a fresh session of a project generated from the candidate.

State what each check proves. These are document checks, not measured usability and not proof of agent behavior.

## Size budget

Measure with `wc -c`. Limits in bytes:

- `AGENTS.md`: 7,000.
- Each playbook, `plan`, `build`, `publish`, `checkpoint`, `close` and `release`: 5,500.
- Each definition file, `authority`, `statuses`, `evidence`, `documents` and `collaboration`: 6,000. The five together: 16,000.
- `docs/framework/start.md`: 2,500.
- Starter `docs/progress-agent.md` plus `docs/context.md`: 4,000.
- Root `README.md`: 5,000.

The framework itself limits two live files in every project, this one included: the work record and context, 6,000 bytes each. That rule is in the [document contracts](../framework/documents.md).

A change that would exceed a limit first removes or moves an equal amount, or raises the limit as an explicit, recorded design decision. Prefer removing a rule to compressing its wording; keep short, complete sentences. Before you delete a rule, name the scenario that would catch its loss, or add one.

The routine base is `AGENTS.md` plus the record and context. A rule belongs there only if most sessions need it. A procedure belongs in a playbook, a definition in one of the definition files, and anything used on request in `docs/framework/optional/`.

A link invites a read. In the first live test a sentence at the top of each playbook, "Definitions are in the reference", made a session read a whole file of 15,308 bytes that its step did not need, and two more links did the same. A file is the unit of reading: no session read a section. Therefore:

- In `AGENTS.md` and the playbooks, link only what that step requires the agent to read.
- Name anything else as a path in code style, with the condition for opening it.
- Keep a file to one topic and small, so that a needed read stays cheap.

## Versions and changelog

Releases are tagged `v<major>.<minor>.<patch>` on the default branch after the merge is verified. Until 1.0, a minor version may move paths or change defaults. Every release adds its [changelog](CHANGELOG.md) entry in the same pull request: what changes for agents and for humans, every moved path or anchor with its new home, and each behavior change that an adopter must review. Creating a tag or a host release needs the owner's authority.

Adopters pin a tag. The tag is this repository's release receipt.

## Clean release inventory

Classify the exact tree, including unexpected additions:

- `LICENSE` and `docs/framework/LICENSE`: the framework's MIT licence, identical. A generated project deletes the root copy and keeps the one in the folder.
- `README.md`: the landing page. What the framework is, the five steps, the kickoff prompt and links. No maintainer task and no project state.
- `AGENTS.md`: the routine contract, with the upstream line at its end.
- `docs/framework/`: six playbooks, five definition files, start page, adoption guide, human guide, workstream conventions and scaffold, checkpoint examples, the licence copy and `optional/`.
- `docs/framework/optional/`: the optional index and the interface checks.
- `docs/progress.md` and `docs/progress-agent.md`: neutral starter briefing and record with the matching revision `starter-1`. No workstream, scope, candidate, check or acceptance.
- `docs/context.md`: starter structure with unknown facts explicit, the agreement not established, the framework source set and the adopted version `Not recorded yet`.
- `docs/roadmap.md`, `docs/techdebt.md`: neutral structures without upstream commitments.
- `docs/ops/adopt-framework.md`: a signpost for prompts from older versions, and nothing else in `docs/ops/`.
- `docs/upstream/`: this procedure, the scenarios, the changelog, the check script and the upstream project's own record, briefing and workstreams.
- `.github/workflows/framework-check.yml`: this repository's pipeline. It is skipped in any other repository.

Nothing else exists under `docs/`. A project creates `docs/workstreams/`, its runbooks in `docs/ops/` and `docs/security/` when it has something to store.

## Commit attribution in this repository

Codex-created commits use the author `Codex <codex@local.invalid>`. Other agents use their tool's default attribution. The configured committer, signing and credentials are preserved.

## GitHub configuration: separate owner action

These are recommended settings, not controls that this document enforces:

- The owner can enable **Template repository** and verify that **Use this template** is offered.
- Protect the default branch with a pull request requirement and block force pushes and deletion. Add required reviewers or checks only for a concrete need.
- Changing repository settings needs its own permission.

Generating a project from the template copies the default branch only and starts an independent history; **Include all branches** would copy development state. Cloning or forking keeps upstream history. Existing applications adopt selected content and keep their own history.

Official references, checked 2026-09-25: [create from a template](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template) and [configure a template repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository). They document GitHub behavior; they do not prove this repository's settings or a completed generation test.
