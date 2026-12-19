# Technical Debt Register

Status: Fourteen active items and five resolved, 2026-12-19

Last substantive update: 2026-12-19, in goal 15: TD-019 added on the owner session's word. Before it, at the close of goal 16: TD-018 added on the owner session's word. Before it, at the close of goal 14: TD-014 resolved. Before it, in goal 14: TD-017's second trial added; TD-001 and TD-002 brought up to the mended vein, the audit's sides, the search's answer and the sides test; TD-006 held by a test; TD-003, TD-005, TD-012 and TD-016 brought up to version 0.13.0 and measured again where they give figures. Before it, 2026-12-18, at the close of goal 13: TD-015 resolved, TD-017 added on the owner session's word. Before it, in goal 13: TD-003 rewritten from the height measured under one runner's legs, TD-012 brought up to it. Before it, at the close of goal 12: TD-010 and TD-013 resolved, TD-016 added as an open question on the owner session's word. Before it, at goal 12's slice 5: TD-010 and TD-013 promoted into the goal and remedied, TD-003 and TD-012 brought up to it, TD-005 left waiting. Before it, in goal 12, TD-015 added on the owner session's word. Before it, 2026-12-17, in goal 11: TD-009 resolved, TD-013 and TD-014 added. Before it, at the close of goal 10: TD-012 added on the owner session's word, and TD-008's 39 points accepted. Before it, at the handover of goal 10: TD-009, TD-010 and TD-011 added, each an exception that the owner session accepted, under its rule that the register is where the next agent looks for one; TD-004, TD-007 and TD-008 brought up to goal 10

Authority: Accepted deferred recommendations; not implementation authorization

