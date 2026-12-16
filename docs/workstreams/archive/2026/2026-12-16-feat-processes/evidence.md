# The body's processes: evidence

What was done and measured, slice by slice. The [record](/docs/workstreams/archive/2026/2026-12-16-feat-processes/workstream.md) carries the summary; the [plan](/docs/workstreams/archive/2026/2026-12-16-feat-processes/plan.md) the criteria.

## Slice 0

### OpenStax: out of the guides, and what of it stands in the repository

The owner session, 2026-12-15: "OpenStax: no source, and no further reading of it, to compare or otherwise, until the human says otherwise." Done on 2026-12-15, by the builder, on the tree of `80c21a2`.

Taken out:

- `docs/dev/add-an-animation.md`, the guide for a movement's file: it named OpenStax and StatPearls as the two texts to compare with. It now names StatPearls alone and says that OpenStax is not read at all, with the reason in one line.
- `docs/dev/add-a-movement.md`, the guide for a joint's table: it named OpenStax as one of the two texts to compare each row with, and said that `today.source` begins with `OpenStax, ` or `StatPearls, `. It now names StatPearls alone, says the same of OpenStax, and says that rows written before that day stand as they are until the owner decides.
- `docs/context.md` does not name OpenStax anywhere, so nothing was taken out of it.

Left as it is, and yours to decide:

- `README.md`, line 64, says that the rows were compared with OpenStax "Anatomy and Physiology 2e". That is what was done.
- `tests/movement.test.ts`, line 487, demands that `today.source` begins with `OpenStax, ` or `StatPearls, `. A test is code, and slice 0 changes none; a new row that names OpenStax would still pass it.

What I looked through: every tracked file, by a search for the name without regard to capitals. 31 files name it: the README; the record and the briefing; three guides under `docs/dev`; the four files of this workspace; nine files of three archived workstreams; twelve tables of joints under `src/content/movements`; one test. On every line that names it I read the words in quotation marks. No picture is tracked in the repository at all (no png, jpg, gif, svg, webp or pdf).

What I found:

- No sentence, no table and no figure of OpenStax.
- Short quoted words of its tables, in `docs/dev/gray-passages.md`: one word (line 65), seven words on the two obliques (line 78), four words on the multifidus (line 79), and nine words on the semispinalis capitis (line 92).
- The same nine words stand in `src/content/movements/neck.json`, twice, at the end of a row's `today.source`, without quotation marks. The app shows a row's `today` with its source in brackets, so these nine words are shown in the released app, in the two rows of the semispinalis capitis under "1918 and today differ".
- One page's notice, quoted in this workspace's plan and notes: its sentence on language models.
- Three numbers read in OpenStax by a sub-agent on 2026-12-10, a heartbeat's times, stood in this workspace's notes of what was read. They were taken out on 2026-12-15; Gray's times stand there now. Git's history keeps the old line.

Released rows that rest on a comparison with OpenStax:

- Of the 36 rows that the app marks "1918 and today differ", 24 name OpenStax "Anatomy and Physiology 2e" as the text for what today's books say, three of them with an article of StatPearls beside it. By joint: hip 6; elbow, fingers, neck, shoulder, sole, thumb and toes 2 each; forearm, jaw, knee and wrist 1 each. The other 12 name StatPearls alone.
- Each of the 24 was added or marked because of that comparison: without it the row would stand as Gray's fact, or would not be there. What the row says of today's books is in this project's own words; the section, table or figure of OpenStax is named as its source.
- By the notes in `docs/dev/gray-passages.md`: two things read in OpenStax were seen and not followed (the trapezius turning the shoulder blade "inferiorly"; the plantar interossei); one row was marked later, when the builder read a figure of OpenStax itself on 2026-12-03 (flexor digitorum brevis); for the internal oblique no row was written.
- Not established: whether the wording of a row that carries no `today` was shaped by a reading of OpenStax. The notes name none.

What this means, as far as I can say it: the released app cites OpenStax by name in 24 places as the book of today, and its rule against being taken into language models was not known to me when those rows were written; my reading of 2026-12-03 looked at the visible text of one section and did not find the notice, which stands in a folded block. Whether those rows stay, are carried over to another text, or lose their mark is not mine to decide, and nothing of them was changed.

### The texts, read by the builder itself

Read on 2026-12-15 in the builder's own browser pane, with no sub-agent and no download; what each says is in the [notes](/docs/workstreams/archive/2026/2026-12-16-feat-processes/sources.md), section "The texts".

- Gray 1918, public domain: the mechanism of the thorax (pp. 304 to 306), the diaphragm and the muscles of breathing (pp. 406 to 408), the cardiac cycle (pp. 538 to 539).
- Motamedi-Fakhr and others, 2017, CC BY: the times of a quiet breath, as the sub-agent reported them on 2026-12-10. Confirmed.
- Boussuges and others, 2021, CC BY-NC: the diaphragm's way, as reported. Confirmed; the licence is not credit-only.
- Wilson and others, 2001, free to read, no open licence: the ribs' turn between the resting level and full lungs, for ribs two to nine.
- Zhan and others, 2016, CC BY: how far a ventricle empties.

What the texts settle, and what they leave open:

- The heart's times have a source that may be one: Gray gives a cycle of 8 tenths of a second and its parts in tenths. The plan's risk "no text for the times of a beat's parts" is gone.
- The diaphragm's way has a public-domain number: Gray, after Halls Dally, 12.5 mm on the right in quiet breathing and 30 mm in the deepest. The paper of 2021 measures more, 19 mm and 66 mm, seated, by ultrasound at the hinder part. The two are different measures of different places. Recommended: the file takes Gray's numbers, and the paper of 2021 is named in words as today's measure only if the human allows a thing from a non-commercial text.
- The ribs, the first of the three ways: a measured source exists for the deepest breath, ribs two to nine, 14 degrees at the second rib falling to 6 at the ninth. For a quiet breath no number was found. A quiet breath's ribs would be a number of the builder's, marked so, or the ribs stand still and "Not shown" says it; Gray says that the first two pairs hardly move in quiet breathing and the others are raised.
- A quiet breath's size: no number in a text that could be read. The 0.3 litres of criterion P5 stays a number of the builder's.
- The intercostal muscles: Gray says that they probably do not move the ribs. A row that names them for raising the ribs cannot cite Gray; it needs a text of today, which slice 2 has to find, or the row says what Gray says.
- Metabolism: nothing read in slice 0; its search belongs to slice 5.
- Not read as a picture: the one garbled word on page 305, where Gray says how much the first ribs move in quiet breathing.

### The trial of the chest

Done on 2026-12-15 in the page's memory of the app as it runs from this branch, model revision `77ae86f74999`, with no change of the app's code: [chest-trial.js](/docs/workstreams/archive/2026/2026-12-16-feat-processes/trial/chest-trial.js) and [more-measures.js](/docs/workstreams/archive/2026/2026-12-16-feat-processes/trial/more-measures.js). The app hands out the points of a part through the door the Move mode uses; the script writes them anew, measures, and a reload undoes it. The numbers below were read twice, the second time on a freshly loaded page from the saved files.

What the trial does:

- Each rib turns about its head: first so that its front end rises, then so that its side rises. Ribs two to nine by the table of Wilson and others, 2001, for the deepest breath. The builder's: the first rib as the second, the tenth as the ninth, the last two still; the place of the axes; the order of the two turns.
- The sternum moves as one stiff piece that follows the front ends of ribs one to seven. Each costal cartilage goes with its rib at one end and with what it sits on at the other.
- The diaphragm's rim goes with the wall it lies on; its dome goes straight down by a length; between them a band of 4 to 40 mm from the wall blends the two. The band is the builder's.
- Each point of a lobe follows the sixteen nearest points of ribs, cartilages, sternum, spine and diaphragm. Sixteen is the builder's.
- The heart, the liver and everything else stand still.

At rest, to hold against what the plan's two sceptics measured: the five lobes hold 3.117 litres by their triangles as they are and 3.130 with their open edges closed (14, 34, 16, 20 and 60 open edges, in 10 loops). Closing them changes the sum by 0.013 litres, one lobe by up to 0.025. Of every fourth point of the lobes, 37 of 5,287 lie inside a rib, cartilage, sternum or vertebra: 0.007. Both agree with the sceptics.

Four poses. The volume is the closed one; "inside" is the share of the lobes' points inside bone or cartilage; a gap is the farthest that points which touched at rest stand apart.

- A quiet breath by the texts alone: the dome 12.5 mm down (Gray), the ribs still. Lobes 3.303 litres, a gain of 0.17. Inside 0.0070. Rib to cartilage and cartilage to sternum as at rest. Rim to wall 2.0 mm, as at rest. Lobes to diaphragm: 5.3 mm at the worst point, 3.9 for 95 of 100 points; at rest 4.0 and 3.9.
- A quiet breath with the ribs at 0.14 of the deepest turn, a share of the builder's (half a litre of 3.5, and the half litre has no source): lobes 3.407, a gain of 0.28. Inside 0.0068. The manubrium rises 4.1 mm; a rib's point travels 5.8 mm at most.
- A quiet breath with the ribs at 0.42, the share that the dome takes of its own deepest way (12.5 of 30 mm), also the builder's: lobes 3.605, a gain of 0.48. Inside 0.0064. The manubrium rises 12.6 mm; a rib's point travels 17.5 mm.
- The deepest breath: the ribs by the table, the dome 30 mm down (Gray). Lobes 4.239, a gain of 1.11. Inside 0.0068. Rib to cartilage 3.1 mm, which is its value at rest; cartilage to sternum 0.5; rim to wall 2.2; lobes to diaphragm 6.7 at the worst point and 4.7 for 95 of 100; lobes to wall 6.4. The chest is 9.7 mm wider, the sternum's front 17.7 mm farther forward; a rib's point travels 41.8 mm at most.

One thing that two texts agree on without knowing of each other: with the ribs turned by the table of 2001, the manubrium rises 31.2 mm and goes 13.5 mm forward. Gray, after an X-ray study of 1908, gives 30 mm and 14 mm for the deepest breath.

Held against criterion P5 as the plan words it:

- The lobes' points inside bone, at most 0.02: Passed in all four poses, 0.007 or less. Not tried at every half per cent of a round.
- At least 0.3 litres more at the end of breathing in: Failed for the quiet breath by the texts alone (0.17) and with the share of 0.14 (0.28); 0.48 with the share of 0.42, and 1.11 in the deepest breath. No text gives a quiet breath's size, so the 0.3 has nothing to stand on. A share was not chosen and is not chosen here.
- Rib to cartilage at most 2 mm: Failed as worded, because one pair stands 3.1 mm apart at rest (the right eighth). No pair comes farther apart than it was at rest.
- Cartilage to sternum at most 2 mm: Passed, 0.5.
- Diaphragm's rim to the ribs at most 2 mm: 2.0 in the quiet poses, 2.2 in the deepest.
- Diaphragm to the lobes' base at most 5 mm: 5.3 at the worst point in a quiet breath, 6.7 in the deepest; 95 of 100 points within 3.9 and 4.7.

Criterion P11, a pose within 50 thousandths of a second: Passed for the chest. Writing the points of 24 ribs, 20 cartilages, the sternum, the diaphragm and five lobes takes 6.6 thousandths; with new normals for all of them and the app's redraw 24. Forty poses each, this machine, the pane not shown.

What the trial found beside the criteria:

- The sinking dome runs into what lies under it, and leaves the heart behind. With the organs still, 0.002 of the diaphragm's points lie inside the liver, the stomach or the spleen at rest, 0.082 in a quiet breath and 0.123 in the deepest. The diaphragm's points that touch the heart at rest stand 13 mm from it in a quiet breath and 30 mm in the deepest. Gray says both: the dome pushes the viscera before it, and it draws the pericardium down.
- A chest that rises needs all that hangs on it to rise. In the picture of the deepest breath the collarbones stay where they were while the manubrium has gone 31 mm up; the muscles of the chest were switched off for the picture, and none of them follows a rib today.
- The model's ribs at rest do not lie as the table's ribs at the resting level. By the same naming of a rib's plane, the model's ribs two to nine slope forward by 34 to 20 degrees and the table's by 40 to 51; sideways the model's slope by 7 to 34 degrees downward and the table's go from 23 downward to 10 upward. Not explained: another body, or a naming I read differently. The table's changes were applied to the model's ribs as they lie.
- The plan's measure for criterion P4, the diaphragm's highest point, does not hold when the ribs move: the rim rises with the ribs and becomes the highest point. The dome's own top sank 12.1 mm of the 12.5 asked. P4 has to name the dome's point.

Not done: no pose between the four; no look at 380 by 719; no muscle moved; nothing attacked by a second reader. The picture of the deepest breath was looked at once by the builder, from the front left, with skeleton and organs shown: the chest is whole, ribs and cartilages joined, the lobes fill it.

### The heart at rest

By rays, the same day and page, `heartAtRest` in [more-measures.js](/docs/workstreams/archive/2026/2026-12-16-feat-processes/trial/more-measures.js): from the middle of each blood space a ray through each of its points, against the three wall parts.

- Left ventricle: 863 points. 833 have wall beyond them; 30 look out where no wall is on the ray, the openings of the valves; none stands beyond the wall.
- Right ventricle: 961 points. 883 covered, 78 at openings, none beyond the wall.
- Left atrium: 534 points. 434 covered, 5 at openings, 95 beyond the wall: by 6 mm in the middle of them, by 14.3 mm at most.
- Right atrium: 1,124 points. 931 covered, 87 at openings, 106 beyond the wall: by 3.1 mm in the middle, by 16.5 mm at most.

So the ventricles' blood lies inside the wall at rest, and the atria's blood stands out through their walls in places, by up to 14 and 17 mm. These are the rest values that criterion P6 asks for. The two sceptics' numbers, 2 mm and 9 mm, were other measures; neither is this one.

### What entered the repository in slice 0, held against each source's conditions

- Gray 1918, public domain: facts and numbers in the notes and this evidence, and a few of its words in quotation marks. Condition: none. Nothing in a file of the app.
- Motamedi-Fakhr and others, 2017, CC BY: five numbers of its table 5 in the notes, with the paper named. Condition: credit, which the notes give; a file of the app that takes them must give it too. Nothing in a file of the app.
- Boussuges and others, 2021, CC BY-NC: ten numbers in the notes, with the paper named, and two of them in this evidence. Condition: non-commercial, which this repository's licence does not promise; the context asks the human's word for such a source. They stand in working notes only, as facts cited; nothing of it is in the trial or in a file of the app, and none is planned without that word.
- Wilson and others, 2001, copyright of The Physiological Society, free to read: sixteen angles in the notes and, as numbers, in the trial script, with the paper named; six of each column are the builder's subtraction; the table's resting planes, sixteen numbers, in the trial script to compare with. Condition of this project for such a text: cited for facts, no copy kept. No sentence, table or figure of it was copied; whether so many numbers of one table are "facts cited" is yours to say before they go into a file of the app.
- Zhan and others, 2016, CC BY: six numbers in the notes, with the paper named. Nothing in a file of the app.
- OpenStax: nothing entered. Three numbers of it left the notes; two guides no longer name it as a text to read.
- The model: no file of it changed. From it, measured: the numbers of this evidence.
- No download; no data set.

