# Handbook

The one page to read first if you are an agent, or a person, who is to add to this app or change it and has only this repository. It says how to install and run the app, which guide fits your change, whose word each step needs, which texts you may use, how to look at what you made, which documents to bring up to date, and what to hand over. The guides then say how to write the change itself.

[AGENTS.md](../../AGENTS.md) says how work moves in this repository: the work record, the plan, the checks, the publishing. This page does not repeat it.

## Install and run

You need Node.js 22.12 or newer and Git. `node --version` shows the version. The same commands work on Windows, macOS and Linux; for every pull request the host's checks run `npm ci`, `npm run check` and `npm run smoke` on all three.

```
npm ci            # installs exactly the packages of package-lock.json; npm install also works
npm run check     # the type check, every test and the production build
npm run smoke     # serves that build and fetches the page and every model file; run it after check
npm run dev       # the app at http://localhost:5173 until you stop it
```

- `npm ci` and `npm install` download the project's packages from the npm registry. If your packages are already there (`node_modules/`), you need neither.
- `npm run check` and `npm run smoke` are the required checks: a change is not done while one fails.
- `npm run check` prints one warning from the build that you did not cause: "Some chunks are larger than 900 kB after minification". The app's one bundle is about 1.1 MB, over the limit that `vite.config.ts` sets, before any change of yours. It is not a failure; a warning of any other kind is yours to read.
- `npm run smoke` starts a server of its own for the built site at `http://127.0.0.1:4173`, or at the next free port if that one is taken, and stops it when it is done. It needs no port of yours and leaves no server running.
- `npm run dev` prints the address it serves. If port 5173 is taken it takes the next one and prints that; `npm run dev -- --port 5180 --strictPort` asks for a port and stops if it is taken. The server runs until you stop it: Ctrl+C in its terminal, or stop the process you started.
- One test file alone: `npx vitest run tests/stride.test.ts`.
- `.claude/launch.json` names the dev server for a tool that starts it by name (`open-human-body`, port 5173 with `--strictPort`: it stops if the port is taken).

## Which guide

- A predefined movement that repeats, such as walking or running: [add-an-animation.md](add-an-animation.md). One data file, one line in a list, and the documents that name every movement.
- A process of the body that repeats, such as breathing or the heart's beat: [add-a-process.md](add-a-process.md). One data file, one line in a list, and the documents that name every process.
- A movement of a joint in the Move mode, or a new joint: [add-a-movement.md](add-a-movement.md). A table, and for a new movement a new axis measured by the build.
- An entry of the "Places" list: [add-a-place.md](add-a-place.md), the smallest change.
- The model's data: [data-pipeline.md](data-pipeline.md). How the app is put together and where everything else is changed: [architecture.md](architecture.md). Driving the app from a script: [scripting-api.md](scripting-api.md).

Something that a guide says a file cannot say is a change of the code: say so and ask before you build it.

## Whose word each step needs

