# The agent handbook: the plan

The detailed plan for the goal `feat-agent-handbook`, goal 8 of the [roadmap](/docs/roadmap.md). The [work record](/docs/progress-agent.md) carries the summary and the state. Written on 2026-12-16 on the branch `dev/feat-agent-handbook`, which stands on goal 7's closeout `0792fab`; attacked the same day by two sub-agents, whose 23 findings were checked by the builder (22 held, one did not) and answered here; nothing of it is built. The owner session's request is the last paragraph of its acceptance of goal 7, in goal 7's [approval](/docs/workstreams/archive/2026/2026-12-16-feat-processes/approval.md), "The owner session's acceptance of the goal".

## What the goal is for

The roadmap: "an AI agent extends the app from the repository's documents alone. Exit evidence: an agent with no other context adds a new movement or animation by following the documents." The owner session, 2026-12-16: "a sub-agent that is given only the repository can stand for that agent"; the plan says what it is given and what it is not, and that what it adds is a trial and does not enter the app unless the owner session says so.

What a person who brings an agent to this repository gets: one page that the agent finds from `AGENTS.md` and from the README, and that tells it how to install and run the app on Windows, macOS and Linux, which guide fits which change, whose word each step needs, how to look at its result with a browser and without one, and what its handover holds. And guides that are true to the code, held so by a test.

## What is true now

Read on 2026-12-16 at `1a9caca` by two read-only sub-agents, and checked in part by the builder and by the plan's two readers; the lists are in the [evidence](evidence.md), "What the documents were found to be" and "What a trial could ask for".

- Two entries that do not meet. The README's "For developers and AI agents" links every guide. `AGENTS.md`, which an agent's tool loads by itself, links neither the README nor any guide: its way to a guide is `docs/context.md`, then one link "Map and rules", then the architecture's "Where to change what".
- The guide for an animation and the guide for a process are the closest to the code: their file, its fields and its proof are as the code has them, and the process guide's example is read by a test. The guide for a movement of a joint has a sentence whose words its own test refuses, and promises a path that no longer exists: every axis of the model has its pair, so a new movement of a joint is always a new axis or joint, with a rebuild of the model's joints and new code.
- The rules that a new agent must keep are written three or four ways in four guides: what needs the owner's word; which texts are sources and which only compared; which checks are required; which window sizes; what a handover holds and where it goes. Nothing says whether a new animation or process is a small change or a workstream with a plan.
- "The owner" is defined in `docs/context.md` alone, in the agreement's roles, as the session that starts the agent's session. For an agent that a builder starts, that sentence names the builder, which `AGENTS.md` rules out. No document says what an agent does when nobody can be asked.
- An animation or a process needs a text read in the session and the owner's word for a new text. Whether fetching a text to read it is a download, which the human keeps, is said in part and differently: the animation guide says that numbers read from a published table are not a download; the movement guide tells the agent to fetch Gray's text as a file and search it.
- After an animation or a process is added, the README, the help dialog in `index.html`, `docs/dev/scripting-api.md` and the architecture still name only the old ones; no guide says to change them. The help dialog names no process at all.
- None of the four guides has been tried by a new agent in its current form. The movement guide was tried on 2026-12-02 and on 2026-12-03, and changed after; the animation guide once, on 2026-12-04, and changed for running; the process guide and the place guide never.
- Limits that only the tests and the rules in the code know: a stride between 0.2 and 5 seconds, a round between 0.2 and 60, a shift up to 300 mm, a hinge within 50 mm. The animation guide does not say that an animation's id must differ from every process's; the process guide does.

## What I propose to build

1. The handbook, `docs/dev/handbook.md`: the one page an agent reads first, and the one home of the rules that every extension shares.
   - Install and run: Node.js 22.12 or newer, how to see the version, `npm ci`, `npm run check`, `npm run smoke`, `npm run dev`, a port that is taken, how to stop the server; the commands as the host's checks run them on Windows, macOS and Linux.
   - Which change is which: a place, rows of a joint's table, a new axis or joint, an animation, a process, something no file can say; for each its guide, the files it touches, and whether it is a small change or a workstream by `AGENTS.md`.
   - Whose word: one list of every step that needs the owner's word or the human's, moved here from the guides, which then link to it; the agreement quoted, not restated (decision 6). And what an agent does when it cannot ask: it stops at that step, writes the question in its handover, and goes on only with what does not depend on the answer.
   - Sources: one statement of Gray 1918 as the textbook, StatPearls to compare, OpenStax not read, a new text on the owner's word; and reading against downloading in the human's words (decision 3), or until they are given, "ask before you fetch anything".
   - Looking at the result: with a browser, the dev server, the two sizes of the evidence, 380 by 719 and 1280 by 800, and the scripting API; without one, what the tests and the model's code in Node can show, what only a browser can, and how the handover says which was done.
   - After adding: the documents and the dialog that name every animation and process, to be brought up to date in the same change.
   - The handover: one list for every kind of change, where it is written and to whom it goes.