### Checks

- Check: `npm run check`. Basis: the trial's two script files lie under `docs` and must not break the project's checks. Scope: the working tree with the trial's two files, before this evidence was finished, this machine, 2026-12-15. Result: Passed, 314 tests. Limitations: slice 0 changes no code of the app, so this says nothing new about the app.
- Check: the smoke check. Result: Skipped; no code and no page of the app changed.
- Check: links of this evidence and the notes. Result: Passed, none broken.

## After the owner session's word on slice 0

The word and its five answers, 2026-12-15: [approval](/docs/workstreams/archive/2026/2026-12-16-feat-processes/approval.md), "The word on slice 0's result".

### OpenStax's quoted words, taken out

- A correction of slice 0's count: the notes on Gray's passages held 23 quoted words of OpenStax's tables in four places (1, 8, 5 and 9), not 21.
- Commit `384b73d`, for the next release's notes: the two source lines of the neck's rows for the semispinalis capitis no longer carry the nine words; they name the book, the table and its title. The four quotations in `docs/dev/gray-passages.md` are in the builder's own words now. A search of `src` and `docs/dev` for three of the quoted phrases finds none.
- Check: `tests/movement.test.ts`, 32 tests, on that tree: Passed.
- The 24 rows stay as released. The debt register has them as TD-006.
- Still quoting OpenStax in the repository: its notice on language models, in this workspace's notes and plan; Git's history.

## Slice 1: the form of a process file, and the player made general

2026-12-15. Nothing new is to be seen in the app: the list of processes is empty until slice 2.

### What was built

- `src/content/processes.ts`: the form of a process file. Beside what the plan named: a part under `takesPart` may be drawn see-through if its entry says why; a row may be named in words alone (`marks: false`); every change carries one line for the panel, `says`. The kinds of change are `shift`, with an edge that is held, and `follow`, point by point or as one stiff piece. `turn` and `swell` of the plan are not in the form yet: quiet breathing with still ribs needs neither, and they come with the file that needs them.
- `src/model/process.ts`: where a curve stands, the named part of the round, the rows that hold, and the rules of a file as one function, `processFaults`.
- The curve of a movement reads a key's number through a function handed to it (`curveThrough`); the clock reads the round's seconds from either kind of file; the panel takes the round's word.
- The body model draws, while a process is chosen, the parts that take part solid and every other part see-through, bones and cartilages too; a click passes through what is see-through.
- The App keeps one state for a movement or a process; `chooseAnimation`, the slider, play, the speeds and the link's key `stride=` serve both.

### Criterion P9, the released movements

Instrument: `trial/released-movements.js` in the page, `trial/compare-released.mjs` on its records; the preview at 380 by 719 with the pane shown; model `77ae86f74999`.

- Before a line of the player changed, at `c4518f5`: the record `trial/released-before.json` (saved in `f43951d`), in the short form: for walking and running, at each of the 200 half per cents, one number for the whole of `state().stride`, one for the material and visibility of every part, one for the place of every bent point to a hundredth of a millimetre; in full the panel's words at 0, 12, 37.5 and 62 per cent, the state at the three speeds, the clock, the state after "Leave". The full records, a megabyte each, are not kept.
- The instrument against itself: a second record made right after the first differed in nothing.
- A fault of the instrument, found and corrected before the baseline was kept: the first clock counted from the click and came out 3 per cent slow for running, by one pose's work. It now counts from the third frame read.
- After slice 1's code: Passed, no difference in any of these. The clock: walking 1.0973 s a stride (before 1.0998; the file 1.1), running 0.6974 s (before 0.7014; the file 0.7).
- The links `stride=walking:35` and `stride=running:43`, opened and reloaded: what they gave is byte for byte what `trial/link-walking-before.json` and `trial/link-running-before.json` hold.
- So nothing is listed under "what reached the released movements": no difference was found by this instrument.

### The rules and the made-up file

- `tests/process.test.ts`, 52 tests: the curve of a process is the curve of a movement, number for number, at 201 places; the made-up file `tests/fixtures/made-up-process.json` keeps every rule; 41 copies of it, each broken in one way, are each found with a fault that names the break.
- In the page, with the made-up file put into the list by hand and taken out again before the commit: the panel shows the line "Processes"; over the 200 half per cents no part changes between solid and see-through (0 changes); 3 parts are solid, the three of `takesPart` that are not said to be see-through, and 3,013 are see-through, every bone among them; one part is marked in 80 of the 200 half per cents. A click on the chest takes the diaphragm through the ribs in front of it. The view stayed until "Go to the chest" was clicked. After "Leave" all 3,016 loaded parts are drawn as before.

### Checks

- `npm run check`, 2026-12-15, on the tree of slice 1: Passed, 366 tests, exit 0.
- `npm run smoke`: Passed.
- Not done in slice 1: no change moves a part yet; "Go to …" does not yet keep its frame clear of the legend; the scripting page and the guide do not name a process yet.

### What entered the repository in slice 1 from a text or a data set

Nothing. The made-up file names a book that does not exist and says so in its own words.

## Slice 2: quiet breathing drawn

Built on 2026-12-15 and committed as `a9d4b6b`; one change after it, to "Go to the chest" on a wide window, is in the commit that carries this evidence. All measures are the builder's own, in its preview of the dev server at 380 by 719 unless another size is named. The browser pane was shown for the first pictures and hidden for most of the measures: the session was not open in a window, and the page then drew about one frame a second. What that leaves unmeasured is said at each criterion.

### What was built

- `src/content/processes/breathing.json`, "Quiet breathing": one breath of 4.27 seconds, breathing in to 43 per cent; one curve, `depth`; six changes; eight entries under "Takes part" with 100 parts, six of them drawn solid (the diaphragm and the five lobes); four rows; eight lines under "Not shown".
- `src/model/changes.ts`, the writer of changes: a part goes along a line, held at an edge (`shift`); a part follows the points next to it (`follow`), point by point or as one piece. The nearest points are found in a tree of the leading points. A part that changes its shape gets its light worked out anew, with points at one place taken as one so that no seam shows.
- The app prepares the changes at the first pose and again when a layer arrives, poses them at every step, and puts every moved part back at "Leave". `app.state().stride` of a process gained `moved`, `waiting` and `preparedMs`.
- "Go to the chest" keeps the framed parts above the legend: across a narrow window, and above its box in the corner of a wide one.
- One other look, opened by link only: `stride=breathing-marked:20`, the same breath with the two intercostal sheets marked.
- A form change against slice 1: a `follow` may carry `reach`, a band beyond which the following fades. Quiet breathing does not use it, and it does not use `whole` either; both are held by tests.

### The texts

Gray's passages were read again at the source on 2026-12-15, and the parts they name were listed in the [notes](sources.md#quiet-breathing-the-parts-the-text-names-listed-on-2026-12-15-before-the-files-rows-were-written) before the rows were written. Three things came of that reading which the plan did not have:

- Gray names the pericardium as drawn down with the central tendon, and the liver and the stomach as what the dome pushes before it. So the organs that follow the dome stand under "Takes part" with Gray's page, drawn see-through. The spleen and the heart's own parts are not named by the passage; the file says so at their entries.
- Gray names the quadratus lumborum as holding the last ribs in a quiet breath. It has a row, in words.
- Gray says that breathing out is done by the walls' recoil and by the muscles of the belly. The plan had "in quiet breathing out, nothing: it is passive", from a text that is no source now. As first built, the file followed Gray. On the owner session's word of 2026-12-15 it no longer gives that as a fact: see "Breathing out, after the owner session's word" below.

A text of today on the intercostal muscles was looked for once more among open reviews and not found there: one could be read and says nothing plain, two more could not be read because the interface answered with an error. As first built, the row said what Gray says and what the paper of 2001 found by its abstract, each named, and marked nothing. Later the same day StatPearls was read for breathing out, and it speaks of these muscles too: see "Breathing out, after the owner session's word".

### The criteria

P1, the controls. Passed, by real clicks at 380 by 719 with the state read after each. A click on "Quiet breathing" in the line "Processes": id `breathing`, place 0, paused, the view unmoved. "Play": `playing` true, the place moved on to 31.4. "Pause": `playing` false, and the place stood at 31.384 for 1.5 seconds. The slider dragged to seven tenths of its track: 70, and the slider shows 70. The three speeds, each chosen in the list: 0.5, 0.25, 1. The link `#layers=skeleton,muscles,organs&move=rest&stride=breathing:43`, reloaded: `breathing` at 43, paused, the dome 12.5 mm down, no part waiting.

