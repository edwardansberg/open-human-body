# Goal 14: what stands between 0.13.0 and a finished release

Observed on 2026-12-18, on `55965dd` (main, the tree released as 0.13.0 plus documents), by the builder with sub-agents.

How it was made:
- Four readers reviewed the open debt items: model and sources, running in two parts, the processes.
- One checker then tried to refute every review against the repository; it agreed with all fourteen and corrected six.
- A fresh reader, a model told nothing of the project, tried the whole app at 1280 by 800 and 380 by 719 in the dev server.
- The builder checked four of its faults in the page.

Readers are models of the builder's kind, not people. Nothing of the app was changed, no download was made, no source was read anew, and OpenStax was not opened.

Size: S is under half a day of work, M about a day, L several days, XL a goal of its own or more.

## Part 1: the open debt items

### TD-001: the model is not complete

- What a user sees: a search for a missing part says only "No part is called …". By the audit, 1,407 of the 2,975 structures in the standard list are missing, a female body's among them. About says "Some structures are still missing; the README lists them".
- Before 1.0: no. Completion is impossible with the allowed sources, and on 2026-12-01 the human chose to state the lack.
- Cost: XL for the full remedy. S to M to tell the user: the search could answer the 41 names in `tools/data/other-names.json` "notDrawn" with "not in this model" and the project's reason. Nothing in `src/` reads that list yet, so it must be shipped first. The register's revision `e731ab26d628` is stale; the model's revision is `5b95150a4ca3`.
- The human's: a new source or download for a full remedy; and whether a 1.0 that is one male body with its gaps stated fits the purpose's word "complete" (`docs/context.md`).
- Repairable now: the search's answer for the 41 names, the 14 bare reasons "neither source has it", and the stale revision.

### TD-002: doubts about single parts and pairs

- What a user sees, checked by decoding the meshes:
  - "Right fibular vein" (FMA44885) is in two pieces: 223 of its 416 points lie in the right calf, and 193 lie high in the left thigh, 0.62 to 0.80 m up. Selecting it lights a stray piece in the other thigh.
  - Two papillary muscles of the left ventricle, Z-Anatomy's "inferior" and BodyParts3D's "lateral", overlap by about 0.78 of their boxes' union.
  - Three search names may lead to the wrong part.
  - The audit prints a side twice ("Left atrium, left"); only readers of the documents see that.
  - The thumb point of the register is already fixed by the build (`tools/data/build.mjs:73-85`), so the register is stale there.
- Before 1.0: optional. The vein is a plain data fault that a careful user can find.
- Cost: M. A data rebuild reads the earlier, allowed downloads in `.cache`, which are on disk; it changes the parts revision, the audit and possibly pinned counts. The stray piece may be another vessel mislabelled, so it should be looked at before it is cut.
- The human's: nothing. The papillary muscle and the pairs are anatomical calls nobody here is trained to make.
- Repairable now: the vein, the audit's doubled side, the stale thumb point.

### TD-003: running's height fits the force poorly; the hip's count is worked out

- What a user sees: the body rises and falls 43 mm against the runner's force's 81, about 4 pixels against 8 at 380 by 719. The heel is drawn 8 to 13 mm above the floor in mid-stance. The app says both.
- Before 1.0: optional. The cause is unknown among four candidates (no shoe, the ankle's axis, the force giving the body's centre and not the pelvis, the floor holding the lowest bone).
- Cost: L for a height of its own, with no certain result. S to measure again after any change to the foot. M for a diagnosis that tells the four candidates apart.
- The human's: using his pelvis's height is not clearly covered by the human's word of 2026-12-17, so ask before that. Diagnosis and measuring again need nothing.
- Repairable now: measuring again, and the diagnosis.

### TD-004: running's muscle times rest on one paper's words

