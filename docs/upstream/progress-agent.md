# Project work record

State revision: close-1
Status: No active workstream
Current gate: None
Next action: The owner names the next goal. Its planned source is the field test of version 0.9.0 in the repository `open-human-body`: the field notes kept there are the basis of the next revision.

## Last outcome

Workstream: `refactor-lean-context-release-receipts`, Completed on 2026-11-30.
Outcome: one framework folder with six playbooks and five definition files; `AGENTS.md` as the routine contract; the records-and-status rule with release receipts; a start page; plain-word briefings; size limits; a check script with a pipeline; the MIT licence. One live test in a sandbox project, with its seven findings applied.
Accepted candidate: `b3ccad6e081811a0ffd1458354391ecb85bc505c`, accepted by the owner on 2026-11-30 for release as version 0.9.0.
Archive: [workstream record](/docs/upstream/workstreams/archive/2026/2026-11-30-refactor-lean-context-release-receipts/workstream.md), with its decisions, verification, rule map and live-test results.
Release plan: version 0.9.0 on the default branch, released by the agent on the owner's word. Afterwards the pipeline on the default branch, and a project generated from the template.

## Scope and authority

No workstream is active. No standing agreement is recorded for the upstream project: each goal, each merge and each version tag needs the owner's word. The archive grants no authority.

## Resumption

Inspect the repository first. Ask Git and the host what is merged and which versions exist: `gh pr list --state all` and `git tag --list "v*"`. Required check before any result goes to review: `python docs/upstream/check.py`.
