# Decisions

The wording and reasons behind the decision lines in the [work record](workstream.md). This detail left the record on 2026-11-30, when the record got a size limit.

Human reference for all of them: the repository owner, chat instructions of 2026-11-30.

## Requests, in order

1. Review the framework for gaps, naming base context weight, navigation complexity, an overloaded README and the stale-documentation race at merge and deployment.
2. After the review findings: "please proceed with all suggestions. create a new branch for yourself and work there."
3. "mit (with attribution), push + draft pr"
4. "Yes, keep it", about the copyright line.
5. A validity review of the review loop, with removal judged safe, and removal of the sub-agent toggle.
6. "Yes, that's it": the delegation rule was the toggle meant.
7. A second look at the whole framework, with the agent's opinion as its user. The agent proposed five changes, five additions and six removals.
8. "please apply everything you brought to the table. we are still experimenting and i don't think it's worth trying batches of small changes. it will take way too much time. after you're done, we will proceed with the next work. i think we should do something like a test sandbox project or something similar."

9. After the agent offered two ways to set up the sandbox: "yes, private repo." The owner also asked whether an emailed pipeline failure was as designed; it was the failed run for record commit `0a72a5d`, described in the verification notes.

10. The agent inspected the sandbox, found that no session had run and offered two ways to run the test. The owner chose: "Run it for me".

11. After the results of live run 1 and its seven findings: "All seven".

12. After candidate 5, the owner asked for the second live run on a real project and not on a throwaway: an open-source 3D model of the human body, built by the agent on its own as the framework's field tester, with notes kept through the whole life of the project. The owner asked for the agent's opinion first. The terms are not settled: the licence of the body data, who gives acceptance, merge and release, and whether the framework is released before the project starts.
13. The agent explained that open body data keeps its own licence, credit or share-alike, and the owner answered "alright, sounds good to me". The agent then asked two things: whether the owner hands it acceptance, merge and release for that project, and whether the framework is released first as version 0.9 or the project is built from the unreleased result. The owner: "yes, on both. you are explicitly an owner of this project and is free to basically do anything about it." The owner added that they stay available for a decision or an approval and prefer minimal interaction.

## Owner decisions

- Direct execution: yes, for the first review's suggestions and for round 4. No separate plan-approval wait.
- Publication: a push of this branch and a draft pull request, authorized with request 3.
- Not covered: marking the pull request ready, merge, tags or releases, repository settings. Ask before each.
- Licence: MIT. The agent had recommended MIT No Attribution because the notice follows the template into every generated repository; the owner chose attribution. The notice therefore travels with the framework.
- Copyright line: the repository owner's public GitHub name and the year 2026. The agent wrote it as a default; the owner confirmed it.
- Review loop: removed. The validity review found no controller or validator in the repository or its history, no recorded run, a transport that the contract's own source notes limit to manual relay, and a protocol fixed to two named tools.
- Sub-agent toggle: removed. The repository and its history contain no literal toggle or record field. The only restriction was the delegation rule, "only when useful and permitted", with the single-agent wording around it; both were rewritten so that sub-agents are routine. The owner confirmed that this rule was the toggle meant.
- Round 4: apply every proposal of the agent's review, in one pass and not in batches.
- Live test: a sandbox project with its own private GitHub repository and a local copy, created by the agent.
- Live test driver: the agent starts the fresh session and answers in the owner's place. Inside the sandbox only, that covers plan approval, acceptance, the merge into the sandbox's main version and a release mark. The owner can open the session and take over at any time.

- Round 5: apply all seven findings of live run 1.
- Acceptance and release: the owner accepted candidate `b3ccad6` for release as version 0.9.0, with request 13. The agent reads that yes as covering the acceptance, the merge of pull request 11 and the version tag, because its question had named those three as what a release needs. An experimental version: the corrections of round 5 have not run in a live session.
- Field test: the second live run is a real project, an open-source 3D model of the human body. The agent owns that project and is the framework's tester in it. The owner keeps spending, irrecoverable deletion, anything outside that repository, a change of purpose or licence, and the word for version 1.0; these limits are the agent's own proposal, which the owner's yes covered. The framework changes during the project only if a rule makes real work impossible; everything else waits for one revision pass at the end.