P2, the parts that take part. Passed, by a test that writes the notes' list out from the model's names: every part the text names and the model has is under "Takes part" (75 parts by the text's own list as the builder drew its border; with the spleen and the 24 parts of the heart, 100); every name is found in the model; every part a change moves and every part a row names is under "Takes part". The panel's list was read from the page and is the file's.

P3, the look does not switch. Passed. At each of 200 half per cents, the kind of material of all 3,022 parts: 0 parts changed between solid and see-through; 0 parts drawn otherwise than the file says. Counts: 2,777 see-through, 233 see-through and hidden with their group, 6 solid, 6 not loaded (the skin); at 86 places one of the 6, the diaphragm, carries the mark. The report beside it, what a click selects on the framed chest, the same at 0 and at 43 per cent: on the right lung `superior lobe of right lung`; on the left lung `superior lobe of left lung`; between the lungs `body of sternum`; on the dome right of the midline `diaphragm`; under the dome on the midline `linea alba`. A solid part is found first; where none lies under the click, the nearest see-through part.

P4, the drawn numbers are the file's. The dome's point: Passed. It is lowest at 43 per cent and has sunk there by 12.5 mm, the file's number. The clock: Pending when this was written, and Passed later the same day with the pane shown, see "After the two readers". With the pane hidden the page drew one frame a second, and the app counts at most half a second for a step; five breaths then took 8.585 seconds each, which is twice the file's 4.27 within 0.6 per cent and says only that the cap works. The clock's code is the one that walking and running pass through, measured in slice 1 within 2 per cent with the pane shown.

P5, the chest stays whole. Four marks Passed, one Failed, each read at all 200 half per cents; the record is `trial/breathing-measured.json`, the instrument `trial/breathing-measures.js`.

- The lobes' volume: Passed. 3.131 litres at rest, 3.342 at the deepest place, a gain of 0.211 litre; the largest step back within breathing in or out is 0.
- The lobes' points inside a bone or a cartilage: Passed. 0.0051 at rest and 0.0053 at the most, against a limit of 0.02. The plan's rest value of 0.007 came from the trial's wider set of bones; this instrument counts ribs, cartilages, sternum, thoracic and lumbar vertebrae.
- The hard joints: Passed. No point of a rib, a cartilage, the sternum or a vertebra moves at all, 0 mm. The diaphragm's rim, 1,335 points within 2 mm of a bone at rest: 2.0 mm at rest and 2.0 at the most.
- The lobes' base: Passed. Of the 2,597 points within 4 mm of the diaphragm at rest, 98.9 of 100 are within 5 mm at the worst place; the worst point is 7.5 mm away.
- The diaphragm's points inside the liver, the stomach or the spleen: Failed, by one point. 7 of 3,392 at rest, 8 from 34 to about 55 per cent. The eighth is a point in the band between rim and dome that has gone 4.3 mm of the 12.5; it crosses the surface of the liver's segment viii, whose nearest point lies 3.0 mm from it at rest and 2.7 at the deepest place. The plan says that the builder asks before building further when a mark fails: it was put to the owner session.
- The owner session, 2026-12-15: the mark stays as worded and stays Failed; this one failure is accepted as a named exception, and the building goes on. Where the point lies, read again in the page on 2026-12-15 at `a0fbdf6`: on the back slope of the right half of the dome, beside the spine: 37 mm to the right of the midline, 1,213.6 mm above the floor at rest and 1,209.3 mm at the deepest place, 33 mm in front of the sheet's hindmost point and about 34 mm above the top of the twelfth thoracic vertebra. It lies inside the liver's segment viii from 34 to 55 per cent of the breath, both ends counted, at 43 of the 201 places read; no point that is inside at rest comes out. A link that looks at the place from behind and from the right, at the deepest place: `#layers=skeleton,muscles,organs&view=-0.2,1.16,-0.28,-0.037,1.211,0.059&move=rest&stride=breathing:43`.

How the fifth mark got there, because two ways of drawing were tried. First the liver, the stomach, the spleen and the heart went down as stiff pieces by the largest way of what touches them: 15 of 3,392 points inside, and the liver's lower edge ran through the diaphragm's held rim. Then they were made to follow the dome point by point, as the lungs do, with no number of the builder's in it: 8. And the rim first failed its mark at 4.4 mm, because the model's sheet also lies on the twelfth thoracic vertebra, which Gray's list of the muscle's origins does not name; that bone was added to what holds the sheet, and the file says so.

P8, every number has its origin. Passed, by the rules that every file is held to in the tests. By kind: the round's time and the two phases cite the paper of 2017; eight entries under "Takes part" and four rows cite Gray and none the builder; of two keys one cites the paper and one is set by the builder; of six changes one cites Gray (the 12.5 mm) and five are set by the builder as drawn, each naming Gray's page for what it draws; the held band (4 and 40 mm, and the added vertebra) is set by the builder; of eight lines under "Not shown" three cite Gray, one the paper, four are the builder's.

P9, the released movements. See its own heading below.

P10, nothing left behind, the view never moved. Passed, with one difference to name. After "Leave": the farthest that any point of the 42 moved parts lies from rest is 0; no part is drawn otherwise than before the choice; the view is the same before the choice, after it, and after 200 poses. `app.state()` differs in the Move mode, which is on after "Leave" as it is after a movement, since a process is chosen in the Move panel; and, from a page with the skeleton alone, in the two layers the process switched on, muscles and organs, which stay on. The view after three seconds of play: the same after five breaths played in the hidden pane.

P11, a pose is fast enough. Passed. One pose of quiet breathing takes 13.2 ms in the middle, 15.2 at the 95th of 100 and 19.8 at the most, over 200 poses with the pane hidden; walking's accepted pose takes 49. Before the first pose the app sorts each moved point to its neighbours once: 0.7 seconds. Poses drawn a second with the pane shown: not measured.

P13. `npm run check`: Passed on the tree of `a9d4b6b`, 17 test files, 386 tests. After it one change, to "Go to the chest" on a wide window: the typecheck Passed, the tests not run again. `npm run smoke`: Passed. At 1280 by 800, by the page's own numbers and not by a picture, since the hidden pane draws a narrow frame: the process chosen from a page with the skeleton alone switched muscles and organs on, moved 42 parts, left the view alone; after "Go to the chest" the diaphragm's lower edge stands at 556 px and the legend's box begins at 589. Not tried at 1280 by 800: real clicks.

### What reaches walking and running

Criterion P9, recorded as in slice 1 and compared with the record of before slice 1 (`trial/released-before.json`). The same at all 200 half per cents for both: the state, the look of every part, the place of every point; the panel's words at four places; the state at the three speeds; the state after "Leave"; the two links `stride=walking:35` and `stride=running:43`, reloaded, byte for byte. Two differences:

- Planned: after "Leave" the chooser reads "Movements, Walking, Running" and now a second line, "Processes, Quiet breathing".
- Not measured when this was written, and measured later the same day with the pane shown (see "After the two readers"): the time of five strides. With the pane hidden a stride took 1.49 seconds (walking) and 1.02 (running) against 1.10 and 0.70 in the record. Pending until the pane is shown; the clock's code did not change in slice 2.

A first run differed also in the view's numbers after "Leave", by rounding: that page had been opened without the view in its address, the record's with it. From the record's own address the difference is gone.

### What changed from the plan and from the owner session's word, for its decision

- Breathing out: the plan had no muscle at work; Gray names the belly's muscles. Decided by the owner session on 2026-12-15 and built: see below.
- The organs that follow the dome are under "Takes part", by Gray, and follow point by point and not as pieces. Criterion P2's clause holds as it was written: every moved part is under "Takes part".
- Criterion P3 reads in practice: a part under "Takes part" is solid, unless its entry says that it is drawn see-through, and then always.
- P5's fifth mark fails by one point.
- What the builder set without a text: the band of 4 and 40 mm; the twelfth thoracic vertebra among what holds the sheet; the even curve between the breath's start and its deepest place; 16 neighbours for a following point.
- The legend at the foot of the view names "helps", "gives way" and the ligaments' marks also while a process is chosen, where only "works" can occur. Not changed.
- The other look marks the two intercostal sheets through the whole breath, since Gray's sentence gives no part of the breath; a marked sheet is drawn solid in the mark's colour and stands in front of the lungs.

### Breathing out, after the owner session's word

The owner session, 2026-12-15: the file does not state as a fact that the belly's muscles help a quiet breath out; it gives Gray's sentence under his name and year and what texts of today say; one short search for a text of today. Built in `a0fbdf6` and the commit that carries this section.

- The search: one web search with OpenStax shut out, then one reading. StatPearls, the text of today that this repository names, says under "Mechanism" of its article "Physiology, Tidal Volume" that breathing out is in general passive, from the lungs' elastic properties once the diaphragm slackens. How it was read, and what else it says, is in the [notes](sources.md#breathing-out-and-the-text-of-today-read-on-2026-12-15-after-the-owner-sessions-word). The bookshelf's own pages answered with a check against automated reading, and that reading stopped there; the articles were read through Europe PMC's public interface, as this repository has read StatPearls before.
- The row: "The muscles of the belly's wall, by Gray in 1918". Its text begins "by Gray, in 1918" and ends with what the text of today says; its note reads "Not marked, and not given as a fact", then Gray's sentence with its page, then StatPearls with its article and heading. Nothing is marked. The entry under "Takes part" is named "named by Gray in 1918" and says that the two texts differ.
- So no debt item was written: a text of today is cited. What stays open is the owner session's to decide: the row still stands in breathing out with its stretch from 43 to 100, so `app.state().stride.working` names it there, under the name that carries Gray's year.
- The same reading found what StatPearls says of the intercostal muscles: the outer ones tighten in breathing in and raise the ribs, the inner ones lower them in forced breathing out; whether in a quiet breath, it does not say. The row's note now says so beside Gray and the paper of 2001. The row marks nothing, as the owner session agreed before this text was read. Put to it: whether the outer sheet is marked in breathing in, now that a text of today bears it for breathing in at large.
- Read from the page at 380 by 719 on 2026-12-15: the panel shows the new note and the new entry word for word, and lists StatPearls among the sources.

### What entered the repository in slices 1 and 2 from a text or a data set, held against each source's recorded conditions

Slice 1: nothing. Its made-up file names a book that does not exist and says so.

Slice 2:

- Gray, 1918. Conditions: public domain. Entered: 12.5 and 12 mm for the dome in quiet breathing (after Halls Dally, 1908); in the builder's own words, what the diaphragm, the ribs, the quadratus lumborum, the intercostal muscles, the belly's muscles, the lungs, the pericardium and the organs under the dome do in a quiet breath; page numbers. In the notes, a few short quotations with their pages. Kept.
- Motamedi-Fakhr and others, 2017. Conditions: Creative Commons Attribution; the authors, the title, the journal and the licence are named. Entered, from its table 5: the breath's time with its least and most (4.27, 2.97, 6.01 s), the share of breathing in with its least and most (0.43, 0.34, 0.54), the time of breathing in (1.70 s), the count of 21 people and "between 10 and 20 times a minute". The paper is named in full in the file, which the panel shows. Kept.
- Wilson and others, 2001. Conditions: no open licence; cited for facts, no copy kept; nothing of its table in a file of the app until the human answers. Entered: one finding of its abstract in the builder's own words, in a row's note, with the paper named. Looked for on 2026-12-15 in `src/` and `public/`: no number of its table. The table's numbers stand where they stood after slice 0, in the trial's script and notes. Kept.
- StatPearls, two articles. Conditions: Creative Commons Attribution-NonCommercial-NoDerivatives; this repository's guide has it as a text to compare with and never as the source of a row. Entered, all in the builder's own words, with the articles' titles, their headings and the dates of their last change: its name in the file's list of sources; in the source line of the phase "Breathing out", that it says the same of the lungs' springing back; in the entry of the belly's muscles under "Takes part", that the text of today calls breathing out passive; in the row of the belly's muscles, in its text and in its note, that breathing out is in general passive; in the note of the intercostal row, what it says of those muscles. In the notes, three quoted words. Every row's own source is Gray, by its key; StatPearls stands beside it as what today's text says, as in a joint's table. Kept, in that sense; whether a row's text may carry the text of today at all is the owner session's word, which asked for it here.
- Hudson and others, 2025. Conditions: Creative Commons Attribution. Named in the notes as read; nothing taken.
- The model's own names of parts, from this repository's data.
- OpenStax: not read, not named, not quoted in anything of these two slices.

### The review, by two readers, and what the builder did with it

On the owner session's word, two readers and no more, each a sub-agent that read only: one on the player's change of slices 1 and 2 against P9 and P10, one on quiet breathing's file and the writer of changes against the plan, the notes and the owner session's decisions. They read the tree of `a0fbdf6`; the second also saw `131edc1`. The builder checked each finding itself before it changed anything: a reader's report is not the builder's check.

What the readers found sound, by their own reading: nothing in the two slices changes what walking and running show, path by path; "Leave" and every change of choice puts the moved parts back; a joint cannot be set while a process is chosen; the tree of nearest points is exact (447,360 cases against a plain search, the reader's count); every name in the file is in the model; every number of this section agrees with the record and the file; nothing of the paper of 2001's table and nothing of OpenStax is in the app's files.

Ten findings. Each with the builder's own check and what was done:

1. The scripting page said that a process draws solid "the parts that take part", and that a click selects a part that takes part or one behind it. Holds: 6 of 100 are solid, and a click with no solid part under it selects the nearest see-through part. Repaired in the page and in the player's comment.
2. The form's rule that a moved part outside "Takes part" is named in its change's line was checked by nothing, and the rules for `whole` and `reach` had no test. Holds. A rule and five tests added; quiet breathing keeps the rule, since all its moved parts take part.
3. A joint set while a process is chosen threw "The movement … sets the joints". Holds, read in the page. The words now name the process; a movement's words are as they were.
4. A held shift whose holders are not there went the whole way as a block: while the skeleton was still loading, the diaphragm and every point of the lungs would drop 12.5 mm. Holds by the code; the reader showed it on the real meshes. Repaired: a change that misses a part that holds it or leads it waits whole and moves nothing. Tested, and read in the page from an address with skeleton and muscles only: after the choice the diaphragm alone is moved, held, and 41 parts wait; 0.4 seconds later the organs have arrived, 42 parts are moved and none waits.
5. The intercostal row stands from 0 to 100 per cent with no text for that stretch, and the rewording of `a0fbdf6` had dropped the sentence that said so. Holds. The note says again that no text read gives the part of the breath, and that the whole breath is this app's; it also says that the paper of 2001's finding is a reckoning at full lungs.
6. Four sentences cite a page of Gray for what the notes did not record. The builder read pp. 406 to 407 again at the source. Two are borne and were missing from the notes only (the lowest ribs and the crura; the belly's wall, which Gray calls elastic and not "front"). One was not borne: "against the diaphragm's pull" for the quadratus lumborum, taken out. One was short: Gray has the tendon drawn "downward and forward"; the file now says so, and "Not shown" says that the drawing goes straight down. Recorded in the [notes](sources.md#gray-read-again-after-the-two-readers-2026-12-15).
7. The instrument of P5's first mark turned at the volume's own largest place and not where the file says breathing in ends, and compared rounded litres. Holds. Repaired, and the round measured again: see below.
8. This section's list of what entered from StatPearls was short, and one sentence of "The texts" contradicted a later one. Holds. Both repaired above.
9. "Between 10 and 20 times a minute" for a table that gives 10.02 to 20.27. Holds. The file gives the two numbers.
10. The light on a part that changed its shape: points held twice at one place were given one direction whatever way their faces looked, and at 0 per cent some points were lit otherwise than the file has them. Holds: the builder counted 77 of 85,050 points more than 10 degrees off at 0 per cent, 26 of them turned to the other side. Two causes, both repaired: the two faces of a thin sheet were joined, and some faces stand in the file with their corners in the other order than their normals say. Counted again: at 0 per cent no point is turned to the other side and 68 are more than 10 degrees off, none of them on the six solid parts.

Left as it is, each named:

- At the deepest place the light of 44 of 85,050 points is turned by more than 90 degrees against rest: 16 on the right lung's middle lobe, 5 on its lower lobe, 4 on the left upper lobe, 1 on the diaphragm, 18 on four segments of the liver. These are small folds where a following part is pressed together. Not repaired: it is how "point by point" draws a pressed edge, and the owner session looks at it.
- The liver is pressed more than "a little": at the deepest place its segments v, vi and vii have gone 2.7, 4.1 and 4.1 mm at their farthest point, the other six parts of it 12.5 mm; the spleen 9.4 mm; the stomach, the lobes, the pericardium and all 24 parts of the heart 12.5 mm. The reader named it; the numbers are the builder's, from the page.
- A following point that lies exactly on a leading point goes only part of its way when its other neighbours stand still close by; the reader's note, not checked by the builder beyond the lobes' base mark, which holds.
- Not held by a test: two changes on one part; a follow with no leader at all; faces of no size.
- The rule for a row's stretch: nothing holds a stretch to a text. The intercostal row says so of itself.
- Seen by a reader and older than these slices: a joint's first turn that waits behind the sign throws if a movement or a process is chosen in the same frame.

### After the two readers: measured again on 2026-12-15, at `c101b09`

- `npm run check`: Passed, 17 test files, 394 tests. `npm run smoke`: Passed.
- The round of quiet breathing, at 380 by 719, record `trial/breathing-measured-after-review.json`: the dome 12.5 mm at 43 per cent; the lobes 3.131 to 3.342 litres, largest at 43 per cent, the largest step back 0 with the turn at the file's 43; the wall 0 mm, the rim 2.0 and 2.0 mm; the base 0.9892, worst point 7.49 mm; no part switched, none drawn otherwise than the file says. The two counts of points inside other parts were read at every fourth half per cent this time: lobes in bone 0.0051 and 0.0053; dome in the organs 7 and 8, first at 34. All as before the repairs.
- The play's clock, with the pane shown (`document.hidden` false, and the app's own list of tabs says "displayed"): five breaths, 5.011 rounds, 4.2692 seconds a breath against the file's 4.27, which is 0.02 per cent off. P4's clock: Passed. The owner session measures it too.
- Poses drawn a second while the breath plays, same window: 15.5 to 16.3; the other look 16.9; walking in the same window 11.0. These are the owner session's to measure; the builder's numbers stand beside.
- P9 again, from the record's own address: the same at all 200 half per cents, in the panel, at the speeds, after "Leave" and by both links. The clock: walking 1.1008 seconds a stride against 1.0998, running 0.7022 against 0.7014, both within 0.2 per cent. P9: Passed, but for the planned line "Processes".
- A layer that arrives: see finding 4. A layer switched off and on while the breath stands: the parts stay posed and go back at "Leave", 0 mm. A movement chosen while the breath stands, the other look after it, the breath again, then "Leave": each time the parts of the choice before are back at rest, 0 mm.

### Not verified

- Real clicks and a picture at 1280 by 800: the owner session's look covers them.
- The owner session's own measure of the clock and of the poses a second.
- Whether the lungs and the sinking heart run into each other: no criterion asks it.
- The readers' counts that are named as theirs.

## Slice 3: what the owner session's look at quiet breathing found, and the guide's first version

Date: 2026-12-15. The owner session accepted slice 2 at `2470382` with six decisions and four repairs; its words are in the [approval](approval.md), in the section "Slice 2 accepted, with six decisions and four repairs". Three of the repairs are here; the fourth, the great vessels at the heart, is in the heart's slice.

### How StatPearls was read

The bookshelf's check against automated reading was not passed: the reading of its pages stopped at that check. StatPearls was read at another public address, Europe PMC's interface for the same articles. The text stands under the Creative Commons licence Attribution-NonCommercial-NoDerivatives 4.0. Only facts are cited from it, in this app's own words; no sentence, table or figure of it is in the repository.

### What was changed

- The second look, `breathing-marked`, is out of the app: the list of looks is gone from `src/content/processes.ts`, the player knows the processes of the panel alone, and a test holds that quiet breathing is the one process. Only the diaphragm is marked.
- The row of the belly's muscles carries the mark "1918 and today differ". For this the form has one new field on a row, `today`: what the text of today says, and where; it needs a text. The row keeps `marks: false`, so nothing of the belly's wall is drawn in a mark's colour: the owner session's word of 22:25, "marks nothing", stands. In the list the row has the sign of that mark and the words "1918 and today differ; not marked", Gray's sentence, then StatPearls' with its article and heading.
- The liver's line under "How it is drawn" says the numbers: under the dome 12.5 mm, three lower right segments no more than 2.7 to 4.1, and so pressed together by about 10 mm.
- A row's note has three sentences at most, and a rule of the form holds every file to it. The notes of quiet breathing now have 1, 3 and 2 sentences; the note of the intercostal row had 882 characters and has 391. The weighing of Gray, the paper of 2001 and StatPearls stands in the [notes](sources.md).
- The legend in the view, while a process is chosen, has the heading "In one breath" and the two marks that the file uses: "Works in this part of the breath" and "1918 and today differ". For a joint, for walking and for running it is as it was.
- A source's key is shown in the panel as the source writes its name: "StatPearls", not "Statpearls".

### Read in the page at 380 by 719, with the pane shown

- At 60 per cent: the legend reads "works" and "1918 and today differ" and nothing else, in one strip of 368 by 24 pixels; `state().stride.differs` names the belly's row, `marked` is empty; nothing runs over the side.
- At 20 per cent: `marked` is the diaphragm alone.
- Walking chosen after it, then "Leave": the legend has its six marks again, both times.
- The panel for one quiet breath: 9,497 characters at 60 per cent and 9,437 at 20, against more than 10,000 before. Of the 9,497: the rows at work 1,370, "Takes part" 1,900, "How it is drawn" 2,423, "Not shown" with the closing lines and the sources 3,590. The three-sentence rule shortened what the owner session named; the rest of the length is the three lists below the rows. Put to the owner session: whether those lists stand folded until a reader opens them.

### "Not shown", read again after the decisions

The eight lines of quiet breathing stand as they were handed over. Each was held against the six decisions: the ribs stand still and the line says so with Gray's page; the lungs grow downward only; the belly's wall and the lower organs stand still; the great vessels stand still, which the heart's slice looks at again; the two halves and "downward and forward"; the time as one group's middle value; the rhythm and the breath of work, under which the deep breath falls until it is built.

### The guide's first version for a process

`docs/dev/add-a-process.md`: what a process is, the pieces, the rule of the sources, one whole made-up file with every field explained, what a file cannot say, how to prove it by link, by script and by `state().stride`, and what a handover says. Criterion P12: a test reads the one example from the page and holds it to every rule of the form; it also holds that the example shows a group drawn see-through, a row that marks nothing with a text of today, a held shift and a follow. Passed. That an agent with nothing else adds a process from it is goal 8's trial and is not tried here.

### What entered the repository in slice 3 from a text or a data set

Nothing new. The sentence of StatPearls on breathing out moved inside quiet breathing's file from the row's text and note into the row's field `today`, in the same words of this app's. So StatPearls is now the cited source of one field of one row, beside Gray as the row's own source; the entry in the list of slices 1 and 2 above said "every row's own source is Gray", which still holds for the row's `source`.

### Checks

`npm run check`: Passed, 17 test files, 395 tests, before the guide's test was added; with it the tests of the form alone were run, 65 Passed, and the typecheck Passed. `npm run smoke`: Passed.

Not verified: the legend and the panel at 1280 by 800; real clicks on the changed panel.

## Slice 4: the heart's beat, built and handed over for the owner session's look

Date: 2026-12-15. Built on `278e7aa`, where the texts read and the list of the parts stand in the [notes](sources.md); the build is `58e72e3` and what follows it.

### What was built

- A third kind of change in the form, `shrink`: each named part grows smaller toward its own middle, the same in every direction, by the share of its volume at rest that a curve gives. A rule holds every key of such a curve from 0 up to but not 1. The middle is the middle of the part's volume. It adds to what earlier changes did to the part, and a part that follows a shrunk part sees it shrunk. Tests on a closed box hold the volume to the share.
- The file `src/content/processes/heartbeat.json`, "The heart's beat". A beat of 0.8 seconds; the atria at work from 0 to 12.5 per cent, the ventricles from 12.5 to 50, the rest from 50 to 100: Gray's tenths, p. 539. Three rows, each from Gray: the walls of the two atria, the wall of the two ventricles, the papillary muscles, which are named in words and not marked.
- Four curves, one for the blood of each chamber. The ventricles: fullest at 12.5 per cent, and at 50 per cent the left has given up 0.64 of its volume and the right 0.58 (Zhan 2016). The atria: largest at 50 per cent; at 0 the left has given up 0.35 and the right 0.36, and at 12.5 the left 0.59 and the right 0.56 (Maceira 2016, tables 1 and 6). The places in the beat are Gray's phases; each key says which text gives the share and which the place.
- What follows: the ventricles' wall follows the two ventricles' blood; the atria's walls follow the atria's blood and, where they are joined to the ventricles, the ventricles' wall; the eleven leaflets and cusps and the six papillary muscles follow the ventricles' blood; the two arteries and the six veins follow the walls at their roots and stand still 30 mm away. The 30 is the builder's, by eye, and marked so.
- The file switches on the layers of organs and vessels and frames the heart.
- The two ways to show the walls. `heartbeat`, on the panel's list: the walls are see-through and drawn in the mark's colour while they work. `heartbeat-plain`, by link only: the walls stay see-through through the whole beat and only the list names the wall at work. The second stands in the list `LOOKS` of `src/content/processes.ts`, to be taken out after the look.
- A process whose file marks nothing has no legend box; before, an empty box lay over the view.
- Quiet breathing, the fourth repair: looked at with the layer of vessels on. At 43 per cent the heart lies 12.5 mm lower and the vessels stand still; their roots, 2 mm from the wall at rest, stand 6.0 to 13.7 mm from it (pulmonary trunk 13.7, superior vena cava 12.9, aorta 12.7, the pulmonary veins 6.2 to 10.8, inferior vena cava 6.0). Breathing does not switch the vessels on, and in the framed chest they are see-through. The gap is said under "Not shown" with its number. The other way, the roots following, would add the layer of vessels to an accepted process; it is left to the owner session.

### How the walls came to follow, tried three ways in the page

A choice of which parts lead, not of a number. All three were measured at the same places.

- Every wall after all four blood spaces: the atria's walls stayed within 3.3 mm of the ventricles' wall, but at 12 per cent eight points of the right ventricle's blood stood beyond the wall by up to 1.41 mm: where the atria are small and the ventricles full, the ventricles' wall near the atria went with the atria.
- Each wall after its own blood alone: at most 0.57 mm beyond, but the atria's walls came away from the ventricles' wall by up to 13 mm at 50 per cent.
- As built: no point of either ventricle's blood beyond the wall, and the atria's walls within 1.8 and 4.9 mm of the ventricles' wall, where 1 mm is the rest value by the instrument's own choice of points.

### Measured in the page, pane shown, at 380 by 719

Instrument: `trial/heart-measures.js`; its answers are saved as `trial/heart-round.json` and `trial/heart-leave.json`. Every half per cent of the beat, 200 places; the nesting by rays at every eighth of them, 25 places.

- P6, the order. Passed. At no place is a wall at work outside its stretch, and never both.
- P6, the size. Passed. The left ventricle's blood at its smallest, at 50 per cent, has 0.36 of its largest volume, which the file gives as 1 less 0.64. The others, measured the same way: right ventricle 0.42, left atrium 0.41, right atrium 0.44; each at the place the file gives.
- P6, the nesting. Passed at the 25 places measured. Left ventricle and right ventricle: no point beyond the walls, as at rest. Left atrium: 14.28 mm at most, the rest value. Right atrium: 16.39 mm at most, against 16.53 at rest. The rest values, measured again by this instrument, are slice 0's: 95 of 534 points and 106 of 1,124.
- Beside the mark: the vessels' roots stay within 3.7 mm of the walls (pulmonary trunk 3.7, inferior vena cava 2.9, aorta 2.8, the others 2.0 to 2.8), where 2 mm is the rest value by the instrument's choice of points.
- P2. Passed. A test holds the file's `takesPart` to the 32 parts of the notes' list, each found in the model; in the page the panel's state names the same 32, and no moved part is unnamed.
- P3, as worded: Failed for `heartbeat` on three parts, Passed for `heartbeat-plain`. In `heartbeat` the three walls change between see-through and the mark's colour, which is what the plan left open for this look. No other part changes its kind: 21 parts solid through the whole beat, every other loaded part see-through, none of the solid ones ever see-through.
- P3's report for the look, the heart framed, what `partAt` answers at five places of the view (the middle, a tenth to each side, above and below): at 12.5 per cent "wall of ventricle" at all five; at 50 per cent the right ventricle's blood at three, the left ventricle's at one, a papillary muscle at one. A see-through wall does not answer.
- P1. Passed, by real clicks. The link `stride=heartbeat:12.5`, reloaded: that id and place. "Play": `playing` true and the place moved on. "Pause": false, and the place stood for 1.2 seconds. The slider dragged to seven tenths of its track: 70, and the view unmoved. The speeds: 0.5, 0.25, 1. "Go to the heart": the view goes to the heart. "Leave": nothing chosen, the legend has its six marks, the list names "The heart's beat".
- P10. Passed. After "Leave" every touched part lies at rest, 0 mm, 32 parts; the view is the same before the choice, after it and after "Leave", and choosing one look after the other does not move it. `app.state()` differs in the layer of vessels alone, which the process switched on and which stays on.
- P11. Passed. One pose takes 3.0 ms in the middle and 9.0 at most; prepared in 61 to 89 ms.
- At 1280 by 800, by numbers and one picture: nothing runs over the side; the legend reads "In one beat", "Works in this part of the beat" and the line on the drawing, in a box of 250 by 92; in `heartbeat-plain` there is no legend.
- The panel for one beat held 10,947 characters at 12.5 per cent before the review and holds 11,566 at 50 per cent after it.

### The review, by two readers, and what the builder did with it

Two readers, each alone and reading only: one the code of `shrink` and what changed around it, one the heart's file against the notes on the texts. Sixteen findings. The builder checked each one itself.

The code:

- The test of the middle could not tell the middle of what a surface encloses from the mean of its points, since the test's box has its corners evenly. True. A box with a ninth point on one face now holds the two apart (mean 108.889, middle 110), and a box turned inside out is tested.
- Two shrinkings of one part add their ways, not their shares, and past a total the part turns inside out; the rules accepted such a file. True; no file does it. A rule now refuses it, a test holds the rule, and the guide says it.
- Several parts in one shrinking, and a value from outside the curve's range, were reached by no test. True; the code was right. Both are tested now.
- The comment on an open surface said more than the code does. Reworded; the four blood spaces are closed surfaces, which the reader counted.
- The second look took a sentence out of the file's text by its exact words, and no test held that. A test holds it now.

The file:

- "Not shown" said that the line under the slider says which valves are open; for two of the three parts of the beat it names only shut ones. True. It now says that the line gives what Gray says of the valves. The notes have Gray call the valves to the ventricles "slack" in the rest and record no moment of which he says that they are open; the file does not go beyond the notes.
- "Here it keeps its thickness" was wrong for the wall between the two ventricles. True, and measured by the builder in the page: over 324 pairs of points on its two sides, 11.8 mm apart at rest in the middle of the pairs, the wall is drawn 2.1 to 8.0 mm thicker at 50 per cent, 6.1 in the middle; the outer wall keeps its thickness (0.0 in the middle of 2,370 points, 0.3 at the ninth tenth). The panel now says so with the numbers.
- That an atrium is largest when the ventricles' contraction ends stood under Maceira's name; it is Kawel-Boehm's finding and the builder's placing. True. The key now says which is whose, and the file names the paper.
- Three sentences on the living heart, that it shortens from base to tip, twists and thickens, had no text in the notes. True: written from memory. They are out; the file says that no text read gives how the wall moves.
- "The bundle of His" was cited to Gray's passage, which the notes do not bear. True. It is out, and the line on what sets the beat going is the builder's, from what the model holds. The single page numbers are now the passage's two pages, as the notes have them.
- "So that the heart stays one piece" against 4.9 mm at the right atrium in the builder's own record. True. The panel now says that the two walls come up to 4 mm apart there: 4.9 less the 1 mm of the instrument's rest.
- In the rest the line said "blood flows in from the veins" while the drawn atria grow smaller. True. The line now gives Gray's whole sentence, into the atria and slightly on into the ventricles, and each atrium's curve says that it fills while the ventricles contract and has passed on a third before it contracts.
- The second look kept two notes whose reason holds only where a wall is marked. True. Its rows have one note now.
- Breathing's new line said a gap of up to 12 mm where the roots stand up to 13.7 mm from the wall. True as a distance. It now says that the roots come away by up to 12 mm, and its origin gives 6 to 14 against 2 at rest.
- "Lying in a scanner", "middle values" for means, the names of Zhan's co-authors, limits without their kind. True: the first and the third were from memory. Now "mean values, measured by magnetic resonance", "Zhan and others" as the notes have it, and "95 per cent interval" at Maceira's limits.
- Two "openings" in one sentence; "bicuspid" in the panel against "mitral" in the parts' names; "beat as one" under "Not shown". True. Reworded: the entry is "the tricuspid, and the mitral, which Gray calls the bicuspid"; the last sentence is out.

Not acted on: none. The repairs changed words, one rule and tests; no curve, no change and no number that moves a part, so the measures above stand. Read again in the page after them: the panel shows the new lines, the second look says nothing of a mark, and breathing's line reads as reworded. Left as it is and named: the atria's blood stands beyond their walls at rest by up to 14 and 17 mm in the model itself, as slice 0 measured; the drawing does not add to it.

### Not measured: the played clock

Pending. While these measures were made the pane drew its pictures in an uneven rhythm: two about a second apart, then three about 20 ms apart, and so on, with the page's own work never held longer than 120 ms. Walking and quiet breathing, played in the same minutes, showed the same. The player counts half a second at most for one picture, so every played clock ran slow by the same share: walking 1.68 seconds a stride against 1.10, running 1.07 against 0.70. That is the pane, which draws so when the app's window is not in view; it is not a time of the app. So the beat's 0.8 seconds by the page's clock and the poses a second are not measured. When the pictures came evenly they were about 20 ms apart with the heart framed.

### P9, the released movements

Recorded again from the record's own address (five layers, the view in the address) and compared with `trial/released-before.json`: the same at all 200 half per cents of walking and of running, in how every part is drawn, where every bent point lies, the panel's words, the speeds and the state after "Leave". Two differences: the planned line "Processes", which now names "Quiet breathing" and "The heart's beat"; and the clock, void for the reason above. P9: Passed but for the clock, which is Pending.

### The owner session's four repairs, the fourth

Done as said under "What was built": the gap is measured and said under "Not shown". In the heart's own process the roots follow.

### What entered the repository in slice 4 from a text or a data set

- Gray 1918. Conditions: public domain. Entered: the three phases and their tenths of a second, the beat's 0.8 seconds, what the walls, the valves and the papillary muscles do, in this app's own words; his "slightly" quoted as one word under "Not shown".
- Zhan and others 2016. Conditions: Creative Commons Attribution; the authors, the title, the journal and the licence are named. Entered: two numbers, 64 and 58 per cent, with their limits of normal. The paper is named in full in the file, which the panel shows. Kept.
- Maceira and others 2016. Conditions: Creative Commons Attribution 4.0; named as above. Entered: four numbers from its tables 1 and 6, 35 and 59, 36 and 56 per cent, with their limits. Named in full in the file, which the panel shows. Kept.
- StatPearls, "Physiology, Cardiac Cycle". Conditions: Attribution-NonCommercial-NoDerivatives 4.0; a text to compare with, never the source of a row; only facts cited. Entered: its name in the file's list of sources and once under "Not shown", as the text of today on how the ventricles fill, in this app's words; no sentence and no number of it. Kept.
- Kawel-Boehm and others 2020. Conditions: Creative Commons Attribution 4.0; named as above. Entered after the review: one fact in this app's words, that an atrium is largest in the ventricles' contraction, just before the valve to its ventricle opens; no number. Named in full in the file. Kept.
- No file was downloaded. OpenStax was not read. Nothing of the table of 2001 is in a file of the app.

The file's origins, counted: 3 rows, 3 phases, the beat's time and 8 entries of "Takes part" from Gray; 10 keys from Zhan and Maceira; 8 changes and one reach set by the builder, each with its reason; of 8 lines under "Not shown", 3 from Gray and 5 the builder's.

### Checks

At `58e72e3`: `npm run check` Passed, 17 test files, 408 tests; `npm run smoke` Passed. After the review's repairs, on the tree that is handed over: `npm run check` Passed, 17 test files, 409 tests; `npm run smoke` Passed.

The host's checks of the pull request, read on 2026-12-15 for `3770fe1`: Ubuntu and Windows Passed; the macOS job was cancelled by the host, which found no runner for it ("The job was not acquired by Runner of type hosted even after multiple attempts"), so that result is Skipped, and the run as a whole shows as failed. The same happened for `2470382`.

## Slice 4b: the heart made readable, on the owner session's word of 2026-12-16

The owner session accepted the heart's build at `6e429ad` and asked for one repair slice before metabolism; its words are in the [approval](approval.md). Built at `26f13cd`, measured at `2f9af3d` on 2026-12-16 and again after the review's repairs, which are under slice 5.

### What was built

- The walls stay see-through and unmarked through the whole beat; that way is the file `heartbeat`, and the marked way is out of the app, with the form's second list of looks.
- The blood in two colours, a new field `colours` of the form: blue for the blood from the body (the right atrium's and the right ventricle's spaces, the two venae cavae, the pulmonary trunk), red for the blood from the lungs (the left atrium's and the left ventricle's spaces, the four pulmonary veins, the ascending aorta). The legend names the two; "How it is drawn" says that the blue is a convention of drawing and that in life this blood is dark red. Which blood is in which part is Gray's, pp. 497 and 502; that it is drawn blue is this app's.
- The muscles' layer is not switched on by the heart's beat, and no process switches on a layer that its file does not name. The papillary muscles needed nothing: the model holds them in the organs' layer.
- What takes no part is drawn fainter than see-through, a new field `faint`: an opacity of 0.04 against the 0.1 of see-through, set by the builder's eye. 0.025 was tried first; 0.04 is the value at which the builder still sees the skeleton with the whole body in view.
- The panel of a process is folded: "Takes part", "How it is drawn", "Not shown" and "Sources" stand closed until opened, and what was opened stays open while the round plays. The rows of the part of the round that plays stay open. Walking's and running's panels are as they were.
- The row of the intercostal muscles carries the mark "1918 and today differ", with the text of today from StatPearls in this app's words.
- The gap at the great vessels stays under "Not shown".

### The pictures

All at 380 by 719, the canvas 760 by 506, from the link `#layers=skeleton,organs&move=rest&stride=heartbeat:<place>` and then "Go to the heart".

- Before, at `6e429ad`: [at 0 per cent](pictures/heart-before-0.png), [at 50 per cent](pictures/heart-before-50.png).
- After: [at 0 per cent](pictures/heart-after-0.png), [at 50 per cent](pictures/heart-after-50.png). With the muscles' layer switched on by hand: [at 50 per cent](pictures/heart-after-50-with-muscles.png).
- The far view, the whole body in view, at 50 per cent: [the picture](pictures/heart-after-50-far.png). The skeleton is still seen. The value is one, 0.04, at every distance, and it holds for a process whose file has `faint`: the heart's beat and "After a meal". Quiet breathing has none and is drawn as before.

### Measured in the page

Instrument: `trial/heart-measures.js`, taught the two new kinds of look. First run: at 380 by 719, begun from `#layers=skeleton,organs` with nothing chosen; 200 places, the nesting by rays at 25 of them; the pane was hidden, so the clock was not read then. Its numbers:

- P6, the order: Passed. The atria's walls and the ventricles' wall are at work only inside the file's stretches, at 0 wrong places of 200, and never both.
- P6, the size: the left ventricle's blood space at its smallest has 0.36 of its largest, at 50 per cent, against the file's 0.36; the right ventricle 0.42, the left atrium 0.41, the right atrium 0.44. As at `6e429ad`.
- P6, the nesting: no point of the two ventricles' blood beyond the walls; the left atrium 14.28 mm, which is the model at rest; the right atrium 16.39 mm against 16.53 at rest. The vessels' roots stay within 3.7 mm of the walls; the atria's walls within 1.81 and 4.88 mm of the ventricles' wall. As at `6e429ad`.
- P3: Passed. No part changes its kind within the round; no part that takes part solid is drawn see-through; no other part is drawn solid. Faint 1,881 parts and 37 hidden ones; see-through 11, which are the three walls and the eight great vessels in their colour; solid in their own colour 17; solid in a colour of the process 4, the four blood spaces; not loaded 1,072.
- P11: a pose in 3.3 ms in the middle, 6.7 at the 95th of 100, 7.9 at most; made ready in 84 ms. At `6e429ad`: 3, 6.6, 9 and 61.
- P10: Passed. After "Leave" the view is the same as before the choice and as after it; no touched part lies away from rest (0 mm, 32 parts); the state differs in the layers, where the vessels' layer that the process switched on stays on, and in what follows from that, the count of shown parts; the 1,007 parts whose look differs are that layer's. This run began outside the Move mode, so the state also shows the Move mode on afterwards, as after walking.
- The layers after the choice from skeleton and organs alone: skeleton, vessels, organs. The muscles' layer stays off.

Second run, after the review's repairs, pane shown, begun from `#layers=skeleton,organs&move=rest`, where the Move mode's own switch had the muscles on before the choice; its record is `trial/heart-round-4b.json`, which replaced the first run's. The order, the four shares, the nesting, the roots and the junction are the same to the last digit. P3 Passed: faint 2,374 and 231 hidden, see-through 11, solid 17 and 4, not loaded 385. A pose in 3 ms in the middle, 4.5 at the 95th, 7.6 at most; made ready in 65 ms. P10 Passed: after "Leave" the vessels' layer alone stays on, no part away from rest, the view the same.

By real clicks at 380 by 719, pane shown, on 2026-12-16:

- P1: Passed. "Play" set `playing` and the place moved on; "Pause" cleared it and the place stood for 1.2 seconds (84.15 and 84.15); the slider put to 37.5 gave 37.5, in the ventricles' contraction, with the wall of the ventricles and the papillary muscles at work; the speeds gave 1, 0.5 and 0.25; the link with `stride=heartbeat:0`, reloaded in an earlier run at this size, gave that process at 0.
- The played clock, which was Pending since slice 4: 10.03 beats in 8.014 seconds, 0.799 seconds a beat against the file's 0.8. Passed.
- The legend: "Blood from the body", "Blood from the lungs". The four folds closed at the start; in an earlier run a click opened "Not shown" and it stayed open when the rows were drawn anew.
- "Leave" by click: no process chosen, the view as before.
- Quiet breathing, chosen by click: the legend shows "1918 and today differ"; the state names the intercostal muscles under it.
- No sideways overflow at either size.

At 1280 by 800, pane shown: the link `#layers=skeleton,organs&move=rest&stride=heartbeat:50`, reloaded, gave the heart at 50 with the layers skeleton, vessels and organs, the legend of the two bloods and the four folds closed. The round's measures were not repeated at this size: they do not depend on it.

### The host's check that failed on macOS

For `3c3bc9e`, run 49661786388, read by `gh` on 2026-12-16: Ubuntu and Windows Passed. The macOS job was cancelled by the host after 15 minutes; the log's words: "The job was not acquired by Runner of type hosted even after multiple attempts", with the notice "Due to capacity constraints, jobs targeting macOS arm64 runners may experience longer queue times." No test ran and none failed. On the owner session's word the job was run once more: Passed, in 82 seconds (08:11:42 to 08:13:04 UTC on 2026-12-16).

### What entered the repository in slice 4b from a text or a data set

- Gray 1918. Conditions: public domain. Entered: which blood each side of the heart and each great vessel carries, pp. 497 and 502, in this app's words; no sentence of his.
- StatPearls, "Anatomy, Thorax, Muscles". Conditions: Attribution-NonCommercial-NoDerivatives 4.0; a text to compare with, never the source of a row; only facts cited. Entered: one fact in this app's words, as the text of today in the intercostal row. The row's own source is Gray, p. 407. Kept.
- No file was downloaded. OpenStax was not read. Nothing of the table of 2001 is in a file of the app.

## Slice 5: metabolism, "After a meal"

Built and measured at `2f9af3d` on 2026-12-16, on the plan and on the owner session's words of 2026-12-16.

### The texts, read before a row was written

Read by the builder in the pane on 2026-12-16 and saved in the [notes](sources.md) at `22ee789`, before the file existed: Gray 1918 in the Internet Archive's text, pp. 497 to 498, 1100, 1188, 1198 to 1199, 1202 and 1204; and Dimitriadis and others, a review of 2021 in Nutrients under the Creative Commons Attribution 4.0 licence, read through Europe PMC, its sections 1, 3 and 4. The search found both within the slice, so "A meal's way" alone was not needed. OpenStax was not read.

The order in which the organs come to work was listed there from the two texts, in eleven lines with each line's place, before the rows were written (criterion P7). Two things in those notes were corrected before the file was written and are said in the notes: a sentence that Gray wrote before insulin was found, which no text read says; and two shares, 26 and 23 per cent, which the review's sentence does not tie to the whole meal, so the file gives neither.

### What was built

- The file `src/content/processes/after-a-meal.json`: a round of three parts. The meal's way: the stomach, the duodenum with the bile's and the pancreas's ducts, the jejunum and the ileum, the portal vein. The fed state: the pancreas, the liver and the skeletal muscles take up and store. The fasting state, 6 to 12 hours after the meal: the pancreas, the liver, the kidneys and the skeletal muscles give back. The brain is marked through the whole round. Nothing moves: the organs are marked in their turn, and the panel says so.
- Body fat is in words only: two rows without a part, one in the fed state and one in the fast, and the first line under "Not shown" says that the model has no body fat as a part. The greater omentum is not used.
- The skeletal muscles are marked on the arms and the legs only, 180 parts chosen by a rule from the model's list; the reason stands under "How it is drawn", as the builder's choice agreed by the owner session.
- The form has one new field, `drawing`: lines for "How it is drawn" that belong to no change. The guide names it.
- The round is played in 24 seconds and its first speed is called "As played"; life's time, about twelve hours, is said in words.

### The builder's own choices in the file, each marked so in the panel

- The round's 24 seconds, and where its three parts begin and end: at 24 and at 60 per cent.
- Where the rows of the meal's way begin and end: the stomach 0 to 44, the duodenum 6 to 48, the jejunum and the ileum 10 to 52, the portal vein 14 to 56. No text read says how long the meal stays in the stomach or in the intestine.
- Inside the fed state: the pancreas from 24, the liver, the muscles and the fat from 27. The order is the text's; the places are the builder's.
- Which parts stand for an organ: the liver's nine parts; for the bile's way the gallbladder, the cystic duct, the common hepatic duct and the two hepatic ducts, since the model has no common bile duct; of the brain 86 of the model's 95 parts, without the spaces and what lines them; the muscles' rule.
- The fainter look, as for the heart.

### The criteria

Instrument: `trial/meal-measures.js`; the records are `trial/meal-round-380.json` and `trial/meal-round-1280.json`. Pane shown, begun from `#layers=skeleton,organs&move=rest`.

- P1, by real clicks at 380 by 719: Passed. "Play" set `playing` and the place moved from 6.77 to 31.89 in 6.03 seconds, 23.996 seconds a round against the file's 24; "Pause" cleared it and the place stood (76.81 and 76.81 over 1.2 seconds); the slider put to 72.5 gave 72.5, in the fasting state, with its six rows; the speeds gave 0.5, 0.25 and 1; the link with `stride=after-a-meal:40`, reloaded, gave that process at 40; "Leave" gave no process and the same view.
- P2: Passed. A test holds that every part of the rows is in the model and under "Takes part", and that "Takes part" names no part that no row marks; in the page the panel's list has the file's 293 parts.
- P3, at both sizes: Passed. At all 200 places the rows at work, the part of the round and the mark of every part are the file's: 0 wrong rows, 0 wrong parts of the round, 0 wrong marks. No part switches between solid and see-through; no part that takes part is see-through; no other part is solid; every part that takes part is marked somewhere in the round. 207 parts solid or marked in turn, 86 marked throughout (the brain), 2,490 faint and 233 hidden.
- P7: Passed. The order was saved before the rows; the test "has the organs come to work in the order of the notes' list" holds the file's twelve marking rows to the eleven lines, the second line being two rows; every part is found; the page's speeds read "As played", "Half speed", "A quarter".
- P8: Passed by the file's rules and tests. Counted: 14 rows, 4 from Gray and 10 from Dimitriadis, none the builder's; 9 entries of "Takes part", 4 and 5; the three parts of the round, 2 placed by the builder and 1 from Dimitriadis; the round's time the builder's; 2 lines of drawing and the faint look the builder's; of 7 lines under "Not shown", 3 from Dimitriadis, 1 from Gray and 3 the builder's.
- P10, at both sizes: Passed. After "Leave" the view is the same as before the choice and as after it; nothing was moved; the state differs in the layers, where the nervous and the vessels' layer that the process switched on stay on, and in the count of shown parts that follows; no part that was shown before is drawn otherwise.
- P11: a pose takes 0.4 ms at most; nothing is made ready.
- P9, the released movements, recorded again at 380 by 719 with the pane shown and compared with `trial/released-before.json`: the same at all 200 places of walking and of running, in the state, in how every part is drawn, in where every point lies, in the panel's words, the speeds and the state after "Leave". Two differences, both the planned line "Processes", which now names three. A stride of walking took 1.1008 seconds against 1.0998 before, of running 0.7003 against 0.7014.
- No sideways overflow at either size. The fold "How it is drawn", opened by a click, stayed open when the place changed.

The pictures, at 380 by 719, after "Go to the belly's organs": [the meal's way, at 18 per cent](pictures/meal-18-the-way.png), [the fed state, at 40](pictures/meal-40-fed.png), [the fasting state, at 80](pictures/meal-80-fasting.png).

One thing seen while measuring, which is no fault of this slice: when a process switches on a layer that is not yet there, the state runs ahead of the drawing until the layer has arrived, and the body is then posed anew. The instrument's first run read too early and counted marks as wrong; it now waits for the layers.

### What entered the repository in slice 5 from a text or a data set

- Gray 1918. Conditions: public domain. Entered: what the stomach, the small intestine, the bile, the pancreas's juice and the portal vein do, and that the liver stores glycogen and gives it out as sugar, in this app's words, with his pages; four words of his quoted in one note, "concerned with sugar metabolism".
- Dimitriadis and others 2021. Conditions: Creative Commons Attribution 4.0; the authors, the title, the journal, the year, the identifier and the licence are named in the file, which the panel shows under "Sources". Entered: facts and numbers in this app's words, each with its section: the times after a meal, the liver's half of the meal's glucose with its span, the 80 per cent of liver, muscle and brain together, the brain's 45 to 60 per cent, the liver's 80 and the kidneys' 20 per cent in the fast, what muscle and fat do in both states. No sentence, no figure and no table of it. Kept.
- No file was downloaded. OpenStax was not read. Nothing of the table of 2001 is in a file of the app.

### The review, by two readers, and what the builder did with it

Two readers on the changes from `6e429ad` to `2f9af3d`, one on the code, one on the content against the saved notes; neither opened the app or a web page. Eighteen findings. The builder checked each against the notes or the code, found each one true, and repaired all. No row's stretch and no number of the file was changed.

The content, twelve:

1. The fasting pancreas "keeps insulin at its basal rate": not in the notes, written from memory. Now the notes' sentence: there is less insulin to glucagon, which starts the breaking down of the liver's glycogen.
2. "Not shown", a longer fast: that muscle gives up protein was not in the notes. Now what the notes hold: the liver's glycogen almost used up within about 24 hours, and ketone bodies for the brain.
3. "Not shown", the other tissues: the heart and the skin were not in the notes. Now the notes' list: the red blood cells, the organs of the belly, and the kidneys' own taking up.
4. "Not shown", how long each stretch lasts: "healthy adults after a glucose drink" was not in the notes, and the sections named were wrong for two rows. Out; the line now points to each row's own source.
5. The legend and the paragraph under "Sources" said of every process that which part works when is from a text, and spoke of curves and moved parts. A process that moves nothing now has its own words: which part works and in which order is from the texts, where a row begins and ends is this app's.
6. The 80 per cent of liver, muscle and brain stood under section 4.3; it is from 4.2, and the review says "account for" it. Corrected.
7. The three hepatic ducts stood under Gray's pages as if he named them there. The entry's source now says that they stand for the bile's way by this app's choice.
8. From 6 per cent the ducts of the liver and the pancreas are marked while the two glands are not, and the liver is unmarked until 27 per cent although it still gives out glucose at the meal's beginning. Not changed in the drawing; said in the duodenum's note as this app's choice, and put to the owner session.
9. "How it is drawn" had the muscles "already store" where their own row has them burn first. Reworded.
10. Language: the muscles' three substances go "back to the liver", not "to the blood, from which"; glycogen and insulin are now said by what the notes hold of them; "lacteal vessels" is out. What glucagon does is not in the notes and is not said.
11. The guide said that a link's process switches on its own layers "and no other", which a link without layers does not keep; and "Both" for three fields. Corrected.
12. "About" had three sentences against the form's two. Now two, and a rule holds every file to it.

The code, six:

1. A blood space in a colour of the process stayed solid under "See through" and under its layer's slider. It now follows both as the part's own colour does. Tried in the page: 0.1 with "See through" on, 1 with it off, 0.3 with the organs' slider at 30 per cent.
2. After a process opened by a link without bones and muscles, "Leave" and then "Walking" played on an empty view. A movement chosen after such a process now switches the two layers on, once. Tried by clicks from `#layers=organs,vessels&move=rest&stride=heartbeat:50`: after "Leave" the layers are vessels and organs, after "Walking" skeleton and muscles are on as well.
3. The folds were built anew whenever a row began or ended, three times in a beat, so a click could miss and the keyboard's focus was lost. They are now built once for a process. Tried: "Takes part" opened by a click while the beat played; after 15 redraws of the rows it was the same element and open.
4. A part in a colour of the process lost that colour under the pointer. It keeps it now, as a marked part keeps its mark. Tried through the model: the blood space and the vena cava keep their colour, a valve still lights up.
5. The legend's last line, as the fifth of the content.
6. A test's check on the trunk's muscles was skipped for a name that the model does not have. It now names five parts of the model and requires each to exist.

Measured again after the repairs: the heart's round as above; "After a meal" at both sizes, the same numbers as before; walking and running against their record, the same but the planned line, a stride of walking 1.0997 seconds against 1.0998 and of running 0.7000 against 0.7014. The numbers under "The criteria" are the same in both runs; the pictures are from before the repairs, which changed no drawing in them.

### Checks

On the tree that is handed over, but for the lines of the documents that report it: `npm run check` Passed, 17 test files, 417 tests; `npm run smoke` Passed. The build warns that the script is larger than the 900 kB that the project set as its mark at the start (1,048 kB); it is a warning and fails nothing, the meal's file adds about 36 kB to it, and when the mark was first passed was not looked up.

The page's console showed no error after the last measures.

### Not verified

- The heart's round was measured at 380 by 719 only; at 1280 by 800 the link, the layers, the legend and the folds were read, and "After a meal" was measured whole.
- Pictures drawn a second were not measured for either process.
- The second and the fourth repair of the code were tried through the app's own calls and by clicks, not by a pointer resting on the heart; no test of the model's materials was added.
- What a learner makes of the unexplained names lactate, alanine, glutamine and ketone bodies.
- The owner session's own look in the page.

## The second mark of "After a meal", on the owner session's word of 2026-12-16

Date: 2026-12-16. Built at `ad001ee`, reviewed and repaired in the commit that brings this section. The owner session's words are in the [approval](approval.md), in the section received on 2026-12-16 at build-13 (`7cac735`).

### What was built

- A row of a process file may carry `mark`: `"takes up"` or `"gives out"`. The part is drawn in that mark's colour: a blue for a part that takes up or stores (`#1f9ad6`), a red-orange for a part that gives out (`#cf4c0b`). A row without it is a part at work, in yellow as before. The four marks that a process can show, works, differs, takes up and gives out, stand ten steps of brightness apart (CIE L* 80, 70, 60, 50), so none is told from another by its hue alone; a test holds that.
- The legend in the view names each mark that the file uses, with a sign of its own: "▲ Works in this part of the round", "◄ Takes up or stores", "► Gives out". The list of rows shows each row's sign and the same words.
- `state().stride` names the rows at work that take up and those that give out, as `takesUp` and `givesOut`.
- Three rules of the form, each with a test: the mark is one of the two words; a row with a text of today has no mark; two rows that mark the same part at the same place carry the same mark. After the review a fourth: a file with colours of its own has no mark.

### Which row bears which mark, each from its own words

- The stomach: takes up. Its words: "stores the meal for a time" (Gray p. 1100). The mark's own words are "takes up or stores"; the row's note now says that its colour stands for storing and that the taking up is the small intestine's.
- The duodenum, with the bile and the pancreas's juice: works. Its words have the bile and the juice poured into it; the note now says that it takes up too, as a part of the small intestine.
- The jejunum and the ileum: takes up. "its products are absorbed" (Gray p. 1100).
- The portal vein: works. It carries.
- The pancreas, after the meal, and in the fasting state: gives out. "gives out insulin".
- The liver, after the meal: takes up. "stores on average half of the meal's glucose as glycogen".
- The skeletal muscles, after the meal: takes up. "take up glucose".
- The body's fat, after the meal: takes up, in words only. "the meal's fats are stored in it".
- The brain: takes up, through the whole round. "it takes 45 to 60 per cent of the glucose that the tissues take up".
- The liver, in the fasting state: gives out. "gives out about 80 per cent of the glucose that enters the blood".
- The kidneys, in the fasting state: gives out. "give out about 20 per cent"; the note now says that they also take up 10 to 15 per cent of what the tissues take, and are marked for what the row says.
- The body's fat, in the fasting state: gives out, in words only. "gives out fatty acids".
- The skeletal muscles, in the fasting state: works. The owner session asked which mark the review's words bear. They bear both: by section 3 of the review, as the notes hold it, the muscles take their fuel from fatty acids and give lactate, alanine and glutamine back to the liver. A part that the text has take and give is marked as at work; the row's note and "How it is drawn" say so, and say that it is this app's choice.

So at 40 per cent the liver and the limbs' muscles are blue and the pancreas red-orange; at 80 per cent the liver, the pancreas and the kidneys are red-orange, the limbs' muscles yellow, the brain blue.

### The pictures

Before, at `7cac735`: [40 per cent](pictures/meal-40-fed.png), [80 per cent](pictures/meal-80-fasting.png). After: [18 per cent](pictures/meal-18-the-way-two-marks.png), [40 per cent](pictures/meal-40-fed-two-marks.png), [80 per cent](pictures/meal-80-fasting-two-marks.png). The pictures after were taken at `ad001ee`; the review's repairs changed notes and rules and no mark.

### Measured in the page, after the review's repairs

Pane shown, 2026-12-16, at 380 by 719 and at 1280 by 800, by [the instrument](trial/meal-measures.js); records [380](trial/meal-round-380.json), [1280](trial/meal-round-1280.json).

- At all 200 places: 0 wrong rows, 0 wrong parts of the round, 0 parts marked or unmarked against the file, 0 parts drawn in another mark than their row's, 0 places where `takesUp` or `givesOut` differ from the file. Passed at both sizes.
- Parts in each mark: at 18 per cent 93 take up and 8 work; at 40 per cent 282 take up, 8 work, 1 gives out; at 80 per cent 180 work, 86 take up, 12 give out.
- No part switches between solid and see-through; the kinds of look are those of slice 5. A pose takes 0.4 ms at most. After "Leave" the state, the view and every part's look are as before the choice, the run begun with all five layers on.
- The legend reads the three lines above; no overflow at 380 by 719. The heart's, breathing's and walking's legends were read at `ad001ee` and are unchanged.

### The review, by two readers, and what the builder did with it

Two readers, one on the code and one on the content against the notes, at `ad001ee`; eighteen findings. I checked each in the files myself; all were true. Repaired:

- The two new colours lie near a process's own blue and red (brightness 50.05 against 49.53, and 60.12 against 52.51). No file has both today. Now a rule: a file with colours has no mark; a test; a sentence in the guide.
- The rule "one part, one mark" looked at the 200 half per cents only, and a stretch may begin anywhere. It now looks where each row begins, which finds every shared place. Tests added for a row that marks nothing, a row with a text of today, a stretch over the round's end and a stretch off the half per cents.
- The kidneys, the stomach and the duodenum: each marked for one thing while the texts have it do another too. Each row's note now says so, in words that the notes carry (sources.md, the lines on Gray p. 1100 and on the review's sections 3 and 4.6.1). The marks themselves stand; they are put to the owner session below.
- The fasting muscles' note and the line under "How it is drawn" now say that "both, so at work" is this app's choice.
- The panel now takes a row's mark from its text of today first, as the model does. The scripting page names `takesUp` and `givesOut`. The guide's paragraph on `mark` says what the code does. A comment had slipped off its type; the brightness comment and the test's title now say "among those shown together".

Not changed: the legend names a mark that only a row in words carries; in this file both marks are also drawn. The guide says it.

### For the owner session's decision

Three marks follow the letter of the owner's rule and a reader found each open to another reading. Each now carries a note. Recommended: as built.

- The stomach, "takes up" on Gray's word "stored". The other way: "works", since it takes nothing of the meal up.
- The kidneys in the fasting state, "gives out". The other way: "works" by the both-rule, since the notes also have them take glucose up.
- The duodenum, "works", while the rest of the small intestine "takes up". The other way: say the absorbing in its words too and mark it "takes up".

### What entered the repository with the second mark from a text or a data set

- No new text was read, and nothing was downloaded. The three new notes restate what the notes of slice 5 already hold from Gray (public domain) and from the review of 2021 (CC BY 4.0, cited for facts, no copy kept).

### Checks

On the tree of the commit that brings this section, but for the lines of the documents: `npm run check` Passed, 17 test files, 418 tests; `npm run smoke` Passed. The build's warning about the script's size stands (1,051 kB against the project's mark of 900 kB); it fails nothing.

### Not verified

- Walking and running were not measured again against their record after the second mark; the change touches their legend's code only by a type, and their tests pass.
- Whether the two colours read apart for a person who sees colours otherwise: held by brightness and by the signs, not tried with a person.
- The owner session's own look.

## Slice 6, the deep breath: the trial in the page's memory, stopped with its numbers

Date: 2026-12-16. Nothing of slice 6 is built in the app. The trial is [a script](trial/deep-trial.js) that the page of the builder's preview reads; its record is [deep-trial.json](trial/deep-trial.json), taken at 1280 by 800 with the pane shown, on the model as on the branch. It holds nothing of the table of 2001 and does not load the script that does.

The owner session's word: "If the trial shows that the chest cannot stay whole within the plan's marks, or that it needs more than this one slice, stop and tell me with its numbers." The trial shows both. I stopped.

### What Gray gives, and what the trial set

Gray, "Deep Respiration", p. 408, read again by myself and saved in the [notes](sources.md): the dome 30 mm down; the manubrium 30 mm up and 14 mm forward; the angle under the ribs 26 mm wider at 30 mm below the joint of the sternum's body and the xiphoid process; all ribs raised but the last. No angle for a rib.

The trial's own choices, each the builder's: each of the ribs 1 to 7 turns about the left-right line through its head, by the angle that carries its front end nearest to Gray's 30 up and 14 forward: 26.4, 15.6, 12.8, 11.0, 10.1, 9.8 and 10.2 degrees, and the ends miss the sternum's place by 0.2 to 4.3 mm; ribs 8 to 10 as the seventh; the eleventh half of it; the twelfth still. The sternum goes by Gray's numbers, the cartilages follow ribs and sternum, the diaphragm sinks by breathing's own change with 30 mm, the lobes and the organs under the dome follow as in the quiet breath.

### The plan's five marks, at 21 places from rest to the deepest

- The lobes' volume: 3.131 litres at rest, 4.167 at the deepest, a gain of 1.036, no step back. Passed.
- Lobes' points inside bone or cartilage: 0.0051 at rest, 0.0053 at most, against 0.02. Passed.
- Hard joints: rib and cartilage at most 0.09 mm farther than at rest, cartilage and what it sits on 0.02 mm, the diaphragm's rim 2.0 mm as at rest. Passed.
- The lobes' base within 5 mm of the diaphragm: 0.9523 of the points at the least, against 0.95. Passed, narrowly; the worst points lie 50 mm or more away, at the right front, where the front wall rises and the dome sinks.
- The diaphragm's points inside the liver, the stomach or the spleen: 185 of 3,392 at the deepest against 7 at rest. Failed.

What was tried for the fifth mark, without choosing a number to pass it: the ribs are not the cause (with the lower ribs still, 185 again). The cause is the steep fold of the sheet between its held rim and the dome 30 mm lower. Holding a wider band of the sheet to the wall: with 4 to 80 mm in place of 4 to 40, 13 of 3,392 and a gain of 0.689 litres; with 4 to 96 mm, 8 of 3,392, a gain of 0.588 litres, and the dome then sinks 26.0 mm, not Gray's 30. No setting tried gives both Gray's 30 mm and the mark.

### What must follow the ribs

- The collarbones. By the engine's "follow" after the manubrium and the shoulder blades the joints hold, but the bone bends: distances between its own points change by up to 27.5 mm. As a stiff piece turned about its end at the shoulder blade, 13.4 degrees up and 5.3 forward, its other end misses the manubrium by 4.0 mm. So the collarbones need what the ribs need: a new kind of change, a turn of a part about a line through its own hinge. The engine has none.
- The chest's muscles. 90 parts of the muscles' layer lie within 3 mm of the moving wall, 259,009 points: the three sheets of intercostals, the pectorals, the serrati, the abdominal muscles, the scalenes, the latissimus, the trapezius, the back's muscles and their fasciae. Following the bones within 20 mm point by point, the muscles go no deeper into bone than at rest (7,963 of 64,782 tested points against 8,152), and of the 38,849 points that touch bone at rest the middle one ends 1.3 mm from it, the 95th of 100 at 2.3 mm, the worst 21.8 mm. But the surface does not stay whole: a point farther than 20 mm from a bone stays where it was, and the ribs and cartilages come through the pectorals and the belly's wall. The pictures show it: [at rest](pictures/deep-trial-rest-muscles.png), [the deepest breath](pictures/deep-trial-deepest-muscles.png). Without the muscles the chest reads well: [at rest](pictures/deep-trial-rest.png), [the deepest](pictures/deep-trial-deepest.png).
- What the trial did not move and what lies at the moved wall: 47 parts of the skeleton's layer (the intercostal membranes, the ligaments of the ribs' heads, the capsules), 33 of the nerves' (the intercostal nerves), 57 of the vessels' (the intercostal arteries and veins), 13 of the organs' (the pleura with 9,238 points). Each would stay behind a moved wall, as the muscles would, unless it follows too.

### The time of a pose

P11 asks me to come to the owner above 50 ms. The chest alone, with new normals: 21.6 ms in the middle, 24.6 at most. With the 90 muscle parts following: 76.8 ms in the middle, 82.7 at most, pane shown. Preparing takes about 2 seconds once.

### Gray's 26 mm

Not reachable in this model by any turn of the ribs: at 30 mm below the joint the model's rim is the seventh cartilages close to the sternum, 40.3 mm apart, and they go with the sternum; the width there changed by 0 mm. It would be said under "Not shown".

### What the trial says, in short

- The bones, the cartilages, the lobes and the dome can show Gray's deepest breath, with a new kind of change for ribs and collarbones.
- The fifth mark of P5 fails at Gray's 30 mm, by 185 points against 7. It passes only with a dome that sinks less than Gray says, or as a named exception, as the quiet breath's one point was.
- With the muscles' layer on, the chest does not stay whole unless the muscles are moved by something better than following, and a pose then costs more than P11's 50 ms. That is more than this one slice.

### For the owner session's decision

- A. The deep breath with the muscles' layer left off, as the heart's beat does: bones, cartilages, lobes, dome and the organs under it; the muscles named in the rows and in words, not marked in the view; the new kind "turn" for ribs and collarbones; Gray's 26 mm and the unmoved soft parts under "Not shown". The fifth mark is then the owner's to decide: Gray's 30 mm with a named exception (185 points of 3,392 inside the organs under the dome, seen from below only), or the wider band that passes it and sinks the dome 26 mm with 0.59 litres gained. One slice. Recommended, with Gray's 30 mm and the exception named in the panel.
- B. The deep breath with the muscles: a way to move 90 muscle parts with the wall that keeps the surface whole and a pose under 50 ms. Not one slice; I would plan it as a goal's part of its own and cannot say today that it succeeds.
- C. No deep breath in this goal: the trial's findings go into "Not shown" of quiet breathing and into the debt list, and the goal closes with slice 7.

With it, the owner's question to me: should the quiet breath's ribs rise by a share of the deep breath? Gray gives 12.5 mm of the dome in a quiet breath against 30 mm in the deepest, a share of 0.42, and no measure of the ribs in a quiet breath. A share of the ribs' turn would be the builder's number on the builder's angles. With the muscles' layer on, which quiet breathing shows, even a small turn meets the same question of the muscles as above. Recommended: the quiet breath's ribs stay still, as accepted, with the sentence under "Not shown"; decide again only if B is ever built.

### What entered the repository in the trial from a text or a data set

- Gray 1918, p. 408 (public domain): the passage on deep respiration, in words and three short quotations, in the notes; its three numbers in the trial's script.
- Nothing downloaded. Nothing of the table of 2001. No file of the app changed for slice 6.

### Not verified

- A deep breath's time: no text read gives one.
- The pose time in the hidden pane, which P11 names; the numbers above are with the pane shown.
- Whether option A's picture of the chest satisfies a learner without the muscles: the owner's look.

## Slice 6, the deep breath built as way A; the stomach's mark; on the owner session's word of 2026-12-16

Date: 2026-12-16. The owner session's word, received at `f60550f`, stands word for word in the [approval](approval.md), "The deep breath decided as way A; the meal's three marks; slice 7 and the handover". Model `77ae86f74999`. Records: [deep-measures-380.json](trial/deep-measures-380.json), [deep-measures-1280.json](trial/deep-measures-1280.json), both taken again after the review's repairs, [deep-bands.json](trial/deep-bands.json), [deep-organs.json](trial/deep-organs.json); instruments: [deep-measures.js](trial/deep-measures.js), [deep-fit.js](trial/deep-fit.js). The preview's pane was shown in every run.

### What was built

- A new kind of change, `turn`: a part turns as one stiff piece about a line through its own hinge. The form in `src/content/processes.ts`, the rules in `src/model/process.ts`, the geometry in `src/model/changes.ts`. The hinge is the middle of the part's own points near what it is hinged at, taken where those points lie after the changes before; the file names the way of the line and the way in which the far end sets out, never a sense of turning, so that a left and a right part need no two entries. A turned part's light is turned with it.
- The file `src/content/processes/deep-breath.json`, "A deep breath", second under "Processes". Its only source is Gray 1918. Drawn by Gray's numbers: the breastbone 30 mm up and 14 mm forward, the dome 30 mm down. Drawn by the builder's numbers, each marked so in the panel: the ribs' angles, the collarbones' two angles, the 8 seconds, the halves of the breath, the band of the sheet.
- The rows: the diaphragm, marked while breathing in; seven rows in words for the muscles that Gray names, each with its page and a note that it is not marked. The list of what the passage names was saved in the [notes](sources.md) before the rows, and a test holds the rows to it (P2).
- The stomach of "After a meal" bears no mark of its own and is so drawn as at work; its note says why.
- The quiet breath's ribs stand still, as decided; its file is unchanged.

### One departure from the owner's word, for the owner's look

The word says: "The muscles' layer is left off, as the heart's beat does." The model keeps the diaphragm in the layer of the muscles, and a part that a file moves or marks must lie in a layer that the file switches on. So the file switches the muscles on and draws everything that takes no part faint, at 0.04 of full strength, as the heart's beat draws the ribs: the muscles are there as a haze, not as a layer left off. The panel says so under "How it is drawn". Pictures at 380 by 719: [at rest](pictures/deep-rest-380.png), [at the deepest](pictures/deep-deepest-380.png); at 1280 by 800: [at rest](pictures/deep-rest-1280.png), [at the deepest](pictures/deep-deepest-1280.png). The other way, not built: a way to show single parts of a layer without the layer, which is a change of the viewer.

### The builder's numbers, and how each was set

By [deep-fit.js](trial/deep-fit.js) in the page, with the app's own definition of the hinge:

- Each of the ribs 1 to 7 turns by the angle that carries its front end nearest to where Gray puts the breastbone. Left and right agree within 0.12 degrees; the file has one angle for a pair: 26.4, 15.6, 12.8, 11, 10, 9.8 and 10.2 degrees. As drawn, the front ends miss the breastbone's way by 1.9, 1.5, 0.1 to 0.2, 0.4, 1.1 to 1.2, 1.6 to 2.2 and 4.2 to 4.3 mm.
- Ribs 8 to 10 turn as the seventh, by 10.2 degrees; the eleventh by half of that, 5.1; the twelfth stands still. No text gives these: Gray says only that all ribs are raised but the last.
- Each collarbone turns about its end at the shoulder blade by 13.4 degrees upward and 5.3 forward; its other end then misses the manubrium by 4.0 mm, 3.3 of them sideways. Gray has the sternocleidomastoids hold the collarbones; the drawing turns them so that they stay at the rising breastbone, and the panel says that this is the drawing's way.
- The band of the sheet, 4 to 75 mm: below.
- 8 seconds a breath, half of it breathing in: no text read gives either. The first speed therefore reads "As played".

### The fifth mark of P5: a wider band, tried as the owner asked

The band in which the sheet goes part of the way, with everything else as in the file, at ten places from rest to the deepest; points of the sheet inside the liver, the stomach or the spleen, of 3,392 tested, 7 at rest:

- 4 to 40 mm, the quiet breath's band: 185. The dome 30 mm, the lungs' gain 1.036 litres.
- 4 to 50: 155; 0.944 litres. 4 to 60: 110; 0.852. 4 to 70: 53; 0.766.
- 4 to 75: 36; the dome 30 mm; 0.726 litres. This is the file's band.
- 4 to 80: 13; the dome 29.73 mm; 0.689 litres. 4 to 96: 8; the dome 26.03 mm; 0.587 litres.
- 10 to 75: 40. 20 to 75: 38.

The mark does not hold at Gray's 30 mm with any band. The top of the dome lies 75.9 mm from the nearest part that holds the sheet, so a band wider than that takes from the dome's 30 mm. The file's 75 is the widest band in which the top still goes the whole way: set by that reason and not by the mark, which fails with it. As the owner said for this case: the mark stays Failed, with 36 of 3,392 against 7; "How it is drawn" says in plain words that near its edge the sheet is drawn through the surface of the liver, with the number; and the worst place is 27 of the 36 points, in the liver's segment viii at the right front, the others in its segments ii and v.

The link to the worst place, at the deepest, for the owner's look (the builder's preview, or the site after a release): `#layers=skeleton,muscles,organs&view=-0.3,1.15,0.6,-0.0874,1.2389,0.1664&move=rest&stride=deep-breath:50`. The picture from there: [the right front of the chest at the deepest](pictures/deep-worst-place-1280.png).

### What the organs under the dome do, found while measuring

Record: [deep-organs.json](trial/deep-organs.json).

The liver, the stomach and the spleen follow the sheet point by point, as in the quiet breath. In the deep breath the sheet's edge rises with the ribs while its dome goes down. So, at the deepest: of the liver's points 52 of 100 rise, by up to 30 mm, while its top goes down by 30, and its volume is 0.904 of rest; of the stomach's 47 of 100 rise, by up to 29.8 mm, volume 0.979; of the spleen's 77 of 100 rise, by up to 20.6 mm, volume 1.068. No text read says that any of them rises. The panel's lines for the three say what is drawn. One other way was tried in the page's memory and is not built: the three carried down as stiff pieces by the dome's 30 mm. It gives 91 of 3,392 points of the sheet inside them, worse than the 36.

### Measured in the page, at every half per cent of the breath

The same at 380 by 719 and at 1280 by 800, but for the times.

- P1, the state against the file at 200 places: 0 wrong rows, 0 wrong parts of the breath, 0 wrong marks. The legend: one line, "Works in this part of the breath". The speeds: "As played", "Half speed", "A quarter". By real clicks at 380 by 719: the button "A deep breath" chooses it at 0 and leaves the view; "Play" plays, and the place moves on from 24.7 to 38.4 at 12.5 per cent a second, which is the file's 8 seconds a breath; "Pause" stops it and the place stands for a second; the slider set to 37 gives 37, breathing in, six rows at work, the diaphragm marked; the speeds give 0.5, 0.25 and 1; "Go to the chest" moves the view; the link `stride=deep-breath:37`, reloaded, gives the process at 37 with the file's three layers; "Leave" ends it. At 1280 by 800 by clicks: the choice, "Play" and "Pause". Passed.
- P2: the test "a deep breath" holds the rows to the notes' list, 0 moved parts outside "Takes part". Passed.
- P3: no part changes between solid and see-through; 55 parts solid at every place, the 54 bones, cartilages and lobes and the diaphragm; 36 see-through; every other part faint. Passed.
- The file's numbers as drawn (P4's measure, on this file): the dome deepest at 50 per cent, 30.00 mm down; the manubrium 30.00 mm up and 14.00 forward. Three breaths by the page's clock: 8.0016 seconds a breath at 380 by 719, 7.9998 at 1280 by 800, against 8. Passed.
- P5, first mark: the lobes hold 3.131 litres at rest and 3.857 at 50 per cent, a gain of 0.726; no step back. Passed.
- P5, second mark: lobes' points inside bone or cartilage 0.0051 at rest and at most, against 0.02. Passed.
- P5, third mark: a rib and its cartilage at most 0.09 mm farther apart than at rest; a cartilage and what it sits on 0.02; the diaphragm's rim 2.0 mm from the wall as at rest. Beside the plan's three: a rib and the spine 0.37 mm, a collarbone and the breastbone 0.3, a collarbone and its shoulder blade 0.01. Passed.
- P5, fourth mark: the lobes' base within 5 mm of the diaphragm on 0.958 of its points at the least, against 0.95; the worst points 50 mm or more away, where the front wall rises and the dome sinks. Passed.
- P5, fifth mark: 36 of 3,392 points of the sheet inside the liver at the deepest, against 7 at rest. Failed; said in the app, as above.
- The stiff pieces: no rib, collarbone or piece of the breastbone changes a distance between its own points, to a hundredth of a millimetre.
- P10: after "Leave" the state and the view are as before the choice, the 89 touched parts lie 0 mm from rest, no shown part is drawn otherwise. The view is the same after the choice and after three breaths of play. Passed.
- P11: one pose takes 12.0 ms in the middle, 16.9 at the 95th of 100 and 18.3 at most at 380 by 719, and 12.1, 17.0 and 20.5 at 1280 by 800, in the runs after the review's repairs; the runs before them gave 21.3 and 20.3 at most. Preparing takes 0.6 seconds once. Under the 50 ms; the owner asked for the number: 21.3 ms is the most seen. Poses drawn a second while playing, read once each: 17.7 at 380 by 719, 28.7 at 1280 by 800.
- The chooser at 380 by 719: the six names stand in three rows, none cut.