The roles are in [docs/context.md](../context.md#standing-working-agreement): the human; the owner, a session that the human appointed and that acts for them; the builder, the agent that does this repository's own work. [AGENTS.md](../../AGENTS.md) says that only the human's own message grants permission; the human's message in `docs/context.md` makes the owner's approval, acceptance and word to merge and release the human's, so in this repository "the owner's word" is that. `AGENTS.md` also says what the builder does without asking.

- A new movement, process, place or joint is a new outcome: it needs the owner's word before you begin. A task from the owner that names what to add, and the texts to use, is that word for what it names; ask for anything beyond it. Whether the work runs as a workstream with a plan for approval is the task's to say. If it says nothing, one new file of a movement, a process or a place, with its line in a list, its test where the guide asks, and the documents below, is the small change of `AGENTS.md`: inspect, change, verify, report, and the report is your handover. A small change leaves the work record and the briefing as they are: they belong to the workstream that is active, if any. A new joint or axis changes the model's data and is never that: it needs a plan.
- Committing, for every kind of change: on a branch of its own, never on the default branch. If the task forbids a branch or a commit, leave the change uncommitted in the working tree and say so in the handover.
- A new text or source, of any kind: the owner's word before you read it for the app. When you ask, name its author, title, year, where it can be read, and what its licence allows. Gray's book, the app's textbook, needs no asking for any kind of change, and StatPearls needs none as a text of today (below).
- A download beyond the files that [data sources](../data-sources.md) names, a data set included: the human's word, which you ask the owner for.
- Searching and reading the web: the builder may search the web and read pages to find sources, and write what it finds into the workstream's notes: each source with its title, authors, year, place, licence and passage, and the numbers and facts taken from it in the builder's own words, a short quote where the exact words matter. The human's words of 2026-12-17, through the owner session, answering whether the builder may search the web and read pages to find sources: "yes, of course, it can even save the found relevant data in the notes or conspectus or something like that." Still not covered, and the human's through the owner: downloading a file into or beside the repository, such as a data set, a PDF or a copy of a page; and keeping a whole copy of a text that has no open licence. Nothing of a text goes into a file of the app before the owner approves that text (the rule of a new text, above). Any other agent asks before it fetches anything from the network, a page to read included. The project's own packages: the builder installs them from their official sources, as the agreement allows; any other agent asks before `npm ci` or `npm install`.
- Accepting a result, merging, releasing, deploying: the owner's. Spending money, deleting what cannot be restored, anything outside this repository and its public site, a change of purpose or licence, and version 1.0: the human's.
- A text whose licence does not allow a copy: its facts in your own words, cited by section or page, and no sentence, table or figure of it in the repository. A copy of an openly licensed text needs the owner's word as well.

If you were brought by another person and are not this repository's builder, ask that person about your own work: they decide it, and every "ask" on this list goes to them. Where a guide says to ask the owner, or that a step of your work needs the owner's word, that person stands in the owner's place for you. Nothing of it enters this repository except by a pull request, which the owner decides on, as it decides on every pull request of this repository's own work ([docs/context.md](../context.md#standing-working-agreement)).

If nobody answers a question that one of these steps needs, do not take the step: leave it out, say so in your handover, and finish what does not need it.

## Texts

- Gray, "Anatomy of the Human Body", 20th edition, 1918, public domain: the app's textbook, for every kind of change, read in the Internet Archive's item `anatomyofhumanbo1918gray`. Passages already read, quoted: [gray-passages.md](gray-passages.md); the movement guide says when one of them may stand in for your own reading, and your handover then says so.
- StatPearls: a text of today, read through Europe PMC's public interface because the NCBI Bookshelf refuses automated readers. In a table of movements and in a predefined movement it is read to compare only; in a process it may stand beside Gray.
- OpenStax "Anatomy and Physiology": do not read it at all, to compare or otherwise; its pages say that the book may not be taken into language models without its publisher's permission. Since version 0.16.0 no row names it: goal 15 carried the 24 rows that did over to StatPearls. Dated notes in [gray-passages.md](gray-passages.md) still name it, as the record of what was read in goals 4 and 5.
- The texts that each file of the app rests on are named in the file, under `sources`, and in the README.
- Read every passage yourself, in your session. Do not write from memory, however sure you are. A site that answers an automated reader with a refusal or a check for robots is left alone: say so, and do not go around it.

## Look at what you made

The tests check the rules of a file. They do not see the picture: look at it.

With a browser:

- Start `npm run dev` and open the address it prints. A tool that drives a browser for you can start the server by the name in `.claude/launch.json`.
- Two window sizes: 380 by 719 pixels, the window that the owner looks in, and a wide one, such as 1280 by 800. Your tool's command for the window's size sets them; in a browser of your own, its developer tools do.
- The state: in the page, `const app = await window.ohbReady`, then `app.state()`. The guides say what each field holds: `state().stride` for a movement or a process, `state().move` for the Move mode. [scripting-api.md](scripting-api.md) lists every call. A call that waits, such as `await app.chooseAnimation(…)`, resolves when its work is done; after it, and after a call that does not wait, such as `app.setStride(35)`, the numbers of `app.state()` are already true: read them at once.
- A picture, and the page's own text: these follow only once a frame has been drawn. Take the picture with your tool's screenshot, and read the panel's or the legend's words after a frame (`await new Promise(requestAnimationFrame)`). A browser draws little or nothing in a window that is hidden or minimised (a hidden pane of a tool may draw about one frame a second, and a call that waits may then wait long): show the window before you take a picture, and take no times from a hidden window.
- A link holds what is shown, such as `http://localhost:5173/#layers=skeleton,muscles&move=rest&stride=walking:35`. It is read when the page loads: pasted into a tab that already shows the app, it changes nothing until you reload.

Without a browser:

- The model's code, `src/model/` and `src/content/`, runs in Node without a browser, by a [rule of the code](architecture.md#rules-of-the-code). A test file of your own in `tests/` can print what a file gives: the angle of every joint at a place of a stride, the rows at work, where a process's curves stand. For the angles, as `tests/stride.test.ts` does: read `public/data/joints.json`, make `has(jointId, axis)` from it, then `poseAt(sortTracks(animation, has), at)` (`src/model/stride.ts`). Run it with `npx vitest run` and the file's name, and delete it when you are done, or keep it as a test.
- What only the browser gives is the picture. The numbers of `app.state()`, such as a stride's `clearance` and a process's `moved`, are easiest read there; without it the tests show how to load the model's meshes in Node and turn them (`tests/tear.test.ts`, with `Mover` from `src/viewer/mover.ts`), and how a process's changes run on plain arrays of points (`tests/changes.test.ts`). Without a browser you cannot set a limit of a joint "by eye", nor a stride's time by a look: the guides say what to write then. Say in your handover what you could not look at.

## What to bring up to date

A new movement, process or joint is named in more places than its own file. `tests/docs.test.ts` holds some of them to the app's lists: the README's opening, which names every movement and every process in the order of the lists, the README's headings of the movements and its names of the processes, the help dialog's entries, the scripting page's ids, the guides' lists of joints, and the README's count of rows where the textbooks differ. The others no test holds: read them.

- A predefined movement: its line in `src/content/animations.ts`, whose order is the order of the buttons; a section of its own in the README, named as the file's `name`, in the same order among the movements' sections, before "Processes of the body"; an entry `<dt>` with its name in the help dialog of `index.html`, in the same order; its id in the `chooseAnimation` line of [scripting-api.md](scripting-api.md), and a link to it in that page's `stride` line. A data set whose licence asks for credit: also the places that [add-an-animation.md](add-an-animation.md) names.
- A process: its line in `src/content/processes.ts`, whose order is the order of the buttons under "Processes"; its name in the README's first sentence of "Processes of the body", in the order of the list, and a line of what it is and is not; an entry `<dt>` in the help dialog, in the same order; its id in the `chooseAnimation` line of the scripting page, and a link to it in that page's `stride` line.
- For either: its name, in quotation marks, in the README's opening, in the order of the lists, movements first; and the sentences that list what the body does, in the README's "Status" line and, where its texts are named there, the About dialog of `index.html`. No test holds these last two: read them.
- A joint or an axis: the lists that [add-a-movement.md](add-a-movement.md), step 7, names.
- A count that changes, such as the rows where the textbooks differ: where the guide says.

## Your notes and your handover

The field notes that `docs/context.md` asks for are the builder's, for its test of the framework; another agent writes what it would note into its handover.

Keep your notes, such as the list of parts that a text names, in a file of your own: in a workstream, in its workspace, the folder that the [plan playbook](../framework/plan.md) names; otherwise where the person who gave you the task says, and outside `src/` and `public/`.

The handover is what you tell the owner, or the person who gave you the task, when you are done or have to stop. Each guide says what its kind of change adds. Every handover holds:

- what you changed, by file, and what you did not change that the task named;
- the checks and their results, each as Passed, Failed, Skipped or Pending: `npm run check`, `npm run smoke`, and what you looked at;
- the texts, and that you read each passage yourself; what you could not read, and why;
- how much rests on a text and how much you set yourself, each of the latter by name;
- what you looked at in the app, at which window sizes, and what you did not try;
- every question that you could not get answered, and what you left out because of it;
- what the drawing does not show.

Nobody trained in anatomy checks these files before a user sees them. What you write is what the user reads.