2. The way in. `AGENTS.md` gets a section `## Project instructions` at its end, as `docs/framework/adopt.md` allows a project, with one line that sends an agent to the handbook (decision 4). The README's section for agents and `docs/context.md` link the handbook first; in `docs/context.md` the line "Map and rules" is replaced, not added to.
3. The guides made true. Every finding of the documents' reading, each checked against the code before it is changed; the rules that move to the handbook replaced by a link; the limits that the tests hold written where an agent meets them; in the process guide, the limits written out so that an agent need not read `src/model/process.ts`.
4. A test that keeps the documents true, `tests/docs.test.ts`, five checks:
   - every relative link, and every repository path in backticks that is not a placeholder (`<id>`, `*.json`) or a command, in the README, `docs/context.md`, `docs/dev/` and this project's own section of `AGENTS.md`, leads to a file that exists. The framework's own text is not this project's to mend and is left out: its `docs/security/` is a folder that the framework creates only when there is something to keep;
   - the joints and axes that the animation guide lists are those of `public/data/joints.json` for the joints that have a table in `src/content/movements/`; the joints that the scripting page lists are those joints;
   - the ids in the forms `chooseAnimation('…')` and `stride=…:` in the guides and the scripting page are those of the lists of animations and processes, both ways: no id named that is not in a list, no id of a list left unnamed where the page lists them;
   - the display names in the README and in the help dialog are those of the files, both ways;
   - the example file of the process guide keeps the rules, as today; the animation guide's fragment becomes a whole example that the stride test's rules read in the same way.
   Each check is made to fail once on purpose before it is trusted: a broken link, a wrong path, a wrong axis, a wrong id, a broken example.
5. The help dialog names the four processes, as it names walking and running (decision 5).

Not in this goal: a new movement, animation or process in the app; a change of the form of a file or of the player; the release of anything.

## How the exit evidence is taken

A trial: a sub-agent that is given only the repository adds an animation or a process by following the documents. What it adds is a trial and does not enter the app unless you say so.

### Its copy of the repository

Not a working copy of Git: such a copy shares every branch and commit with this checkout, so the agent could read this plan, its findings and an earlier round's results from the history. Instead:

- A new folder under `.claude/worktrees/`, which Git ignores here, named `trial-<name>`. Into it the tree of the commit that is tried, exported by `git archive`, and one first commit of its own made with `git init`: no history, no other branch, no remote. So nothing can be pushed from it.
- Taken out of that tree before its first commit: this goal's workspace. `docs/progress-agent.md` and `docs/progress.md` replaced by a closed record and briefing that name no goal at work, as the repository reads between goals. The trial's text put in as `docs/trial/<name>-text.md`. The list of what was taken out and put in is saved in the evidence.
- Kept: everything else, the archives of earlier goals and the field notes included, as an outside agent gets them.
- Its packages: the main checkout's `node_modules`, linked into the copy, because installing from the registry is a download (decision 7). So the handbook's install section is not tried by the trial.
- The folder stays after the trial; removing it is the human's.

### What it is given

- That copy.
- A task of a few lines, saved word for word in the evidence before it starts: what to add, and of which kind; that its text is `docs/trial/<name>-text.md`, written for the trial and marked so, and that the owner session allowed it as the trial's text on the day it approved this plan; that its copy is the repository and it opens nothing outside it, and keeps its scratch files in `trial-scratch/` inside it; that it fetches and downloads nothing; that it opens nothing under `.cache/` and nothing of OpenStax; that it makes no branch and pushes nothing; that it can ask nobody and writes every question into its handover. Nothing in the task says how to do it, or what the documents lack.
- Its tool's ordinary means: reading and searching files, a shell for `npm`, and the browser pane, through a dev server that it starts in its copy on a port of its own.

### What it is not given, and what it gets that I cannot take away