### The meal after the stomach's change, and P9

- "After a meal" at 200 places, at both sizes ([380](trial/meal-round-380.json), [1280](trial/meal-round-1280.json)): 0 wrong rows, parts of the round, marks, marks of a row and words. Marked at 18 per cent: 92 parts take up, 9 work; at 40: 281, 9 and 1 gives out; at 80: 180 work, 86 take up, 12 give out. Leave clean. Pictures at 380 by 719: [18 per cent](pictures/meal-18-the-way-stomach-works.png), [40 per cent](pictures/meal-40-fed-stomach-works.png).
- P9: walking's and running's files are unchanged against the base of this workstream, against `13d81ad` and against the last release receipt. Recorded at 380 by 719 from the first record's own address after the deep breath was built, and once more after the review's repairs, and compared with `trial/released-before.json`: the same at all 200 places of both, in the state, in how every part is drawn, in where every point lies, in the panel's words, the speeds and the state after "Leave". Two differences, both the planned line "Processes", which now names four. A stride of walking 1.1003 seconds against 1.0998, of running 0.7003 against 0.7014, in the last run. The two links, reloaded from their records' own address: byte for byte as before. Passed, but for the planned line.

### The heart in the deep breath, found by a reader

The file said of the heart what the quiet breath's file says, that it goes down nearly as one piece. In the deep breath that is not so. Measured in the page at the deepest place: of the points of the ventricles' wall 6 of 100 rise, by up to 11.4 mm, while most go down by up to 30, and its own points come up to 35 mm nearer to or farther from each other; the pericardium's points go from 16.6 mm up to 29.9 down. The cause is the liver's: the heart follows the whole sheet, and the sheet's front edge rises with the breastbone. The file's line now says what is drawn. One other way was tried in the page's memory and is not built: the heart and its pericardium following as one stiff piece, which carries them down by 30 mm. Points of the sheet inside the pericardium, of 3,392: 88 at rest, 85 as the file has it, 151 as a stiff piece. The record of both ways not built is [deep-organs.json](trial/deep-organs.json), from `organs()` of the instrument.

