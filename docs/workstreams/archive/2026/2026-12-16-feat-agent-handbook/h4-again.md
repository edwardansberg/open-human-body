# H4 read again: the readers' words

Date: 2026-12-16, at `99d0cd1`. Written by the builder's script from the readers' returns, word for word; the readers' words, not the builder's. One reader listed every rule of the handbook and searched every guide for each by its matter; a second reader, alone, tested each finding against the files and searched again for each rule that the first called one home. Workflow run `wf_821717e0-446`.

At the close, 2026-12-16, relative links inside quoted lines were made root-relative so that they resolve from the archive; no word changed.

Rules: 47. Findings of the first reader: 11; upheld by the second: 6. Found by the second and missed by the first: 2.

## The rules

1. You need Node.js 22.12 or newer and Git. The same commands work on Windows, macOS and Linux, and the host runs npm ci, check and smoke on all three for every pull request. (docs/dev/handbook.md:9)
2. The four commands and what each does: npm ci installs the lockfile's packages (npm install also works), check runs the type check, the tests and the build, smoke runs after check, and dev serves the app at localhost:5173. (docs/dev/handbook.md:11-16)
3. npm ci and npm install download from the npm registry. If node_modules/ is already there, you need neither. (docs/dev/handbook.md:18)
4. npm run check and npm run smoke are the required checks. A change is not done while one of them fails. (docs/dev/handbook.md:19)
5. The 'chunks larger than 900 kB' warning is not yours and is not a failure. Any other warning is yours to read. (docs/dev/handbook.md:20)
6. smoke starts its own server at 127.0.0.1:4173 or the next free port, stops it when done, and leaves nothing running. (docs/dev/handbook.md:21)
7. dev prints its address and takes the next port if 5173 is taken. --port with --strictPort asks for a port and stops if it is taken. The server runs until you stop it. (docs/dev/handbook.md:22)
8. To run one test file alone: npx vitest run <file>. (docs/dev/handbook.md:23)
9. .claude/launch.json names the dev server 'open-human-body' (port 5173, --strictPort) for tools that start a server by name. (docs/dev/handbook.md:24)
10. Which guide fits which change: movement, process, Move-mode movement or joint, place, data, architecture, scripting. (docs/dev/handbook.md:28-32)
11. Something a guide says a file cannot say is a change of the code: say so and ask before you build it. (docs/dev/handbook.md:34)
12. The roles are human, owner and builder. Only the human's message grants permission, and in this repository the owner's word stands for the human's. (docs/dev/handbook.md:38)
13. A new movement, process, place or joint is a new outcome and needs the owner's word before you begin. A task that names what to add and which texts to use is that word for what it names. Ask for anything beyond it. (docs/dev/handbook.md:40)
14. The task decides whether the work runs as a workstream. If it says nothing, one new file with its list line, its test and the documents is the small change of AGENTS.md: inspect, change, verify, report, and the report is the handover. It leaves the work record and the briefing alone. (docs/dev/handbook.md:40)
15. A new joint or axis changes the model's data. It is never a small change and needs a plan. (docs/dev/handbook.md:40)
16. Commit on a branch of its own, never on the default branch. If the task forbids a branch or a commit, leave the change uncommitted and say so in the handover. (docs/dev/handbook.md:41)
17. A new text or source needs the owner's word before you read it for the app. When you ask, name the author, title, year, where it can be read and what its licence allows. Gray needs no asking, and StatPearls needs none as a text of today. (docs/dev/handbook.md:42)
18. A download beyond the files that data-sources names, a data set included, needs the human's word, which you ask the owner for. (docs/dev/handbook.md:43)
19. Ask before you fetch anything from the network, a page to read included, Gray too. Where a guide says where a text can be read, it tells you what to ask for. The builder may install the project's packages from their official sources; any other agent asks before npm ci or npm install. (docs/dev/handbook.md:44)
20. Accepting, merging, releasing and deploying are the owner's. Spending, irreversible deletion, anything outside the repository, a change of purpose or licence, and version 1.0 are the human's. (docs/dev/handbook.md:45)
21. A text whose licence does not allow a copy: its facts in your own words, cited by section or page, and no sentence, table or figure of it. A copy of an openly licensed text needs the owner's word too. (docs/dev/handbook.md:46)
22. An agent brought by another person asks that person about its own work: they decide it, and every 'ask' goes to them. Nothing enters the repository except by a pull request, which the owner decides on. (docs/dev/handbook.md:48)
23. If nobody answers a question that a step needs, do not take the step: leave it out, say so in the handover, and finish the rest. (docs/dev/handbook.md:50)
24. Gray 1918 (public domain) is the textbook, read in the Internet Archive item anatomyofhumanbo1918gray. Passages already read are in gray-passages.md. The movement guide says when one may stand in for your own reading, and the handover then says so. (docs/dev/handbook.md:54)
25. StatPearls is read through Europe PMC. In a table of movements and in a predefined movement it is read to compare only; in a process it may stand beside Gray. (docs/dev/handbook.md:55)
26. Do not read OpenStax at all. Rows that name it stand until the owner decides (TD-006). (docs/dev/handbook.md:56)
27. The texts each file rests on are named in the file under 'sources', and in the README. (docs/dev/handbook.md:57)
28. Read every passage yourself, in your session, never from memory. A site that refuses automated readers is left alone: say so and do not go around it. (docs/dev/handbook.md:58)
29. The tests do not see the picture: look at it. (docs/dev/handbook.md:62)
30. Start npm run dev and open the address it prints. A tool may start the server by its launch.json name. (docs/dev/handbook.md:66)
31. Look at two window sizes: 380 by 719 and a wide one such as 1280 by 800. (docs/dev/handbook.md:67)
32. Read the state with ohbReady and app.state(). A waiting call resolves when its work is done. After it, and after a call that does not wait, the state's numbers are already true. (docs/dev/handbook.md:68)
33. The picture and the page's text follow only once a frame is drawn: take a screenshot, and read text after requestAnimationFrame. A hidden window draws little, and a waiting call may then wait long: show the window before a picture, and take no times from a hidden window. (docs/dev/handbook.md:69)
34. A link is read when the page loads. Pasted into a tab that already shows the app, it changes nothing until you reload. (docs/dev/handbook.md:70)
35. Without a browser, src/model and src/content run in Node: a test file of your own can print what a file gives (the angle recipe is given). Run it with npx vitest run, and delete it or keep it as a test. (docs/dev/handbook.md:74)
36. Only the browser gives the picture. tear.test and changes.test show the Node alternatives. Without a browser you cannot set a limit by eye or a stride's time by a look, and the guides say what to write then. Say in the handover what you could not look at. (docs/dev/handbook.md:75)
37. A new movement, process or joint is named in more places than its own file. docs.test holds some of them (including the guides' lists of joints and the README's count of differing rows); read the others. (docs/dev/handbook.md:79)
38. The documents a predefined movement must bring up to date. For a data set whose licence asks for credit, also DATA-LICENSE.md, data-sources and the About dialog, as add-an-animation says. (docs/dev/handbook.md:81)
39. The documents a process must bring up to date. (docs/dev/handbook.md:82)
40. For either a movement or a process: its name in the README's opening in list order, and the README Status line and About dialog sentences, which no test holds. (docs/dev/handbook.md:83)
41. A joint or an axis: the lists that add-a-movement step 7 names. (docs/dev/handbook.md:84)
42. A count that changes is corrected where the guide says. (docs/dev/handbook.md:85)
43. The field notes are the builder's. Another agent writes what it would note into its handover. (docs/dev/handbook.md:89)
44. Keep notes in a file of your own: in a workstream, in its folder; otherwise where the task giver says, outside src/ and public/. (docs/dev/handbook.md:91)
45. The handover is what you tell the owner or the task giver when you are done or have to stop. Each guide says what its kind of change adds. (docs/dev/handbook.md:93)
46. Every handover holds: changes by file and what the task named that you did not change; checks as Passed, Failed, Skipped or Pending; the texts and that you read each passage yourself; what rests on a text and what you set, by name; what you looked at, at which sizes, and what you did not try; unanswered questions and what you left out; what the drawing does not show. (docs/dev/handbook.md:95-101)
47. Nobody trained in anatomy checks these files before a user sees them. What you write is what the user reads. (docs/dev/handbook.md:103)