## Agent choices in round 5

- The single reference becomes five definition files: `authority.md`, `statuses.md`, `evidence.md`, `documents.md` and `collaboration.md`. A file is the unit of reading, so each topic gets its own.
- The close playbook is split: `close.md` for acceptance, closeout and merge, `release.md` for the release and its receipts. A closeout then does not load the release rules.
- Links in `AGENTS.md` and the playbooks are kept only where the step requires the read. Everything else is named as a path in code style with its condition.
- The size limit of `AGENTS.md` rises from 6,500 to 7,000 bytes. The split adds one playbook line and the names of five files to it, and removes a whole-file read of 15,308 bytes from the sessions that followed the old link. The limit was set in this workstream and is a design choice, not a measurement.
- Documents after a release are routine upkeep on a documents-only branch: no acceptance of their own, merge on the human's word.
- No reply button for a human-only action, and never two such decisions in one option.

## Agent choices for the sandbox

- Name: `corner-bakery`, with an empty description. A product name, so that neither the folder nor the remote address tells a fresh session that it is a test. The test plan in this workspace is the only place that says so.
- Source: the tree of `217164a`, exported without history into one initial commit, the way **Use this template** would copy a default branch.
- First plan: the owner starts the session, because only the human's own message can establish the working agreement there. Superseded by request 10. The first message stays the plain kickoff prompt, so the first step runs blind; later messages are labelled by the app as coming from another session, and the sandbox session may rightly ask the owner to confirm.

## Agent choices in round 4

The owner asked for everything in one pass, so the agent settled these details itself. Each is reversible and open to the owner's review.

- Folder name and layout: `docs/framework/`, flat, with one subfolder `optional/`. A plain word that a non-programmer can read; playbook links in `AGENTS.md` keep their length.
- Licence copy inside the folder: `docs/framework/LICENSE` equals the root `LICENSE`. Copying the folder then always carries the notice. A generated project deletes the root copy.
- No starter files for runbooks and security: their conventions moved into the reference, so no framework text sits in a project-owned folder. `docs/ops/` and `docs/security/` appear when a project has something to store.
- Upstream record location: `docs/upstream/progress-agent.md`, `docs/upstream/progress.md` and `docs/upstream/workstreams/`. Upstream then follows the framework's own close playbook, archives included, and the packaging step is gone. This reverses the earlier maintainer rule that kept maintainer history out of the released tree: archives now sit in `docs/upstream/`, which every generated project deletes in its first session.
- Signpost at `docs/ops/adopt-framework.md`: the adoption prompt of older versions tells the agent to read that path at the pinned upstream revision.
- Project Blueprint: removed, although the agent's question whether a real project uses it was not answered; request 8 asked for everything. The removal is its own commit, so one revert restores it.
- Pipeline: included for the same reason. The agent had offered it "only on your word". It is its own commit, runs only in the upstream repository and uses no secret.
- Size limits: 6,000 bytes for the work record and for context, from the size of this workstream's record after its settled detail left.
- Open-through-release variation: removed with its two statuses. A human who wants to see live behavior first accepts the candidate for release.
- Communication section of the reference: dissolved. Its rules moved to the checkpoint and plan playbooks, because no trigger led to the section.

## Changes of default behavior for the owner's explicit review

Each is described in the [changelog](/docs/upstream/CHANGELOG.md#review-before-updating):

- The default agreement covers a draft pull request, and test deployment to an environment that the agreement names.
- The kickoff prompt asks for the plan before building; the earlier prompt authorized direct execution.
- Provenance moved from the product README to context; new projects replace the README entirely.
- Sub-agents need no permission, and the review loop no longer exists.
- Almost every framework path moved into `docs/framework/`.
- A small confirmation no longer produces a new saved briefing, and the pull request description no longer repeats check results.
- The open-through-release variation, the handoff packet, `docs/old/`, the runbook and security starters and the Project Blueprint are gone.