### The review by two readers, on 2026-12-16 at `0e6b63b`

One reader had the code of the new change, one the file and the documents against the notes; neither wrote into the repository. 23 findings. Each was checked by the builder against the code, the files or the page, and each is true.

The code, 8:

- Wrong: a part that was turned and then shrunk was pulled aslant, and the rules let such a file through. No file of the app does this. Repaired by a rule: a turned part is not shrunk.
- Wrong: the test of a hinge carried by a change before the turn could not fail, because its shift ran along the turn's own line. Repaired: the shift goes across the line. Checked by breaking the engine in that place: the test now fails.
- Small: no test had more than one point in a hinge, and none a turned part that is also shaped. Two tests added; both fail when the engine is broken there.
- Small: the sense of a turn was found by a trial turn and fell to one side where the far end cannot set out the way named. Repaired: the sense is reckoned outright, and a part whose far end lies on the line, or straight toward the way named, stands still and is named under `waiting`. The sense is judged on the part at rest; the guide says so. For the deep breath's ribs and collarbones the sense was never in doubt, the reader found, and the measures below are the same as before.
- Small: the rule on a hinge's parts asked for an order that the engine does not use, since a hinge is found at rest. Repaired: a turn hinged at a part that any change moves is refused; a test's comment that named the wrong rule is corrected.
- Small: a turned part with normals and no normals at rest gathered a further turn with every pose. The app never gives such a part. Repaired and tested.
- Small: a part with no point within half a metre of its hinge's parts stood still unnamed. Now named under `waiting`.
- Small, not repaired: a hinge is the plain middle of the mesh's points near the spine, so left and right of a pair differ a little, at the sixth ribs by 2.1 mm in height and 4.6 mm front to back, and the left collarbone hangs on three points that lie 2.8 mm from its shoulder blade, just inside the file's 3 mm. This is how the model's meshes are; the angles were fitted on these hinges, and a changed model needs a new fit in any case.