## The findings

### F1, rule 34, restated: upheld

- Handbook: docs/dev/handbook.md:70 "It is read when the page loads: pasted into a tab that already shows the app, it changes nothing until you reload."
- Guide: docs/dev/scripting-api.md:29 "Changing only the hash does not reload the page. Call `location.reload()` afterwards, or use the methods below." (with docs/dev/scripting-api.md:14 "The page keeps its shareable state in the hash and reads it on load:")
- First reader: Both say the same thing in other words: a link or hash is read only on load, and a change to it needs a reload. scripting-api does not link to the handbook for this. The hash format and the methods belong to scripting-api, but the reload rule now has two homes.
- Second reader: It holds, weakly. handbook.md:70 says a link "is read when the page loads: pasted into a tab that already shows the app, it changes nothing until you reload." scripting-api.md:14 says "reads it on load" and scripting-api.md:29 says "Changing only the hash does not reload the page. Call `location.reload()` afterwards". Both state the same fact, that the hash is read only on load and a change needs a reload, and neither links to the other. The hash's keys and the methods belong to scripting-api; this load-and-reload rule now has two homes.

### F2, rule 24, restated: not upheld

- Handbook: docs/dev/handbook.md:54 "Gray, "Anatomy of the Human Body", 20th edition, 1918, public domain: the app's textbook, for every kind of change, read in the Internet Archive's item `anatomyofhumanbo1918gray`."
- Guide: docs/dev/gray-passages.md:3 "What Gray, "Anatomy of the Human Body", 20th edition, 1918 (public domain; full text on the Internet Archive, item `anatomyofhumanbo1918gray`) says on the movements of each joint, as read on 2026-12-02."
- First reader: The guide states again the edition, the public-domain status and where Gray is read, instead of linking. This is weak: the line can also be read as the notes file citing its own source, which the criterion allows.
- Second reader: gray-passages.md:3 is the notes file citing the source of its own quotations: edition, status and the Internet Archive item, with the date read. That is the file's own matter. It states no rule about which textbook to use or how to read it, and it gives no instruction.