Contract: [Document Contracts](framework/documents.md#techdebtmd)

## Active Debt

### TD-001: The model is not complete

State: Deferred
Area: model data
Date: 2026-12-01
Problem and impact: the model lacks structures of the body. The audit counts them against Terminologia Anatomica: at model `fa21c8b9f687`, 1,407 of 2,975 structures, about 440 of them named branches of nerves and vessels; besides these, everything of a female body, the inside of the kidney and the finer parts of the brain. A user who looks for one of them finds nothing, or finds the part that holds it; for the 41 structures in `tools/data/other-names.json`, section `notDrawn`, the search says since goal 14 that the structure is not in this model, and why.
Accepted remedy: none now. The list is the audit, [docs/audit](audit/README.md), regenerated with every change of the data; the README states the lack with the audit's numbers, and both must be true at every release.
Reason for postponement: the human, 2026-12-01: "it is enough to keep those small missing pieces noted and their lack communicated"; movement comes first. No third pass by hand now (owner session, 2026-12-01).
Revisit trigger: a new open source of data; a user who needs a missing structure; before version 1.0.
Evidence: `docs/audit/standard-list.md`; `tools/data/other-names.json`, section `notDrawn`; [archive](workstreams/archive/2026/2026-12-01-feat-complete-body-second-pass/workstream.md).
Dependencies and cautions: for 14 structures the reason given is only that neither of the two models this app is drawn from has it, which says why it was not taken and not why it was not drawn (owner session); goal 14 worded it plainly and did not add more. The organs of a female body need a second variant of the model. Drawing by hand without a source to follow is a guess; say so on the part.

### TD-002: Doubts about single parts and pairs

State: Deferred
Area: model data, audit
Date: 2026-12-01
Problem and impact: the owner session's notes from its acceptance check, none of which blocked. (1) The inferior papillary muscle of the left ventricle, taken from Z-Anatomy, lies 49 % on the lateral papillary muscle from BodyParts3D and may be the same muscle; `other-names.json` calls the superior one "lateral". (2) Three reviewed pairs are doubted: right superior lobar bronchus = right main bronchus proper; parieto-occipital artery = medial occipital artery; uvula of palate = uvular muscle. (3) The hand-made patellar ligament widens toward the tibia; a real one narrows. (4) and (5), mended: the audit printed a side twice, "Left atrium, left", mended in goal 14; the left and right flexor pollicis brevis lay on each other's side, mended by the build since 2026-12-03 (`tools/data/build.mjs`, `EXCHANGED_FILES`); the right fibular vein had a third piece in the left thigh, which the build leaves out since goal 14 (`DROPPED_FILES`). (6) Found by goal 14's test `tests/sides.test.ts` on 2026-12-19: besides the parts of the heart and the liver, 13 parts named left or right reach more than 20 mm across the middle line. Among them the right and the left ascending lumbar vein lie mostly on each other's side. Nothing was cut; the test names them, and they were shown to the owner session.
Accepted remedy: look at each when the data is next worked on; change the pair, the part or the print.
Reason for postponement: none changes what a user sees much, and movement comes first (owner session, 2026-12-01).
Revisit trigger: the next change to `tools/audit/` or `tools/data/` after 2026-12-04. That moment came once, on 2026-12-04, when the right longus colli was taken from Z-Anatomy; the owner session's word of that day: the other doubts stay as they are, they are no part of walking and running.
Evidence: the owner session's message of 2026-12-01, quoted in the [archive](workstreams/archive/2026/2026-12-01-feat-complete-body-second-pass/workstream.md); `tools/audit/same-as.json`; `docs/audit/same-place.md`.
Dependencies and cautions: nobody with anatomical training has read the pairs.

### TD-003: Running's body height fits the runner's force poorly, and the hip is counted by a number that is worked out, not measured

State: Deferred
Area: predefined movements, running
Date: 2026-12-09, rewritten 2026-12-18 in goal 13
Problem and impact: since goal 13 running's legs are one runner's, subject 01 of Hamner and Delp, and his study counts the hip against his pelvis as its model tilts it, 13.51 degrees forward on the mean. This model's pelvis leans by his change from standing to running, 6.5 degrees by his markers, so `tools/running/keys.mjs` takes the difference, 7.01, off the hip's bend (`countOf`): it keeps his thigh in the room where his was, within 0.8 degrees, for his pelvis drops and turns between the tilt and the hip. It is worked out from his measures and is not itself a measure. The body's height is the app's: the lower foot is held on the floor. Measured on the drawn meshes on 2026-12-18, with goal 12's stride over the 39 runners' legs in brackets, against his own force: the body lands 5.2 mm lower than it left, where his force says 12.7 (15.4 against the runners' 14); through stance the drawn height strays from his force's by up to 28.7 mm (39.0); in a stride the body rises and falls 43.2 mm where his force says 81.3 (23.2 against 79.7); in the middle of stance the heel is drawn 7.7 to 12.8 mm off the floor (16.5 to 17.9). A user sees a runner whose body rises and falls about half as much as his did; the app says so under "Not shown". Measured again on 2026-12-19 in goal 14, after its slice 3, which built nothing: the same figures.
Accepted remedy: none now.
Reason for postponement: goal 13 drew his legs and measured the misfit; making the height fit is no part of it. The owner session's approval of goal 13's plan, 2026-12-18: "TD-003 rewritten from the measured height".
Revisit trigger: a user or the owner finds the running body's height misleading; a goal that gives the body a height of its own, as his model's pelvis has; before version 1.0.
Evidence: goal 13's [evidence](workstreams/archive/2026/2026-12-18-feat-running-legs/evidence.md), "Slice 1", "TD-003: the body's height"; goal 12's [evidence](workstreams/archive/2026/2026-12-18-feat-running-trunk/evidence.md), "Slice 2", the floor.
Dependencies and cautions: why the height does not fit is not established. Possible reasons, not told apart: this model wears no shoe; its ankle turns about another axis than his, about 24 degrees from his seen from above; the force gives the height of the body's centre, not of the pelvis; and the floor holds the lowest foot bone, not a heel pad or a sole. His own model moves his pelvis up and down; this model's body is placed by its feet. In goal 14's trial of his ankle's axis, in the page's memory (TD-017), the heel in the middle of stance stood higher, 13.2 to 16.3 mm.

### TD-004: The times of running's muscles rest on one paper's words

State: Deferred
Area: predefined movements, running
Date: 2026-12-10
Problem and impact: the nine rows of the legs' muscles in `src/content/animations/running.json` are from one text, Novacheck's review of 1998, read as text; its figures were not read. It gives one per cent for the measured activity, the quadriceps' beginning at 87. Every other end of a row is a half of the time on or off the ground that the builder reckoned, or a place that the builder chose; the note of a row with a chosen place names it, and the two rows from the joints' moments, the hip's flexors and gluteus medius, give their halves in `source` alone. The quadriceps and the calf are not marked in the push, because the paper's measured activity has ended there, though it says that their force is still there. A reader of other books will miss the calf in the push; the app says so under "Not shown".
Accepted remedy: none now. A measured source of the muscles' activity in running, with times by per cent of the stride at a named speed, would sharpen the rows; first the calf in the push.
Reason for postponement: the owner session, 2026-12-10, at the acceptance of goal 9: "the times of running's muscles rest on one paper's words; a measured source would sharpen them, first the calf in the push, where a reader of other books will miss it." The owner session gave no further reason. What the record bears: no measured source under an open licence has been read; each row has its section of the paper, and the owner session wrote of the three ends that differ from its sample: "my sample does not overrule a source".
Revisit trigger: an open source with measured times of the muscles in running; a user or the owner finds a row misleading; before version 1.0.
Evidence: [evidence](workstreams/archive/2026/2026-12-10-feat-running/evidence.md), "Slice 3"; [the builder's notes of the paper](workstreams/archive/2026/2026-12-10-feat-running/sources.md), last section.
Dependencies and cautions: since goal 10 the file has two rows of the trunk from other texts: the lower back's erector spinae from the words of Bach and others, 2021, its per cents 0 to 17.5 and 51 to 84 since goal 13, the builder's reading, and the belly's straight and outer oblique muscles from Engeler and others, 2025, who measured the right side over the time on the ground, written 0 to 36 and 50 to 86 for both sides, since goal 13 0 to 35 and 50 to 85; see goal 10's [evidence](workstreams/archive/2026/2026-12-17-feat-arms-core-back/evidence.md), "Slice 4". Goal 11 added four rows of the arm from the words of one thesis abstract, Hinrichs 1982, their per cents the builder's: [sources](workstreams/archive/2026/2026-12-17-feat-running-arms/sources.md). Against the owner session's own sample three ends differ: the calf ends at the middle of stance where the sample has four fifths of it; gluteus medius works through all of stance; the hip's flexors begin in the middle of stance. The paper's measured activity is from an older study with a stride of 0.6 seconds, where the file has 0.7, since goal 13 0.702. A text that is not under an open licence is cited for facts and not copied; another data download is the human's to allow. Nobody trained in anatomy has read the rows.

### TD-005: Walking's landing foot stands 28 mm above the floor at the landing

State: Deferred
Area: predefined movements, walking
Date: 2026-12-10
Problem and impact: in `src/content/animations/walking.json` the hip's key at 50 per cent is held at the model's limit of 17 degrees behind, where the file's own source gives 20. Measured on 2026-12-10 in the preview on the tree of `1821e2d`, with walking's file as released in version 0.6.0: the landing foot is 28.4 mm above the floor at the landing (the left foot at 50 per cent: 28.9) and reaches the floor at 6.5 per cent; the rear foot, which the texts keep down until 12 per cent, leaves at 6.5. Reckoned, not measured: after "From the side" at 380 by 719 a pixel is about 10 mm, so the gap is about three pixels, and the way below would gain about one. The app says under "Not shown" that the feet meet the floor only nearly.
Accepted remedy: none now. One way was measured, with the hip let go to 20 degrees behind at 50 per cent: the landing foot 15.7 mm above the floor at the landing, on the floor at 5.5 per cent; the standing foot in single support up to 10.3 mm (right) and 12.6 (left) off the floor, where the file as released gives 7.6 and 10.1; the body's rise and fall 39.6 mm, where it gives 35.8; no foot under the floor.
Reason for postponement: the owner session, 2026-12-10: "alternative 1, walking stays as released. One pixel at the landing does not pay for a third joint past its limit and a standing foot that gets worse."
Revisit trigger: walking's pelvis moves; a text that says from where the hip is counted in walking; a user or the owner finds the landing misleading. Goal 12 moved running's pelvis and left walking's still, as its plan said.
Evidence: [evidence](workstreams/archive/2026/2026-12-10-feat-running/evidence.md), "Walking with its hip not held"; `docs/workstreams/archive/2026/2026-12-10-feat-running/trial/walking-hip-not-held.txt`, all 200 rows of both runs.
Dependencies and cautions: the measure was made in the page's memory alone; walking's file was not changed. Measured again on 2026-12-19 in goal 14, at every half per cent, with the same figures: 28.4 and 28.9 mm at the landings, on the floor from 6.5 and 57 per cent, a rise and fall of 35.8 mm; the app's entry under "Not shown" now says 6.5, where it said 8 from a measure at every second per cent. A hip at 20 degrees would pass the model's limit, and walking's hip keys are set by the builder: a further pass of a limit needs the owner's yes before it is built (the owner session, 2026-12-10).

### TD-006: 24 rows marked "1918 and today differ" name OpenStax as today's text

State: Deferred
Area: movements of joints, the comparison with textbooks of today
Date: 2026-12-15
Problem and impact: of the 36 rows in `src/content/movements/` that the app marks "1918 and today differ", 24 name OpenStax "Anatomy and Physiology 2e" in `today.source`, three of them beside an article of StatPearls: hip 6; elbow, fingers, neck, shoulder, sole, thumb and toes 2 each; forearm, jaw, knee and wrist 1 each. Each was added or marked because of a comparison with that book in goals 4 and 5. Its pages say, in a folded block that the builder's reading of 2026-12-03 did not open, that the book may not be taken into language models without its publisher's written permission. The app shows the book's name in those 24 places. What a row says of today's books is in this project's own words.
Accepted remedy: none now. Carrying the 24 rows to another text, row by row, is a goal of its own: where StatPearls or another text that may be read says the same, the row names that text; where none does, the row loses its mark or its place, and the count in the README and in the test changes with it.
Reason for postponement: the owner session, 2026-12-15: "The 24 rows stay as released until the human has spoken"; "carrying them to another text is a goal of its own." OpenStax is not read, to compare or otherwise, until the human says otherwise.
Revisit trigger: the human's word on OpenStax; a permission of its publisher; before version 1.0.
Evidence: [evidence](workstreams/archive/2026/2026-12-16-feat-processes/evidence.md), "OpenStax: out of the guides, and what of it stands in the repository"; the notes of what was compared, [gray-passages.md](dev/gray-passages.md).
Dependencies and cautions: the README says that the rows were compared with OpenStax, and `tests/movement.test.ts` lets `today.source` begin with its name; both stand until the rows are carried over. Since goal 14 the same test names the 24 rows and fails on any other row that names OpenStax. On 2026-12-15 the nine words of its table that two rows of the neck carried in their source line were taken out, and the quoted words of its tables in the notes on Gray's passages were put in the builder's own words.

### TD-007: The chest's muscles do not follow the ribs

State: Deferred
Area: processes of the body, "A deep breath"
Date: 2026-12-16
Problem and impact: in `src/content/processes/deep-breath.json` the ribs, their cartilages, the breastbone and the collarbones move, and the muscles that lie on them stand still. The file switches the layer of the muscles on, because the model keeps the diaphragm there, and draws every muscle but the diaphragm faint; the ribs pass through them, and the muscles that the text names for a deep breath stand in the list in words and are not marked. A learner does not see a scalene or a sternocleidomastoid at work. The app says so in the rows' notes, under "How it is drawn" and under "Not shown".
Accepted remedy: none now. The way that was measured and not built: the 90 muscles that lie on the moved bones follow them, point by point, so that the named muscles can be marked. Measured in the page's memory on 2026-12-16 at 1280 by 800, model `77ae86f74999`: one pose then takes 76.8 ms in the middle and 82.7 at most, against 21.6 and 24.6 for the chest alone in that trial, and against the plan's 50; a collarbone that follows instead of turning bends by up to 27.5 mm.
Reason for postponement: the owner session, 2026-12-16: "Way B is not built in this goal. Put it into the debt register in one item: the chest's muscles do not follow the ribs."
Revisit trigger: a way to move the muscles within the plan's time for a pose; a part of a layer that can be shown without the rest of its layer, so that the faint muscles are not needed; a user or the owner finds the still muscles misleading.
Evidence: [evidence](workstreams/archive/2026/2026-12-16-feat-processes/evidence.md), "Slice 6, the deep breath: the trial in the page's memory, stopped with its numbers" and "Slice 6, the deep breath built as way A"; `docs/workstreams/archive/2026/2026-12-16-feat-processes/trial/deep-trial.json`; goal 10's [evidence](workstreams/archive/2026/2026-12-17-feat-arms-core-back/evidence.md), "Slice 1".
Dependencies and cautions: the skin, the thin sheets between the ribs, their nerves and vessels and the pleura stand still as well. The same file fails the plan's fifth mark of criterion P5: at the deepest place 39 of 3,392 tested points of the diaphragm lie inside the liver, against 7 at rest (36 before the ribs took the angles of the paper of 2001 in goal 10), and the liver, the stomach, the spleen and the heart are drawn out of shape where the sheet's edge rises with the ribs; the app says both under "How it is drawn".

### TD-008: In both breaths the diaphragm is drawn through the liver's surface, and in the deep breath the organs under it are out of shape

State: Deferred
Area: processes of the body, "Quiet breathing" and "A deep breath"
Date: 2026-12-16
Problem and impact: the fifth mark of the plan's criterion P5 asks that no more points of the diaphragm lie inside the liver, the stomach or the spleen than at rest, where 7 of 3,392 tested points do. In `src/content/processes/breathing.json` it is 8 from 34 to about 55 per cent of the breath. In `src/content/processes/deep-breath.json` it is 39 at the deepest place, all in the liver, 28 of them in its segment viii at the right front; it was 36 before goal 10 gave the ribs the angles of the paper of 2001, measured on 2026-12-16. In the deep breath the liver, the stomach, the spleen and the heart follow the diaphragm point by point while its edge rises with the ribs and its dome sinks: more than half of the liver's points, by up to 37 mm, and 5 of 100 of the heart's rise where no text read says that they do, and the organs are drawn pulled out of their shape. The organs are drawn see-through, and the owner session, looking at the worst place on 2026-12-16, saw no organ come through the sheet there. The deep breath's panel says both under "How it is drawn"; the quiet breath's point stands in the evidence, as the owner session asked on 2026-12-15.
Accepted remedy: none now. Measured and not built, in the page's memory on 2026-12-16, model `77ae86f74999`: a wider band in which the sheet goes part of the way gives 13 points at 80 mm and 8 at 96, with the dome then sinking 29.7 and 26.0 mm against Gray's 30; the liver, the stomach and the spleen carried down as stiff pieces give 91 points; the heart as one stiff piece gives 151 points of the sheet inside the pericardium against 85 as drawn and 88 at rest.
Reason for postponement: the owner session, 2026-12-15, of the quiet breath's one point: the mark stays as worded and stays Failed, accepted as a named exception. The owner session, 2026-12-16, of the deep breath: "a named exception of the goal, as for the quiet breath. It stays Failed in the evidence with its number and stays said in the app"; and of the organs: "as built, with each organ's line." The owner session, 2026-12-17, at `64ac685`, of the 39 points: "Accepted: the deep breath's fifth mark at 39 points, as part of TD-008." Put into the register on the owner session's word of 2026-12-16, at goal 8's approval: "An exception I accepted is a known problem postponed, and the register is where the next agent looks for it."
Revisit trigger: a way for a part to keep its shape while it follows a sheet that bends; a text that gives how far the liver or the heart goes in a deep breath; a user or the owner finds the organs' shape misleading.
Evidence: goal 10's [evidence](workstreams/archive/2026/2026-12-17-feat-arms-core-back/evidence.md), "Slice 1", for the 39 points; [evidence](workstreams/archive/2026/2026-12-16-feat-processes/evidence.md), "The fifth mark of P5: a wider band, tried as the owner asked", "What the organs under the dome do, found while measuring" and "The heart in the deep breath, found by a reader"; `docs/workstreams/archive/2026/2026-12-16-feat-processes/trial/deep-bands.json` and `deep-organs.json`.
Dependencies and cautions: the 75 mm of the band in the deep breath's file are the widest that leave the dome's 30 mm whole; a number that moves a part is not chosen to make the mark pass. TD-007 is the same file's other open point.

### TD-011: The deep breath's ribs miss the breastbone's way by 10.2 to 12.9 mm

State: Deferred
Area: processes of the body, "A deep breath"
Date: 2026-12-17
Problem and impact: in `src/content/processes/deep-breath.json` ribs two to nine turn by the angles of Wilson, Legrand, Gevenois and De Troyer (2001), and the first, the tenth and the eleventh by the builder's numbers taken from them, first about the line from left to right and then about the forward line through the same hinge. The front ends of the first seven ribs then miss the way of the breastbone by 10.2 to 12.9 mm, most at the fifth rib, 7.2 to 11.2 mm of it outward: against the builder's yardstick of 10 mm, Failed. Turning about the rib's own slanted plane would miss by 2.5 to 7.3 mm for ribs two to seven and 9.4 for the first, but a file cannot say that line. The panel says the miss under "How it is drawn".
Accepted remedy: none now. A turn about a line that slants, which is a change of the code.
Reason for postponement: the owner session, 2026-12-16, at `b99280e`: "The ribs' front ends missing the breastbone's way by 10.2 to 12.9 mm, mostly outward: a named exception, as for the 4.3 mm before. Do not fit the angles to the model; they are the paper's."
Revisit trigger: a process file that can turn a part about a slanting line; a user or the owner finds the ribs misleading.
Evidence: goal 10's [evidence](workstreams/archive/2026/2026-12-17-feat-arms-core-back/evidence.md), "Slice 1".
Dependencies and cautions: TD-007 and TD-008 are the same file's other open points.

### TD-012: The pelvis has no joint

State: Deferred
Area: the Move mode and the predefined movements, walking and running
Date: 2026-12-17, brought up to version 0.13.0 on 2026-12-19 in goal 14
Problem and impact: `public/data/joints.json` has no joint for the pelvis. Since goal 12 a movement's file can turn the pelvis, as a turn of the whole body about the hip joints (`src/model/pelvis.ts`): running's pelvis tilts, drops and turns as one runner's did (goals 12 and 13), the hip's sideways and turning angles are drawn against it, and both trunks turn against the pelvis. What stays, as of version 0.13.0:
- the Move mode has no pelvis to move;
- walking's pelvis stands still. Walking's "Not shown" says that a walking body's pelvis drops, turns and tilts forwards by about 4 degrees each, by Perry's chapter, and that the thigh's small movement sideways, which the chapter says comes from the pelvis dropping, is not drawn either;
- TD-005, walking's landing foot above the floor, names a pelvis that moves as its revisit trigger.
Accepted remedy: none now. A joint for the pelvis is a change of the code and of the joints' data, not of a movement's file; `docs/dev/add-an-animation.md`, "What the model lacks", says how a file gives the pelvis's angles meanwhile, as a `says` track or a `notShown` entry.
Reason for postponement: the owner session, 2026-12-17, at `64ac685`: "Open a debt item for the pelvis's missing joint, with what it blocks." Goal 10's plan left "the pelvis as a joint" out of the goal.
Revisit trigger: a goal that moves walking's pelvis or gives the Move mode one; a user or the owner finds the still pelvis misleading.
Evidence: goal 12's [evidence](workstreams/archive/2026/2026-12-18-feat-running-trunk/evidence.md), slices 1 to 4; goal 10's [ground](workstreams/archive/2026/2026-12-17-feat-arms-core-back/ground.md), the model's joints, and its [evidence](workstreams/archive/2026/2026-12-17-feat-arms-core-back/evidence.md), W11 in "Slice 3" and, for running, in "Slice 5".
Dependencies and cautions: a turn of the trunk also costs time. A trunk whose angle changes at every pose bends the whole spine again; measured in walking, each pose took about twice as long (running's "Not shown" and its source). TD-005 depends on this item.

### TD-016: Readers see running's trunk as upright, where it leans 9 to 11 degrees

State: Deferred, as an open question
Area: predefined movements, running
Date: 2026-12-18
Problem and impact: a fresh reader of goal 12's pictures saw running's trunk from the side as "upright to slightly leaning back", and goal 13's fresh reader saw it "very upright". Measured on the drawn bones in goal 13, as released in version 0.13.0, the line from the sacrum's back point to the seventh cervical vertebra leans 8.9 to 11.3 degrees forward, 10.0 on the mean, against 4.9 in version 0.11.0, and the runner's own markers leaned 10.9; goal 12's figures were 9.0 to 11.0. The same reader saw a "sway-back" in walking, whose pelvis does not move. A user may take the runner for upright.
Accepted remedy: none now. Why the lean reads as upright is not established: the shape of the belly, the head held level, and the line a watcher reads were not told apart.
Reason for postponement: the owner session, 2026-12-18, at the acceptance of goal 12: "Put this into the debt register as an open question."
Revisit trigger: a user or the owner finds the lean misleading; a further reader's look at running from the side.
Evidence: goal 12's [evidence](workstreams/archive/2026/2026-12-18-feat-running-trunk/evidence.md), "W10: a fresh reader's look", fault 2; goal 13's [evidence](workstreams/archive/2026/2026-12-18-feat-running-legs/evidence.md), W7 and the fresh reader's fault 4.
Dependencies and cautions: no angle may be chosen to make the picture read as leaning; the lean is the runner's measure.

### TD-017: Running's foot turns outward late in stance, where the runner's turned inward

State: Deferred
Area: predefined movements, running
Date: 2026-12-18
Problem and impact: running's ankle turns about this model's own axis, which lies about 24 degrees from the ankle axis of the runner's model, seen from above, and his ankle's angle is put on it as it is. So from the middle of stance to the last per cent on the ground the drawn foot turns 15.2 degrees outward, from 19.2 to 34.4, where his heel-to-toe line turned about 16 inward. The model's foot also stands turned outward at rest, 24.8 degrees. A watcher who looks at the foot from above sees it swing out as the heel rises. The app says so under "Not shown".
Accepted remedy: none now. Two ways that were tried: his ankle's turn shared onto this model's ankle and sole axes as the nearest pair, which left the foot's heading changing by 17.8 degrees over the time on the ground (goal 13); and, in goal 14, the ankle turned about his own axis through this model's ankle point, which halved the outward turn to 7.8 degrees, failing the gate of 5 set before the trial, and kept the heel down only from 0 to 5 per cent, 13 to 16 mm above the floor in the middle of stance. No remedy.
Reason for postponement: the owner session, 2026-12-18, at the acceptance of goal 13: "It stays under "Not shown". Put it into the debt register if it is not there."
Revisit trigger: an ankle joint of this model whose axis can be set apart from the slider's; a user or the owner finds the foot's turn misleading.
Evidence: goal 13's [evidence](workstreams/archive/2026/2026-12-18-feat-running-legs/evidence.md), "Slice 4", the right foot's heading, and its [sources](workstreams/archive/2026/2026-12-18-feat-running-legs/sources.md), the ankle's axis; goal 14's [evidence](workstreams/archive/2026/2026-12-19-fix-ready-for-1-0/evidence.md), "Slice 3", and its trial.
Dependencies and cautions: the floor gate held with this axis, a pivot of 3.2 degrees against 0.12.0 while the heel is down. A change of the ankle's axis moves the standing foot and needs the floor measured again.

### TD-018: A first-time reader's faults outside the panels that goal 16 polished

State: Deferred
Area: interface
Date: 2026-12-19
Problem and impact: a fresh reader, a model told nothing of the project, used version 0.14.0 with goal 16's changes for ten minutes at 1280 by 800 and at 380 by 719 and ranked nothing in the changed panels as "blocks". It found eleven faults outside the goal's scope, each with the reason it was left:
- 1, nearly blocks: "See through", which search and places switch on, clouds a process's subject, so the heart or the lungs are hard to see. The view's behaviour, not the panels' layout.
- 2: on a phone in Move, a selected part's details give way to the Move panel. The phone layout of goal 5, unchanged by this goal.
- 3, misleads, minor: the "Size" of a picked pair spans both sides of the body. The part's data, not the panels.
- 5: on a phone in Move the view is short, 250 pixels, and the legend lies over its lower edge. The plan kept the view and the legend as they were; goal 14's fault 8.
- 6: a movement throws away poses set by hand, and after "Leave" the joint chooser returns to its first joint. Behaviour older than this goal; the second could be a small mend.
- 7: words that are hard for a newcomer: "Kind: Body of organ", an FMA id, "the builder", "0 poses a second", a muscle named two ways, "Cannot be moved here" under a process. The texts, which the plan left.
- 8: Help speaks of a mouse and keys on a phone. Help's text.
- 9: on a phone, Layers covers the view. The drawer of goal 1.
- 10: in a close view a drag can swing the part away. The view's behaviour.
- 11: the search's colour dots have no key, and the legend has no close button.
- 12: fly mode's keys were not judged, as the reader's pane drew about one frame a second. Not a fault found; a check not made.
Accepted remedy: none now. Each can be its own small goal; the second half of 6 and the key for the dots are the smallest.
Reason for postponement: outside goal 16's scope, the left panel's layout and its explanations as plan-1 names them. The owner session, 2026-12-19, at its acceptance of goal 16: "The fresh reader's eleven findings outside this goal stay as notes. Put them in the debt register or the roadmap as you see fit, each with its reason."
Revisit trigger: the next goal on the interface; a user who meets one; before version 1.0.
Evidence: goal 16's [evidence](workstreams/archive/2026/2026-12-19-feat-ui-polish/evidence.md), "The fresh reader's first ten minutes".
Dependencies and cautions: the reader is a model, not a person, and its pane drew about one frame a second, so nothing about timing was judged. Fault 4 of the same report, Move opening scrolled down on a phone, was mended in goal 16. Goal 14's fresh reader saw faults 5, 8 and 9 too.

### TD-019: Twelve older StatPearls rows lack the NBK number and the date

State: Deferred
Area: movements of joints, the comparison with textbooks of today
Date: 2026-12-19
Problem and impact: twelve rows marked "1918 and today differ" name a StatPearls article by its title and a section only, without the NBK number, the date of the update and "via Europe PMC" that goal 15 gave the 20 rows it carried over. A reader cannot tell which version of the article was read.
Accepted remedy: a later goal reads the twelve articles again first, through Europe PMC's REST API, and then gives each row the full form, or changes the row where the article now says otherwise.
Reason for postponement: outside goal 15's scope, the 24 rows that named OpenStax. The owner session, 2026-12-19, at its approval of plan-1: "leave the twelve older StatPearls rows for later. Add one line to the debt register: they lack the NBK number and the date, and a later goal reads them again first."
Revisit trigger: the next goal on the movement tables; before version 1.0.
Evidence: goal 15's [plan](workstreams/active/fix-statpearls-rows/plan.md), question 3.

## Resolved or Closed Debt

### TD-014: The skin nerve at the back of the thigh hung free

State: Resolved, 2026-12-19, goal 14, accepted by the owner session at `572976a`
Area: model data, seen in the predefined movements
Problem: in running and in walking, seen from the side, the posterior femoral cutaneous nerve of each side, from Z-Anatomy, hung between the thighs as a small olive wisp, drawn faint as a part that takes no part; a fresh reader took it for "a stray loose piece".
Remedy: while the skin is off, a movement or a process does not draw the two nerves listed in `src/content/free-nerves.ts`, unless the user has chosen or isolated one; "Leave" draws them again. Of all 274 nerves measured at rest, only these two have a point more than 20 mm from every other part outside the skin's layer, 28.7 and 28.5 mm; `tests/free-nerves.test.ts` holds the list to the measure.
What stays: the model's data is not changed. A nerve that stands off only in motion would not be found by a measure taken at rest.
Evidence: goal 11's [evidence](workstreams/archive/2026/2026-12-17-feat-running-arms/evidence.md), "The olive wisp"; goal 14's [evidence](workstreams/archive/2026/2026-12-19-fix-ready-for-1-0/evidence.md), "The nerves that hang free (TD-014)".

### TD-015: The meaning of the running data set's hipAngX and hipAngY was taken from the data and the floor, not from the paper

State: Resolved, 2026-12-18, goal 13, accepted by the owner session at `c00a38e`
Area: predefined movements, running; `tools/running/measures.json`
Problem: the 39 runners' data set gives the hip in three columns, and which movement X and Y are and how they are signed, the files do not say. No choice of signs kept the standing foot still under one runner's pelvis, so running's hip moved forwards and back only, and the pelvis did not drop or turn.
Remedy: goal 13 draws the legs from the one runner's own file, whose model names each angle and its sign, on the human's "Yes, use his legs" of 2026-12-18. The pelvis drops and turns as his did, and the standing foot passed the owner session's gate on the drawn meshes: while the heel is down it slides 23.3 mm (gate 25) and pivots 3.2 degrees against 0.12.0 (gate 4).
What stays: X and Y of the 39 runners are kept in `tools/running/measures.json` as read in goal 12, `hipSideways` and `hipTurn`, and are not drawn; their meaning is still the builder's reading.
Evidence: goal 13's [evidence](workstreams/archive/2026/2026-12-18-feat-running-legs/evidence.md), "Slice 1"; goal 12's [sources](workstreams/archive/2026/2026-12-18-feat-running-trunk/sources.md), "The 39 runners' hip columns X and Y".

### TD-013: What the running arms' study holds of the trunk and the pelvis was not opened

State: Resolved, 2026-12-18, goal 12, accepted by the owner session at `53c5329`
Area: predefined movements, running
Problem: the study's file held subject 01's trunk and pelvis columns, which the human's yes for the arms did not cover.
Remedy: the human's answer of 2026-12-17, "yes, absolutely"; goal 12 drew the pelvis's tilt and the trunk against the pelvis from those columns.
What stays: one runner's pelvis and trunk over 39 runners' legs; the pelvis's drop and turn are not drawn (TD-015). Since goal 13 the legs are his too, and the pelvis drops and turns.
Evidence: goal 12's [approval](workstreams/archive/2026/2026-12-18-feat-running-trunk/approval.md) and [evidence](workstreams/archive/2026/2026-12-18-feat-running-trunk/evidence.md).

### TD-010: In running the head bent with the trunk's lean

State: Resolved, 2026-12-18, goal 12, accepted by the owner session at `53c5329`
Area: predefined movements, running
Problem: the head had no joint of its own and went with the neck, held at rest, so it bent forward by 3.1 degrees with the leaning trunk; W5 asked for level within 2.
Remedy: the neck holds the head level and looking ahead in the room, by keys that `tools/running/keys.mjs` works out with the app's own spine and pelvis, on the owner session's rule; walking's neck holds the head's turn the same way (`tools/walking/trunk.mjs`).
What stays: the neck's keys are a rule of this app, not a measure; no text read gives the neck's or the head's angle in running.
Evidence: goal 12's [evidence](workstreams/archive/2026/2026-12-18-feat-running-trunk/evidence.md), slices 3 and 4.

### TD-009: Running's arms did not swing

State: Resolved, 2026-12-17, goal 11, accepted by the owner session at `b7cdccc`
Area: predefined movements, running
Problem: the elbows were held at 92 degrees and the shoulders stood at rest, because no text that could be read gives the shoulder's swing in running in degrees.
Remedy: the arms' angles of one measured runner, worked out from the data of Hamner and Delp (2013), which the human allowed and fetched.
What stays: one runner, the mean of his two arms, and a zero uncertain by about 5 degrees; running's "Not shown" says so. A crossing of the hands before the trunk, as Arellano and Kram (2014) have it, is not drawn; `tests/watcher.test.ts` holds that no hand passes the body's middle line.
Evidence: goal 11's [sources](workstreams/archive/2026/2026-12-17-feat-running-arms/sources.md); before it goal 10's [evidence](workstreams/archive/2026/2026-12-17-feat-arms-core-back/evidence.md).
