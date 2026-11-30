# Workstream: refactor-lean-context-release-receipts

State revision: close-1
Status: Completed
Current gate: None
Next action: None. The work is closed; its follow-ups are at the end of this record.
Workspace: this directory
Repository / branch: `edwardansberg/progress-driven-sdlc` (origin); `claude/refactor-lean-context-release-receipts`
Implementation base: `1c758e00475b8358e3ccec0d37b645bfc23b2a8c` (origin/main, merge of pull request 10)
Snapshot observation: 2026-11-30, agent session (Claude). Working tree clean at `4863cfd` before the closeout. Local `main` is stale and untouched, as is a second worktree outside this checkout.

## Goal and scope

Make the framework lighter to load, easier to navigate and free of the stale-status race at merge and deployment, without losing what works: the standing agreement, long autonomous work stretches, detail-first records and the short decision briefing.

- Rounds 1 to 3, candidates `7da0710`, `7c3eeae` and `773b3e9`: the records-and-status rule with release receipts; `AGENTS.md` as the routine contract with playbooks; the README and human guide; the MIT licence; no review loop; routine sub-agents.
- Round 4, candidate `cf0b2fe`: one folder for the framework's own text; a start page; the upstream record under `docs/upstream/`; size limits; proportional checkpoints; plain words; a review path and a rollback target; a rule for lost context; a check script with a pipeline; and the removals that the changelog lists.
- Live run 1 in a sandbox project, and round 5, candidate `b3ccad6`, which applies its seven findings: five definition files in place of one reference, links only where a step needs the read, separate close and release playbooks, and six smaller corrections.

Excluded: repository settings and application code in this repository.

## Decisions and authorization

Human reference: repository owner, chat instructions of 2026-11-30. Wording and reasons: [decisions](decisions.md).

- Direct execution in every round; no plan-approval wait.
- Publication: pushes to this branch and its draft pull request were authorized.
- Standing agreement: none is recorded for the upstream project; the grants in the decisions file are the whole permission.
- Owner decisions: MIT with the confirmed copyright line; loop removed; the delegation gate was the sub-agent toggle meant; round 4 in full; a private sandbox repository; the agent ran the live test; all seven findings applied.
- Acceptance: the owner accepted candidate `b3ccad6` for release as version 0.9.0, "yes, on both". That word covers the merge of pull request 11 and the version tag.
- Agent choices in rounds 4 and 5 stay open to the owner's review and are listed in the decisions file. The Blueprint removal (`da4fced`) and the pipeline (`cf0b2fe`) are separate commits that can be reverted alone.

## Acceptance criteria and plan

Human-facing scope: a routine session loads a third or less of the earlier base text; each working step has one page; a closeout written before merge stays true after release; a visitor understands the README without programming vocabulary; a framework update replaces one folder.

- [x] Rounds 1 to 4: implemented and checked as documents.
- [x] Sandbox and live run 1: [plan, results and findings](live-test.md).
- [x] Round 5: the seven findings applied and checked as documents.
- [x] The owner's choice: acceptance for release as version 0.9.0, and a field test in a real project in place of a second sandbox run.

## Evidence and unresolved risks

Results for candidate `b3ccad6`, observed 2026-11-30. Details and earlier candidates: [verification](verification.md). What moved where: [rule map](rule-map.md).

- Check: release checks by script, locally and in the host's pipeline. Result: Passed.
- Check: leftover references; links that invite a read; rule map for round 5; static walk of the changed scenarios. Result: Passed.
- Check: live run 1, on candidate `cf0b2fe`. Result: Passed for scenarios 1, 8, 9, 11, 14, 16, 19 and 21; fifteen scenarios not run.
- Check: live run of candidate `b3ccad6`. Result: Skipped. The owner replaced it with a field test in a real project.

Unresolved risks at closure:

- Inference requiring validation: with the split and the reworded links, a first session reads about 27 KB in place of the 49 KB observed. No session has tried candidate `b3ccad6`.
- The live evidence is one tool, one model and one run on a very small goal.
- Paths moved three times within one unreleased change. Only the changelog map guards adopters' links.

## Outcome

Development outcome: the framework as restructured in rounds 1 to 5, candidate `b3ccad6e081811a0ffd1458354391ecb85bc505c`, accepted by the owner on 2026-11-30 for release as version 0.9.0 ("yes, on both").
Release plan: version 0.9.0 on the default branch of this repository, released by the agent on the owner's word. Afterwards: the pipeline on the default branch, and a project generated from the template whose tree equals the released one.
Release receipts: version tags `v<major>.<minor>.<patch>` on the default branch.

Follow-ups, none of them authorized work here:

- The field test in a real project. Its plan is at the end of the [live-test notes](live-test.md#next-a-field-test-in-a-real-project), and its field notes are the basis of the next revision.
- Fifteen scenarios have never run live, and the corrections of round 5 have not run at all.
- The size limit of `AGENTS.md` was raised to 7,000 bytes without the owner's explicit review.
- The Blueprint was removed without an answer to whether a real project uses it. Reverting `da4fced` restores it.
