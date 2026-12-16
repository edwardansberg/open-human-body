# The agent handbook: evidence

What was read, done and measured, slice by slice. The [work record](/docs/progress-agent.md) carries the summary; the [plan](plan.md) the criteria.

## What the documents were found to be

Date: 2026-12-16. Read at `1a9caca` with the closeout of goal 7 uncommitted, by one read-only sub-agent of the builder's, told to report only what it had checked against a file. Its report is not the builder's check. The builder checked these against the files on the same day: the test that refuses "set by reckoning" (`tests/movement.test.ts`, the line that holds a range's source to five forms); the example of `ground` in the animation guide, 0 to 39, where `running.json` has 0 to 36; the help dialog in `index.html`, which names no process; `AGENTS.md`, which links neither the README nor `docs/dev/`; every axis of the model with its pair, held by `tests/movement.test.ts`; the stride's bounds of 0.2 and 5 seconds in `tests/stride.test.ts`; ids unique across animations and processes in `tests/process.test.ts`; the hand-kept list of fourteen kinds of joint. The rest is the sub-agent's and is checked again in slice 1 before anything is changed.

### The way in

- The README's "For developers and AI agents" links every guide, the architecture, the scripting page, the data pipeline, the data sources and `AGENTS.md`. It does not link `docs/context.md`.
- `AGENTS.md` sends an agent to the work record and to `docs/context.md`; `docs/context.md` has one link onward, "Map and rules", to the architecture, whose "Where to change what" links the guides. Three steps, and the middle one does not say "how to add things".
- `docs/dev/gray-passages.md` is reached only from the movement guide. "The owner", whom three guides tell an agent to ask, is defined only in `docs/context.md`, which only the movement guide links.
- `AGENTS.md` names `docs/security/`, which does not exist.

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
- A download is the human's (`docs/context.md`, `docs/data-sources.md`); `docs/dev/data-pipeline.md` says "the owner's word". Nothing says whether fetching a text to read it is a download.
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
- Earlier trials: the movement guide on 2026-12-02 (the wrist's sideways movement, taken into the app) and on 2026-12-04 (the knee's turn, passed with a qualification: the agent read the build's code); the animation guide on 2026-12-04 (marching on the spot, invented text, not shipped). The process guide and the place guide were never tried. No guide has been tried in its current form.
- Tests that hold a new file without the agent writing one: for an animation, `tests/stride.test.ts` over the list; for a process, `tests/process.test.ts` over the list, and the guide asks for one list of the parts that the text names; for a place, `tests/navigation.test.ts` and `tests/data.test.ts`.