- What a user sees: in the push (17.5 to 35 per cent of a leg's stride) only gluteus medius and psoas with iliacus are lit on the standing leg; the calf and the quadriceps are dark, the reverse of what most books teach. "Not shown" explains it.
- Before 1.0: optional.
- Cost: S to mark the calf (and perhaps the quadriceps) in the push from the paper's moments, section 5.5, the basis two rows already use. That reverses the owner session's own earlier choice not to mark them (the register's TD-004 text). M to L for measured times.
- The human's: any measured times are a new source or download, such as the study's raw muscle signals on SimTK, never fetched.
- Repairable now: the push rows from moments, on the owner session's word.

### TD-005: walking's landing foot stands 28 mm above the floor

- What a user sees: at each landing the heel hangs about 28 mm, 3 pixels at 380 by 719, for a fraction of a second. The app's line says the foot stands "from 8 per cent on"; the finer measure says 6.5.
- Before 1.0: no. The hip is at its limit of 17, and the count of 10 is the owner's word, not a measure.
- Cost: S to measure again and correct the words; L to XL for a real repair.
- The human's: a source that says from where the hip is counted in walking, or a measured walking data set.
- Repairable now: the words.

### TD-006: 24 rows name OpenStax as today's text

- What a user sees: nothing wrong. Twelve joints carry 24 rows marked "1918 and today differ" with OpenStax named; a marked part shows as differing, not as working.
- Before 1.0: yes, the human's answer at least. A release called finished should not carry an open question about a source the project refuses to read.
- Cost: S if the rows may keep naming OpenStax. M to move them to StatPearls, read through Europe PMC as the handbook allows: about 10 to 12 articles, and some rows may lose their mark.
- The human's: the word on OpenStax. The owner session froze the rows until the human speaks.
- Repairable now: a test that refuses OpenStax in any new row.

### TD-007: the chest's muscles do not follow the ribs

- What a user sees: in a deep breath only the diaphragm is marked; seven rows of muscles are named in words; the muscles are a faint haze the ribs pass through. Read in the code, not tried: a faint muscle under the pointer is drawn solid, standing still while the ribs move. That is the app's general hover rule in every process.
- Before 1.0: optional; a missing feature that the app states.
- Cost: L, close to XL.
- The human's: nothing.

### TD-008: the diaphragm crosses the liver; organs lose their shape in a deep breath

- What a user sees: near the deepest point the faint liver, stomach and spleen rise and swell (stomach 1.10, spleen 1.17 times their volume); 39 of 3,392 diaphragm points lie in the liver. The owner session saw no organ come through.
- Before 1.0: no.
- Cost: L for a remedy that may fail as two did. S for the words: the stomach's and spleen's lines give no volume while the liver's gives 0.96.
- The human's: nothing.

### TD-011: the deep breath's ribs miss the breastbone's way by 10.2 to 12.9 mm

- What a user sees: about 4 to 5 pixels at 380 by 719 between rest and the deepest point; it reads as bending cartilage. The fresh reader saw "the rib joints look broken" at 50 per cent.
- Before 1.0: optional.
- Cost: M. Turning each rib about its own plane, measured in goal 10, gives 2.5 to 7.3 mm (9.4 for the first). It needs a turn about a slanting line in the process file. Risk: the fourth mark, the lungs' base, passed by a hair (0.9507 against 0.95); keep today's turn if it fails.
- The human's: nothing.

### TD-012: the pelvis has no joint

- What a user sees: no pelvis in the Move mode; walking's pelvis stands still (Perry gives about 4 degrees). Running's pelvis moves since goals 12 and 13; the register's list is partly stale.
- Before 1.0: optional; a feature.
- Cost: M for walking's pelvis from Perry's words; L for a Move-mode pelvis.
- The human's: a measured curve would be a new source. Opening the work is a choice of scope.
- Repairable now: the register's stale text.

### TD-014: the skin nerve at the back of the thigh hangs free

- What a user sees: in walking and running from the side, a faint olive line hangs between the thighs. It is the posterior femoral cutaneous nerve, drawn in the skin's layer while the skin is off. A fresh reader took it for a stray piece. The lateral femoral cutaneous nerve stands off too, by up to 25 mm at rest, not looked at on screen.
- Before 1.0: yes. It shows in the two headline movements and reads as a bug.
- Cost: S, near its top. The nerves must be picked by measure or by a list: the word "cutaneous" also names the deep musculocutaneous nerves and 16 bursae.
- The human's: nothing.

### TD-016: a reader sees running's trunk as upright where it leans

- What a user sees: the trunk leans 8.9 to 11.3 degrees (mean 10.0, his 10.9); two model readers saw it upright.
- Before 1.0: no; the drawing matches the measure.
- Cost: S to bring the register's figures up to 0.13.0.
- The human's: nothing. A person's look would be a stronger test.

### TD-017: running's foot turns outward late in stance

- What a user sees: from mid-stance to leaving, each foot swings 15.2 degrees outward (19.2 to 34.4) in about 0.12 s, where his turned about 16 inward. Best seen from the front. The app says it.
- Before 1.0: optional. It contradicts the measure in direction in the main measured movement.
- Cost: L, with risk. This model's ankle axis lies about 30 degrees back from side to side; his lies 6 back and 10 down. A repair needs code so that a track can turn about an axis other than the slider's, a decision of where his axis sits in this shank, the keys again, the floor gate again, and the words. The one way tried failed (17.8 degrees). Walking uses the same axis; its foot's heading was never measured.
- The human's: nothing. His axis and angles are in the repository.
- Repairable now: a trial in the page's memory first; build only if it holds.

### The toes held at their limit at 35 per cent (no register item)

- What a user sees: in the last per cent before leaving, the foot stands on its toe tips, about 5 mm (half a pixel) up; not visible in play.
- Before 1.0: no.
- Cause, checked: `tools/running/keys.mjs:80` holds both toes at 50, the small toes' limit. The keys are copied onto the big toe (`:280`), whose own limit is 60 (`src/content/movements/big-toe.json`), so the big toe is held by no limit of its own. Both limits are set by eye.
- Cost: S to let the big toe follow to the tool's 56.2 within its 60, then measure the floor and the figures of TD-003 again.
- The human's: nothing. Raising the small toes' limit, set by eye, is the owner session's decision.

## Part 2: open things the register does not hold

Found by the checker, each looked at:
- "For a person at a screen" has stayed open since goal 7: a phone with touch, the keyboard alone, another browser, a person watching the play, a reader trained in anatomy. Every measure was taken in one desktop browser's pane.
- W8, running's poses a second on screen, is Pending at 0.13.0. The owner session keeps it.
- `docs/roadmap.md`, goal 9's entry, still says the owner session asks the human whether the running data set's other numbers may stay. The human answered "yes, on both" on 2026-12-16 (goal 8's and goal 10's archives).
- The purpose says "complete and explorable", and nobody trained in anatomy has read the content. That belongs beside TD-001's question.
- Sub-agents' worktrees under `.claude/worktrees` hold old copies of the OpenStax rows. They are ignored by Git, and removing them is the human's.

## Part 3: a user's first ten minutes

The fresh reader's faults, ranked by it from worst. "Checked" marks what the builder saw again in the page on 2026-12-18; the rest is the reader's report.

1. Confuses, nearly blocks; checked at 1280 by 800. With the left panel scrolled down to Places, pressing Move adds its controls at the panel's top out of view, and the user sees nothing change.
2. Confuses; checked. Help and About open scrolled to their end, because their Close buttons carry `autofocus` (`index.html:197`, `:253`). Help opened at 1884 of 2649 pixels, About at 648 of 1413.
3. Confuses. A process started from the whole body shows its organs a few pixels wide, and "Leave" keeps the last close view, so the next process can open on an unreadable close-up. "Go to the heart" and "Go to the belly's organs" exist but must be found.
4. Misleads; checked at 1280 by 800. With the skin on, muscles show through it on the forehead, both sides of the neck, the upper belly, the shins and the calves, like wounds.
5. Confuses. Builder's notes reach the user's text: "the file follows the chapter", "written out by the builder", "Thompson's page", the hip's 7.01. Help is a long technical essay.
6. Confuses. The selection's lavender stays on through the movements and processes and reads like a mark. The chip "Biceps brachii" selects only the long head.
7. Confuses, 380 by 719. Choosing a place leaves the Layers drawer over the view.
8. Confuses, 380 by 719. The header takes about 23 per cent of the height; in the Move mode the view is about a third of the screen.
9. Confuses. Choosing a single part in search does not move the camera; choosing a group does.
10. Confuses. A movement's "Leave" brings every joint to rest, the user's own pose too.
11. Confuses. The Move mode turns layers back on with no word.
12. Possibly misleads. The muscles' lengths in per cent look small for the elbow; the note says it is a drawing.
13. Cosmetic. In a deep breath the cartilages kink at the ribs (TD-011), and a pink sliver shows at the belly's right.
14. Cosmetic; checked in the code (`src/ui/move-panel.ts:415`). "1 poses a second", and the rate means nothing to a user.
15. Cosmetic. The phase lines under the sliders are cut with "…".
16. Cosmetic, 380 by 719. Help's two columns leave three or four words a line.
17. Cosmetic. Roman numerals in lower case ("segment iv"); odd result dots.
18. Cosmetic. The search box keeps an old query.
19. Cosmetic, 380 by 719. The status line says "scroll to move closer" on a touch screen.
20. Cosmetic. "Processes" lines up with only its first button.
21. Unclear. The iliotibial tract is filed under Skeleton's joints and membranes.

What worked, in the reader's words, shortened: a quick first load; turning, selecting and the selection panel; the layers' options; search with lay words; places; sliders and dragging with clear colours; walking and running natural from the side and the front; the heart, the diaphragm and the meal readable once in view. No error in the console.

Where a first-time user would most likely give up: Move seeming to do nothing; a process started from the wrong place; Help opening at its end.