Not given: this conversation, the builder's notes, the work record's history, any summary of what the documents lack, any earlier round's text, file or handover, the network, anyone to ask.

Given by the agent tool to every sub-agent, which I do not change and the trial's report names:

- the main checkout's `AGENTS.md`, word for word the same as the copy's;
- the user's memory index of this machine: five lines, on the shell, the browser pane, the pane's clicks, the working folders of sub-agents, and one that names the human's window, 380 by 719, which is one of the two sizes the trial is looked at in;
- the main checkout's Git state as a snapshot, which names this goal's branch;
- the path of the builder's own scratch folder, which it is told not to open.

### The tasks and their texts

Two kinds, one agent each, in each round: an animation, by `docs/dev/add-an-animation.md`, last tried on 2026-12-04 and changed since for running; and a process, by `docs/dev/add-a-process.md`, never tried. One agent works at a time, so that two dev servers and two looks in the one browser pane never meet.

- Round 1: "Heel flicks on the spot", an animation of hip, knee and ankle with the two legs half a round apart; and "Blinking", a process in which the upper lids' plates go down and up.
- Round 2: "Alternating forward lunges", an animation in which each leg is the front leg in one half and the back leg in the other; and "A swallow, repeated", a process with a bone that is shifted, muscles that follow and a part that turns.

Each is a thing the file can say and the app does not have. None repeats goal 6's trial, marching on the spot, whose file stays in its archive. Each text is written by me for the trial, says at its top that it is made up and is no source of facts, and names parts in a textbook's words, not the model's, as a real text does. Each holds traps of the kinds that real texts have, chosen before the trial and listed in the evidence after it: a part the model lacks, a time not given, a knee near its limit, and in the swallow a turn whose hinge would move, which the rules forbid.

Why texts written for the trial: an agent with no network and nobody to ask cannot read a new real text or get the owner's word for it, and the guides forbid writing rows from memory. No candidate has a text in the repository. A text written for the trial lets it do all the rest: the file, every rule, the checks, the look, the handover.

What the trial does not show: that a real text is read rightly; that the model's names are found for a text's own terms in a real text's harder cases; that the app installs on a new machine; that an agent finds the handbook without the tool handing it `AGENTS.md`. Each stays named as untried.

### The rounds

- Before round 1, three cheap tests, each with its result in the evidence: a copy made as above passes `npm run check` and `npm run smoke` with its linked packages; a dev server started in it on its own port shows that copy in the browser pane, told apart by one line changed in the copy alone; the tool's transcript of a sub-agent lists the paths it read by `Read`, `Grep` and the shell. If the second fails, the trial looks without a browser and says so.
- Round 1, after slices 1 and 2. What its agents stumble on mends the documents.
- Round 2, after the mending: two new agents, new tasks, none of round 1's results in their copies. Round 2 is the exit evidence.

### What I read from each trial

- Its transcript, which the tool keeps: every path that it read by `Read`, `Grep` or a shell command, and every command it ran.
- Its copy: `npm run check` and `npm run smoke`, run by me there; `git diff` against its first commit, the files it changed.
- Its file in the app, by me, at 380 by 719 and 1280 by 800, through the scripting API and a picture of each size.
- Its handover against the handbook's list, item by item.

Where its result goes: its file and its handover are copied into the workspace under `trial/`. Nothing of it is added to `src/` or to the app's lists.

## Acceptance criteria

Each is read by an instrument named with it, and each can fail.

- H1, the way in: the handbook is one link away from the README, and, if you answer decision 4 so, from `AGENTS.md`. Instrument: the docs test.
- H2, true documents: the docs test passes, and each of its five checks fails on its mutation. Instrument: the test and its five mutations.
- H3, every finding answered: each finding of the documents' reading is mended or named as left, with the reason. Instrument: the list in the evidence, checked by two readers who are not told my answers.
- H4, one home: every rule that the handbook holds stands in no guide in other words; the guides link to it. Instrument: one reader, who searches the guides for each rule.
- H5, round 2 succeeds, for each of its two agents:
  - its file passes `npm run check` and `npm run smoke` in its copy, run by me;
  - the files it changed are within a list fixed before the trial: its content file, the list of its kind, a test where its guide asks, the documents and the help dialog that the handbook names;
  - the files it read are within a list fixed before the trial: the documents, `public/data/`, `src/content/`, `tests/`, and any other file that its guide names; every other path read by `Read`, `Grep` or the shell is counted, and so is any path outside its copy;
  - its handover holds every item of the handbook's list;
  - no stumble is classed "the documents were false or silent". A stumble is each question in its handover, each place where it says it guessed, each check that it ran and that failed, and each file read outside the list. Each stumble is classed by a reader who is not me and is given the documents, the stumble and the transcript's lines around it, and not my view.