### F3, rule 15, restated: not upheld

- Handbook: docs/dev/handbook.md:40 "A new joint or axis changes the model's data and is never that: it needs a plan."
- Guide: docs/dev/add-a-movement.md:89 "A new axis or a new joint changes `public/data/joints.json`, so the model gets a new revision." (also docs/dev/add-a-movement.md:7 "A new movement is a new axis or a new joint: the second way, with `npm run data:joints` and a new revision of the model.")
- First reader: Both hold the same fact: a new joint or axis changes the model's data. The handbook draws the consequence (it needs a plan). The guide states the fact again and does not link to that consequence. Each file has half of the rule.
- Second reader: add-a-movement.md:89 ("A new axis or a new joint changes `public/data/joints.json`, so the model gets a new revision.") and :7 describe what the guide's own procedure does technically: which file changes, and `npm run data:joints`. The handbook rule at handbook.md:40 is the authority consequence, "never that: it needs a plan". The guide neither repeats that consequence nor narrows or contradicts it. A missing link is not a second home.

### F4, rule 37, restated: upheld

- Handbook: docs/dev/handbook.md:79 "the guides' lists of joints, and the README's count of rows where the textbooks differ. The others no test holds: read them."
- Guide: docs/dev/add-a-movement.md:111 "A new joint or axis goes into two more lists, which `tests/docs.test.ts` holds to the tables: the joints and axes in [add-an-animation.md](/docs/dev/add-an-animation.md) ("`tracks`") and the joints in [scripting-api.md](/docs/dev/scripting-api.md)." and docs/dev/add-a-movement.md:85 "correct the number of such rows in the README's section "Moving the body", which `tests/docs.test.ts` holds to the tables' count"
- First reader: Both files say that docs.test holds the guides' lists of joints and the README's count of differing rows. The handbook delegates these to the guide (lines 84 and 85: 'the lists that add-a-movement.md, step 7, names'; 'where the guide says') but also names them itself in line 79. The rule, which affects one kind of change only, therefore has two homes.
- Second reader: Both files state the same fact. handbook.md:79 says `tests/docs.test.ts` holds "the guides' lists of joints, and the README's count of rows where the textbooks differ". add-a-movement.md:111 says "which `tests/docs.test.ts` holds to the tables", and :85 says the README count is one "which `tests/docs.test.ts` holds to the tables' count". This is a one-kind rule, and the handbook itself names the guide as its home (handbook.md:84-85). So the extra copy is on the handbook's side (line 79), not the guide's. Either way the rule has two homes.

### F5, rule 38, restated: upheld

- Handbook: docs/dev/handbook.md:81 "A data set whose licence asks for credit: also `DATA-LICENSE.md`, [data sources](/docs/data-sources.md) and the About dialog, as [add-an-animation.md](/docs/dev/add-an-animation.md) says."
- Guide: docs/dev/add-an-animation.md:21 "A data set (measured curves as files) whose licence asks for credit is named with its authors, its title, its address, its licence with the licence's address, and what you changed, in four places: your file's `sources`, `DATA-LICENSE.md`, `docs/data-sources.md` and the About dialog."
- First reader: The handbook links to the animation guide as the home of this one-kind rule, but also lists the places itself. The places to credit a data set are therefore stated in both files.
- Second reader: handbook.md:81 lists the places to credit a data set ("also `DATA-LICENSE.md`, [data sources] and the About dialog") and then says "as add-an-animation.md says". add-an-animation.md:21 lists the same places with their details. This is a one-kind rule that may live in the guide, so the duplicate is the handbook's own list; the handbook should only link. The list of places stands in two files.

