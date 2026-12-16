# The agent handbook: the plan

The detailed plan for the goal `feat-agent-handbook`, goal 8 of the [roadmap](/docs/roadmap.md). The [work record](/docs/progress-agent.md) carries the summary and the state. Written on 2026-12-16 on the branch `dev/feat-agent-handbook`, which stands on goal 7's closeout `0792fab`; nothing of it is built. The owner session's request is the last paragraph of its acceptance of goal 7, in goal 7's [approval](/docs/workstreams/archive/2026/2026-12-16-feat-processes/approval.md), "The owner session's acceptance of the goal".

## What the goal is for

The roadmap: "an AI agent extends the app from the repository's documents alone. Exit evidence: an agent with no other context adds a new movement or animation by following the documents." The owner session, 2026-12-16: "a sub-agent that is given only the repository can stand for that agent"; the plan says what it is given and what it is not, and that what it adds is a trial and does not enter the app unless the owner session says so.

What a person who brings an agent to this repository gets: one page that the agent finds by itself, from `AGENTS.md` and from the README, and that tells it how to install and run the app on Windows, macOS and Linux, which guide fits which change, whose word each step needs, how to look at its result with a browser and without one, and what its handover holds. And guides that are true to the code, held so by a test.

## What is true now

Read on 2026-12-16 at `1a9caca`, by two read-only sub-agents and checked in part by the builder; the full list is in the [evidence](evidence.md), "What the documents were found to be" and "What a trial could ask for".

- Two entries that do not meet. The README's "For developers and AI agents" links every guide. `AGENTS.md`, which an agent's tool loads by itself, links neither the README nor any guide: its way to a guide is `docs/context.md`, then one link "Map and rules", then the architecture's "Where to change what".
- The guide for an animation and the guide for a process are the best: their file, its fields and its proof are as the code has them, and the process guide's example is read by a test. The guide for a movement of a joint has a sentence whose words its own test refuses, and promises a path that no longer exists: every axis of the model has its pair, so a new movement of a joint is always a new axis or joint, with a rebuild of the model's joints.
- The rules that a new agent must keep are written three or four ways in four guides: what needs the owner's word; which texts are sources and which only compared; which checks are required; which window sizes; what a handover holds and where it goes. Nothing says whether a new animation or process is a small change or a workstream with a plan.
- "The owner" is defined in `docs/context.md` alone, as the session that starts the agent's session. For an agent that a builder starts, that sentence names the builder, which `AGENTS.md` rules out. No document says what an agent does when nobody can be asked.
- An animation or a process needs a text read in the session and the owner's word for a new text. No document says whether fetching a text to read it is a download, which the human keeps.
- After an animation or a process is added, the README, the help dialog in `index.html`, `docs/dev/scripting-api.md` and the architecture still name only the old ones; no guide says to change them. The help dialog names no process at all.
- None of the four guides has been tried by a new agent in its current form. The movement guide was tried twice, on 2026-12-02 and 2026-12-04, and changed after; the animation guide once, on 2026-12-04, and changed for running; the process guide and the place guide never.
- Limits that only the tests and the rules in the code know: a stride between 0.2 and 5 seconds, a round between 0.2 and 60, a shift up to 300 mm, a hinge within 50 mm, the five forms of a range's source, an animation's id unlike every process's.

## What I propose to build

1. The handbook, `docs/dev/handbook.md`: the one page an agent reads first, and the one home of the rules that every extension shares.
   - Install and run: Node.js 22.12 or newer, how to see the version, `npm ci`, `npm run check`, `npm run smoke`, `npm run dev`, a port that is taken, how to stop the server; the commands as the host's checks run them on Windows, macOS and Linux.
   - Which change is which: a place, rows of a joint's table, a new axis or joint, an animation, a process, something no file can say; for each its guide, the files it touches, and whether it is a small change or a workstream by `AGENTS.md`.
   - Whose word: one list of every step that needs the owner's word or the human's, moved here from the guides, which then link to it. And what an agent does when it cannot ask: it stops at that step, writes the question in its handover, and goes on only with what does not depend on the answer.
   - Sources: one statement of Gray 1918 as the textbook, StatPearls to compare, OpenStax not read, a new text on the owner's word, and the line between reading a text and a download, in the words that you or the human give (decision 3).
   - Looking at the result: with a browser, the dev server, the two sizes of the evidence, 380 by 719 and 1280 by 800, and the scripting API; without one, what the tests and the model's code in Node can show, what only a browser can, and how the handover says which was done.
   - After adding: the documents and the dialog that name every animation and process, to be brought up to date in the same change.
   - The handover: one list for every kind of change, where it is written and to whom it goes.