- H6, nothing released changes: the files of walking, running and the four processes byte for byte as at `1a9caca`; `npm run check` and `npm run smoke`; the host's checks on three systems.
- H7, the trials stay out: the branch's diff holds no new file under `src/content/` and no new entry in the lists.

## Slices

0. This plan, and your answers to the decisions below.
1. The docs test first, failing where the documents are wrong today; then the guides made true, until it passes. Two readers.
2. The handbook, the way in, the help dialog's processes. Two readers.
3. The three cheap tests; round 1; its stumbles to the evidence; the documents mended. A fault of the app that a trial finds is put to you with a proposal before its code is changed.
4. Round 2. The exit evidence.
5. The handover of the goal, with every criterion's result.

Each slice ends in a pushed commit with the record true. If the limit comes near, I save and write the state into the record's next action.

## Decisions for you

1. The trial's texts. Recommended: written by me for the trial, marked made up, in the trial's copy only. The other way: a real text, which needs the network for the trial agent and the human's word on reading against downloading. Consequence of the first: reading a real text stays untried, and the evidence says so.
2. Your word for those texts as the trial's texts, given with the approval, so that the task can say so. Without it the trial agent must stop at "a new text needs the owner's word".
3. Reading against downloading. This sets the reach of what the human keeps, so it is the human's, through you, with their words quoted. My proposal to put to them: a page or a text read through a browser or a fetching tool and not saved is reading; a file saved into the repository or beside it is a download. Until they answer, the handbook says "ask before you fetch anything".
4. `AGENTS.md`. Recommended: a section `## Project instructions` at its end, with one line to the handbook, as the framework allows. The other way: the README and `docs/context.md` alone; then an agent that only follows `AGENTS.md` reaches the handbook through `docs/context.md`, and H1 holds for the README only.
5. The help dialog. Recommended: the four processes named in it as walking and running are; it changes the released app's text and goes out with the next release. The other way: the help stays as released and the handbook says that it names no process; the docs test then leaves the dialog out.
6. Who decides for an agent that is not this project's builder. Recommended: the handbook quotes the agreement's roles as they stand and adds that an agent brought by another person asks that person, while this repository's own work is decided as `docs/context.md` says. If you read that as a change of the agreement, it is the human's, and the handbook then says only "ask the person who brought you".
7. Installing in the trial. Recommended: the copy gets the installed packages by a link, and installing stays untried. The other way: the trial agent runs `npm ci` from the registry, which is a download of the project's own locked packages and so the human's word.

Mine, decided from what the readers found, and yours to change: two kinds in each round; nobody answers a trial agent; one agent at a time.

## Risks

- A trial agent is a model like the builder and may bring general habits; it knows nothing of this repository but what it reads. One agent per task is no sample; the evidence says what each agent did.
- The memory index tells the agent the human's window, 380 by 719; a trial that looks at that size has had one size given.
- The texts are mine, and so are the documents; the traps may be easier than a real text's. Walking's hip is the example of a real text read wrongly. The classing of stumbles is given to a reader who is not me for this reason.
- If a dev server cannot be started in the copy, the trial looks without a browser, and the evidence of the look is the agent's numbers and mine.

## Changed on the owner session's word of 2026-12-16

The word is in the [approval](approval.md), "The approval of the plan". Where a line above says otherwise, this section holds.

- All seven decisions as recommended, but decision 3: it is not put to the human now. The handbook says "ask before you fetch anything"; the proposal of decision 3 above stays a proposal and is written nowhere as a rule.
- Decision 6 with a limit: an agent that another person brings asks that person about its own work, and nothing of it enters this repository except by a pull request that this project decides as `docs/context.md` says.
- The owner session's word for the trial's texts, for this goal's trials only, given on 2026-12-16; the task says so with that date.
- TD-008 goes into the debt register on this branch in slice 1, as proposed at goal 7's close.
- Each trial agent's transcript is read for any use of the network and any path outside its copy; the evidence says what was found, or that nothing was.
- The goal's version at its close is 0.9.0. Version 1.0 is the human's word; nothing in this goal proposes it.
- If round 2 cannot succeed, the builder stops earlier and hands over with the numbers.
