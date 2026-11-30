# Field Notes

This project is a field test of the Progress-Driven SDLC framework, version 0.9.0. The agent is the tester and keeps these notes from the first session on ([why](context.md#framework-provenance-and-local-decisions)). Each note has a date, the framework file concerned and a kind: Blocked, Slowed, Open question, Unsure, or Change proposed. The notes are observations, not rules, and grant nothing.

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
