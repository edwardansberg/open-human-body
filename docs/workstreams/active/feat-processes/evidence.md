# The body's processes: evidence

What was done and measured, slice by slice. The [work record](/docs/progress-agent.md) carries the summary; the [plan](/docs/workstreams/active/feat-processes/plan.md) the criteria.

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

Read on 2026-12-15 in the builder's own browser pane, with no sub-agent and no download; what each says is in the [notes](/docs/workstreams/active/feat-processes/sources.md), section "The texts".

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

Done on 2026-12-15 in the page's memory of the app as it runs from this branch, model revision `77ae86f74999`, with no change of the app's code: [chest-trial.js](/docs/workstreams/active/feat-processes/trial/chest-trial.js) and [more-measures.js](/docs/workstreams/active/feat-processes/trial/more-measures.js). The app hands out the points of a part through the door the Move mode uses; the script writes them anew, measures, and a reload undoes it. The numbers below were read twice, the second time on a freshly loaded page from the saved files.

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

By rays, the same day and page, `heartAtRest` in [more-measures.js](/docs/workstreams/active/feat-processes/trial/more-measures.js): from the middle of each blood space a ray through each of its points, against the three wall parts.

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

The word and its five answers, 2026-12-15: [approval](/docs/workstreams/active/feat-processes/approval.md), last section.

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