### F6, rule 25, widened: not upheld

- Handbook: docs/dev/handbook.md:55 "In a table of movements and in a predefined movement it is read to compare only; in a process it may stand beside Gray."
- Guide: docs/dev/add-a-movement.md:28 "A muscle or ligament that today's text names for the movement and Gray does not gets a row of its own; step 4 of the next section says how, and it holds for both ways of adding." and docs/dev/add-a-movement.md:85 "A row for a muscle or ligament that today's book names and Gray does not is a row like any other, with `today.differs`"
- First reader: The handbook says a text of today, in a table of movements, is read to compare only. The guide has it create new rows, for parts Gray does not name. Those rows are marked as differing, but they rest on the text of today alone. That is wider than 'compare only', unless 'compare' is read to include adding rows that are flagged as differing.
- Second reader: add-a-movement.md:85 gives such a row a `source` that rests on Gray ("Gray 1918, p. <page>: does not name it for this movement; "). It carries `today.differs`, and the app marks the part as "1918 and today differ", not as a fact (:27). The row records the result of a comparison; nothing is taken from today's text as fact. That fits "read to compare only" (handbook.md:55).

### F7, rule 11, narrowed: upheld

- Handbook: docs/dev/handbook.md:34 "Something that a guide says a file cannot say is a change of the code: say so and ask before you build it." and docs/dev/handbook.md:48 "If you were brought by another person and are not this repository's builder, ask that person about your own work: they decide it, and every "ask" on this list goes to them."
- Guide: docs/dev/add-an-animation.md:218 "If your texts name no muscle for a stretch, do not invent a row: say so to the owner, because the app must then first learn to keep the look."
- First reader: This is a case a file cannot say: the app must first change. The guide restates the handbook's rule in other words, but only as 'say so to the owner'. It leaves out 'ask before you build it'. It also sends the question to the owner, where the handbook sends an outside agent's questions to the person who brought it. The case is not in the guide's 'What a file cannot say' list (lines 228-231), so the guide's link at line 233 does not cover it.
- Second reader: add-an-animation.md:218 names a case that needs a change of the code ("the app must then first learn to keep the look"). It is not in the guide's list at :228-231, so the link at :233 does not cover it. The guide gives its own rule in other words, "say so to the owner". That leaves out handbook.md:34's "ask before you build it", and it fixes the owner as addressee where handbook.md:48 sends an outside agent's asks to its own person. This is narrowed.

### F8, rule 22, narrowed: upheld

- Handbook: docs/dev/handbook.md:48 "If you were brought by another person and are not this repository's builder, ask that person about your own work: they decide it, and every "ask" on this list goes to them."
- Guide: docs/dev/add-an-animation.md:209 "If the app has the group nowhere, ask the owner."
- First reader: The guide names the owner as the one to ask. The handbook says an agent brought by another person asks that person, who decides its work. The guide leaves out that case.
- Second reader: add-an-animation.md:209 says "If the app has the group nowhere, ask the owner." That is a question about the agent's own work. handbook.md:48 says an agent brought by another person asks that person: "they decide it". By naming the owner alone, the guide leaves out that case. This is narrowed.

### F9, rule 22, narrowed: upheld

- Handbook: docs/dev/handbook.md:48 "If you were brought by another person and are not this repository's builder, ask that person about your own work: they decide it, and every "ask" on this list goes to them."
- Guide: docs/dev/add-an-animation.md:143 "look for a text that states it, and ask the owner before you change a number." and docs/dev/add-an-animation.md:156 "A track may pass a limit only when both of these hold, and only after the owner has said yes to that track. Ask before you build it, with the numbers; do not decide it yourself and report it afterwards."
- First reader: Same pattern as F8: the asks go to the owner by name, and the handbook's case of an agent brought by another person is left out. The rule at line 156 is specific to animations and may properly live in that guide, but who is asked should follow the handbook. Arguably the owner keeps the last word through the pull request (handbook line 48).
- Second reader: It holds clearly for add-an-animation.md:143: "ask the owner before you change a number" is a question about the agent's own work, which handbook.md:48 sends to the bringing person. For :156 ("only after the owner has said yes to that track. Ask before you build it") and the same rule at :144 ("only with the owner's yes"), it holds more weakly. The owner's yes to a limit pass may count as a stricter one-kind rule that lives in that guide, since the owner decides every pull request. Even so, the guide does not say whom an outside agent asks before building.

