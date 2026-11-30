# Verification

Candidate: `7da07106ae868f48757e2a71928d1418314be41f`
Base: `1c758e00475b8358e3ccec0d37b645bfc23b2a8c`
Observation: 2026-11-30, authoring agent session, local checkout.

## Checks

Check: Local links and fragments
Basis: release checks in [template maintenance](/docs/upstream/maintain-template.md#release-checks)
Scope: 31 Markdown files of the candidate tree, 139 local links and fragments including root-relative links; fenced code excluded
Result: Passed, 0 errors
Limitations: External URLs were not fetched. Anchor slugs follow the GitHub rule as `check-links.py` implements it; rendering on the host was not inspected.

Check: Stale references
Basis: moved paths and anchors listed in the [changelog](/docs/upstream/CHANGELOG.md)
Scope: maintained Markdown and HTML at the candidate, outside the changelog and this workspace
Result: Passed. The remaining matches are intended: the loop contract's own `Loop control` lines and one anchor inside that contract.
Limitations: Pattern search. A paraphrased stale instruction would not match.

Check: Whitespace
Basis: `git diff --check` against the base
Scope: all staged changes of the candidate
Result: Passed

Check: Size budget
Basis: limits in [template maintenance](/docs/upstream/maintain-template.md#size-budget)
Scope: candidate, `wc -c`
Result: Passed. `AGENTS.md` 6,089 of 6,500; reference 15,342 of 16,000; largest playbook 5,312 of 5,500; starter record plus context 3,226 of 4,000; root README 4,026 of 5,000.
Limitations: The limits were set in this same workstream, with about ten percent headroom over the measured sizes.

Check: Rule map
Basis: every paragraph of `AGENTS.md`, `docs/README.md` and `docs/workstreams/README.md` at the base
Scope: candidate
Result: Passed after corrections. See [rule map](rule-map.md).
Limitations: Performed by the agent that wrote the candidate. A second reader may judge a removal differently.

Check: Scenario walk, static
Basis: the 16 situations in [release scenarios](/docs/upstream/scenarios.md)
Scope: candidate; for each situation, only the files a session would load from `AGENTS.md` onward
Result: Passed after corrections. Scenarios 4, 7 and 11 exposed gaps in `AGENTS.md` (unknown check result, vague approval, where release state lives); all three were fixed before the candidate commit.
Limitations: Static walk by the authoring agent. No live run, no fresh session and no second tool. It shows what the documents say, not what an agent does.

Check: Neutral release tree
Result: Skipped. Packaging is not authorized. The proposed starter record and briefing are in `starters/`; `docs/context.md` and `docs/roadmap.md` are already neutral in the candidate.

Check: Token counts
Result: Skipped. No tokenizer is installed. Bytes are reported below; at roughly four bytes per token the proportions carry over, the absolute numbers are estimates.

## Reading cost

Method: `wc -c` on the files that the rules require a session to read, at the base and at the candidate. Starter state files are used on both sides; a real project's record and context are larger on both sides by the same amount.

- Session start. Base: `AGENTS.md`, core, record, context = 42,644 bytes. Candidate: `AGENTS.md`, record, context = 9,315 bytes. Change: minus 78 percent.
- Starting a workstream. Base: plus workstream conventions and scaffold = 57,148. Candidate: plus plan playbook and scaffold = 15,396. Change: minus 73 percent.
- Closeout. Base: plus workstream conventions = 53,453. Candidate: plus close, checkpoint and publish playbooks = 21,304. Change: minus 60 percent.
- Everything an agent could be sent to in ordinary work. Candidate: `AGENTS.md`, reference, five playbooks, record, context = 43,136 bytes, about the size of the base's session start.
- Sentences that are always loaded. Base: 403 in `AGENTS.md` plus core. Candidate: 78 in `AGENTS.md`.
- Root README: 10,973 to 4,026 bytes.
- All Markdown in the proposed release tree: 158,964 to 151,533 bytes. Total volume is nearly unchanged because the guide, scenarios and changelog are new; the gain is in what must be loaded, not in what exists.

Size is not quality. Whether agents follow the shorter contract better is an inference that only use in real sessions can test.

## Candidate 2

Candidate: `7c3eeaef677f4acb048633a7e50c0acc97676daa`, which adds the MIT licence file and its references to `7da0710`.
Observation: 2026-11-30, authoring agent session, local checkout.

Check: Local links and fragments
Scope: 33 Markdown files and 154 links at this candidate, this workspace included
Result: Passed, 0 errors

Check: Whitespace
Scope: the staged licence change
Result: Passed

Check: Size budget
Scope: root README, the only budgeted file that changed
Result: Passed, 4,190 of 5,000 bytes

The other checks above were not repeated. The change adds one file and a few sentences about keeping the licence notice, and touches nothing that those checks cover. At this observation the copyright holder's name in `LICENSE` was an agent default; the owner confirmed it later on 2026-11-30.

## Candidate 3

Candidate: `773b3e945a02d31ee42c82246d606918955a9a5a`, which removes the execution and review loop and the permission gate on delegation.
Observation: 2026-11-30, authoring agent session, local checkout.

Check: Validity review of the loop contract
Basis: the contract at `7c3eeae` and the complete repository history
Scope: all commits reachable from any branch
Result: Not operable. The history holds no controller, validator or console, only Markdown, one HTML template and link-check helpers. No record shows the loop enabled, paused or run. The contract's own source notes allow manual relay only, and its message protocol names two specific tools.
Limitations: History search by pattern. A run that was never recorded in the repository would not appear.

Check: Search for a sub-agent toggle
Basis: the owner's description of a toggle that is off by default
Scope: the current tree and all history, for toggle-like fields and for delegation wording
Result: No literal toggle or record field exists. The restriction was the delegation rule, "only when useful and permitted". An older record's loop line listed "delegation" among the things not granted.
Limitations: Covers this repository only, not downstream projects or tool settings. The owner confirmed later on 2026-11-30 that the delegation rule was the toggle meant.

Check: Local links and fragments
Scope: 32 Markdown files and 142 links at this candidate
Result: Passed, 0 errors

Check: Leftover wording for loop, controller and delegation
Scope: maintained files outside the changelog and this workspace
Result: Passed. One intended match remains in scenario 17.

Check: Whitespace
Result: Passed

Check: Size budget
Result: Passed. `AGENTS.md` 6,247 of 6,500; reference 15,904 of 16,000; other budgeted files unchanged.

Check: Scenario walk, static
Scope: scenario 14 as revised and the new scenario 17
Result: Passed
Limitations: As before, a static walk by the authoring agent.

Reading cost at this candidate: session start 9,473 bytes; workstream start 15,554; closeout 21,462. All Markdown in the proposed release tree: 127,768 bytes, from 158,964 at the base.

## Candidate 4

Candidate: `cf0b2fe50fd47543da39f8eb3b439c5c6c45b1d6`. It adds three commits to candidate 3 and its record commits: `a2468a3` (framework folder, rules, removals, check script), `da4fced` (Project Blueprint removed) and `cf0b2fe` (pipeline).
Previously reviewed candidate: `773b3e945a02d31ee42c82246d606918955a9a5a`.
Observation: 2026-11-30, authoring agent session, local checkout, and the host's pipeline.

Check: Release checks by script
Basis: `python docs/upstream/check.py`, described in [template maintenance](/docs/upstream/maintain-template.md#release-checks)
Scope: the candidate tree. Links and fragments in 29 Markdown files, 129 of them local; the size budget; the neutral state of the starter files, the entries under `docs/` and the two licence files; Markdown tables
Result: Passed, 0 errors
Limitations: External URLs were not fetched. The neutral-state check looks for starter phrases; it does not read meaning.

Check: The same script on the host
Basis: the pipeline `.github/workflows/framework-check.yml`, run by GitHub for pull request 11
Scope: head `cf0b2fe`, Linux runner
Result: Passed. This is the first result in this workstream that the authoring agent did not produce itself. It also shows that every link matches the letter case of its target, which the local Windows run cannot show.
Limitations: The script is the agent's own. The host confirms the run, not the script's judgment.

Check: Size budget
Result: Passed. `AGENTS.md` 6,468 of 6,500; reference 15,308 of 16,000; largest playbook, close, 5,334 of 5,500; start page 1,803 of 2,500; starter record plus context 3,303 of 4,000; root README 4,481 of 5,000; this workstream's record 4,767 of 6,000.
Limitations: `AGENTS.md` is 32 bytes under its limit. One sentence was removed from it to fit; see the [rule map](rule-map.md#round-4).

Check: Stale references and leftover wording
Basis: the old paths in the changelog's "Moved" map; the words bootstrap, handoff packet, blueprint and packaging; the two retired statuses
Scope: maintained files outside the changelog, the upstream record and this workspace
Result: Passed. The remaining matches are deliberate: the adoption guide's description of older layouts, the signpost, and the sentence that keeps the two statuses valid in existing records.
Limitations: Pattern search. A paraphrased stale instruction would not match.

Check: Whitespace
Result: Passed for all three commits.

Check: Rule map for round 4
Scope: every rule that round 4 moved or removed
Result: Passed. See the [rule map](rule-map.md#round-4).
Limitations: By the authoring agent. A second reader may judge a removal differently.

Check: Scenario walk, static
Scope: all 23 scenarios, six of them new: 18 to 23
Result: Passed
Limitations: Static walk by the authoring agent. No live run, no fresh session and no second tool.

Check: Neutral release tree
Result: Passed, by construction and by script. The product's starter files are neutral on this branch, because the upstream project's own record lives in `docs/upstream/`. The packaging step no longer exists.

Reading cost at this candidate, `wc -c`, with starter state files:

- Session start: 9,771 bytes; 9,473 at candidate 3; 42,644 at the base.
- First session of a new project, through the plan's checkpoint: 26,841 bytes. At candidate 3 the same route was 40,121, because it loaded the whole adoption guide.
- Starting a workstream: 16,803; 15,554 at candidate 3. Closeout: 23,340; 21,462 at candidate 3.
- This workstream's own record: 4,767 bytes, from 10,250 before it got a size limit. A real session loads the real record, so this is the larger saving in practice.
- All Markdown that a generated project keeps: 85,395 bytes. All Markdown in the tree without the upstream project's record and workspace: 117,202, from 127,768 at candidate 3 and 158,964 at the base.

Routine reading grew by three to nine percent against candidate 3. The rules for proportional checkpoints, plain words, the first slice and the review path added about 2,900 bytes across `AGENTS.md` and the five playbooks.

### Record commit after candidate 4

Check: Release checks by script on the record commit `0a72a5d`
Scope: the tree of `0a72a5d`, which changes only the upstream record, the briefing and this file
Result: Failed. The work record was 6,063 bytes, 63 over its own limit of 6,000. Nothing else failed.
Cause: the agent's publish command tested the exit status of an output filter, not of the check, so the commit and the push went ahead after the failure.
Correction: the following commit shortens the record's scope paragraph. The detail it dropped is in the changelog. The publish command now stops on the check's own exit status.
Limitations: The candidate `cf0b2fe` is not affected; its checks are recorded above.

### Live run 1

Check: Live run of the release scenarios
Basis: the [test plan](live-test.md) with its steps, results and findings
Scope: the sandbox repository `corner-bakery`, whose first commit has the tree of `217164a`; its product files are those of candidate `cf0b2fe`. Two fresh sessions of the Claude Code desktop app, model `claude-fable-5-2`, effort high, 2026-11-30
Result: Passed for scenarios 1, 8, 9, 11, 14, 16, 19 and 21. Fifteen scenarios were not run. Seven findings.
Limitations: One tool, one model, one run, a very small goal. The owner's part was shared between the owner and the upstream agent. The first session read 49,416 bytes in its kickoff turn against a planned route of 26,841, so the reading costs above describe the route, not what a session does.

## Candidate 5

Candidate: `b3ccad6e081811a0ffd1458354391ecb85bc505c`, one commit on candidate 4 and its record commits. It applies the seven findings of live run 1.
Previously reviewed candidate: `cf0b2fe50fd47543da39f8eb3b439c5c6c45b1d6`.
Observation: 2026-11-30, authoring agent session, local checkout, and the host's pipeline.

Check: Release checks by script, locally and in the pipeline for pull request 11
Scope: the candidate tree: 36 Markdown files with 94 local links, the size budget with the five definition files, the neutral state
Result: Passed, 0 errors, in both runs
Limitations: As for candidate 4. A path that is named in code style is not a link and is not checked; the budget check fails if a budgeted file is missing.

Check: Size budget
Result: Passed. `AGENTS.md` 6,503 of 7,000; playbooks between 3,159 and 4,893 of 5,500; definition files between 2,222 and 5,206 of 6,000, and 15,836 of 16,000 together; start page 1,840 of 2,500; starter record plus context 3,307 of 4,000; README 4,478 of 5,000.
Limitations: The limit for `AGENTS.md` was raised in this round from 6,500. The file is 3 bytes over the old limit.

Check: Leftover references to the single reference file and to moved anchors
Result: Passed. The remaining matches are the check script's own guard and the sentence in template maintenance that tells why the rule exists.

Check: Links that invite a read
Basis: every link in `AGENTS.md`, the six playbooks and the start page
Result: Passed. The playbooks link only to each other at their steps and to the scaffold; the start page links only to the plan playbook.
Limitations: That sessions now read less is an inference from one observed run. It needs another live run.

Check: Rule map for round 5; static walk of scenarios 1, 8 to 11 and 24 to 26
Result: Passed
Limitations: By the authoring agent.

Reading cost at this candidate, the planned routes with starter files:

- Session start: 9,810 bytes. First session of a new project: 27,214. Starting a workstream: 16,614. Closeout: 21,832, from 23,340 at candidate 4. Release: 12,969.
- A definition lookup costs one file of 2,222 to 5,206 bytes, in place of 15,308.
- Had the first session of live run 1 followed the route, it would have read about 27 KB in place of 49 KB. That is the expected gain, not a measured one.
- All Markdown that a generated project keeps: 87,272 bytes, from 85,395 at candidate 4. The framework folder holds 19 Markdown files with 75,354 bytes.
