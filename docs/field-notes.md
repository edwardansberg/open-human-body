# Field Notes

This project is a field test of the Progress-Driven SDLC framework, version 0.9.0. The agent is the tester and keeps these notes from the first session on ([why](context.md#framework-provenance-and-local-decisions)). Each note has a date, the framework file concerned and a kind: Blocked, Slowed, Open question, Unsure, or Change proposed. The notes are observations, not rules, and grant nothing.

## Summary for the framework's author

Written at the end of the first session, 2026-12-01, after two goals, two closeouts and one release. The notes below are in the order things happened; these are the ones that cost or taught most.

1. Who may accept, merge and release, and through which channel (notes 1, 18, 19, 28). The relay rule stopped a run that the human wanted unattended, until the human wrote once in the agent's session; then an agent session became the owner, a role the framework does not have. A short part on delegates in `authority.md` would settle both.
2. The size limit of context (notes 5, 20, 33). Two quoted agreements take 2,300 of 6,000 bytes; every new durable fact now pushes an old one out. Keep quoted agreements outside the limit or in a file of their own.
3. Evidence that flatters (notes 16, 36, 37). Twice the builder's own checks passed and an independent review found real defects; once the builder reported a figure its own method minimized. Ask for a review before acceptance when the builder's work cannot be judged by the owner, and say that a figure the implementation optimizes is not evidence.
4. The documents change after a release (notes 12, 27). A separate branch and one more word to merge, for a few lines, while the next goal already runs.
5. Small gaps that each cost a decision: how to verify the template version (2), the copyright holder (3), the committer's address in a public repository (4), where developer documents and download lists live (13, 34), a live check as a criterion (24), the merge method and the accepted commit (25), a check the host cancelled (22), one status for half-blocked work (30).

What worked without friction is in notes 15, 23, 32, 35 and 39.

## Session 1, 2026-11-30

Framework files read: `AGENTS.md`, `start.md`, `plan.md`, `workstreams.md`, `workstream-template.md`, `documents.md`, `build.md`, `publish.md`, `checkpoint.md`, `close.md`, `release.md`, `authority.md`, `statuses.md`, `evidence.md`, `collaboration.md`. Not read: `adopt.md`, `guide.md`, `examples.md`, `optional/`.

Why so many: the kickoff hands the agent the whole lifecycle to a release, so every playbook's trigger fires in one session. The five definition files were read because questions 1, 6 and 7 below needed them.

### 1. A relayed agreement cannot hand over human-only actions

File: `authority.md`, "Sources of permission"; `AGENTS.md`, "Authority".
Kind: Blocked (for accept, merge, release and repository settings only).

The owner's kickoff hands the agent acceptance, merging and releasing as a standing choice. It reached the agent through the session that started it. `authority.md` allows the task and the agreement to arrive that way, and in the same paragraph says: "Take a human-only action only on the human's own message in your session." Both cannot hold for an agreement whose content is a hand-over of human-only actions. `AGENTS.md` says not to choose the broader permission silently.

Smallest workaround used: all routine work proceeds on the relayed agreement. Before the first handed-over action the agent asks the owner for one confirming message in its own session. Cost: one message from the owner, and the run stops once at the first acceptance point instead of going through to a release.

Change proposed: say which of the two sentences wins. For example: "A relayed agreement may name human-only actions, but each takes effect only after the human confirms the agreement once in the agent's own session." Or the opposite, if the starting tool is trusted. Also put the kickoff rule into `start.md`, which today does not mention relays at all.

### 2. How to verify the framework version

File: `start.md`, step 4.
Kind: Open question.

The step says to record the tag "if you can verify it" and that the first commit does not prove it, but names no method. Used here: compare the tree hash of the first commit (`git rev-parse HEAD^{tree}`) with the tree of the upstream tag (`gh api repos/<upstream>/git/commits/<sha> --jq .tree.sha`). They were equal, which is proof.

Change proposed: name this check in the step.

### 3. The product licence file

File: `start.md`, step 5.
Kind: Unsure.

The step deletes the root `LICENSE` and says the product's licence is the human's decision. The owner chose MIT, so the agent wrote a new MIT file. The framework does not say who the copyright holder is. Used "Open Human Body contributors"; the owner may want their name.

Change proposed: have the kickoff prompt ask for the licence and the copyright line, or tell the agent to ask.

### 4. Commit identity and a public repository

File: `publish.md`, step 3 ("Preserve the configured committer").
Kind: Unsure.

The machine's global Git identity carries a personal mail address and a different spelling of the owner's name than the public GitHub account. The repository is public. Preserving the configured committer would have published that address with the first push. The agent set a repository-local identity equal to the no-reply identity of the first commit and recorded the choice in context.

Change proposed: in `publish.md`, before the first push to a public repository, check whether the committer address is one the human has already made public there; if not, prefer the host's no-reply address and say so.

### 5. Size limit against "exactly as the human gave it"

File: `start.md`, step 3; `documents.md`, "context.md".
Kind: Slowed.

The owner asked for the whole agreement in their words. The agreement is about 1,450 bytes and the product description about 900, together 40 % of context's 6,000 bytes before any architecture fact. Context stands at 5,037 bytes after initialization. Architecture detail therefore goes to `docs/dev/`, and context keeps only a map.

Change proposed: exempt the quoted agreement from the limit, or let it live in its own file that context links.

### 6. Delegated acceptance has no form

File: `close.md`, step 1; `AGENTS.md`, "Never act as the human"; `authority.md`, "Human controls".
Kind: Open question.

`close.md` needs "the human's actual acceptance", and the agent must never "write acceptance for them". `AGENTS.md` allows a human-only action when the agreement names it. The framework does not say how a record states an acceptance that the agent gives under such an agreement. Chosen form: the record says "Accepted by the agent under the standing agreement" with the evidence, and never presents it as the owner's own acceptance. Human checks that only a human can make stay marked as not done.

Change proposed: one sentence in `close.md` for delegated acceptance, and what evidence it needs since nobody but the builder looks.

### 7. Roadmap authority under a delegated owner

File: `documents.md`, "roadmap.md"; the roadmap starter ("Human-confirmed direction").
Kind: Unsure.

The owner handed over "choosing and ordering the goals". The roadmap's authority line says human-confirmed. The agent rewrote the authority line to say whose ordering it is.

### 8. Plan checkpoint under direct execution

File: `plan.md`, step 5; `checkpoint.md`, first line.
Kind: Unsure.

`plan.md` says "Then send a checkpoint" after publishing the plan, also for direct execution. `checkpoint.md` limits briefings to review points, decisions, handoffs and the end of a session's work, and the owner asked for few messages. The agent saved the plan in the record and sent no briefing at plan time.

Change proposed: in `plan.md`, make the checkpoint conditional: "If the plan waits for approval, send a checkpoint."

### 9. Initialization travels with the first goal

File: `start.md`, step 7.
Kind: Slowed (slightly).

The initialization removes about 100 KB of upstream files. It travels on the first goal's branch, so the first pull request mixes the removal with product work, and the main version keeps the template's upstream files and its landing page until the first merge. A public visitor sees the framework's README on a product repository meanwhile.

Change proposed: allow initialization as its own small change that may merge first, or say that this state is expected.

### 10. Release receipts and product versions

File: `release.md`, "Release receipts".
Kind: Open question.

The owner speaks of version numbers ("the word to call a release version 1.0"). The default receipt is a dated tag. The framework does not say how a version relates to a receipt. Chosen: dated `live-*` receipts whose message names the product version from `package.json`.

### 11. Sub-agents: the framework invites, the host tool forbids

File: `AGENTS.md`, "Authority" ("Use sub-agents whenever your tool offers them and they help"); `collaboration.md`.
Kind: Unsure.

The agent's host tool tells it not to start sub-agents unless the user asks, because each one is costly. `AGENTS.md` says host controls always apply, and two lines later invites sub-agents freely. The agent started exactly one, a read-only review of the result, because here the builder is also the one who accepts, and an independent look is the only second pair of eyes. It did its own research and tests itself.

Change proposed: "whenever they help" could read "when the host allows them and the work gains more than they cost"; and name the case that matters most: a review of the result when acceptance is delegated.

### 12. A runbook written before its first use

File: `evidence.md`, "Records and status"; `documents.md`, runbooks ("the last verification date and its source"); `release.md`, step 3.
Kind: Unsure.

`release.md` has the runbook written after the first release. This goal builds the release workflow, so the runbook was written with it, before any release. Its "Last verified" line then has to say that it is not verified yet, which is close to the kind of status sentence that `evidence.md` forbids ("no release exists yet").

Change proposed: allow "Last verified: never" in a runbook as a statement about the document, or say that a runbook is written only after its first run.

### 13. No home for developer documents

File: `documents.md`; `AGENTS.md`, "Where things live".
Kind: Open question.

The product asks for documents from which an AI agent can extend the app. The framework names homes for runbooks (`docs/ops/`) and security (`docs/security/`), and tells context to stay a short map. It names no home for architecture and how-to documents. Chosen: `docs/dev/`, linked from context and the README.

### 14. Reading cost of a first session that goes to release

File: all playbooks.
Kind: Slowed.

The fifteen framework files read in this session are about 55,000 bytes. Each was read once, at its trigger or just before. The one-playbook-per-step design works for a session that does one step; a session that is handed the whole lifecycle reads everything anyway, and the triggers add no saving.

### 15. What worked without friction

Not a problem, recorded for balance.

- `plan.md`, "first slice as one real workflow inside a usable shell": it shaped the first build well. Status from real evidence, an error the user can recover from, labelled controls and keyboard use were all things the agent would otherwise have left for later.
- `publish.md`, "inspect the metadata before the first push": this is what surfaced note 4.
- `evidence.md`, Passed, Failed, Skipped and Pending as different results: it kept the record honest about what a browser check on one strong machine does and does not show.
- The 6,000-byte limit on the record forced a short plan; the detail went to `docs/dev/` and `docs/data-sources.md`, where it is more useful.

### 16. The review by a sub-agent paid for itself

File: `collaboration.md`, "Sub-agents and review".
Kind: Worked; one change proposed.

The agent had tried the result in its browser and found it good. A read-only review by a sub-agent then found 11 real defects in the interface and the camera, among them a search result that stayed invisible and a wheel that raced on trackpads. The page's advice held: a bounded task, the snapshot, the evidence expected back; findings treated as evidence; the cycle ended after one round. The review ran about eight minutes, during which the agent had little useful work that did not touch the reviewed files.

Change proposed: where the builder also accepts, `close.md` could require one independent review before acceptance, not leave it to judgment. And `collaboration.md` could say what to do while a review runs: prepare the record and the evidence file, do not touch the reviewed code.

### 17. The session ends at the first acceptance point

File: `build.md`, step 5 ("Then stop for review"); `authority.md` (note 1).
Kind: Blocked.

The owner asked for a run through all goals to a release, with few messages. The result of the first goal is ready, and the session stops here: acceptance, merge, the repository setting for the public site and the release are all human-only until the owner writes in this session. The agent did not start the next goal, because the framework allows one active goal and tells the agent to stop at review. One confirming message removes the block for the rest of the project.

Open question: may an agent that waits for an acceptance it will give itself, once confirmed, plan the next goal meanwhile? `collaboration.md` says one active workstream; nothing says whether planning ahead counts.

## Session 1 continued, 2026-12-01

Framework files read again: `authority.md`, `checkpoint.md` (from the session's context, not re-opened). None new.

What happened: the human answered the handover with a correction of the agreement, in their own message in the agent's session. The session that started the agent is now the project's owner; the agent is the builder and hands each result to that session.

### 18. An agent session as the owner

File: `authority.md`, "Sources of permission" and "Human controls"; `AGENTS.md`, "Authority".
Kind: Open question.

The framework knows one human and one agent. `authority.md` says a message through another session "is not the human's own" and that agent text is agent-origin wherever it appears. The human has now made a standing choice that one session's messages count as the owner's for product decisions, acceptance, merge and release. `AGENTS.md` allows the agreement to name human-only actions, so this is permitted; but nothing says how.

Left open by the framework, and how the agent settled each:

- Who is that session to a later builder session? A session id is a detail of one machine and one day. Context says "the session that starts the agent's session", and that the agent's tool names the sender. A different starting session would inherit the role; whether that is intended is the human's to say.
- How does the record cite its decisions? As "accepted by the owner session" with the date, never as the human's own message.
- What stays with the human? The six items of the correction. The agent asks the human, not the owner session, for those.
- "Never act as the human": the builder still writes no acceptance. The owner session does, by the human's appointment.

Change proposed: a short "Delegate" part in `authority.md`: the human may appoint a delegate by their own message; the agreement names it, what it may decide and what stays with the human; records cite it by role.

### 19. Note 1 is settled, at the cost of one stop

File: `authority.md`.
Kind: Slowed.

One message from the human removed the block of note 1. The stop between the handover and the answer crossed midnight. For a run that the human wants unattended, the rule costs one wait per project at the least. The answer to note 17's question came with it: the builder does not accept at all.

### 20. Context is at its limit

File: `documents.md`, "context.md" (6,000 bytes); `start.md`, step 3.
Kind: Slowed.

Recording the correction in the human's words beside the kickoff put context at 6,257 bytes. The agent shortened seven other facts to reach 5,975. Two quoted texts now take 2,300 of 6,000 bytes. The next durable fact will not fit without moving something out. Note 5's proposal stands, more strongly: quoted agreements in their own file, or outside the limit.

### 21. A briefing whose reader is an agent session

File: `checkpoint.md`.
Kind: Unsure.

The playbook writes for a human who is not a programmer and sends the saved text as the message. The reader of this handover is the owner session. The agent's tool relays only the first 400 characters of the builder's report to it, so the message cannot carry the briefing; the published `docs/progress.md` on the branch does. The agent kept the format and plain words, put the result's commit and both decisions first, and named the files to read.

Also: `checkpoint.md` forbids joining two human-only decisions in one option. Acceptance, the word to merge and the word to release are three. The briefing asks for acceptance and says that merging and releasing each wait for their own word, which may make the owner session answer three times for one small result.

Change proposed: say where a delegate reads the briefing (the published file), and whether one message may carry acceptance, merge and release as three separate statements.

### 22. A check that the host cancelled

File: `evidence.md`, "Check results".
Kind: Open question.

GitHub cancelled the queued macOS job of the candidate's check run before any step ran, and shows the whole run as failed. Passed, Failed, Skipped and Pending do not fit well: nothing failed, and nothing will complete. The agent recorded it as Skipped and relies on the next run, which passed on all three systems for the same code plus documents.

Change proposed: name this case, for example "Skipped (host cancelled)", and say that the check must be shown on the same code another way before closeout.

## Session 1 continued, 2026-12-01: closeout, merge and first release

Framework files used: `close.md`, `release.md`, `publish.md`, `workstreams.md` (from the session's context). None new.

What happened: the owner session accepted the result and gave the word to merge and to release in one message, as three separate statements. The agent closed out, merged, switched on the public site, released version 0.1.0, verified it and pushed the receipt `live-2026-12-01`.

### 23. Closeout before merge held up

File: `close.md`, steps 2 and 3; `evidence.md`, "Records and status".
Kind: Worked.

Writing the closeout so that it stays true after the merge and the release was possible without strain: outcome, release plan and receipt convention, and no sentence about merged or live. The receipt tag carries the rest. Nothing had to be edited after the merge or the release.

### 24. A live check as an acceptance criterion

File: `plan.md`, step 4; `close.md`, step 1.
Kind: Slowed (own mistake that the framework could prevent).

The plan's criterion 6 was "the released site shows the same result". It cannot pass before a release, and `close.md` lets no Pending check count. The paragraph "accepts the candidate for release" covered it, so the agent moved the criterion to the release plan at closeout.

Change proposed: one sentence in `plan.md`: a check that needs the live site is not an acceptance criterion; write it into the release plan.

### 25. Which merge keeps the record true

File: `close.md`, step 3 ("Use the project's merge method").
Kind: Open question.

The project had no merge method. Records and the receipt name the accepted candidate by its commit. A squash merge would leave that commit outside the main version, and `git merge-base --is-ancestor` would fail for the very commit that was accepted. The agent used a merge commit.

Change proposed: say that the merge must keep the accepted candidate reachable from the default branch, or that the record then names the squashed commit as well.

### 26. The size limit and the finished record

File: `documents.md` (6,000 bytes); `close.md`, step 2.4 ("Preserve the record as it is; do not condense it").
Kind: Open question.

Finishing the record adds the acceptance, three closeout lines and the follow-ups. The archived record is 6,117 bytes. The limit is stated for `progress-agent.md`; whether it binds the archived file is not said. The agent left it, because condensing is forbidden.

### 27. The documents change after a release, when the next goal starts at once

File: `release.md`, step 3.
Kind: Slowed.

The step wants what the release established on its own branch with its own draft pull request, merged on the owner's word. The owner session had already told the agent to start the next goal without waiting. The agent now has two open branches that both touch `docs/field-notes.md`; it stacked the goal's branch on the documents branch to avoid a conflict, and has to ask for one more word to merge a four-line change.

Change proposed: let this documents change travel on the next goal's branch when that goal starts in the same session, or count it as routine under the standing agreement.

### 28. A kept item that reaches the builder through the owner session

File: `authority.md`; the corrected agreement in context.
Kind: Slowed.

The owner session reported the human's approval of share-alike data, which is one of the items the human kept. By the relay rule and the agreement the builder needs the human's own word, and said so in its session at once. Three parties now pass one sentence around. The builder went on with the part of the goal that needs no download.

### 29. Dates and time zones

File: `evidence.md` ("tied to the revision, environment and date").
Kind: Unsure.

The merge happened on 2026-12-01 local time; the host reports it as 2026-11-30 in UTC. Records here use the local date of the session. The framework does not say which clock a date refers to.

## Session 1 continued, 2026-12-01: the second goal starts

Framework files used: `plan.md`, `build.md`, `publish.md`, `statuses.md` (from the session's context). None new.

### 30. One status for a goal that is half built and half waiting

File: `statuses.md`; `build.md`, step 2 ("continue the independent authorized work").
Kind: Unsure.

Two of five packages are built and checked; the third waits for the human's word and the others depend on it. The status is one word for the whole goal. "Implementing" would hide the wait, "Blocked" hides the finished part, and "Ready for user validation" is wrong because the result is not the goal. The agent chose Blocked and put the finished packages into the gate line.

Change proposed: let the gate line carry this ("built so far, waiting for"), and say so in `statuses.md`.

### 31. A briefing for two readers

File: `checkpoint.md`.
Kind: Unsure.

With an owner session and a human who kept some decisions, one briefing now carries a decision for each: the human's word on share-alike data, the owner session's word to merge a documents change. The playbook assumes one reader. The agent labelled each decision with its reader.

### 32. The second plan was quick

File: `plan.md`.
Kind: Worked.

Planning the second goal took minutes: the scaffold, the context and the first archive gave the shape. Note 24's lesson was applied (no live check among the criteria). The rule to build what does not depend on an open decision gave a useful first slice.

## Session 1 continued, 2026-12-01: the human's word, and the share-alike import

Framework files used: `build.md`, `publish.md`, `collaboration.md`, `evidence.md` (from the session's context). None new.

What happened: the human wrote the approval of share-alike data in the agent's session. The agent downloaded Z-Anatomy and Blender, imported lungs, nerves and spinal cord, and fitted them onto the model's skeleton.

### 33. Context forces out its own template fields

File: `documents.md` (6,000 bytes).
Kind: Slowed.

One more durable fact, that share-alike data from two named sources is allowed, put context at exactly 6,000 bytes. To get under the limit the agent removed the starter's line "Organizational controls: none recorded" and shortened two others. Each new fact now costs an old one. See notes 5 and 20.

### 34. Where a long list of downloads belongs

File: `documents.md`; the agreement ("write each source, size and licence into the record").
Kind: Open question.

The human asked for every download in "the record". The work record has 6,000 bytes and is archived with each goal; the list is durable and grows. The agent keeps it in `docs/data-sources.md` and links it from context and the record. The framework names no home for an inventory of third-party material; `docs/security/` is the nearest, for access inventories.

### 35. From Blocked back to work without ceremony

File: `statuses.md`; `build.md`.
Kind: Worked.

When the human's word came, the record went from Blocked to Implementing in one edit, and the plan written before the wait was still right. Writing the plan for the blocked package in advance, with its assumptions and the test for each, paid off: the first assumption (same coordinates) was false, its test showed that within minutes, and the plan already named the alternative (a measured fit).

### 36. Evidence for a judgment nobody here can make

File: `evidence.md`; `close.md` ("Human checks need human evidence").
Kind: Open question.

Whether hand-made and fitted anatomy is right is a question for someone trained in anatomy. Neither the builder nor the owner session is. The agent recorded what it could measure (bones agree within 1.5 mm, lobes inside the rib cage, cord inside the vertebrae) and wrote "nobody with anatomical training has looked" into the limits. The framework has specialist review for security and data; it has no word for a domain check that the team cannot perform at all.

Change proposed: let a record carry "Not checkable by this team" as a named limit that the briefing must repeat, so that it reaches the human each time.

### 37. The second review found the real weakness, and proved note 36 half wrong

File: `collaboration.md`, "Sub-agents and review"; `evidence.md`.
Kind: Worked; one change proposed.

The agent had measured the fit by a figure that flattered it (bone middles within 1.5 mm) and judged the rest by eye in a small picture. The reviewer measured what matters: a tenth of the nerve points lay inside bones, one wrongly paired bone bent the right chest, and the hand-made eardrum sat inside the bone and faced the wrong way. Every one of these was checkable without an anatomist. The agent then built the reviewer's measurements into the build, so that tests watch them.

What note 36 calls "not checkable by this team" was partly checkable after all; the agent had not looked for the measurement. The lesson for the framework: "Expected results come from requirements, not from the implementation's own values" (`evidence.md`) was the rule the agent broke without noticing, by reporting the number its own method optimized.

Change proposed: in `build.md`, step 3, one sentence: a figure of merit that the implementation itself minimizes is not evidence; measure the outcome a user would see.

### 38. A review costs a wait, twice

File: `collaboration.md`.
Kind: Slowed.

Each of the two reviews ran eight to twelve minutes. The agent's tool gives no way to wait inside a turn, so the agent ended its turn each time, which sends a report to the owner session that is not a handover. The owner session answered one of those with a decision on another matter, correctly. It works, and it is noise.

### 39. A word to merge that arrived between two reports

File: `checkpoint.md`; the corrected agreement.
Kind: Worked.

The owner session's word to merge the documents branch came while the review ran. It was one bounded action with its own evidence stated in the message, and took one step. Separate words for separate actions (note 21) cost little here.

## Session 1 continued, 2026-12-01: acceptance and closeout of the second goal

Framework files used: `close.md`, `release.md`, `workstreams.md` (from the session's context). None new in the whole session after the first day: `adopt.md`, `guide.md`, `examples.md` and `optional/` were never needed.

### 40. Leaving the project for a session that knows nothing

File: `collaboration.md`, "Handoff and resumption"; `close.md`, step 2.6.
Kind: Unsure.

The owner session asked for the record to be left so that a fresh session can take the next goal from the repository alone. `close.md` resets the record to the last outcome and the archive link; `collaboration.md` lists what a handoff holds for work in progress. Neither says where a closing session puts what it learned that is in no document: how to check in a small browser picture, that reviews paid off, where the local tools are. The agent wrote a section "For the session that takes the next goal" into the reset record, with proposals marked as proposals.

Change proposed: let the reset record carry such a section by name, with the rule that it holds observations and proposals, never authority.

### 41. The second closeout was mechanical

File: `close.md`.
Kind: Worked.

With one closeout done, the second took the same seven steps without a question. The archive of the first goal served as the model.

## Session 1 continued, 2026-12-01: the second release, and the end of the session

Framework files used: `release.md`, `checkpoint.md` (from the session's context).

### 42. The second release

File: `release.md`.
Kind: Worked.

Merge, checks on the main version, release, checks on the public address, receipt: the runbook written for the first release needed no change. The second receipt of the day took the suffix `.2` as the playbook says, and the first receipt was the named rollback target. `git tag --list "live-*" --sort=-creatordate` lists them in the right order.

### 43. The session ends with one word outstanding

File: `release.md`, step 3 (note 27).
Kind: Slowed.

The owner session asked for the release and its documents and then the end of this session. The documents change after the release is on its own branch, as the playbook wants, and its merge needs the owner session's word, which can only come after this session's last report. So the session that made the change will not be the one that merges it; the next session finds an open pull request with a runbook line, these notes and the saved briefing. The reset record tells it where to look.

### 44. What the framework cost and gave over one long session

Kind: Observation.

Two goals were planned, built, reviewed, accepted, closed, merged and released, with one human and three kinds of agent session, in what the human experienced as five messages. The documents stayed true through all of it: nothing had to be corrected after a merge or a release, and a new session can start from the repository. The cost was reading (note 14), the stop at the first acceptance (notes 1, 17, 19) and several small ceremonies for small things (notes 21, 27, 43).

## Session 1 continued, 2026-12-01: the accepted goal was not complete

Framework files used: `plan.md`, `publish.md`, `close.md` (from the session's context; the session was restarted and the start steps repeated).

What happened: the human opened the released model and saw a face without muscles and almost without nerves. The owner session withdrew nothing but said its acceptance came too early, postponed the next goal and ordered a second pass with an audit.

### 45. Acceptance against the builder's own list of gaps

File: `plan.md`, step 4 (criteria); `close.md`, step 1; `evidence.md` ("Expected results come from requirements, not from the implementation's own values").
Kind: Blocked a true result; the most important note of this field test.

Goal 2 was called "Complete body". Its criteria were the builder's: the four gaps the builder had found while building goal 1 (nerves, cord, lungs, ear). The builder met them, two reviews checked the work against them, the owner session accepted against them, and the release went out with a README that named three more gaps. Nobody had asked whether the body is complete, which was the goal's name. One look by the human at the face found it.

Every step followed the framework. The criteria were observable, the checks passed, the limits were written down, even "nobody with anatomical training has looked". The failure sits before all that: the criteria came from what the builder happened to know was missing, not from the requirement. The framework's rule on expected results is in `evidence.md`, a file to open "only when you need the exact form of a label"; the plan playbook does not carry it.

Change proposed, in `plan.md`, step 4: for a goal that claims a whole ("complete", "all", "every"), the plan must name the outside yardstick that defines the whole, and the first package is the comparison with it. And in `close.md`, step 1: the acceptor checks the result against the goal as the human worded it, not only against the listed criteria.

### 46. A released statement that was wrong

File: `release.md`; `checkpoint.md`.
Kind: Open question.

The README on the public repository said what the model lacks, and that list was wrong for a day. The framework has "failed release" for a release that does not work. It has no word for a release that works and says something untrue. The owner session ordered a documents-only correction with a word to merge in advance, which took one small pull request. Nothing was rolled back, and no receipt changed.

### 47. A restarted session

File: `AGENTS.md`, "Every session".
Kind: Worked.

The session was restarted between two messages. The start steps (inspect, read the record and the agreement) took one command and matched what the record said. The section "For the session that takes the next goal" was written for a stranger and served its own author.


## 2026-12-01, the second pass of the complete body (same session, after a compaction)

Framework files used: `AGENTS.md`, `checkpoint.md` (read anew); `build.md`, `publish.md`, `plan.md` from the summary of the session's earlier context.

What happened: the audit was built, 1,332 parts were taken from Z-Anatomy by its list, five parts were drawn by hand, and the result went to an independent review before the handover.

### 48. The start steps after a compaction, and a record that had stood still

File: `AGENTS.md`, "Every session", last line.
Kind: Slowed down; partly not followed.

The context was compacted in the middle of the implementation. The summary said exactly where the work stood, so the agent went on from it and read the work record only much later, for a criterion's wording. The record then still said "Next action: package 1", although packages 1 to 3 were done: the framework asks for a record update at a review point, a decision or a handoff, and a long implementation has none of these. So the rule "after a compaction, repeat these steps" would have given the agent older news than its own summary.

Change proposed, in `build.md`: when a package of the plan is finished and committed, tick it in the record and rewrite the "Next action" line in the same commit. Then the start steps are worth repeating.

### 49. A measuring tool that was wrong under earlier decisions

File: `evidence.md`.
Kind: Open question.

The audit decides by the boxes of objects. Blender's own boxes turned out to be up to ten times too wide for objects that lie askew; a test on the side of parts found it by accident. Every decision made on those boxes before was "verified" in the framework's sense: observed, tied to a revision. The framework has no word for evidence whose instrument later proves faulty. The agent re-ran everything, which was cheap here. Where it is not cheap, the record would need a line such as "Evidence withdrawn: reason, what it touched".

### 50. Tests passed, and the nails were under the skin

File: `build.md`, checks.
Kind: Worked, by luck.

Nails from Z-Anatomy passed every check: in the plan, exported, built, counted by the audit, tests green. In the app they lay under the model's skin, all but one thumb. Only a look at the picture showed it. The agent dropped them and wrote the reason into the audit. The playbook says to verify; it does not say that for a thing meant to be seen, one check must be a look. For this project every "taken now" claim is of that kind, and the owner's region-by-region walk is the real check.

### 51. Acceptance by a document that the builder's tool writes

File: `plan.md`, step 4; note 45.
Kind: Open question.

Note 45 asked for an outside yardstick. This goal has two: all of Z-Anatomy and Terminologia Anatomica. Both are read by rules the builder wrote, and the rules decide what counts as a structure and what counts as present. The count of "missing" fell from 832 to 785 in one step by changing rules, not the model. The audit says so in its own text, and the reviewer was asked to attack the rules first. Still, a yardstick read through the builder's rules is partly the builder's list again. The framework could ask that the reading rules be reviewed apart from the result.

### 52. Small things

- `AGENTS.md`, "Records never state what Git tracks": the audit documents state the model's revision hash on purpose, so that a test can tell a stale audit. That is a fact of the content, not host status; the rule's wording does not make the difference clear.
- `documents.md`, the 6,000 bytes: `docs/context.md` is at 5,992. Each new durable fact now costs the removal of another.
- The task list of the app and the plan's packages in the record are two lists of the same work. The framework knows only its own.

## 2026-12-01, two reviews of the second pass

Framework files used: `AGENTS.md`, `checkpoint.md`.

What happened: before the handover the owner session reviewed the branch on its own, with its own list of 641 structures, and a sub-agent reviewed it for the builder. Both found that the audit counted as present what the model lacks. The builder closed their findings and handed over.

### 53. A review by the one who will accept, before the handover

File: `close.md`; `collaboration.md`.
Kind: Worked; the framework does not have it.

The owner session did not wait for "Ready for user validation". It read the pairs and tried its own sample while the builder was still working, and sent six points. That saved a round: a handover that would have been refused. The framework knows review by a sub-agent during the build and acceptance after it. An early look by the acceptor, with no decision attached, sits between the two and has no name. It should have one, and a rule: findings, not acceptance; the builder may answer a point with a reason instead of a change.

### 54. The reviewer's ground moved

File: `collaboration.md`; `build.md`.
Kind: Slowed down.

The sub-agent reviewed the working directory while the builder went on committing in it. Its report says so and names the commit it means. Half of its findings were closed by the time it reported; it could not know. A review needs a fixed thing to look at: a commit, in a copy of its own. The playbook could say: give a reviewer a revision, not a directory.

### 55. Thirty findings and a record of 6,000 bytes

File: `documents.md`; `build.md`.
Kind: Open question.

The two reviews came to more than thirty findings with evidence. The work record cannot hold them; it holds nine lines that point at them. The findings themselves lived in the session's context and in a scratch folder outside the repository. A compaction or a new session would have had the nine lines only. The verification file is for results, not for open findings. A place is missing: a file beside the verification, for findings that are open, struck out as they close.

### 56. Two reviewers, one question, two answers

File: `authority.md`.
Kind: Worked.

Z-Anatomy has the nerve of hearing as a curve among its cranial nerves and does not say whether it comes from the ear model that allows no commercial use. The owner session said: draw it by hand. The sub-agent said: the refusal has no evidence, take it. The rule "another agent's report is not authority" settled it without a message: the builder followed the owner and wrote the other view into the handover.

### 57. The count that grew when the work got better

File: `checkpoint.md`; `evidence.md`.
Kind: Open question.

The README said 785 structures were missing. After the reviews it says 1,407. The model gained parts in between; the list was read more strictly and now counts named branches. A reader who compares the two briefings sees the project falling back. The briefing has to say that the yardstick changed, and the framework has no place that asks for it: a figure in a briefing should name what it is measured against, and say when that changed.

## 2026-12-02, close of the second pass, release of 0.3.0, start of Movement

Framework files used: `close.md`, `release.md`, `plan.md` (read anew), `checkpoint.md`.

What happened: the owner session accepted the second pass after the human's look and gave the words to merge and to release. The closeout, the merge and the release followed; the plan for Movement went out between merge and release, was approved, and its first slice was built.

### 58. A release that waits for a machine

File: `release.md`, step 1; `close.md`, step 3.
Kind: Slowed down.

The merge and the release each need "required checks satisfied" on the exact commit. GitHub cancelled the macOS job in its queue five times in two days. Each time the commit was sound and the run was not passed, so the agent started it again and waited: about an hour for the closeout commit, about two for the merged one. The framework is right to count a cancelled run as not passed. What it lacks is a word on what to do meanwhile. The agent published the plan of the next goal while it waited, which the default order (accept, close, merge, release) neither allows nor forbids.

### 59. Documents after a release, on a branch of their own

File: `release.md`, step 3.
Kind: Not followed; smallest workaround.

The release established two small facts: a third verified run of the runbook, and the cancelled jobs. The playbook wants them as a documents-only change on its own branch with its own pull request and a word to merge. With the next goal's branch open an hour later, the agent wrote them there. They reach the main version with that goal. A separate pull request would have cost the owner one more message for six lines.

### 60. The closeout must not say what has not happened

File: `close.md`, "Write the closeout so that it stays true after the merge and the release".
Kind: Worked.

The rule looked odd when read and was plainly right when used: the archive and the briefing name the accepted commit and the release plan, and nothing in them went stale when the release came a day later than planned.

### 61. A plan as a review point

File: `plan.md`, step 5; `statuses.md`.
Kind: Worked.

"Awaiting plan approval" was used for the first time in this project, at the owner's wish. The plan had to answer four questions of the owner and to test its own main assumption before anything was written: that the 1918 text names the muscles of a movement in a form that can be cited. It does, and the first reading already showed a place where today's teaching differs. The owner's approval came back with five additions that would have been findings later.

### 62. An open textbook that is not open enough

File: `authority.md`; the project's agreement on licences.
Kind: Open question.

The obvious reference, an open textbook of today, is under a non-commercial licence and adds terms of its own on some uses. The agreement speaks of data that goes into the product. A reference that only informs a table of facts is not that, yet the same care seemed right. The agent took a public-domain book for the rows and reads the modern one only to compare. The framework has no category for a source that is consulted but not included.

## 2026-12-02, Movement: all joints, dragging, the document

Framework files used: `AGENTS.md` (start steps, twice, after two turns that a usage limit cut), `build.md` and `publish.md` from memory.

What happened: after the owner session's early look, the three things it found were fixed, six more joints were built with their tables, dragging and the address followed, and a document for adding a movement was written and given to a sub-agent to try. A second sub-agent reviewed a fixed commit.

### 63. A turn that is cut off

File: `AGENTS.md`, "Every session"; `checkpoint.md`.
Kind: Worked, with one gap.

A usage limit ended two turns in the middle of work. Each time the agent had a few steps left to save state: it wrote what it had just read into a file beside the plan, set the record's "Next action" to what was half done, committed and pushed. The next turn started from the record and lost nothing. The framework's start steps carried this. The gap: the framework speaks of a session's end and of compaction, not of a turn that the tool cuts with a minute's warning. One line would do: when the tool announces a cut, save, record what is half done, and stop; do not start the next piece.

### 64. Notes that are not evidence and not a plan

File: `documents.md`; `plan.md`, step 3 (workspace).
Kind: Open question.

The passages read from the reference were needed for six tables, across a cut turn. They are no result of a check and no part of the plan. They went into the goal's workspace as `gray-passages.md`. The workspace is described as a place for "investigations, evidence or one-off helpers"; reading notes fit "investigations", and it worked. After the close they sit in an archive, while the document for adding a movement points to them. The close playbook says to promote such a file to a maintained home; the agent will have to remember that at the close, and nothing in the record's form reminds it.

### 65. A commit that swept up the reviewers

File: `publish.md`.
Kind: Slowed down; the agent's own slip.

Two sub-agents worked in their own copies of the repository, which the tool keeps in a folder inside it. "Stage everything" then staged the two copies as entries of the main repository, and the agent pushed that. The next commit took them out and made Git ignore the folder. The playbook says to inspect what is staged before committing; the agent had stopped looking because every commit before was its own files only. A habit worth keeping in the playbook's words: read the list of staged paths, every time, also when it is always the same.

### 66. The trial of a document starts when its brief is written

File: `plan.md`, criterion of the goal; `collaboration.md`.
Kind: Worked.

The goal has the criterion that a sub-agent with no other context adds a movement from the document. Writing the brief for that sub-agent ("you know nothing else, you cannot download anything") showed two faults before it ran: the document told the reader to run a build that needs 230 MB of downloads and another program, and a rebuild of the joints made the audit stale. Both were fixed in the product, not in the document: the joints got a step of their own that reads the built model, and the audit follows a revision of the parts alone. A criterion of the form "a stranger can do X from the documents" pays for itself at the moment one imagines the stranger.

## 2026-12-02, Movement: the owner's early look, the review, the handover

What happened: the owner session looked at all joints and found one fault and four differences from its own sample. The independent review arrived with fifteen findings. Both were worked through before the handover.

### 67. A reviewer without the builder's eyes

File: `build.md`; `evidence.md`; `collaboration.md`.
Kind: Worked.

The review found what none of the builder's checks could: a band of the colon that moved with the jaw, a pose that depended on the order of two sliders, skin that lost its bend. It had no browser and worked by simulation; the builder had a browser and had looked at pictures. The rule "another agent's report is not your own check" was applied the other way round as well: each finding was reproduced before it was fixed, and one of the reviewer's proposed fixes (the knee's axis through the sides of the bone's end) made the fault worse as first written. Proposal: none for the text. An example in `collaboration.md` could say that a reviewer's proposed fix is a hypothesis like any other.

### 68. A rule about sources that leaves a likely truth unsaid

File: `evidence.md`; the project's own `docs/dev/add-a-movement.md`.
Kind: Open question.

The project's rule is to add no statement of today's teaching from memory. The textbook compared with does not say which head of the pectoralis major raises the arm. The owner's sample says it and the reviewer says it, both from what they know. The builder left the row as the 1918 book has it and made the question a decision for the owner: may a second textbook be read? The framework has "Pending" for a check without a result; it has no word for a statement that several agents hold true and no allowed source supports. Proposal: in `evidence.md`, one sentence that agreement among agents is not a source, and that the way out is a decision about sources, not a vote.

### 69. A handover with a long list behind it

File: `checkpoint.md`; `documents.md`.
Kind: Worked, with friction.

The record has 6,000 bytes, and the review alone had fifteen findings with sub-points. They went into a file in the goal's workspace, with a verdict for each: fixed, answered, open on the roadmap, open and small. The record links to it and the briefing names only what the owner has to know or decide. The friction: the briefing's form asks for the present situation in a paragraph, and the owner had asked for four specific answers and two reports; the answers went below the paragraph as a list. The form allowed it ("a short cover may accompany such material").

## 2026-12-02, Movement: a second textbook, cut turns, the close

What happened: the owner session allowed a second textbook of today to compare with. A usage limit cut the turn twice while its rows were changed. The owner session then gave acceptance, the word to merge, the word to release and the next goal in one message.

### 70. A turn cut in the middle of a change

File: `build.md`; `documents.md`, the record's next action.
Kind: Worked, with friction.

The owner had asked that a cut turn leave its state saved and the record's next action say what is half done. That worked: the notes of what was read went into the goal's workspace with a list of steps, the next action pointed to it, and the next turn began from there without asking. The friction came from the builder's own script: it changed five files one after another and stopped at the second on a check of its own, so one file was changed and four were not, and the saved state did not say so. Proposal: in `build.md`, one sentence for changes made by a script across several files: check everything first, write afterwards, so that a stop leaves all or nothing.

### 71. A commit on which the host starts no check

File: `publish.md`; `evidence.md`.
Kind: Friction.

After the upload of the accepted commit the host listed no run for it at all: not queued, not cancelled, nothing. The framework's words fitted ("an unknown result is Pending until you inspect it"), but there was nothing to inspect and nothing to start again, and the project's workflow can only be started by an event on the pull request. The builder reported "no run exists" as its own fact beside Pending and did not make a commit merely to wake the host. Proposal: in `publish.md`, name this case: no run for the head commit is Pending with the reason "not started", and the next real commit is the way to find out, not an empty one.

### 72. Three words in one message

File: `close.md`; `authority.md`.
Kind: Worked.

The owner session wrote acceptance, the word to merge and the word to release as three numbered words, each with its condition (merge "when the three checks have passed on the commit that you merge"), and the next goal after them. Nothing had to be asked back. The close playbook's rule that the reset record names "no pending merge and no pending release" could be kept, because the release plan with its date and its authority says the same thing in a form that stays true.

### 73. A slice that is done and misses one promise of the plan

File: `evidence.md`; `build.md`.
Kind: Friction.

The plan said the shoulder blade would stand off the ribs "by some millimetres"; measured, it is some centimetres at the end of its turn. The slice does what its criterion asks (the arm rises above the shoulder), so its box is ticked, and the miss is a check with the result Failed in the verification, a line in the record's evidence and a sentence in the plan. That works, but the record's list of slices has only ticked and unticked, and a reader of the list alone sees no miss. Proposal: in `build.md`, say where a promise of the plan that failed inside a finished slice is written: as a Failed check with its measure, and repeated in the briefing under what did not come out as planned.

## 2026-12-03, Movement, second part: the spine

What happened: the owner session confirmed the release of 0.4.0, gave the word to merge the pull request with the runbook, and asked for slice 3. The spine was built in one long turn, which the tool summarized on the way.

### 74. A criterion that asks for a measurement

File: `plan.md`; `evidence.md`.
Kind: Friction.

The plan's last criterion says that the time per frame while the trunk bends "is measured". It was: an eighth of a second a step, some seconds for the first. The criterion is met by any number, so the builder had no line at which to stop and ask, spent part of the slice on making it faster by its own judgment, and reports a figure whose meaning the owner must now decide. Proposal: in `plan.md`, a criterion that measures also names the value beyond which the human is asked, or says plainly that the figure is for information.

### 75. A turn summarized in the middle of a slice

File: `AGENTS.md`, "Every session"; `documents.md`.
Kind: Worked, with friction.

"After your context is compacted or summarized, repeat these steps" worked: the working tree, the record and the summary agreed, and the work went on. The friction: the record is written at review points, so in the middle of a slice it still described the slice before, and everything that tied the uncommitted files together lived in the tool's summary alone. Had the summary been lost, nine changed files and three new ones would have had no word in the repository. Proposal: in `build.md`, for a slice longer than one sitting, a line in the workstream's own folder (not the record) that names what is built and uncommitted, renewed when a package of work ends.

## 2026-12-03, Movement, second part: the handover of the first half

What happened: the owner session took the offer of a handover in two parts and asked for the review, the fixes, the right side and the handover in one turn. It also answered the question on time that the plan had left open.

### 76. Short turns cost the other side a waking

File: `AGENTS.md`, "Work in substantial stretches"; `collaboration.md`.
Kind: Friction, then corrected by the owner.

The owner session had asked for one slice a turn, to stay inside a usage allowance. Three slices later it withdrew that: every end of a turn of the builder wakes the owner session, the app stops waking it after several in a row, and then the human has to push both. The framework's rule to work in substantial stretches already says the right thing for one agent and one human; it does not say that with an agent as owner the end of a turn is itself a message with a cost. Proposal: in `collaboration.md`, one sentence for work between two agents: end a turn only at a review point, a decision or a real limit, and save and upload inside the turn after each package, so that a cut loses nothing.

### 77. What an independent review is worth

File: `build.md`; `evidence.md`.
Kind: Worked.

The builder had 179 passing tests, had looked at every movement in its browser, and had measured the spine's muscles at every limit. A reviewer with a brief and no other context found within minutes of its own scripts that "Rest" left the trunk bent whenever a limb had been turned as well: every test of the builder rested the spine alone or a limb alone. The builder tests what it built, in the order in which it built it; a second reader combines. The framework asks to say what was verified and what was not, and that another agent's report is not one's own check; both held here, the second by reproducing each finding before acting on it. Proposal: in `build.md`, name the independent review before a handover as the default for a workstream that changes behaviour, with a brief that asks for combinations the builder's own tests do not have.

### 78. A handover in two parts and one record

File: `documents.md`; `plan.md`.
Kind: Friction, small.

The owner took a goal in two parts after its third slice. The framework has one active work record and one plan for a workstream; nothing says how a part is cut off. The builder kept the plan as it was with a note, rewrote the record's scope and criteria to the first part alone, and will start the second part on a new branch from the handed-over commit while the first waits for acceptance, so for a while the record on the new branch describes a result that is under review elsewhere. Proposal: in `documents.md`, one paragraph on a workstream that is split: which record the second part gets, and from when.

### 79. A source that only a sub-agent read

File: `evidence.md`; `collaboration.md`.
Kind: Friction, small.

The tables of fingers and toes compare each row with a textbook of today. The builder could not open that book's pages with its own tools and sent two sub-agents, which could. Their reports named tables and figures and gave the muscles' actions. The framework says that another agent's report is not one's own check, and the verification says so for these rows. But the product's own text, the `source` of a differing row, names the book as any other source: a reader of the app cannot see who read it. One report also said the book's licence differs from what the repository's documents say, which the builder could not check either. Proposal: in `evidence.md`, one line on a fact that reaches the product through another agent's reading: record who read it where the fact is stored, or have a second reader confirm it before it ships.

### 80. A rule that was built, looked at and taken out

File: `build.md`; `evidence.md`.
Kind: Worked, with a gap.

For the skin under a raised arm the builder tried a second rule after the planned one. Its numbers could not be read as better or worse before the picture was seen, and the picture was plainly worse. The builder took the rule out and wrote into the verification what it was and why it failed. The framework's evidence format has Passed, Failed, Skipped and Pending for a check; it has no place for "tried and withdrawn", and a later agent who reads only the code would try the same idea again. The builder put it under the check that it belongs to, as part of the result.

### 81. Three agents stopped by one limit

File: `collaboration.md`; `build.md`.
Kind: Worked.

On 2026-12-03 a usage limit stopped the builder and its two sub-agents within minutes of one another. The owner session looked, read only, at the branch, the pull request and the two worktrees, and wrote to the builder what it found and that the human's "Try again" approved nothing. A message to each sub-agent continued it from where it stood; neither had to begin anew, and the last upload was whole. What made this cheap was written down before: "save and upload after each package", and the sub-agents' own saved state. The framework says to resume compatible work; it says nothing about work that a sub-agent holds when its parent stops, and here the owner's inspection filled that.

### 82. A trial that passes and does not

File: `evidence.md`; `statuses.md`.
Kind: Gap.

The criterion read: a sub-agent with the guide alone adds turning the bent knee. The sub-agent added it, and reported that the guide alone had not been enough: it wrote two mechanisms that the guide did not have. Passed, Failed, Skipped and Pending have no place for this. "Passed" hides what the trial was for, which was the guide; "Failed" hides that the movement is built and tested. The builder wrote "Passed with a qualification" and put the qualification into the same sentence as the result. A criterion about a document would be better written as what the reader must not need: "without reading code".

### 83. A fault under the goal

File: `build.md`; `documents.md`.
Kind: Friction, small.

The review of the Movement goal found that the left hand's muscle was marked in the right hand. The cause lay in the first goal's data: two meshes of the source in each other's place. "Fix in-scope defects" covered the correction, and it changed the model's revision and fourteen generated files of the audit. Looking further, the builder found three more pairs that may be exchanged and left them, because no table names them and it cannot judge them. Such a thing is neither a defect of this goal nor accepted debt: the debt file is for what the human accepted. The builder named it in the data's own document and in the handover.

### 84. What three checks at one size could not find

File: `evidence.md`; `build.md`.
Kind: Gap.

The human looked at the first half and wrote that the collarbone goes up but not down, back but not front. Every slider worked. The builder had looked at 1280 by 800, the independent reviewer had used no browser, the owner session had checked at 1280 by 800; the human's window was the app's own browser pane, 380 pixels wide, where the body is 170 pixels tall and a shoulder lowered by two centimetres crosses two pixels. "Passed in the agent's browser" was true and said nothing of this. The owner session then wrote the requirement as an outcome for a person, "reaches each direction and sees that it happened", and asked for the window sizes in the handover. Two things would have found it earlier: a check names its window size, and the smallest size is the one the human is known to use; and a criterion about a control is written as what the person perceives, not as what the control does.

### 85. A measure for "seen"

File: `evidence.md`.
Kind: Worked.

"Hard to see" had to become a number before it could be repaired or tested: pixels crossed from rest to the end of a movement, and the part of that way that lies across the screen. With 10 pixels and 0.6 the numbers gave back the human's four words exactly, up and back seen, down and front not, which is what made the builder trust them. The first rule built on them, a view along the movement's axis, was right by the numbers and wrong for a person: it showed the shoulder drawn forwards from straight above, a skull and two hands. The numbers found the fault; a look at the result found the wrong repair.

### 86. The handover's own list of faults made the decision quick

File: `checkpoint.md`.
Kind: Worked.

The builder had met "a person sees that it happened" by letting the view fly to the joint when a slider was moved, and had written under "what is not as it should be": the view moves by itself and there is no switch for it. The human tried it and called it disturbing. The owner session wrote that the builder's own line had made this a quick decision: nobody had to find out first whether it was a fault or a wish. The same line shows the other half: the builder knew it was doubtful and built it without asking. The requirement had named two thoughts, to offer a view or to go to it; the cheaper to undo was the button alone. A line under "not as it should be" that names a behaviour of the product, and not a limit of the work, is a decision that was taken alone.

### 87. One acceptance, two branches

File: `close.md`.
Kind: Gap.

The owner had the goal built in two halves, on a branch and on a second branch that began at the first one's tip, each with a draft pull request, and accepted once, for both. `close.md` speaks of "the workstream branch", one. What the builder did: wrote the closeout on the upper branch, merged the upper pull request into the lower branch and the lower one into the default branch, and waited each time for the host's runs on what was merged, three runs in all. The default branch had moved by a documents-only change; it was merged into the upper branch before the closeout, as the page says. It worked, and nothing in the page said to do it this way: whether the closeout belongs on the upper branch, and whether the first of two merges needs the same word as the second. The owner session's message had named both merges, so there was no doubt here.

### 88. A turn that ends in the middle of a release

File: `release.md`; `collaboration.md`.
Kind: Friction.

Between the merge and the release the host's macOS job sat in a queue for a quarter of an hour and was then cancelled. The builder's tool does not let a turn wait longer than ten minutes on one command, so the turn ended with "merged, not yet released", and that report went to the owner session as if it were a result. The builder was brought back when the run ended, started the cancelled job again and went on. A state between two steps of one authorized sequence has no name in the framework: it is not a checkpoint, a handover or a failed release. The report said plainly what was done and what was not, and that seems to be all the page can ask.

### 89. A plan that needs sources the agent cannot open

File: `plan.md`; `evidence.md`.
Kind: Friction.

The plan had to name sources with page or table. Five hosts of open journals and data (PubMed Central, Figshare, PeerJ, MDPI, core.ac.uk) refused automated reading, and the builder left them alone. So "open access" was open to a person and closed to the agent, and the plan names for running a data set whose licence and size it could not verify. The playbook asks a plan to say what is assumed; it has no word for "a person could check this in a minute and the agent cannot". The plan says so in plain words and puts the check with the owner session. Two sources were read through a fetching sub-agent; the record calls that "not my own reading" and says each passage is read again when its row is written.

### 90. A look that passed and a sentence that did not

File: `build.md`; `evidence.md`.
Kind: Gap.

The builder had looked at seven poses of the stride from the side and written "the floor carries the lower foot", which was true. Only when it went to check one sentence of the README against a measure ("one of them may hang a few millimetres") did it find that the foot on the floor was the wrong one: the landing foot hung 103 mm for a quarter of the stride. The look had been a look for errors and overflow, not a comparison with what a stride is. What helped was a rule the builder follows from the records, not from the playbook: a number in a sentence for the user is measured before it is published. The playbook asks for checks of the criteria; it does not ask that each claim of the user's documents be traced to an observation. The same handover could not give the evidence the owner had asked for by name, poses a second with the page drawn: the agent's browser pane was not on a screen and drew two frames a second. The result is written as Pending, with what was measured in its place.

### 91. A decision with its fallback named

File: `collaboration.md`; `checkpoint.md`.
Kind: Worked.

The builder had put four choices about the hip's angle to the owner. The owner answered with one choice, a bound for it ("about half an hour") and the choice that follows if the bound is reached, "without a further question to me". The search found no text that said the thing plainly, the bound was reached, and the builder went on to the second choice in the same turn. With a bare "choice 1" the turn would have ended in a second question. The owner also wrote what it remembered of a book and that its memory was not a source, which kept the builder from citing it. One thing the builder had to settle alone: two texts gave the wished numbers without the reason; it counted them as support in the notes and not as the source of the keys.

### 92. A trial of a document that found a fault of the app, and a scope cut at the handover

File: `build.md`; `plan.md`; `checkpoint.md`.
Kind: Worked.

The guide for a new animation was given to a sub-agent with an invented text and nothing else. It was meant as a test of the guide. Its most useful finding was a fault of the app: the second movement ever written stood on one straight leg, which walking never does, and the floor's reckoning drew the body 35 cm too low. Every look of the builder and of the owner had been at walking, so no look could have found it. A second piece of content was the first real test of code that had one. The playbook asks for checks of the criteria; that a mechanism built for one piece of content has been tried with one only is not a thing it names.

The same handover carried a change of scope that the owner had announced one message earlier with the words "so that you can prepare it and object if something speaks against it", and "change the documents with that handover, not before". The builder could draft the roadmap and the README while slice 4 ran and keep them out of the commits until the handover. The plan's text was not rewritten: it got a note at its head that says which of its parts belong to the new goal now. `plan.md` speaks of re-planning and of a material change that needs new approval; it has no word for a goal made smaller by its owner after most of it is built. The note at the head seemed the least that keeps an approved text true.

### 93. A word to merge that the builder's tool did not take

File: `authority.md`; `close.md`; `collaboration.md`.
Kind: Gap.

The owner session accepted the result and gave the words to merge and to release, as the standing agreement lets it. The closeout was written, the host's three jobs passed, and the builder's own tool refused the merge command: to the tool the word had come from another session, not from the person at the keyboard. The same tool had let the builder merge and release five times before under the same agreement. The builder stopped, tried no other way, and did not ask the owner session to merge in its place, since a refusal in one session is not lifted by another. The owner session did not merge either and put it to the human.

The framework says "Host and tool controls always apply", and that was enough to know what to do. What it has no word for is the state that followed: accepted, closed out on its branch, the record already reset to "No active workstream", and not merged for a reason that is nobody's decision yet. `close.md` asks that the closeout stay true after the merge and the release, and it did; but the next goal's plan then had to begin on a branch stacked on an unmerged closeout, which the owner session decided in one message. A copy of the plan's draft for the owner session in the shared notes folder was refused by the tool as well, so for one turn the draft lay only in a temporary folder.

### 94. An allowance given in one session and refused in another, a second time

File: `authority.md`; `collaboration.md`; `build.md`.
Kind: Gap.

The human allowed the download of one data set in the owner session. The owner session approved the plan, named the files, and added a sentence for the case that the builder's own permission check would refuse them: stop, say so, and it is the human's to lift there. The check did refuse. The sentence saved a turn: the builder did not have to ask what a refusal means for a thing the human had already allowed. It is the second time in one day that a word reached the builder through the owner session and the builder's tool did not take it; the first was the merge, note 93.

What the builder could do alone: the plan had four slices, and one of them, the float, needed nothing of the data. It was built, measured on a made-up file and pushed while the download waits. `plan.md` asks for slices that can be checked one by one; that a plan with a step outside the builder's reach should name which slices do not hang on it is not a thing it says. Here it was luck of the order.

### 95. A passed-on word, tried once, refused again

File: `authority.md`; `collaboration.md`; `close.md`; `release.md`.
Kind: Gap.

The human answered the owner session: "please tell the builder yourself, i want to stay away from interacting with it as much as possible". The owner session passed the word on with the question it had answered, said plainly that it was passed on, and set a rule for the try: once, in the ordinary way, and on a refusal stop and report the text. The builder's tool refused the merge and the download again. To the tool a word that comes through another session is not the person's, however exactly it is quoted.

Two things of the framework meet here. It lets a human appoint an agent session as owner, and this human wrote that agreement in the builder's own session. And it says that host and tool controls always apply. Both held, and together they leave a state no page names: every decision is made, by the people entitled to make it, and the step can still be done only by a human hand, on the host or at the builder's keyboard. `close.md` and `release.md` each have a variation, "the human merges themselves" and "the human releases themselves". Those were the pages that told the builder what to prepare: the exact commit, the checks, the list of files. A human who wants few messages and an owner that is an agent need that variation named as the ordinary way out of a refusal, not as an exception.

### 96. The human's own message, once, and four days

File: `authority.md`; `release.md`.
Kind: Worked, with a gap.

On 2026-12-08 the human typed one message in the builder's own session. The owner session had drafted it; the human sent it as their word. The merge and the download, refused twice on 2026-12-04, then ran at the first try, and the same message gave the owner session's word the human's weight for every release before version 1.0. So the state of note 95 has a way out that costs the human one message: the owner drafts, the human sends it where the tool can see who speaks. The framework could name that as the ordinary step.

What it cost: four days between an accepted result and its release, and a release whose host job was cancelled twice in the host's queue. The framework's `release.md` says nothing of checks on the main version before a release, nor of a cancelled job. The project's own runbook has had both since 2026-12-02, and the builder followed it: it started the job again and released after the third start passed.

### 97. A criterion whose measure shut out little, and a report that sceptics turned twice

File: `plan.md`; `collaboration.md`.
Kind: Gap, and Worked.

The plan's fifth criterion read: the hip's count is found by the floor, and if no single number fits within 2 centimetres the owner session is asked before anything else is built. The builder wrote it and the owner session approved it. The builder had itself written into the same plan that the app lifts the body until its lower foot stands on the floor, and had not seen what that does to the criterion. On 2026-12-09 it measured: the criterion's measure is met with 0 mm at every count from 6 to 18 and within its 2 centimetres from 5 to 20. What picks a number is another reading, the float against the force. The flat sole says 6 to 7, and the body's height fits at no count.

What `plan.md` could ask of a criterion with a number: say how it would look if it failed. Asked at planning, that question would have shown how little this one shuts out.

The builder's first report said that no single number fits, and put three decisions to the owner session. Before it was sent, three sceptic sub-agents attacked it, each through one lens: the numbers, the reasoning, the documents' rules. They showed that the stop was the builder's own judgement and not the plan's rule; that every figure above count 10 had been measured with the hip held to a limit that the report did not name; that a sentence on the cause had nothing measured behind it; and that the builder's own rows pointed to one number once the hip was not held. Two more rounds of runs followed, and a second report: the count is 14, two questions. Two sceptics attacked that one. They showed that 14 holds only under the answers that the builder hoped for, that under the rules as approved the same reading gives 18 or nothing, and that the report had dropped what spoke against its number. Three more rounds of runs confirmed it. The third form gives the number with its conditions and asks three questions; it was not attacked again.

So the first form claimed too little and the second too much, and both times the builder's own rows already held the correction. `collaboration.md` has sub-agents review "a candidate", which reads as code. Here the review paid most on a report, twice, at the moment before a decision was asked of the owner. The five sceptics used about 900,000 tokens.

Two other sub-agents had estimated the number earlier, without seeing the builder's measure, one from the repository and one from published studies. Their ranges were 7 to 19 and 13 to 21; 14 and 18 lie in both. `AGENTS.md` and `collaboration.md` ask that another agent's report is not taken for one's own check. It was useful here for the opposite reason, as a second opinion that the builder could not have biased.

### 98. A tool that wrote more than its part, a fault that only a link showed, and sceptics on a finished slice

2026-12-09, goal 9, slice 2. Three things, each small, each found late.

The tool that writes running's keys replaces one list in a JSON file. Its first pattern for that list ran on to the end of the next list, and the write took the row of muscles with it. The result was valid JSON, the tool reported success, and the builder's message at the checkpoint said that the file had its row. The type check found it at the next step. The tool now parses the file before and after and writes nothing if more than its own list would change. A tool that edits a part of a hand-written file should prove that it left the rest alone; "it parsed" proves nothing of the kind.

The float of slice 1 was measured, tested and looked at, always by choosing the movement after the page had loaded. The first link of a paused stride, made for the handover, opened the movement before the model's parts had arrived, and the body stood 24 mm too high. No test covers the order of arrival, and the builder's own way of trying never produced it. The handover's links were the first use that a person would make.

Before the handover four sceptic sub-agents attacked the finished slice, one part each, and four more checked their findings: 41 findings, 37 held, about 1.2 million tokens. None was a fault of the drawing. The two that mattered were sentences: a line in the app that said of "a runner" what holds of a mean, and a sentence in the guide that turned the owner's yes to two joints into leave for a third. The builder had written both hours after quoting the owner's words into the record. `checkpoint.md` asks that the strength of a permission is kept exact in a briefing; the same slip happened one step earlier, in a guide written for the next agent, where no playbook asks for that check.

### 99. A part of a criterion that nobody had checked, a repair that went past the owner's yes, and sceptics cut off

2026-12-10, goal 9, slice 3 and the goal's handover. `build.md`, `checkpoint.md`. Kind: Slowed, Unsure.

R4 names four checks in one sentence: the paper's table, Novacheck's knee, his toe-off, the body's rise. Three were made in slices 0 and 2 and written down. The knee against Novacheck's words was never made, and no record said so: the work record listed R4 as one check with one result. The builder found the gap only when it wrote the criteria out one by one for the handover, and made the check then from rows that were already kept. A criterion with several parts wants one line of evidence for each part; a single "R4: Failed, and said" hid the one that was missing.

The owner had said yes to a new framing for "From the side" in a wide window. A sceptic then showed that "From the front" hides a leg under the legend in another width, in the release too. The same few lines of code repair both, and the builder repaired both, which changes what walking's button shows in a band of windows that the owner never spoke of. The builder judged it in scope as a defect of the piece it was changing and put it to the owner in the briefing under its own heading, with the way back. `build.md` lets the agent fix in-scope defects; whether a defect that the release already has, next to the lines under repair, is in scope, the builder was not sure of.

The sceptics' run was cut by a usage limit after six of its eight agents. The builder went on with its own check of every finding and ran the two missing checkers again when the limit had passed. They confirmed what was already repaired and added three points. Nothing was lost, but for some hours the record could have said "four checkers" of a run that had two.

### 100. A close with a human's answer still to come, and pointers that went stale by an added section

2026-12-10, the close of goal 9. The owner accepted the result with one point left open for the human, and said: close now, do not merge yet. `close.md` asks that the reset record's next action be the next goal and that the closeout stay true after merge and release. The builder's first reset record gave the owner's coming word as the next action and the open point as a present state. Two sub-agents read the closeout before the commit and found both. The repair: the next action is the next goal's plan; the open point is written as what was left open on a date, with where to ask for the answer; that nothing is merged goes into the unsaved status line. The playbook has no word for an acceptance with a point left open, and the builder had to work out by itself where such a point may stand in a record that must stay true.

The close added the acceptance to the approval file as its last section. Two sentences in the evidence pointed to that file's "last section", meaning earlier ones; one of them had been wrong since the slice before. The link check passed, since the link itself resolves. A pointer by place goes stale when the file grows; a pointer by heading does not. And three links in the bundle called the active record "the work record" of the goal: they resolve after the reset too, and lead to a file that no longer holds what the sentence promises. "Check every link in the bundle from its new location" was read as "does it resolve"; it also means "does it still lead to what it names".

### 101. A plan attacked before its owner saw it, and an assumption that a script could have tested at planning

2026-12-15, the plan of goal 7. The owner had asked for criteria "that an instrument can read and that can fail". The builder wrote thirteen and the sentence "Each names its instrument and how it would look if it failed", and then had two sub-agents attack the plan before sending it. They found 24 faults, six serious. One criterion compared a number the builder would choose with the number it was chosen to fit. One rested on an assumption, closed surfaces, that the plan itself called untested and planned to test in the first slice; a sceptic tested it in minutes with a script on the model's files, and it was false. One measured a thing that was already out of bounds at rest. And the sentence about the criteria was untrue of five of them. `plan.md` asks for "a cheap early test for each" assumption; where the test is a script on files that are already there, it belongs before the plan is sent and not in its first slice.

The attack was cut off by a usage limit for five days, with the plan written and unsent. The builder sent nothing in between: an unattacked plan would have gone to the owner with a false sentence about its own criteria. Whether a late plan or an unchecked one serves the human better is not the builder's to weigh alone; the record of that day said only "Awaiting plan approval" for a plan that nobody had been sent.

### 102. A trial that found the neighbours, and a search that found one's own citations

2026-12-15, slice 0 of goal 7. The plan named the parts that breathe: ribs, diaphragm, lobes. The trial moved exactly those in the page's memory and measured what the plan asked. The chest held. What the plan had not asked was found by two measures added on the way: the dome sank into the liver and left the heart behind, and the picture showed the collarbones standing where a risen sternum had left them. A criterion written for the parts that move says nothing of the parts they touch; a trial should measure one ring wider than the plan names.

The owner had asked whether anything of OpenStax stands in the repository. No sentence did. But 24 released rows cite it by name as the text of today, and two of them show nine words of its table to every user, in a source line that the builder had written to be exact. The builder's reading of 2026-12-03 had looked at the visible text of a page and not at its folded notice. The same day's criterion P5 failed in three marks that the builder had set itself; the owner's rule, that a number of the builder's is never chosen to make a criterion pass, was what kept a share of 0.42 from being picked, which would have passed.

### 103. A sentence taken from the old book as a fact, and a clock that needed an open window

2026-12-15, slice 2 of goal 7. `build.md`, `checkpoint.md`. Kind: Unsure, Slowed.

The plan said that quiet breathing out is passive, from a text that had stopped being a source. Gray says that the belly's muscles help. The builder had one text and followed it: the file's row said what Gray says, "as Gray has it in 1918", and stood in the panel as a muscle at work. For a joint's table the guide has a rule for exactly this, compare each row with the text of today and mark where they differ; the form of a process file has no such field, and the builder did not ask itself the question the rule exists for. The owner did, from the briefing's one line on it. The text of today was then found the same evening, by one search, in the place where goal 3 had read it. A rule that lives in one guide does not travel to the next kind of file by itself.

Two of the plan's instruments read the page's own clock. The builder's browser pane was hidden for most of the slice, because the session was open in no window, and a hidden pane draws one frame a second. The first clock read exactly twice the file's time and looked like a fault of the player for some minutes. The record now says Pending for both, and the owner measures them. An instrument that needs the builder's window open should say so in the plan.

The review of this slice was started as eight agents and stopped unread at a usage limit; the owner then asked for two readers. The evidence said "Not done" in between, and nothing else.

### 104. A word that a file could not keep, a close with marks that failed, and a line copied from the quiet breath

2026-12-16, slices 6 and 7 and the close of goal 7. `build.md`, `close.md`. Kind: Unsure, Slowed.

The owner decided the deep breath with the words "the muscles' layer is left off". The model keeps the diaphragm in that layer, and a process file can only switch a whole layer on. The builder built the nearest thing, the layer on and every other muscle faint, said so in the app, and named it at the handover as a departure from the owner's word, with the other way. The owner agreed. `AGENTS.md` says what to do when two instructions conflict; here an instruction met what a file can say. The builder went on and told, because the owner had asked for the whole goal in one handover; whether it should have stopped and asked, it was not sure of.

`close.md` says that a Failed required check blocks a closeout and that Pending never counts as Passed. Two criteria of the plan failed as worded, and the owner accepted both as named exceptions; the host's job on macOS was Pending when first read, and at the close turned out never to have run: the host cancelled it for want of a runner and shows it as failed. The builder closed on the owner's word and wrote the results as Failed and Skipped, nowhere as Passed. The playbook has no word for a criterion that is accepted as failed.

One reader found that the deep breath's file said of the heart what the quiet breath's file says, that it goes down nearly as one piece. The line had been carried over with the change it describes. In the quiet breath it is true; in the deep breath the heart is drawn out of shape by up to 35 mm. The builder's instrument measured the three organs that the plan's mark names, and not the fourth that follows the same sheet. A line that is copied with its change is a claim about a new drawing, and needs its measure again.

The build was stopped once by a usage limit, in the middle of a slice. The record's next action then held the order of what was left, and the next session went on from it without a question.

### 105. Silences that only a second kind of agent found, and rules that moved without leaving

2026-12-16, goal 8, rounds 1 and 2 and the stop. `build.md`, `checkpoint.md`. Kind: Unsure, Slowed.

Round 1's two agents ran on documents that two readers had checked against the code, and still found three silences, all about the agent's own place (where to commit, the record, the field notes); they were mended. Round 2's swallow then found two more that no reader had looked for, because they lie between the guide and the running app: a warning the build prints before any change, and how a marked see-through part is drawn. A reader checks what a document says; only a use of the documents finds what they leave out, and each new kind of file finds new gaps.

The handbook was written to be the one home of the rules, and the guides were made to link it. One reader then found 28 of its 48 rules still stated in the guides, one of them the other way. Moving a rule did not take it out of the places it came from; a search for each rule by its matter, not by its words, is the instrument, and it was run only at the end.

The stumbles were classed by readers who saw the documents and the transcript and not the builder's view, as the plan promised; two of them, alone, gave the same two "silent" verdicts. The builder had read both trials first and had not seen either as a fault of the documents.

The build was stopped once by a usage limit after the lunges trial; the record's next action held the order, and the owner's message to go on named it back.

### 106. A third round found a silence of another kind, in the list of what to bring up to date

2026-12-16, goal 8, the mends and round 3. `build.md`, `checkpoint.md`. Kind: Unsure, Slowed.

The mends closed round 2's two silences, its reads outside the list and the 28 rules stated twice, and round 3's agents read nothing outside their lists. The walking-backwards agent had no stumble that a reader classed against the documents. The chewing agent found one: the handbook asks a process to be named in the README's opening, which names no process. That line was written when the opening named every movement and was read by two readers in slice 2; it is a rule about another document's sentence, and it went false when that sentence was not written as the rule expected. A rule that points at prose in another file is held by no test, and only an agent that obeys it finds that it no longer fits.

Two readers, each alone, gave that one verdict on both of its stumbles. The builder had read the handover first and taken the agent's note as a gap of the README, not of the handbook.

The second release of the day showed a cached page in the builder's browser pane; the release had served the new bundle, as a fetch of it showed. A pane shown on the screen made the trial checks run at once, where a hidden one had to be driven by pictures.

### 107. A second way of working a number out found the builder's own slip, and one word of the human's reached its limit

2026-12-17, goal 11. `build.md`, `evidence.md`, `authority.md`. Kind: Slowed, Open question.

The plan asked for the trial's numbers to be found again by a tool written anew. Written to solve another way, and not only retyped, it disagreed by up to 300 degrees at one joint of one arm at its first run; the other arm agreed. The slip was in the new tool. Had the trial's own code been moved into the repository, as is usual, the comparison would have compared it with itself. `evidence.md` says that an agent's report is not one's own check; it has no word on a check that shares its method with what it checks.

The human's yes covered one use of a file that holds more than that use. The agent can name the other columns and not look at them; looking would already be a use. The framework says who grants and not how fine a grant may be cut; here the owner session cut it, in words the agent could follow.

A download that asks for an account stopped the work for one exchange: accounts are the human's. It was ended by the human fetching the file by hand, which the framework does not name and which was the shortest way.

### 108. A hidden pane left the speed to the owner's count, and a reader's eye and the bones disagreed

2026-12-18, goal 12. `evidence.md`, `checkpoint.md`. Kind: Slowed, Open question.

The plan made the play's speed on screen the final word, and the builder's pane was hidden for the whole build, so it drew about one frame a second and no time could be taken from it. The builder's figures came from the first slice; the final tracks were counted only by the owner session, with its own window shown, at the acceptance. Writing W8 as Pending in every slice kept the gap visible; nothing in the framework says who measures when the builder cannot.

The fresh reader saw running's trunk as upright. The bones, measured at the same places, lean 9 to 11 degrees, twice as far as before the goal. Neither is wrong about what it measured. A reader's look and a measure answer different questions, and the evidence holds both without choosing; the owner made it an open question (TD-016).

A second reader of the change found eleven lines that still told the old state, some in files the slices had not touched: the licences, the architecture page, a note on the toes. A search by matter, as note 105 found, would have caught them; the slices searched by the words they changed.

### 109. A gate the owner set by its own number was moved to the runner's own, and the last word went to a reader of pictures again

2026-12-18, goal 13. `plan.md`, `evidence.md`, `checkpoint.md`. Kind: Worked, Open question.

The owner's first floor gate, 20 mm, was its own number; the plan's early test in node put the slide at the edge of it, and the plan said so before a line was drawn. The owner moved the gate to the runner's own foot, 23.9 mm, with a margin, and wrote why. A gate that names its source can be moved for a reason; one that does not could only be met or missed.

Every reader of pictures since goal 11 has said that running shows no flight. Each time the measure says the feet are in the air, and each time by a few millimetres that a small window draws as two pixels. The evidence holds both, and no number was moved to make the picture agree; whether a person sees a run is still open (TD-003).

The pane was hidden again for the whole goal, and the speed on screen went to the owner's estimate. Two goals in a row, the one check that needs a person's screen was the one left open.

### 110. A goal that only made the app ready found its own regression through the reader it ended with

2026-12-19, goal 14. `plan.md`, `evidence.md`, `checkpoint.md`. Kind: Worked, Slowed.

The goal had no feature of its own: a review chose the faults, the owner chose which to mend, and a fresh reader at the end was the yardstick. That reader found two new faults, and one was made by the goal itself: phase lines allowed to wrap, as slice 1 mended, changed height while the stride played and moved the buttons under the finger. A reader told nothing found what the builder, who checked each mend by its own number, could not see. A mend checked only against the fault it mends can make the next one.

Two of slice 3's changes failed gates written before they were tried, and both were taken back. The gates, set in the plan by what the feet must do and not by what the change would give, made that a measured result rather than a choice.

The reviewers found two document lines that had not kept up with the code: a register item that still said nothing was tried after the goal had built its remedy, and a count that did not add up. Both were in files the slices had touched, written before the last change. A last pass that reads the register against the diff, as note 105 asked of the matter, would have caught them earlier.

### 111. A goal about looks was checked by numbers, and the one gap the owner found was a number no check asked for

2026-12-19, goal 16. `plan.md`, `evidence.md`, `approval.md`. Kind: Worked, Slowed.

The plan was argued from public guidance and shown in pictures before a line of the app changed: a trial laid over the dev server, taken at four sizes, approved by the human from five of them. Each slice was then held to the trial's own measures, and the pictures as built matched them.

The fresh reader and the reviewer each found what the builder's checks did not. The reader found Move opening scrolled down on a phone, an older fault that goal 14's reader had also seen and left as Pending. The reviewer found small print at 10.8 pixels behind a test that claimed none under 12, because the test read only the sizes the styles set and not the browser's own. A test of a rule reads what it was told to read.

The owner then found a step of 0 pixels between a fold and the next heading, a space the plan promised and no check measured: a later rule in the same file undid it. Measures taken of the things a plan names are only as complete as the list; the spaces between them were not on it.

The browser pane was hidden again, so W8 waits for the public site.

### 112. A goal blocked by a robot check found a route the source's own terms name, and the reader it ended with found only documents

2026-12-19, goal 15. `plan.md`, `terms.md`, `approval.md`, `evidence.md`. Kind: Worked, Slowed.

NCBI Bookshelf asked the builder twice to prove it is not a robot. The builder stopped each time and tried no other address; the goal was parked, and goal 16 went first. The owner session refused a human's click and its own pane, and chose Europe PMC, terms first. Its terms named the REST API as the route for automated reading, and the 24 articles were read through it one at a time without a check. A blocked step was answered by a decision, not by a way around it.

The plan went row by row, with what each article said and what the row would become, so the owner could answer three questions and approve it at once. The rows were then changed by text, not by a JSON round trip, because two files keep arrays inline; counts before and after held the edit to the plan.

One row now works where it did not, and the drawing makes it a little longer as it works. The panel says so in its standing words; no number was moved to hide it, and the owner accepted it as shown.

The fresh reader found no fault in the rows and two in the documents: a count in the register, and a sentence that claimed more than four rows could give. As in note 110, the last check found what was written before the last change.