The file and the documents, 15:

- Wrong: the heart's line, above. Repaired, and the heart added to the instrument.
- Wrong: the README said that the heart's valves do not move; their leaflets go with the blood, and what the file says is that they do not open or shut. Repaired.
- Wrong: the guide's rule for the second mark had no word for the stomach, which stores the meal by Gray's word and is marked as at work on the owner's word. Repaired in the guide and in the meal's line under "How it is drawn".
- Wrong: the guide named "a cartilage that is bent by its rib" as something a file cannot say; the deep breath says exactly that, by following. Repaired.
- Wrong: the guide did not describe a row in words, which seven rows of the deep breath and two of the meal are, and its rule that every named part stands under "Takes part" had no word for the chest's muscles. Repaired.
- Doubtful: "Gray's measures are taken between the deepest breath out and the deepest breath in" stood for all of them, and the notes hold it for the dome alone. Repaired by saying it of the dome and saying that the notes do not give it for the breastbone. Gray's page was not read again for this.
- Small, repaired: that the whole breastbone goes by the manubrium's measure, and what the model has where Gray measures the widening, are the app's and now say so; the ribs' line now gives by how much the front ends miss, 0.1 to 4.3 mm; the reason why the muscles' layer is on now stands in the panel's own line and not only in its source; two notes called limb and neck muscles "muscles of the chest's wall"; the skin was said to be drawn faint, and it is drawn only where its layer is switched on; the shoulders stood under "Not shown" as if they moved in life, while Gray has them held fast; the liver's "nine tenths of its volume at rest" could be read as nine tenths standing still; the scalenes' row had the first rib raised "therefore" by them alone, where Gray's sentence follows the sternocleidomastoids too; the README said that a row says where 1918 and today differ, which for the heart the list "Not shown" does; the README and the scripting page said that everything else is see-through, where three of the four files draw it fainter; the debt item named a section of this evidence that was not yet written.

