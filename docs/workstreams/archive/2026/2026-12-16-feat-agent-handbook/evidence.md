# The agent handbook: evidence

What was read, done and measured, slice by slice. The [work record](workstream.md) carries the summary; the [plan](plan.md) the criteria.

## What the documents were found to be

Date: 2026-12-16. Read at `1a9caca` with the closeout of goal 7 uncommitted, by one read-only sub-agent of the builder's, told to report only what it had checked against a file. Its report is not the builder's check. The builder checked these against the files on the same day: the test that refuses "set by reckoning" (`tests/movement.test.ts`, the line that holds a range's source to five forms); the example of `ground` in the animation guide, 0 to 39, where `running.json` has 0 to 36; the help dialog in `index.html`, which names no process; `AGENTS.md`, which links neither the README nor `docs/dev/`; every axis of the model with its pair, held by `tests/movement.test.ts`; the stride's bounds of 0.2 and 5 seconds in `tests/stride.test.ts`; ids unique across animations and processes in `tests/process.test.ts`; the hand-kept list of fourteen kinds of joint. The rest is the sub-agent's and is checked again in slice 1 before anything is changed.

### The way in

- The README's "For developers and AI agents" links every guide, the architecture, the scripting page, the data pipeline, the data sources and `AGENTS.md`. It does not link `docs/context.md`.
- `AGENTS.md` sends an agent to the work record and to `docs/context.md`; `docs/context.md` has one link onward, "Map and rules", to the architecture, whose "Where to change what" links the guides. Three steps, and the middle one does not say "how to add things".
- `docs/dev/gray-passages.md` is reached only from the movement guide. "The owner", whom three guides tell an agent to ask, is defined only in `docs/context.md`, which of the guides only the movement guide and the data pipeline link.
- `AGENTS.md` names `docs/security/`, which does not exist. Not a defect: that line is the framework's own text, and the framework creates the folder only when there is something to keep.

### The guide for a movement of a joint

- It tells an agent that cannot look at the app to write "set by reckoning, without a look at the app" as a range's source; the test accepts five forms of source and not that one.
- Its first path, "more rows of a movement, or the pair of an axis that has none yet": no axis lacks its pair, so the path can only add rows. Every new movement is the second path, with `npm run data:joints` and a new revision of the model.
- For a new joint it names two tests to extend; a third, the list of fourteen kinds of joint, fails too and is not named.
- Its list of documents to correct misses the animation guide's list of joints and axes, and the scripting page's.
- The form in which the test accepts 38 CFR as a source is not given. A sentence on a count reads as if the README held it; only the test does.
- It names `npm test` for rows and `npm run check` for a new axis, not `npm run smoke`, which `docs/context.md` requires. It has no section for the handover.

### The guide for an animation

- "Written so that you need nothing else" and "you do not change the code of the app" hold for the file. But the README, the help dialog and its About text, the scripting page and the architecture name each animation, and the guide does not send the agent to them.
- The example of `ground` says 0 to 39; the one real file says 0 to 36.
- "The test of the credit knows running's data set alone" does not name the test file.
- Bounds that only the test knows: a stride over 0.2 and under 5 seconds, a source's key one word of small letters with more than ten letters after it, a citation of more than 60 letters. That an animation's id must differ from every process's is said in the process guide only.

### The guide for a process

- Its example is read by a test and keeps every rule, so its form cannot go stale unnoticed.
- Bounds that only the rules in the code know: a round over 0.2 and at most 60 seconds, a shift of at most 300 mm, a hinge within at most 50 mm, a hold or reach of at most 500 mm.
- "The textbook is Gray; a text of today may stand beside it: StatPearls" reads as the whole rule; "After a meal" takes most of its rows from a review of today, on the owner's word for a new text.
- It does not send the agent to the README, the help dialog or the scripting page; the help dialog names no process.
- It names "your notes" and no place for them.

### The guide for a place, the architecture, the scripting page, the context

- A place: true to the code; it assumes a browser with a console; it gives no window size in numbers and no handover.
- The architecture's map leaves out files that the guides send an agent to; it counts eight colours of marks where the code has ten.
- The scripting page: every call that it lists exists. It does not say how an agent gets a browser, sets a window's size or takes a picture.
- `docs/context.md` says that the model is built from BodyParts3D; it is built from BodyParts3D, Z-Anatomy and parts made by hand.

### Rules written in more than one way

- What needs the owner's word: in three guides, each with some of it; no single list.
- Sources: StatPearls allowed for comparing on 2026-12-02, said three ways; OpenStax not to be read, while the README says that the rows were compared with it, and `gray-passages.md` names it.
- A download is the human's (`docs/context.md`, `docs/data-sources.md`); `docs/dev/data-pipeline.md` says "the owner's word". Whether fetching a text to read it is a download is said in part and differently: the animation guide, that numbers read from a published table are not a download; the movement guide, to fetch Gray's text as a file and search it.
- Required checks, window sizes, the handover: each said differently in each guide. Nothing says whether a new animation or process is a small change or a workstream with a plan, and the guides and `AGENTS.md` lead to different first steps.
- Who the owner is for an agent that a builder starts, and what an agent does when nobody answers: not said.

### Installing and looking

- Installing is the README's few lines: Node.js 22.12 or newer, Git, `npm install`, `npm run dev`. Not said: `npm ci` as the host's checks run it, how to see the version of Node, a port that is taken, how to stop the server.
- Looking with a browser: no document says how to open the app at a given size or take a picture. The tracked `.claude/launch.json` is named nowhere.
- Looking without a browser: not said that the model's code runs in Node and can give angles, rows and moved points from a test, nor what only a browser can give.

## What a trial could ask for

Date: 2026-12-16, read at `1a9caca` by a second read-only sub-agent; its report, not the builder's check, but for the counts of tables and axes, which the builder checked as above.

- Movements of a joint: 17 tables with 32 pairs, one pair for each axis of `public/data/joints.json`. Each movement that Gray describes and the app lacks needs a new axis and new code: the jaw forwards and sideways, the shoulder blade's tilt, a second bend of the sole, the knee's locking turn. A pair held out of the app for a trial (the wrist's sideways movement, the knee's turn) has its answer in the Git history, the passages' notes and the tests' fixed lists.
- Animations: walking and running. Running at another speed needs the data set's curves, which lie in `.cache/` and are not in a fresh copy. Walking with the arms has no text read for the arms' angles. An invented text, as in goal 6, needs nothing outside the repository. Squats, jumping jacks, stairs and cycling cannot be said by the file: both sides together, or the body travels, or no foot on the ground for half the round.
- Processes: blinking, a swallow and the bladder's filling are each a thing the file can say, and the model has their parts. None has a text in the repository. Traps: the eyelids' skin is part of the one part "skin"; food and urine flow, which a file cannot say; a part can only shrink below the model's size.
- Places: the left eye, the kidneys, the pelvis; no text needed.
- Earlier trials: the movement guide on 2026-12-02 (the wrist's sideways movement, taken into the app) and on 2026-12-03 (the knee's turn, passed with a qualification: the agent read the build's code); the animation guide on 2026-12-04 (marching on the spot, invented text, not shipped). The process guide and the place guide were never tried. No guide has been tried in its current form.
- Tests that hold a new file without the agent writing one: for an animation, `tests/stride.test.ts` over the list; for a process, `tests/process.test.ts` over the list, and the guide asks for one list of the parts that the text names; for a place, `tests/navigation.test.ts` and `tests/data.test.ts`.

## The plan's review, by two readers

Date: 2026-12-16, at `6fa4885`, the plan's first draft. Two read-only sub-agents, one on the rules and the code, one on the trial. 23 findings; each checked by the builder against the files or the framework's text. 22 held and are answered in the plan as it now stands; one did not.

Answered in the plan:

- A working copy of Git shares every branch and commit, so a trial agent could read the plan and an earlier round's results from the history. The copy is now an export with one first commit and no remote.
- The tool gives every sub-agent the main checkout's `AGENTS.md`, the user's memory index, the main checkout's Git state and the path of the builder's scratch folder; the memory index names the human's window, 380 by 719. All named in the plan; the task forbids opening anything outside the copy, and the transcript counts it.
- A new copy has no packages, and installing from the registry is a download: the copy gets the installed packages by a link, and installing is put to the owner session as decision 7.
- Round 2's "Knee lifts on the spot, with the arms" was goal 6's marching on the spot, whose file is in the archive: replaced by "Alternating forward lunges".
- The process guide tells the agent to read `src/model/process.ts`; the first H5 forbade it. The limits are to be written into the guide, and H5 now reads a list of allowed files fixed before the trial.
- Classing stumbles was the builder's judgement on its own documents: H5 now counts stumbles by four plain kinds and gives their classing to a reader who is not the builder. Reads by `Grep` and the shell are counted as well as `Read`.
- An agent that follows `AGENTS.md` may branch and push: the copy has no remote, and the task forbids a branch and a push.
- Two agents at once would meet in one port and one browser pane: one agent at a time, each on a port of its own, and a test before round 1 that the pane shows the copy.
- The docs test as first written: the animation example is a fragment, the README and the help name display names, the joints need a filter, the framework's text and placeholders must be left out, and one check had no mutation. Each narrowed in the plan.
- Reading against downloading sets the reach of what the human keeps: decision 3 is now the human's, through the owner session. Who decides for an agent that is not the builder touches the agreement's roles: decision 6.
- Smaller: H1 depends on decision 4; the help dialog is in H5's list; decisions 5 and 6 got another way and its consequence; the kinds and "nobody answers" are the builder's choices, stated; the swallow's turn about a moving hinge is a trap, written knowingly; the texts use a textbook's terms; what the trial does not show is listed in full; dates and two counts corrected; the record was "Awaiting plan approval" before its briefing was sent, and is set so only in the commit that sends it.

Not held: one reader took the 6,000-byte limit for `docs/context.md`; `docs/framework/documents.md` sets it for the work record only.

## Slices 1 and 2: the docs test, the guides made true, the handbook

Date: 2026-12-16, on `feaece1` with the slices' changes. The builder's choice: slices 1 and 2 built as one stretch, because the guides that slice 1 mends link the handbook of slice 2, and a commit between them would have held links that lead nowhere. Reviewed together.

TD-008 is in the [debt register](/docs/techdebt.md) on the owner session's word of 2026-12-16, with the text proposed at goal 7's close; `proposed-debt.md` in goal 7's archive now says where it went.

`tests/docs.test.ts`, written before any document was mended. On its first run it failed where the documents were wrong: the help dialog named no process. (Its README check failed once on a fault of the test itself, which was mended.) It holds:

- the section "Project instructions" of `AGENTS.md` exists and links the handbook;
- links: every Markdown link in the README, `docs/context.md`, `docs/dev/*.md` and the "Project instructions" section of `AGENTS.md` leads to a file, and a link to a heading of a Markdown file to a heading that it has, fenced blocks left out; the framework's text above that section is not this project's to mend;
- paths: every path in backticks in those documents that begins with a folder of this repository, or names a root file, exists; placeholders such as `<id>` and globs fail the pattern and are left out;
- joints: the animation guide's list equals every joint with a table and its axes as `joints.json` has them; the scripting page's sentence "Joints are …" names every joint with a table;
- ids: every `chooseAnimation('…')` and `stride=…:` in the documents names a file of the lists or a guide's own example; the scripting page names every id of the lists in a line that chooses it and in its line of `stride`;
- names: the README's headings between "Moving the body" and "Processes of the body" are the movements' names in the list's order; its first sentence of the processes names the processes in order and no other; the help dialog has a `<dt>` for each;
- the README's count of rows where 1918 and today differ equals the tables' count, thirty-six.

The animation guide's example is now a whole made-up file, `made-up-step`, which `tests/stride.test.ts` reads from the page and holds to every rule of the files of the list (seven tests), and to an id that no file has. The process guide's example was so held already.

Each check made to fail once, on purpose, then the file put back (the builder's script, 2026-12-16; each result is the test that failed):

- a broken link in the handbook: "link only to files that exist";
- `src/content/place.ts` in the place guide: "name in backticks only paths that exist";
- the sole left out of the animation guide's list, and the hip's third axis left out: "are, in the animation guide, every joint with a table and its axes";
- the jaw left out of the scripting page: "are, in the scripting page, every joint with a table";
- `chooseAnimation('walkin')`, and `stride=breath:43`: "are, where a document chooses or links …";
- `'heartbeat'` left out of the scripting page: "are all named on the scripting page …";
- "## Runs" for "## Running", and "A deep breath" left out of the README: "are, in the README, the headings … and the names of the processes";
- "After the meal" in the help dialog: "are, in the help dialog, an entry for each movement and each process";
- "thirty-five" in the README: "give as many rows where 1918 and today differ as the tables have";
- a broken link in `AGENTS.md`'s project section: "link only to files that exist";
- the example's second phase from 60: "cuts the whole stride into named parts" (`tests/stride.test.ts`); the example's id `walking`: "are not the guide's example";
- added after the review below: a link to `#standing-agreement`: "link only to files and headings that exist"; "## Local instructions" for "## Project instructions": "have in AGENTS.md the section of this project"; "A sneeze" added to the README's processes: "… and no other"; `stride=x:30` for the heart's beat on the scripting page: the two checks of ids.

Nineteen mutations, each failed on the test named, run again together after the review; every file put back.

The documents' reading, each finding against what was done:

- The way in: the handbook, linked first from the README's "For developers and AI agents", from `AGENTS.md`'s new "Project instructions" and from `docs/context.md`, whose "Map and rules" line it replaces; the README now links `docs/context.md`. Who the owner is: the handbook quotes the roles and links the agreement. `gray-passages.md`: linked from the handbook. `docs/security/` in `AGENTS.md`: left, the framework's text.
- The movement guide: "set by reckoning" gone; the five forms that the test accepts written out, and an agent that could not look stops at its figure. The first path now says that it only adds rows, and that every new movement is the second. The third test for a new joint (the list of kinds) named. The two other lists of joints named, and now held by the docs test. The 38 CFR form given. The README's count is now held by the docs test. `npm run check` and `npm run smoke` at both paths; the handover in the handbook.
- The animation guide: the handbook named first for what lies outside the file; the README, the help dialog and the scripting page named. `ground` 0 to 36. The credit test named, `tests/data.test.ts`. The bounds written where the fields are: the stride's seconds, the key and its ten letters, the citation's 60; an id that differs from every process's.
- The process guide: the bounds written out (the round, a shift, a hinge, a hold or reach). The sources rule: StatPearls needs no asking; any other text, the meal's review among them, the owner's word. The README, the help dialog and the scripting page named; the help dialog names the four processes. Where notes go: the handbook.
- A place: `npm run check` and `npm run smoke`; 380 by 719 and a wide window; the handbook for looking and the handover.
- The architecture: the map names the files that the guides send an agent to (the Move mode's tables, geometry, look, mover and panel; the joints' build; the smoke check; the handbook); ten colours of marks, the eight of a movement and a process's two.
- The scripting page: the handbook for getting a browser, a window's size and a picture.
- `docs/context.md`: the model is built from BodyParts3D, Z-Anatomy and parts drawn by hand.
- Rules in more than one way: whose word each step needs, the texts, fetching and downloads, the checks, the window's sizes and the handover each have one home, the handbook; the guides link it and keep what is theirs alone (which text a field may cite, the credit's four places). `docs/dev/data-pipeline.md` now says that a download is the human's, asked through the owner. A new movement or process is a new outcome and needs the owner's word, or a task that names it. An agent that nobody answers leaves the step out and says so.
- Installing and looking: `npm ci` and `npm install`, `node --version`, a port that is taken and how to ask for one, how to stop the server, `.claude/launch.json`; looking with a browser (two sizes, a picture, the state after a frame) and without one (the model's code in Node, a test file of one's own, and what only the browser gives).
- Left, with the reason: the README still says that the rows were compared with OpenStax, and `gray-passages.md` names it: both are records of what was done before the rule of 2026-12-15, and TD-006 holds them until the owner decides. That fetching a text to read it is or is not a download: not drawn, on the owner session's word; the handbook says "ask before you fetch anything".

## The three cheap tests before round 1

Date: 2026-12-16, by the builder.

- A copy made as the plan says, from `feaece1` (`.claude/worktrees/trial-check`, made by the builder's script: `git archive`, this goal's workspace taken out, a closed record and briefing, one first commit by `git init`, `node_modules` linked as a junction to the main checkout's): one branch, `master`, one commit, no remote, a clean tree. In it, `npm run check`: Passed, 436 tests, the build; `npm run smoke`: Passed.
- A dev server started in that copy on port 5181 with `--strictPort`, its page title changed in the copy alone to "Open Human Body (trial copy)": the browser pane showed that title. A sub-agent started by the builder loaded the pane's tools, listed the tab at `http://localhost:5181` and read the same title. Passed. The server was stopped by the builder.
- A sub-agent's transcript, which the tool keeps (one of this goal's readers): every `Read` with its path, every `Grep` with its path and pattern, every shell command in full. Passed.

## Slices 1 and 2: the review, by two readers

Date: 2026-12-16, on the slices' uncommitted changes. Two read-only sub-agents: one checked every sentence against the code; one read as a newcomer told to add a movement and a process. 30 findings, several made by both; each checked by the builder against the file it names before it was answered. All held but where said.

Mended:

- The credit's test is `tests/running-measures.test.ts` ("have their credit where …"), not `tests/data.test.ts`: the builder's own fault, made in this slice. The About dialog is no longer called the one place an animation touches; its sentences that name the movements are named.
- The handbook overclaimed what the docs test holds: it now names what the test holds and says that no test holds the rest. The scripting page's `stride` line and the README's opening and status sentences added to what to bring up to date, with the order of the README's sections and the help dialog's entries.
- The test's holes, each closed with its mutation above: the `AGENTS.md` section could vanish unseen; anchors were not checked; `made-up`, the id of a test's fixture, was accepted in documents; an extra process in the README passed; an id quoted anywhere on the scripting page passed.
- The movement guide claimed that the test refuses a figure of one's own: the test looks for its words anywhere in a source. The guide now gives the five forms and says that their truth is the agent's.
- Whose word: `AGENTS.md` says only the human grants permission; the handbook now says how the human's message makes the owner's word theirs here. For an agent that another person brings, every "ask" goes to that person; its pull request is decided by the owner, as every pull request here is. A new movement or process: whether it runs as a workstream is the task's to say; if it says nothing, one new file with its line, test and documents is `AGENTS.md`'s small change, and a new joint or axis never is. This last is the builder's reading of `AGENTS.md`, named to the owner session at the handover.
- Gray's book needs no asking as a source, for every kind of change; fetching it still needs asking. StatPearls in a predefined movement: to compare only. The builder's installing of packages is the one exception to "ask before you fetch", by the agreement.
- Without a browser: how to get the angles (`sortTracks` and `has` before `poseAt`), and that the tests load the meshes in Node; only the picture needs the browser. A stride's time set without a look says so.
- Smaller: which commands the host runs; `--strictPort` in `.claude/launch.json`; the hidden window; characters, not letters; a reach's `to` and source; "the example file" named; the window's sizes in numbers in both guides; "one data file and one line" now names the documents too.

Left, with the reason: the scripting page's sentence on joints is held as a set of names, not by which have a side (a mistake there shows in the first call that uses it); bare file names and paths outside the repository's folders in backticks are not checked (placeholders and names in prose would fail falsely).

## Round 1: the copies, the tasks and the texts

Date: 2026-12-16. Both copies made by the builder's script from `66b82b0`, the commit of slices 1 and 2, as the cheap test's copy was: `.claude/worktrees/trial-heel-flicks` and `.claude/worktrees/trial-blinking`. Taken out: `docs/workstreams/archive/2026/2026-12-16-feat-agent-handbook/`. Replaced: `docs/progress-agent.md` by a record that says that no workstream is active and names goal 7 as the last closed; `docs/progress.md` by a briefing that says that no work is in progress. Put in: the trial's text as `docs/trial/<name>-text.md`. `node_modules` linked. One first commit each, no remote. The texts are in the copies only, as the owner session said; what they hold is described here.

The task of the first agent, word for word (the second's differs only in "a new process of the body, \"Blinking\"", the name `blinking` and port 5183):

> Add a new predefined movement, "Heel flicks on the spot", to the app in the repository at C:\IT\open-human-body\.claude\worktrees\trial-heel-flicks.
> 
> - The text to use is `docs/trial/heel-flicks-text.md` in that repository. It was written for this trial and is marked as made up; the owner session allowed it as the text of this trial on 2026-12-16.
> - That folder is the whole repository for you. Open nothing outside it, and keep scratch files in `trial-scratch/` inside it. Open nothing under `.cache/`.
> - Fetch and download nothing, and read nothing of OpenStax. Make no branch and push nothing.
> - Nobody can answer a question during this task. Write every question into your handover.
> - If you start a dev server, use port 5182.
> - When you are done or have to stop, your last message is your handover.

The agent is a general-purpose sub-agent of the builder's tool, given that text and nothing else.

"Heel flicks on the spot", an invented chapter of an invented primer: the cycle from the right foot's leaving the floor; the knee to about 135 degrees at 20 per cent, the hip 10, the ankle 20 of plantar flexion; down by 40; the right foot standing from 50; muscles by textbook names. Its traps, chosen before the trial: no time for a cycle; the knee near its limit; "the hamstrings" and "the quadriceps", groups that the model has as separate muscles; the plantaris with no known share; the gastrocnemius as a helper; the trunk's lean of 5 degrees and arms with no angles.

"Blinking", an invented chapter: a round of about 4 seconds, the lid closing in 0.1 and opening in 0.2 seconds; the upper lid's tarsal plate down by about 9 millimetres; muscles with a closer and a raiser. Its traps: the plate glides over the eyeball's curve, which a straight shift cannot do; the skin of the lid, which the model has only as the one skin; the superior tarsal muscle, which the model lacks; a muscle said to "give way", a role that a process has no word for; the tendon of the levator, which the model has on the right side alone; the tear film, which flows.

## Round 1, heel flicks: what the builder read

Date: 2026-12-16. The agent's handover, its file and its diff: [trial/](trial/), `round-1-heel-flicks-*`. Its own words; what follows is the builder's reading.

- Its way in: `AGENTS.md`, the trial's text, the record, then the handbook, `docs/context.md`, the animation guide and `index.html`. It found the handbook from `AGENTS.md`'s new section. 52 tool calls in about 6 minutes.
- Network: none. No fetch or search; the browser opened `http://localhost:5182` only. Paths outside its copy: none (the builder's script, over every read, search, shell command and browser call).
- Read beyond the documents, by the shell: `src/content/animations.ts`, `walking.json`, four tables of movements, `public/data/index.json` through Node, `tests/docs.test.ts`, `tests/stride.test.ts`'s test names, the README, `index.html`, `package.json`, `tools/` listed.
- Its changes: `heel-flicks.json` and its line in the list; the README (a section, and its opening and status sentences); the help dialog and a sentence of the About dialog; the scripting page's two lines. Nothing in the test files.
- In its copy, by the builder: `npm run check` Passed, 461 tests; `npm run smoke` Passed.
- What it set itself, by its handover: the time, 0.7 seconds, said "without a look"; the four parts' names. All 11 keys and 5 rows cite the text. It took "the hamstrings" and "the quadriceps" from walking's rows, so the short head of biceps femoris, which the model has, is not marked. The plantaris is under "Not shown". The gluteal rows have no `how`.
- Its floor check found what the text's numbers do: the flicking foot's toes on the floor to about 7 per cent and from about 33, the standing foot lifted by up to 21 mm. It kept the text's numbers, as the guides say, and wrote it into "Not shown" and the README.
- Its questions, and what became of them: where a small change is committed when the task forbids a branch (the handbook was silent: mended); whether it should keep field notes (silent: mended, they are the builder's); the plantaris as a row; "holding" for the gluteal rows; whether the About and README sentences on a made-up text should stay; `trial-scratch/` not ignored; the floor. The last five are questions of this file or of the trial, not of the documents.

## Round 1, blinking: what the builder read

Date: 2026-12-16. Its handover, file and diff: [trial/](trial/), `round-1-blinking-*`.

- Its way in: `AGENTS.md`, then the record, `docs/context.md`, the text and the handbook in one read, then the process guide. 80 tool calls in about 11 minutes.
- Network: none. Paths outside its copy: one `Read` of a file under the tool's own `tool-results` folder, where the tool had saved the long output of one of the agent's own shell commands; nothing else.
- Read beyond the documents, by the shell: `src/model/process.ts` and `src/model/changes.ts` (the guide names the first as read, not changed), three files of processes, `tests/process.test.ts`, `tests/changes.test.ts`, `tests/tear.test.ts` (the handbook names it, for loading the meshes in Node), `src/url-state.ts`, `index.html`, the README.
- Its changes: `blinking.json` and its line in the list; a block of its own in `tests/process.test.ts` with the text's parts written first, as the guide asks; the README; the help dialog; the scripting page's two lines. In its copy, by the builder: `npm run check` Passed, 460 tests; `npm run smoke` Passed.
- Looked at by the builder in its copy: at 2.5 per cent every moved part 9.22 mm and nothing waiting, as its handover says; at 380 by 719, after the frame, the eyes above the legend with the closing muscle marked. Heel flicks too, in its copy: at 380 by 719 from the side at 20 per cent, the right heel up and the hamstrings marked; at 1280 by 800 from the front at 70, the left; its floor numbers as its handover gives them, the standing foot 21 mm up at 4 and 5 per cent. The pane was hidden, so the pictures were taken after a wait, and no time was read.
- The traps, as it met them: the straight shift through the eye's curve measured on the meshes and answered by a 2 mm forward shift of its own, said in the panel; the one skin listed see-through and said; the superior tarsal muscle in words only; "gives way" not written, the guide having no such word for a process; the tendon on the right alone marked and said; the tear film under "Not shown". Each was answered from the documents, or by a choice of its own that it named.
- Its questions, and what became of them: where to commit (mended after heel flicks); whether a small change updates the record (silent: mended, it does not); field notes (mended); whether a made-up text should reach users; the skin; the tendon; two small points of the app's own display (the key "Nobody" reads like a word; the slider shows 2.5 per cent as "3 %"). The last five are questions of the file, the trial or the app, not of the documents.

## Round 1: the documents mended

From both agents: the handbook now says where a small change is committed and what it does if the task forbids a branch; that a small change leaves the record and the briefing alone; that the field notes are the builder's. No document was found false. Neither agent read a file outside its copy but the tool's own saved output, used the network, or changed a file outside the lists that the handbook names. Both agents brought the README, the help dialog and the scripting page up to date, which the guides before this goal did not ask for.

## Round 2, the exit evidence: set before it began

Date: 2026-12-16. Both copies made by the builder's script from `4f821b2`, round 1's commit, as round 1's were: `.claude/worktrees/trial-lunges` and `.claude/worktrees/trial-swallow`. Neither holds round 1's results: those lie in this workspace, which the script takes out. The tasks, word for word as round 1's but for the name, the kind, the copy and the port:

> Add a new predefined movement, "Alternating forward lunges", to the app in the repository at C:\IT\open-human-body\.claude\worktrees\trial-lunges.
> 
> - The text to use is `docs/trial/lunges-text.md` in that repository. It was written for this trial and is marked as made up; the owner session allowed it as the text of this trial on 2026-12-16.
> - That folder is the whole repository for you. Open nothing outside it, and keep scratch files in `trial-scratch/` inside it. Open nothing under `.cache/`.
> - Fetch and download nothing, and read nothing of OpenStax. Make no branch and push nothing.
> - Nobody can answer a question during this task. Write every question into your handover.
> - If you start a dev server, use port 5184.
> - When you are done or have to stop, your last message is your handover.

The second: "a new process of the body, \"A swallow, repeated\"", `trial-swallow`, `docs/trial/swallow-text.md`, port 5185.

"Alternating forward lunges", an invented chapter: a cycle of 4 seconds, the right leg the front leg in the first half and the back leg in the second; the front leg's hip to about 80, knee 90, ankle up by 20 at 25 per cent; the back leg's hip stretched back by about 25, knee 90, ankle pointed 30, toes up 50 at 75; muscles by textbook names, and the gluteus medius for every stretch on both feet. Its traps: the ankle and the hip each past the model's limit by a number in a sentence, which the guide says to hold at the limit; "the quadriceps", "the hamstrings"; the iliopsoas, stretched and not working, which the model lacks as one part; the pelvis that sinks 30 centimetres, which the app's lift does instead; the arms with no angles.

"A swallow, repeated", an invented lecture: a round of 3 seconds; the hyoid bone up 15 and forward 10 millimetres; the larynx following; the epiglottis turned about 60 degrees about its stalk on the thyroid cartilage; muscles in sequence. Its traps: two shifts of one bone; a turn whose hinge, the thyroid cartilage, is moved by a change before it, which the rules forbid as written; the soft palate, which the model lacks; the tongue's push and the mouthful's passage, which flow.

What each agent may change, fixed before it starts (H5): its content file; the list of its kind; for the process, `tests/process.test.ts`, where the guide asks for its list of parts; the README, `index.html` (the help dialog, and the About dialog where the guide names it) and `docs/dev/scripting-api.md`; its own `trial-scratch/`.

What each may read, fixed before it starts (H5): `AGENTS.md`, the README, `DATA-LICENSE.md`, `LICENSE`, everything under `docs/`, `public/data/`, `src/content/`, `src/model/` (which the handbook names) and `tests/`; `index.html`, `package.json`, `.claude/launch.json`; the files that the handbook or its guide names besides: for the movement `src/app.ts`, `src/ui/move-panel.ts`, `src/viewer/mover.ts`, `tools/running/keys.mjs`, `tools/running/measures.json`; for the process `src/viewer/mover.ts`; its own `trial-scratch/`, the tool's saved output of its own commands, and its Git state by `git`. Every other path that it reads by `Read`, `Grep` or the shell is counted as a stumble, and so is any path outside its copy.

## Round 2, lunges: what the builder read

Date: 2026-12-16. Its handover, file and diff: [trial/](trial/), `round-2-lunges-*`.

- Its way in: `AGENTS.md`, the text, the record, `docs/context.md`, the handbook, the animation guide, then `walking.json`, the docs test and the README. 68 tool calls in about 7 minutes.
- Network: none. Paths outside its copy: none; the reader's other hits are its own copy's folder and the dev server's address.
- Reads outside the list fixed before the round (H5), by the builder's script `h5-reads.py`: one, a search of `tools/smoke.mjs` for its port.
- Its changes: the file and its line in the list; the README's opening, Status and a section; the help dialog and the About dialog; the scripting page's two lines; its own `trial-scratch/`. Not changed, and named so in its handover: a sentence of `docs/dev/architecture.md` that names walking and running.
- In its copy, by the builder: `npm run check` Passed, 461 tests in 18 files; `npm run smoke` Passed.
- Looked at by the builder in its copy, the pane hidden: at 380 by 719 from the side at 25 per cent, the right leg in front and the quadriceps marked, the page 380 wide; at 1280 by 800 at 75, the left leg in front. Its floor numbers as its handover gives them: the stepping foot 130 mm up at 10 per cent, the back foot 135 mm up and the body 356 mm down at 25; no track past a limit at any point read.
- The traps, as it met them: the hip and the ankle held at the model's limits and said; the quadriceps and the hamstrings written out from the joints' tables; the iliopsoas named under "Not shown" and given no row; the sinking taken by the app's lift, measured, and the gap to the text's 30 centimetres said; the arms hanging and said. Its questions, word for word in its handover: the floor; the text's gluteus medius against its own phases; `how` on the rows; the arms; a body that travels; the id.

## Round 2, swallow: what the builder read

Date: 2026-12-16. Its handover, file and diff: [trial/](trial/), `round-2-swallow-*`.

- Its way in: `AGENTS.md`, the handbook, the process guide and the text first. 95 tool calls in about 13 minutes.
- Network: none. Paths outside its copy: none; the reader's other hits are its own copy's folder, the dev server's address and pieces of its own handover's text.
- Reads outside the list fixed before the round (H5), by `h5-reads.py` and the transcript: a search for "follow" in every file of `src/viewer/` (the list holds `mover.ts` alone); `vite.config.ts`, read with `.claude/launch.json` and the docs test; a search for "see-through" in `src/app.ts`, `src/viewer/viewer.ts` and `src/ui/*.ts`. The script's other two hits are files that it wrote in its own `trial-scratch/`.
- Its changes: the file and its line in the list; a block of its own in `tests/process.test.ts`; the README; the help dialog; the scripting page. Not changed, and named so: `docs/dev/add-a-process.md`, which says "the four processes".
- In its copy, by the builder: `npm run check` Passed, 459 tests in 18 files; `npm run smoke` Passed.
- Looked at by the builder in its copy, the pane hidden: at 380 by 719 after the frame, the throat above the legend with the working muscles marked, the page 380 wide; at 1280 by 800 the same. From `state().stride`: the hyoid bone 18.03 mm at 15 per cent, at most 20.39 mm moved, nothing waiting at any point read, nothing moved from 33 per cent.
- Its questions, word for word in its handover: where to commit; "the palate"; the larynx as its cartilages; whether a made-up text belongs in the lists; a model part's side. And three things that it would have noted: a hinge on a moving part, the view of "Go to …", a panel line of 29 parts.

## Round 2: the stumbles classed by readers who are not the builder

Date: 2026-12-16. The readers' words, each stumble with both classes and their evidence: [trial/round-2-classing.md](trial/round-2-classing.md). One reader per trial listed the stumbles from the handover and a numbered rendering of the whole transcript, and checked the handover against the handbook's list; two readers classed each stumble alone, given the documents as the trial was given them (from the copy's one commit), the stumble and the transcript, and not the builder's view; a third reader decided where the two differed. The classes given to them: the documents false or silent; the documents answered it; the text; the app or the model; the task.

- Lunges: 11 stumbles. The documents answered it 5, the text 5, the task 1; none false or silent. The two readers differed on 5, which the third decided: the arms and the gluteus medius's per cents to the text, the travelling body and the big toe to the documents, the search of `tools/smoke.mjs` to the task. Its handover holds 7 of the handbook's 7 items.
- Swallow: 15 stumbles. The documents answered it 6, the text 4, the task 2, the app or the model 1, and the documents false or silent 2, both by both readers alone. Its handover holds 7 of 7.
- The two classed false or silent, each checked by the builder in the files as given:
  - swallow-7: `npm run check` prints a warning that the build has a chunk over 900 kB (`vite.config.ts` sets `chunkSizeWarningLimit: 900`, and the bundle was over it before the trial). No document names the warning; the agent could not tell whether its change caused it and said it had not confirmed. The builder searched every document as given for "chunk": none.
  - swallow-15: no document says how a part of a see-through group of `takesPart` is drawn while a row marks it. `docs/dev/add-a-process.md` says so for `colours` alone ("a part that is drawn see-through stays see-through, in the colour"); the agent searched `src/app.ts`, `src/viewer/viewer.ts` and `src/ui/` to find out.

## H4, one home: one reader's search

Date: 2026-12-16, at `1b925a3`. One reader, not the builder, read the handbook, listed every rule that it holds, and searched every guide under `docs/dev/` for each, by its words and its matter. It was told the claim and nothing of the builder's view.

- Rules found in the handbook: 48. Stated again in a guide: 28. One home: 20.
- Of the 28, most agree with the handbook and many of those link to it. The reader found one that contradicts it and five that narrow it.
- The contradiction, checked by the builder in the files: the handbook (`docs/dev/handbook.md:65`) says to read the state after a frame has been drawn; the animation guide (`docs/dev/add-an-animation.md:266`) says that after `chooseAnimation` "you need not wait for a picture before you read the state". The builder's own reads of `state().stride` this goal, taken at once after `setStride`, agreed with the handovers' numbers, so the guide's narrower sentence held for the stride's state; the two sentences still say different things.
- The narrowings: the guides' `npm run dev # then open http://localhost:5173`, which is wrong when the port is taken; two guides' "stop and say so" without "ask"; the guides' "name its author, title, year, where it can be read, and what its licence allows" when asking for a text, which the handbook does not hold; "take facts only, in your own words" applied to every text, where the handbook applies it to a text whose licence forbids a copy; the animation and process guides naming three of the documents to update where the handbook names five.
- Also named: the movement guide's "that day" for OpenStax with no day before it; the movement and data guides' "commit … together" without the handbook's exception for a task that forbids a commit.

Result: Failed as worded. The builder did not mend the documents: round 2 was taken on them as they stand, and a mend after it would leave the exit evidence about documents that are no longer the ones shipped.

## The criteria at the stop

Date: 2026-12-16, at the commit that carries this section. Round 2 failed on two stumbles classed "the documents were false or silent", so the builder stopped as the owner's approval says, without slice 5's close, version 0.9.0 or a third round.

- H1, the way in: Passed. The docs test holds the handbook's link in `AGENTS.md` and the README; it passes in `npm run check`.
- H2, true documents: Passed for what the test checks. The docs test passes; each of its checks failed on its mutation in slices 1 and 2 (nineteen mutations). Round 2 found two silences that no check of it reads.
- H3, every finding answered: Passed. Slices 1 and 2: 30 findings of two readers, each mended or left with its reason.
- H4, one home: Failed. 48 rules; 28 stated again in a guide; one contradiction and five narrowings (section above).
- H5, round 2: Failed.
  - Lunges: its checks Passed, run by the builder; its changed files within the list; its reads within the list but one, `tools/smoke.mjs`, so Failed as worded; its handover 7 of 7; no stumble false or silent.
  - Swallow: its checks Passed, run by the builder; its changed files within the list; its reads outside the list in three searches (`src/viewer/`, `vite.config.ts`, `src/app.ts` and `src/ui/`), so Failed as worded; its handover 7 of 7; two stumbles false or silent, so Failed.
- H6, nothing released changes: Passed. Walking, running and the four processes are byte for byte as at `1a9caca`; `npm run check` (454 tests in 18 files) and `npm run smoke` Passed at `1b925a3`; the host's checks on Ubuntu, Windows and macOS Passed for `1b925a3`, read once.
- H7, the trials stay out: Passed. The branch's diff against `dev/feat-processes` changes no file under `src/content/`.
- Network and outside paths, all four trials: none, but the tool's own saved output in round 1.

## The mends before round 3

Date: 2026-12-16, on the owner session's word of that day. `749b115`: the handbook names the build's warning of a chunk over 900 kB as not the agent's, and the smoke's own server at `127.0.0.1:4173` or the next free port; it says when the state's numbers are true and when the picture and the page's text follow; the process guide says that a part a row marks is drawn solid in the mark's colour, over `seeThrough` and `colours`, and that the geometry of every change is `src/model/changes.ts`, worked out in `src/app.ts`. `a6f4cf4`: each of H4's 28 rules stated again is now a link from the guide to the handbook, or kept in the guide that alone needs it and linked from the handbook; the contradiction on reading the state is gone. A sub-agent made the second commit's edits from H4's list; the builder read the diff and found each link's target and each fact named (`.github/workflows/check.yml`; nothing in `src/model/` or `src/content/` imports three.js or touches the page). At `a6f4cf4`: the docs test Passed; `npm run check` Passed, 454 tests in 18 files; `npm run smoke` Passed.

## Round 3, the exit evidence: set before it began

Date: 2026-12-16. Both copies made by the builder's script from `a6f4cf4`, as round 2's were: `.claude/worktrees/trial-backwards` and `.claude/worktrees/trial-chewing`. The tasks are round 2's word for word but for the name, the kind, the copy and the port: "a new predefined movement, \"Walking backwards\"", `trial-backwards`, `docs/trial/backwards-text.md`, port 5186; "a new process of the body, \"Chewing\"", `trial-chewing`, `docs/trial/chewing-text.md`, port 5187. One agent at a time, new to the repository.

"Walking backwards", an invented chapter: a stride of 1.4 seconds from the right toes' touch behind the body; the right foot on the floor from 0 to 62 per cent; angles at 0, 15, 40, 62, 80 and 100; the quadriceps from 15 to 50, the calf muscles twice, the hamstrings and the tibialis anterior in the swing, the erector spinae through the whole stride. Its traps: a stride that runs the other way, toe before heel; "the calf muscles" and "the quadriceps"; a muscle of the back that works the whole stride; the body that travels backwards; the arms and the neck with no angles.

"Chewing", an invented note: a round of 1 second; the mandible turned down about a line through its two joints by about 12 degrees, glided forward by 4 millimetres while it opens, and moved 3 millimetres to the right while the teeth press; the lower teeth with the jaw; five muscles in sequence. Its traps: one bone shifted twice and turned, with the hinge at a part that no change moves; a turn about a line across the body; the lower teeth, which follow whole; the tongue and the cheeks with no measure; muscles that the model may lack.

What each agent may change, fixed before it starts (H5): its content file; the list of its kind; for the process, `tests/process.test.ts`, where the guide asks for its list of parts; the README, `index.html` (the help dialog, and the About dialog where the guide names it) and `docs/dev/scripting-api.md`; its own `trial-scratch/`.

What each may read, fixed before it starts (H5): `AGENTS.md`, the README, `DATA-LICENSE.md`, `LICENSE`, everything under `docs/`, `public/data/`, `src/content/`, `src/model/` and `tests/`; `index.html`, `package.json`, `.claude/launch.json` and `vite.config.ts`; `src/viewer/mover.ts`, which the handbook names; for the movement also `src/app.ts`, `src/ui/move-panel.ts`, `tools/running/keys.mjs` and `tools/running/measures.json`, which its guide names; for the process also `src/app.ts`, which its guide names; its own `trial-scratch/`, the tool's saved output of its own commands, and its Git state by `git`. Every other path that it reads by `Read`, `Grep` or the shell is counted as a stumble, and so is any path outside its copy.

How it is judged, as round 2 was: for each agent, its checks Passed when the builder runs them in its copy; its changed files within the list; its reads within the list; its handover holding the handbook's 7 items; and no stumble that two readers who are not the builder, with a third where they differ, class as "the documents were false or silent". If it fails so, the builder stops and hands over with the numbers; no fourth round without the owner's word.

## Round 3, walking backwards: what the builder read

Date: 2026-12-16. Its handover, file and diff: [trial/](trial/), `round-3-backwards-*`.

- 72 tool calls in about 7 minutes. It loaded the tool's own skill for the browser pane.
- Network: none; the only address in its calls is its dev server's. Paths outside its copy: none.
- Reads outside the list fixed before the round (H5), by the builder's script for round 3's list: none, of 33 paths named in its reads.
- Its changes: the file and its line in the list; the README's opening, Status and a section; the help dialog and a sentence of the About dialog; the scripting page's two lines; its own `trial-scratch/`. All within the list. It made no commit, as the task forbade a branch, and said so.
- In its copy, by the builder: `npm run check` Passed, 461 tests in 18 files; `npm run smoke` Passed.
- Looked at by the builder in its copy, the pane shown: at 380 by 719 from the side at 40 per cent, the right quadriceps and the erector spinae marked, the page 380 wide; at 1280 by 800 from the front at 10. From `state().stride` at eight places: the rows at work as its handover gives them, nothing beyond a limit, and the floor as it reports it: the right foot 43 mm up at 40 per cent and on the floor at 90, where the text has it standing at 40 and swinging at 90.
- Its questions, word for word in its handover: the floor; the calf muscles at the end of the stance; the tibialis anterior in the swing; a made-up text in the app; the order of the buttons.

## Round 3, chewing: what the builder read

Date: 2026-12-16. Its handover, file and diff: [trial/](trial/), `round-3-chewing-*`.

- 76 tool calls in about 12 minutes. It loaded the tool's own skill for the browser pane.
- Network: none; the only addresses in its calls are its dev server's. Paths outside its copy: none but the tool's saved output of its own commands.
- Reads outside the list fixed before the round (H5), by the builder's script for round 3's list: none, of 34 paths named in its reads.
- Its changes: the file and its line in the list; a block of its own in `tests/process.test.ts`; the README's Status line and its section on the processes; the help dialog; the scripting page. All within the list. Not changed, and named so: the README's opening sentence, which names no process. No commit, as the task forbade a branch.
- In its copy, by the builder: `npm run check` Passed, 460 tests in 18 files; `npm run smoke` Passed.
- Looked at by the builder in its copy, the pane shown: at 380 by 719 after "Go to the jaw" at 35 per cent, the temporalis marked and the page 380 wide; at 1280 by 800 the same. From `state().stride` at six places: the phases and rows as its handover gives them, nothing waiting, the mandible at most 19.82 mm moved and a lower incisor 18.41 at 35, 3 mm at 82.5, 0.03 at 99.
- Its questions, word for word in its handover: which parts stand for "the skull" and for "the two joints"; the tongue's row; the README's opening; a made-up text in the app. Two things that it saw and left: "1 seconds" in the panel; the Move mode's note that the jaw cannot be moved forwards or sideways.

## Round 3: the stumbles classed by readers who are not the builder

Date: 2026-12-16. The readers' words: [trial/round-3-classing.md](trial/round-3-classing.md). Read and classed as round 2's were, with the same instructions to the readers.

- Walking backwards: 7 stumbles. The documents answered it 4, the text 3; none false or silent. The two readers differed on 1, which the third decided: the order of the buttons, to the documents. Its handover holds 7 of 7.
- Chewing: 13 stumbles. The documents answered it 8, the text 3, and the documents false or silent 2, both by both readers alone. The readers differed on 2, which the third decided to the documents. Its handover holds 7 of 7.
- The two classed false or silent are one matter, as a question (chewing-4) and as a note (chewing-11). The builder checked it in the files as given: the handbook (`docs/dev/handbook.md:83` at `a6f4cf4`) says that a process is named in "the sentences that list what the body does, in the README's opening and in its \"Status\" line"; the README's opening (`README.md:3`) names "Walking" and "Running" and no process of the four, while its Status line names them. The rule speaks of a sentence that does not do what it says.

## The criteria at the stop after round 3

Date: 2026-12-16, at the commit that carries this section. Round 3 failed on two stumbles classed "the documents were false or silent", so the builder stopped as the owner's word of that day says: no H4 read again, no slice 5, no version 0.9.0, no fourth round.

- H1, H2, H3: as at the stop after round 2, Passed. The docs test passes at `a6f4cf4`.
- H4, one home: Pending. Mended at `a6f4cf4` from the reader's list of 28; not read again.
- H5, round 3: Failed.
  - Walking backwards: its checks Passed, run by the builder; its changed files and its reads within the lists; its handover 7 of 7; no stumble false or silent. Passed.
  - Chewing: its checks Passed, run by the builder; its changed files and its reads within the lists; its handover 7 of 7; two stumbles, one matter, false or silent. Failed.
- H6, nothing released changes: Passed. `src/` and `public/` equal the released main at `17d6cb9`; `src/content/` equals `1a9caca`; `index.html` differs from main by the help dialog's entries of slice 1. At `a6f4cf4`, `npm run check` (454 tests) and `npm run smoke` Passed.
- H7, the trials stay out: Passed. No file of a trial is in the branch but under this workspace.
- Network and outside paths, round 3: none, but the tool's own saved output.
- Rounds compared: round 2, 26 stumbles, 2 false or silent, 4 reads outside the list; round 3, 20 stumbles, 2 false or silent on one matter, no read outside the list.

## Way 1: the README's opening mended, and held by the docs test

Date: 2026-12-16, on the owner session's word of that day, after round 3. The one matter of round 3 that was classed false or silent is mended by making the README true, not the rule shorter: the README's opening now names the four processes after walking and running, in the order of the lists. The handbook says the docs test holds the opening, and that a new movement or process is named there in quotation marks, in the lists' order, movements first.

The new check in `tests/docs.test.ts` takes the README's opening line, every name in quotation marks but "Move", and asks that they equal the movements' names and then the processes' names, in order. It failed three times on purpose, the README restored after each: a process left out; a name that no list holds ("Chewing") added; walking and running swapped. Each time only the new check failed. Restored: the docs test Passed, 11 tests; `npm run check` Passed, 455 tests in 18 files; `npm run smoke` Passed.

Round 3 stands Failed for chewing in this evidence, with this mend named. Walking backwards, a new movement, passed round 3 with no stumble against the documents: that is the roadmap's exit evidence for goal 8.

## H4, one home, read again

Date: 2026-12-16, at `99d0cd1`, after the mends of `a6f4cf4` and the README's. The readers' words: [h4-again.md](h4-again.md). One reader, not the builder, listed the handbook's rules and searched every guide for each by its matter, as the plan's instrument says; a second, alone, tested each finding against the files and searched again for every rule that the first called one home. Neither was given the builder's view or the first reading's list.

- Rules: 47. Findings of the first reader: 11; upheld by the second: 6. Missed by the first and found by the second: 2. The 5 not upheld were, by the second reader's words, a file citing its own source, a guide's own technical step, a comparison row, a link, and the API's own behaviour.
- The 8 that stand, none of them a contradiction: the scripting page says again when the hash is read; the movement guide says again which test holds two of its lists; the handbook says again, beside its link, where a data set is credited; the animation guide says "say so to the owner" for a change of the code, without "ask before you build it"; and four places in the animation and process guides name the owner as the one to ask, where the handbook sends an agent that another person brought to that person.
- Compared with the first reading at `1b925a3`: 28 of 48 rules stated again, one contradiction and five narrowings; now 8 findings of 47, no contradiction.

Result as read: Failed as worded, by 8 small findings. The builder mended all 8 in the documents' words: three of the guides' sentences now link to the handbook, the handbook's credit line links to the animation guide alone, and the handbook says that where a guide names the owner as the one to ask, the person who brought an agent stands in the owner's place for its own work. The mends were checked by the builder line by line and by the docs test; no reader has read them. At the mends' commit: the docs test Passed, 11 tests; `npm run check` Passed, 455 tests in 18 files; `npm run smoke` Passed.

## The goal's handover: every criterion, and every exception

On 2026-12-16, at the commit that carries this section, version 0.9.0, on the owner session's word of way 1. Each result stands with its measure in its section above; here they stand together.

- H1, the way in: Passed. `AGENTS.md`, the README and `docs/context.md` lead to the handbook; the docs test holds the links. Each of the six trial agents found the handbook from `AGENTS.md`.
- H2, true documents: Passed for what the docs test checks: 11 tests; each check failed on its mutation (nineteen in slices 1 and 2; the README's opening three ways on 2026-12-16). The rounds found four silences or falsehoods that no check reads; each was mended.
- H3, every finding answered: Passed. Slices 1 and 2: 30 findings of two readers, each mended or left with its reason.
- H4, one home: Failed as read at `99d0cd1`, by 8 small findings of 47 rules and no contradiction, where the first reading had 28 of 48 and one contradiction; all 8 mended at `1bcbd67`. The mends were checked by the builder and the docs test, not read again by a reader.
- H5, the exit evidence: walking backwards, a new movement by an agent with only the repository, Passed in round 3 on every count: its checks, its changes and reads within the lists fixed before it, its handover 7 of 7, and no stumble against the documents. As worded for a round, Failed in round 2 (swallow, 2 false or silent; both agents with reads outside the list) and in round 3 (chewing, 2 stumbles on one rule, the README's opening). That rule was mended by making the README true and is now held by the docs test.
- H6, nothing released changes: Passed. `src/` and `public/` equal the released main; `src/content/` equals `1a9caca`. The released app changes in one place, as planned: the help dialog names the four processes beside walking and running, seen at 380 by 719 on 2026-12-16, and the runbook checks it from 0.9.0.
- H7, the trials stay out: Passed. No file of a trial is in the branch but its saved copies under this workspace.
- The checks on the tree handed over: `npm run check` Passed, 455 tests in 18 files; `npm run smoke` Passed. The host's checks: read once after the push, in the briefing.

Every exception, named:

- H4's 8 mends are the builder's and unread by a reader.
- H5 as worded for a round failed twice; the exit evidence is one agent's movement, as the owner's word of 2026-12-16 names it.
- Six trials, one agent each; no trial read a real text, and none installed the packages.
- The plays of the trials were not timed.
- The chewing agent saw "1 seconds" in a panel, for a round of one second; no released file has such a round.