2. The way in. `AGENTS.md` gets a section `## Project instructions` at its end, as `docs/framework/adopt.md` allows a project, with one line that sends an agent to the handbook (decision 4). The README's section for agents and `docs/context.md` link the handbook first.
3. The guides made true. Every finding of the documents' reading, each checked against the code before it is changed; the rules that move to the handbook replaced by a link; the limits that the tests hold written where an agent meets them.
4. A test that keeps the documents true, `tests/docs.test.ts`: every relative link and every repository path in backticks in the README, `AGENTS.md`, `docs/context.md` and `docs/dev/` leads to a file that exists; the joints and axes listed in the animation guide and the scripting page are those of `public/data/joints.json`; the ids that the README, the scripting page and the help dialog name are those of the lists of animations and processes; every example file of a guide parses and keeps the rules. Each check is made to fail once on purpose before it is trusted.
5. The help dialog names the four processes, as it names walking and running (decision 5).

Not in this goal: a new movement, animation or process in the app; a change of the form of a file or of the player; the release of anything.

## How the exit evidence is taken

A trial: a sub-agent that is given only the repository adds an animation or a process by following the documents. What it adds is a trial and does not enter the app unless you say so.

What the trial agent is given:

- A working copy of the repository at the commit that is tried, in a folder of its own under `.claude/worktrees`, on a local branch `trial/<name>` that is never pushed. Its folder stays after the trial; removing it is the human's.
- On that branch, before the agent starts, one commit of mine that makes the copy look as the repository will look to an outside agent once this goal is closed, and changes nothing else: this goal's workspace taken out; `docs/progress-agent.md` and `docs/progress.md` replaced by a closed record and briefing that name no goal at work; the trial's text put in as `docs/trial/<name>-text.md`. The commit's diff is saved in the evidence. Without it the agent would read, in this goal's plan and record, what the documents lack and what an earlier round did.
- A task of a few lines, saved word for word in the workspace before it starts: to check out the commit that is tried (a new working copy of this tool starts from the default branch); what to add, and of which kind; that its text is the file `docs/trial/<name>-text.md` of its copy, written for the trial by the builder and marked so, with the owner's word for it given in the task; that it may not fetch or download anything; that it may not open `.cache/` or anything of OpenStax; that it can ask nobody and writes its questions into its handover. Nothing in the task says how to do it, or what the documents lack.
- Its tool's ordinary means: reading and searching files, a shell for `npm`, and the browser pane if its tools reach it.

What it is not given:

- This conversation, the builder's notes, the work record's history or any summary of what the documents lack.
- The network: it is told not to fetch or download anything. Its text is in the repository, so it needs none.
- Anything under `.cache/`; anything of OpenStax.
- Anyone to ask. It writes every question it would have asked, and every place where it stumbled or guessed, into its handover.

What it gets that I cannot take away, and say so: the agent tool loads `AGENTS.md` and the user's own memory index of this machine, five lines on the shell and the browser pane, into every sub-agent, and the state of the main checkout as Git shows it. I do not change the tool's settings to remove them. The trial's report names them.

Why a text written for the trial: an agent with no network and nobody to ask cannot read a new real text or get the owner's word for it, and the guides forbid writing rows from memory. No candidate process has a text in the repository: blinking, a swallow and the bladder's filling have none, and `docs/dev/gray-passages.md` holds the joints alone. A text written for the trial lets the agent do the whole of the rest: the file, every rule, the checks, the look, the handover. Each such text says at its top that it is made up for the trial and is no source of facts; it gives the round, the parts by their names in plain words, the moments, the sizes and the muscles that work, as a real text would, with one gap or trap of the kind that real texts have (a part the model lacks, a time not given). What the trial does not try is reading a real text rightly; that stays named as untried, as in goal 6's trial.

Two kinds, one agent each, in each round: an animation, by `docs/dev/add-an-animation.md`, last tried in goal 6 and changed since by running; and a process, by `docs/dev/add-a-process.md`, never tried. The tasks, each a thing the file can say and the app does not have:

- Round 1: "Heel flicks on the spot", an animation of hip, knee and ankle with the two legs half a round apart; and "Blinking", a process in which the upper lids' plates go down and up, where the eyelids' skin is part of the one part "skin" and cannot follow.
- Round 2: "Knee lifts on the spot, with the arms", an animation that adds shoulders and elbows; and "A swallow, repeated", a process with a bone that is shifted, muscles that follow and a part that turns.

Not tried: a movement of a joint. Every axis of the model has its pair, so a new one needs a rebuild of the model's joints and new code; and a pair held out of the app for a trial has its answer in the Git history, a test's fixed lists and the passages' notes. A place is not tried either: it needs no text, and the goal names a movement or an animation.