What the readers checked themselves and found to hold: all 135 part names of the file are in the model; the file's angles come out of the fit again (26.385, 15.625, 12.805, 10.955, 10.04, 9.75 and 10.165 degrees before rounding); 36 of 3,392, all in the liver; the shares of the liver, the stomach and the spleen; turned ribs and collarbones stay stiff to 0.0001 mm; 20,000 poses and then the same pose give the same numbers to the last bit, and `rest()` puts everything back; quiet breathing and the heart's beat are worked out bit for bit as at `f60550f`. The trial's section above gives 10.1 degrees for the fifth rib; the file has the fit's 10.04 as 10.

Not covered by either reader: the running app, the pictures, Gray's own page.

### Slice 7: the documents and the debt register

- The guide, `docs/dev/add-a-process.md`: the new change `turn` with its hinge, its line, its far end and its angles, and what the app does with a part that it cannot turn; a row in words; the second mark and the stomach; what a file cannot say, now with the layer of which only some parts are shown; the four processes named, the deep breath as the example of a turn. The guide's own example file is still read by a test and held to every rule (P12).
- The scripting page: the four ids and their links, and the fainter look.
- The README: a section "Processes of the body" with what each of the four is and is not, and the status line.
- The architecture: where a process's form, rules and geometry live, how a process is played, and where to change what.
- The debt register: TD-007, "The chest's muscles do not follow the ribs", with way B as measured and not built.
- Links of the changed documents checked by script: none broken. No table in any of them.