### F10, rule 18, narrowed: not upheld

- Handbook: docs/dev/handbook.md:43 "A download beyond the files that [data sources](/docs/data-sources.md) names, a data set included: the human's word, which you ask the owner for." and docs/dev/handbook.md:44 "Fetching: ask before you fetch anything from the network, a page to read included."
- Guide: docs/dev/data-pipeline.md:117 "Another source of data is a new download; whose word a download needs is in the [handbook](/docs/dev/handbook.md#whose-word-each-step-needs)." with docs/dev/data-pipeline.md:134 "`data:inventory` and `data:export` need Blender from https://www.blender.org/download/ (checked with 4.5 LTS)." and docs/dev/data-pipeline.md:122 "npm run data:fetch      # downloads about 230 MB into .cache/ and checks each file"
- First reader: The guide applies the handbook's download rule only to 'another source of data'. It then directs a Blender download, which is beyond the files data-sources names and outside the repository, and a network fetch of about 230 MB, with no ask and no link. The handbook's rules cover every download beyond data-sources and every fetch from the network.
- Second reader: The line numbers are wrong: the passages are at data-pipeline.md:5, :10 and :22, and the file has 103 lines. In substance, data-pipeline.md:5 ("Another source of data is a new download; whose word a download needs is in the [handbook](/docs/dev/handbook.md#whose-word-each-step-needs).") is a link. `data:fetch` (:10) downloads the files that data sources names, so rule 18 does not require the human's word for it. The Blender line (:22) states a prerequisite, not a rule. The guide fails to link to the fetch rule (handbook.md:44) next to its commands. That is a missing link, not a restatement, narrowing or contradiction.

### F11, rule 33, contradicts: not upheld

- Handbook: docs/dev/handbook.md:69 "A browser draws little or nothing in a window that is hidden or minimised (a hidden pane of a tool may draw about one frame a second, and a call that waits may then wait long): show the window before you take a picture, and take no times from a hidden window."
- Guide: docs/dev/scripting-api.md:82 "Flights are timed by the clock. `whenLoaded()` and `state()` finish a flight whose time is over, so a script does not hang when the browser draws no frames, as in a background tab."
- First reader: This one is borderline. Both speak of scripts in a window that draws no frames. The handbook warns that waiting calls may wait long and that times there are void. The guide says a script does not hang in a background tab, which is true only of flights with whenLoaded and state. Read loosely, the guide's reassurance is incompatible with the handbook's caution. Read strictly, it is narrower API behaviour and fits.
- Second reader: scripting-api.md:82 states narrow behaviour of the API: `whenLoaded()` and `state()` finish a flight whose time is over. That is the guide's own matter. It does not say other waiting calls return promptly in a hidden window, nor that times taken there are valid. So it is compatible with handbook.md:69's warning that "a call that waits may then wait long" and "take no times from a hidden window".

## Missed by the first reader, found by the second

### Rule 22, narrowed

- Handbook: docs/dev/handbook.md:48 "If you were brought by another person and are not this repository's builder, ask that person about your own work: they decide it, and every "ask" on this list goes to them."
- Guide: docs/dev/add-a-process.md:21 "A named part that your drawing cannot show at work may stay out of `takesPart` only on the owner's word, as the chest's muscles of the deep breath do"
- Second reader: This is the same pattern as F8 and F9. The guide names the owner as the only one whose word allows the step, and it leaves out the handbook's case of an agent brought by another person, who decides that agent's work. The owner still decides at the pull request, so this is a narrowing of who gives the word first, not a contradiction.

### Rule 22, narrowed

- Handbook: docs/dev/handbook.md:48 "If you were brought by another person and are not this repository's builder, ask that person about your own work: they decide it, and every "ask" on this list goes to them."
- Guide: docs/dev/add-an-animation.md:144 "Only a measure may go further, only with the owner's yes, and only where the track says so"
- Second reader: F9 does not cite this line; it is the same rule as add-an-animation.md:156. Only the owner's yes is named, and the guide is silent on whom an agent brought by another person asks before it builds. This is weak: the owner's yes to a limit pass may count as a stricter rule of this kind of change only.