The rounds:

- Round 1, after slices 1 and 2: two agents on the handbook as built. What they stumble on mends the documents.
- Round 2, after the mending: two new agents, each with a new task of its kind and none of round 1's results. Round 2 is the exit evidence.

What I read from each trial, by instrument and not by its own word:

- Its transcript, which the tool keeps: every file it opened, every command it ran. Counted: the files it opened under `src/`, beside the content file and the list that its guide names.
- Its working copy: `npm run check` and `npm run smoke` run by me there; `git diff` against the commit tried: which files it changed.
- Its file in the app, by me, at 380 by 719 and 1280 by 800, through the scripting API and a picture of each size.
- Its handover against the handbook's list, item by item.

Where its result goes: its file and its handover are copied into the workspace under `trial/`, as goal 6's trial was. Nothing of it is added to `src/` or to the app's lists.

## Acceptance criteria

Each is read by an instrument named with it, and each can fail.

- H1, the way in: from `AGENTS.md` and from the README, the handbook is one link away. Instrument: the docs test.
- H2, true documents: the docs test passes, and fails when a link, a path, a joint's axis or an id is made wrong on purpose, one of each. Instrument: the test and its four mutations.
- H3, every finding answered: each finding of the documents' reading is mended or named as left, with the reason. Instrument: the list in the evidence, checked by two readers who are not told my answers.
- H4, one home: every rule that the handbook holds stands in no guide in other words; the guides link to it. Instrument: one reader, who searches the guides for each rule.
- H5, round 2 succeeds, for each of its two agents:
  - its file passes `npm run check` and `npm run smoke` in its working copy, run by me;
  - it changed no file of the app's code, only its content file, the list, a test where the guide asks, and the documents the handbook names;
  - it opened no file under `src/model`, `src/viewer`, `src/ui` or `src/app.ts`;
  - its handover holds every item of the handbook's list;
  - no stumble of the kind "a document says something false, or a rule I needed was nowhere": counted from its handover and its transcript by me, each one listed with its place.
  A stumble of another kind (slow, unsure, a fact that took a search) is listed and does not fail H5.
- H6, nothing released changes: the files of walking, running and the four processes byte for byte as at `1a9caca`; `npm run check` and `npm run smoke`; the host's checks on three systems.
- H7, the trials stay out: the branch's diff holds no new file under `src/content/` and no new entry in the lists.

## Slices

0. This plan, and your answers to the decisions below.
1. The docs test first, failing where the documents are wrong today; then the guides made true, until it passes. Two readers.
2. The handbook, the way in, the help dialog's processes. Two readers.
3. Round 1: two trial agents. Their stumbles to the evidence; the documents mended; a fault of the app that a trial finds is put to you with a proposal before its code is changed.
4. Round 2: two new trial agents. The exit evidence.
5. The handover of the goal, with every criterion's result.

Each slice ends in a pushed commit with the record true. If the limit comes near, I save and write the state into the record's next action.

## Decisions for you

1. The trial's texts: written for the trial by me, marked so, in the workspace (recommended); or a real text, which needs the network and a word on reading against downloading for the trial agent. Consequence of the first: the reading of a real text stays untried, and the evidence says so.
2. The kinds: an animation and a process in each round (recommended), or one of them. Consequence: two rounds of two agents; each agent works for about a quarter of an hour.
3. Reading and downloading: the handbook must say where the line is. Recommendation: a page or a text read through a browser or a fetching tool and not saved is reading; a file saved into the repository or beside it is a download, and a download beyond the named ones stays the human's. This writes down what goals 6, 7 and 9 did; if it widens what the human said, it is theirs, and I ask through you.
4. `AGENTS.md`: a section `## Project instructions` at its end, with one line to the handbook (recommended), as the framework allows; or the way in through the README and `docs/context.md` alone, which an agent reaches only by a link it may not follow.
5. The help dialog: the four processes named in it as walking and running are (recommended). It changes the released app's text; it would go out with the next release.
6. Who answers a trial agent: nobody, as recommended, so that every question it would ask is seen.

## Risks

- A trial agent is a model like the builder and may bring general habits; it knows nothing of this repository but what it reads. One agent per task does not make a sample; the evidence says what each agent did.
- The trial's answer key must not be in the repository it is given: round 2's texts are written after round 1, the copy holds no file of this goal's workspace, and goal 6's trial file in its archive is for an animation that no task of this goal repeats. The archives of earlier goals stay in the copy: they are part of the repository that an outside agent gets.
- Its tool shares the browser pane with mine; I start no preview while it works.
- The trial's text may be easier than a real one; walking's hip is the example of a real text read wrongly.