## The goal's handover: every criterion, and every exception

On 2026-12-16, for "Quiet breathing", "A deep breath", "The heart's beat" and "After a meal". Each result stands with its measure in the section of its slice above; here they stand together.

- P1, the controls: Passed for all four, by real clicks at 380 by 719.
- P2, the parts that take part: Passed for quiet breathing, the heart's beat and "After a meal". For the deep breath Passed as the test holds it and Failed as the criterion is worded: the muscles other than the diaphragm that Gray names and the model has stand in rows in words and not under "Takes part", on the owner's word for way A.
- P3, the look does not switch: Passed for all four. The heart's first look failed it on three walls and was replaced in slice 4b. In both breaths the liver, the stomach, the spleen and the heart take part and are drawn see-through because their entries say so, as accepted with quiet breathing.
- P4, breathing's drawn numbers are the file's: Passed for quiet breathing, and by the same measure for the deep breath.
- P5, the chest stays whole: four marks Passed for both breaths. The fifth mark Failed for both: in the quiet breath by one point, 8 against 7, accepted by the owner on 2026-12-15 as a named exception; in the deep breath by 36 of 3,392 against 7, which stays Failed, is said in the app, and waits for the owner's look at the worst place.
- P6, the beat's order and size: Passed.
- P7, metabolism can be followed: Passed.
- P8, every number has its origin: Passed for all four by the rules and tests. Counted for the deep breath: 8 rows, all Gray's; 6 entries of "Takes part", all Gray's; the breath's time, its two halves and the curve's two keys the builder's; of 15 changes 3 Gray's, the breastbone's two ways and the dome's, and 12 the builder's, the three turns and the nine followings; the three hinges and the sheet's band the builder's; 1 line of drawing and the faint look the builder's; of 10 lines under "Not shown" 5 Gray's and 5 the builder's.
- P9, the released movements are as released: Passed, but for the planned line "Processes" in the chooser, which now names four.
- P10, a process leaves nothing behind and never moves the view: Passed for all four; the layers that a process switched on stay on, as planned.
- P11, a pose is fast enough: quiet breathing 13.2 ms in the middle with the pane hidden; the heart 3.3; the meal 0.4; the deep breath 12 in the middle and 21.3 at the most of three runs, pane shown. None above 50.
- P12, the guide carries a process: Passed.
- P13: `npm run check` Passed with 17 test files and 436 tests, and `npm run smoke` Passed, both on the tree handed over.

Every exception, named:

- The fifth mark of P5 in the quiet breath: Failed by one point; the owner's accepted exception.
- The fifth mark of P5 in the deep breath: Failed, 36 of 3,392 against 7, with a band chosen by a reason and not by the mark. No band tried holds it at Gray's 30 mm.
- The muscles' layer in the deep breath is switched on and drawn faint, not left off as the owner's word says, because the model keeps the diaphragm in it.
- The deep breath's muscles other than the diaphragm are rows in words; way B is TD-007.
- The liver, the stomach, the spleen and the heart are drawn out of their shape in the deep breath, where the sheet's edge rises; the stiff ways were measured and are worse.
- The collarbones turn, where Gray has them held; their ends miss the manubrium by 4.0 mm.
- Gray's 26 mm of widening under the ribs is not shown, and each rib's angle is the builder's; the front ends miss the breastbone's way by up to 4.3 mm.
- The deep breath's 8 seconds and "After a meal"'s 24 are the builder's; both read "As played".
- The quiet breath's ribs stand still.
- The heart: the gap at the great vessels, and the blood's two colours as a convention; both said in the app.
- Of a hinge: left and right of a pair differ by up to a few millimetres, as the model's meshes do.
- The host's check on macOS was cancelled by the host for two earlier commits, for want of a runner; no test failed there.
- Nobody with anatomical or medical training has checked any of the four files.

### What entered the repository in slices 6 and 7 from a text or a data set

- Gray 1918, pp. 304 to 306 and 406 to 408. Conditions: public domain. Entered: in the deep breath's file what the passage says of each named part, in this app's words with a few of his; his 30, 30 and 14 mm as drawn numbers; his 26, 13 and 28 mm in words under "Not shown" and in a row. In the notes: the list of what the passage names.
- Nothing else. No file was downloaded. OpenStax was not read. Nothing of the table of 2001 is in a file of the app or in an instrument.

### Checks on the tree handed over

- `npm run check`: Passed, 17 test files, 436 tests, the build.
- `npm run smoke`: Passed.
- The deep breath's round at both sizes, the organs' record, walking and running against the record from before the goal and their two links: all taken after the review's repairs.
- Taken before the review's repairs and not again: the real clicks, the played clock, the pictures, and the bands. The repairs changed the cases in which a turn stands still, the rules, the tests and words; the round measured after them gives the same numbers to the last digit.

### Not verified

- The pose time of the deep breath with the pane hidden, which P11 names.
- At 1280 by 800 by real clicks: the slider, the speeds and the link of the deep breath.
- Poses drawn a second beyond the two single readings.
- Gray's page 408 was not read again for the reader's doubt on from where the breastbone's measures are counted; the file now says what the notes hold.
- The host's checks for this commit, `1a9caca`: the result stands in the [record](workstream.md), "Evidence and unresolved risks"; the job on macOS never ran.
- The owner's own look at the deep breath, at the worst place, and at the stomach's mark.
