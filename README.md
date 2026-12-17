# Open Human Body

An open-source 3D model of the human body that runs in a web browser. Switch layers on and off, search for a part by name, select it, and fly the camera anywhere, also inside the nose or the ear. Switch on "Move" to turn the body at its joints and see which muscles work, which give way and which ligaments tighten. "Walking" and "Running" there play one stride on the spot and mark the muscles that work at each place of it. "Quiet breathing", "A deep breath", "The heart's beat" and "After a meal" there play a process of the body in a round that repeats and mark the parts that take part in it.

**Try it:** https://edwardansberg.github.io/open-human-body/

**Status: early.** The body can be explored, moved at its joints, set walking and running on the spot and shown breathing, with its heart beating and after a meal, and it has gaps, listed below. What comes next is on the [roadmap](docs/roadmap.md).

## Run it

You need [Node.js](https://nodejs.org) 22.12 or newer and Git. The same commands work on Windows, macOS and Linux.

```
git clone https://github.com/edwardansberg/open-human-body.git
cd open-human-body
npm install
npm run dev
```

Then open the address that the last command prints, normally http://localhost:5173. The body model is part of the repository; nothing else is downloaded.

## What is in the model

<!-- audit:start -->
3,022 named parts in six layers: skeleton, muscles, nervous system, vessels, organs and skin. 1,658 are from [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html) 4.0, a model of one adult male. 1,332 are from [Z-Anatomy](https://github.com/Z-Anatomy/Models-of-human-anatomy): what it has and BodyParts3D lacks, moved to fit that body: the muscles of the face and of chewing, nerves, joints and ligaments, lymph nodes, the lobes of the lungs, the spinal cord, coverings and more. Not taken from it: its ear and kidney, the inside of its brain, nails and eyelashes; the audit says why. 32 are drawn by hand.

**The model is not complete.** An [audit](docs/audit/README.md) compares it, structure by structure, with all of Z-Anatomy and with the standard list of anatomy, Terminologia Anatomica. Of the 2,975 structures that the list names and a model could show as a part, 1407 are missing; 442 of these are named branches of nerves and vessels, which neither source has in full. 17 more are in the model as a stretch of another part, such as the caecum in the ascending colon; the search finds them. Missing, by chapter of the list:

- Bones: 15
- Joints: 84
- Muscular system: 102
- Digestive system: 22
- Respiratory system and thoracic cavity: 19
- Urinary system: 9
- Genital systems: 51
- Abdominopelvic cavity: 52
- Endocrine glands: 1
- Cardiovascular system: 535
- Lymphoid system: 20
- Nervous system: 440
- Eye: 15
- Ear: 23
- The integument: 19

Among them: anything of a female body; the finer parts of the brain; most of the small nerves of the head and neck; the muscles of the perineum; nails and the glands of the skin; the lining of the belly; and many smaller vessels, nerves and ligaments. Each one is named, with its reason, in the [standard list](docs/audit/standard-list.md). Coverings that hide what lies under them, such as fasciae, joint capsules and the pleura, are in the model and switched off at first.

These figures are for the parts of the model with revision `5b95150a4ca3`.
<!-- audit:end -->

Where no open data exists, parts are drawn by hand and marked as schematic in the app: the middle and inner ear (eardrum, ossicles, cochlea, semicircular canals, auditory tube) and its nerve, the cartilages of the trachea, the pericardium, the thoracic duct with the cisterna chyli, the phrenic nerves and the patellar ligaments. They show a typical shape and course, placed by this body's own bones and organs; they are not measured from it.

The longus colli, a deep muscle at the front of the neck, is from two sources: its three parts on the left from BodyParts3D, and the whole muscle on the right from Z-Anatomy, as one part.

Nobody with anatomical training has reviewed the hand-made parts, the fit of the Z-Anatomy parts or the audit. Treat all three as careful work by someone who is not an anatomist.

This is an educational model. It is not a medical device.

## Moving the body

"Move" bends and turns the trunk and the neck, turns the collarbone and the shoulder blade, shoulder, elbow, forearm, wrist, hip, knee and ankle on both sides, turns the shin in and out at the bent knee, bends, stretches and spreads the four fingers of a hand together and the four small toes of a foot together, moves the thumb and the big toe by themselves, turns the sole of the foot in and out, and opens the jaw, thirty-two pairs of movements in all: drag a limb, a finger, a toe or the head, or choose a joint and use its sliders. While a joint moves, the muscles that make the movement, the muscles that give way and the ligaments that tighten or loosen are marked, and a list names each with the passage it follows. Every other joint that is away from rest stays marked as well, and the list names it under its own heading. On a narrow window the sliders stand under the body. "Show" beside a slider brings its joint near and turns the view to the front or to the joint's side, where the movement is seen; the button stands out where a movement of the slider could not be seen as the view stands, because it is small in the window or runs towards the viewer. A slider never moves the view.

What this is and is not:

- Which part has which role comes from a textbook: Gray, "Anatomy of the Human Body", 1918, cited row by row. The rows were compared with one textbook of today, OpenStax "Anatomy and Physiology 2e", and some of them with a second, StatPearls; thirty-six were found to differ, and the app marks those as "1918 and today differ" and says what today's books say.
- How far a joint goes is a typical value: from a study of the United States health agency CDC where it has one; for the trunk, the neck and the bending of the fingers from the ranges that the United States Department of Veterans Affairs counts as normal (38 CFR 4.71a); otherwise it is set by eye, and the app says so.
- The bending is a drawing, not a simulation. Every joint is a pin; nothing bulges or slides; the skin of the face does not follow the jaw; the shoulder blade turns on a pin at the outer end of the collarbone and does not glide on the ribs, so at the end of its turn its lower corner stands some centimetres off them; a muscle that runs from the trunk to a limb is drawn as a straight band from where it leaves the trunk to its far end, so it does not wrap around a bone and may pass through one. The spine is a row of pins between the vertebrae, and how much of a bend each pin takes is set by eye; the pelvis stands still, so the trunk's whole bend forwards is made in the spine, where a standing person tips the pelvis as well; the ribs and the breastbone bend a little with the column; the arms do not hang by their weight but go with the chest as they stood, so a hand passes into the thigh when the trunk bends far to its side; the flesh that lies on the hip bone slides on it by up to two centimetres when the trunk bends; when the head turns far, the floor of the mouth and the front of the throat are drawn out; the trunk is moved with its sliders only, and it follows more slowly than a limb; the first move of a joint takes some seconds, and the app says "Working" meanwhile. The four fingers of a hand move together, and so do the four small toes: one slider bends all their joints by fixed shares, a single finger or toe cannot be moved, and spreading is made with its slider only. The thumb turns around two fixed axes at its first joint, so it cannot be set against the fingers. Bent fingers can still be spread, which a hand cannot do. Between two fingers or toes the skin and the flesh are shared out by the nearest bone, blended over 8 millimetres, so the web between them is drawn out when they spread: at the limits the longest edge of the skin of the hand is about four times its rest length. The toes of this model's skin lie against one another: when the big toe is moved without the small toes, or the small toes without it, a sheet of skin is drawn out between the big and the second toe, eleven times its rest length at the limits. The sole turns on one pin under the talus, around a line from the back of the heel to the head of the talus, with a slider and no handle; a foot has several joints for this, and Gray puts the movement mainly in front of the talus and the heel bone. Where a limb leaves the trunk the skin is drawn out over a hand's breadth; under an arm raised to the side a fold of skin still hangs from the chest to the forearm, because the model's skin is grown together and folded there. The muscles under the tongue are drawn between the lower jaw and the hyoid bone, which stays in its place when the mouth opens. Four rows hold only while another joint stands so ("when the fingers are flexed"); the app counts thirty degrees on the slider as bent, which is its own reading. The knee turns only while it is bent, as the textbook has it; that the turn grows evenly with the bend, up to its whole range at a right angle, is the app's reading too. The kneecap goes with the shin in this turn and so leaves its groove on the thigh bone by up to a centimetre.
- Nobody with anatomical training has checked the tables or the bending.

## Walking

In the Move mode, "Walking" under "Movements" sets the body walking on the spot. "Play" and "Pause"; a slider over the stride, by which you step through it by hand, forwards and back; the speed of life, half of it and a quarter. At every place of the stride the muscles that work there are marked on both legs, the arms and the trunk, each side by its own place in the stride, and a list names each with what it does, whether it pulls, holds or brakes, and the passage it follows. "From the side" and "From the front" turn the view on a click; nothing else moves it, not the play and not the slider. A link holds the movement and the place in its stride.

What this is and is not:

- The angles of knee, ankle and toes at the named moments of a stride, the hip's angles less 10 degrees (below), which muscle of the legs works when, and one row of the back's, are from two texts: Jacquelin Perry, "Normal Gait", chapter 13 of the Atlas of Limb Prosthetics, 2nd edition, 1992, and Dave Thompson, "Muscle activity during the gait cycle", a course page of the University of Oklahoma Health Sciences Center, 2001. Both are free to read and not under an open licence: they are cited for facts, row by row, by the heading of the passage, and nothing of their wording or their figures is in this repository. A row that rests on Thompson's page alone says so. Where the two differ, the row says whom it follows: the chapter has the calf stop when the other foot lands, the page has it push the body off.
- The arms and the muscles of the back, the belly and the shoulder are from measured studies:
  - the shoulder's swing, from 7.7 degrees back to 16.7 forward, the elbow's bend up to 27.4 degrees and the arm held out by 6.4: Kahn and others, Journal of NeuroEngineering and Rehabilitation, 2019, 36 healthy people at 1.27 metres a second; when the arm and the elbow reach their extremes: De Blasiis and others, 2022, and Yegian and others, 2019;
  - when the long muscles of the back fire, from the neck down, on the side of the standing leg: Ceccato and others, PLoS ONE, 2009;
  - the belly's straight and outer oblique muscles through the whole stride, and the multifidus of the lower back: Mazaheri and others, Asian Journal of Sports Medicine, 2016, under a licence that forbids commercial use, so only its findings are told, in this app's own words;
  - the front of one deltoid and the back of the other, as the leg of the front's side leaves the floor: La Scaleia and others, Frontiers in Human Neuroscience, 2014; how long each works is this app's choice, 10 per cent either side of the moment the paper gives.
  The trunk's turn of about 6 degrees, not drawn, is from Prins and others, PLoS One, 2016. The studies by Kahn, De Blasiis, Ceccato, Prins and La Scaleia are under the Creative Commons Attribution licence. Yegian's and Pontzer's papers are free to read and cited for facts only. The heads of the rows in the panel are "Right arm", "Left arm", "Trunk" for a row that works on both sides at once, and "Trunk, right side" and "Trunk, left side". Most of the back's muscles lie under the trapezius and the latissimus dorsi, where neither view shows them; their rows say to click the row's name and press G.
- Between the named moments the app draws a smooth curve; that curve is the app's. So are the per cent of the three parts of swing, the time of a stride (1.1 seconds) and the toes' angle after the heel has risen, which neither text gives: the app marks each as "set by the builder".
- The pelvis stands still, where a walking body drops, turns and tilts it by about 4 degrees. The trunk stays upright: it neither rocks, nor turns, nor bends to the side. Its rocking forward and back by about 3 degrees, twice a stride (Ceccato), moved the head by about 3 pixels from the side in a window 380 pixels wide and made each pose take three times as long; its turn of about 6 degrees would hardly be seen and would slow the play the same way; the size of its bend is given only in a figure. The leg moves forwards and back only: the chapter's 4 degrees of the hip towards the middle come from the pelvis dropping on the other side, which this pelvis does not do, so the thigh is not moved sideways. The app lists these under "Not shown".
- The body does not travel. In every pose the whole body is lifted or lowered, as one piece, so that the lower foot stands on a floor: that shows when a foot is on the ground and gives the body its rise and fall, and it is the app's own reckoning, not a number from a text. The standing foot slides back under the body as on a treadmill.
- The hip's angles are the chapter's less 10 degrees, and that is this app's doing. The chapter has the hip 30 degrees forward at the landing and 10 behind at the end of stance and does not say from where it counts. Drawn so under a pelvis that stands upright, the floor showed a fault: the landing foot hung 10 centimetres above it for a quarter of the stride. With every angle of the hip 10 degrees less, as if the chapter counted from a pelvis that leans forward by as much, the feet stand: the landing foot is about 3 centimetres above the floor at the landing and stands from 8 per cent of the stride on, the leaving foot leaves at about 57 per cent where the texts have 62, and late in its swing the swinging foot touches the floor's height for a moment. No text that states the count has been read; each key of the hip says "set by the builder" and why. The model's hip goes 17 degrees behind, so the 20 at the end of stance is drawn as 17.
- The play keeps the true time of a stride on any machine; a slow machine shows fewer poses of it, and the panel says how many a second.
- Nobody with anatomical training has checked the file.

## Running

In the Move mode, "Running" under "Movements" sets the body running on the spot at 3.5 metres a second, with the same controls as walking. One stride takes 0.7 seconds at the speed of life, a number from the data set's paper. Twice in a stride no foot is on the ground. A line under the slider says which foot is on the ground, or "No foot on the ground", because in a small window the gap under the feet is three pixels at the most.

What this is and is not:

- The angles of hip, knee and ankle are worked out from an open data set of measured runners: Reginaldo K. Fukuchi, Claudiane A. Fukuchi and Marcos Duarte, "A public dataset of running biomechanics and the effects of running speed on lower extremity kinematics and kinetics", PeerJ 5:e3298, 2017; the data at Figshare, version 5, https://doi.org/10.6084/m9.figshare.4543435.v5, licence CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). They are the mean over 39 runners and both legs, on a treadmill in neutral shoes, 38 men and one woman; the paper describes the first 28 of them, and version 5 of the data has 39. No runner runs like the mean. The file keeps the mean at 23 or 24 places of the stride, rounded to a tenth of a degree, and the curve between them is the app's. The means are in `tools/running/measures.json`, the keys of the file are written from them by `tools/running/keys.mjs`, and none of the data set's own files is in the repository.
- When a foot is on the ground is from the same data set, by its force on the ground: from the landing to 36 per cent of each leg's stride. While no foot is on the ground the body follows the arc of a free fall; that is the app's reckoning, not a measure.
- The thigh is drawn 14 degrees further back than the hip was measured, and that is this app's doing. The data set counts the hip against the runner's pelvis, which leans forward; this model's pelvis stands upright. The 14 is one number for the whole stride, set by the builder and not measured. With it the body's height fits the runners' force poorly: in a stride the drawn body rises and falls 30 millimetres where the force says 80, and in the middle of stance the heel is drawn 17 to 18 millimetres off the floor. Why is not established. The [debt register](docs/techdebt.md), TD-003, says how the number could become a measure.
- Two joints go further than their sliders do, and the app says so under "Further than the sliders go". The ankle is drawn up by 23.5 degrees where its slider goes 13, as the runners were measured. The thigh goes 20.5 degrees behind the upright body where the hip's slider goes 17: that is the measure less the 14 degrees.
- Which muscle works when is from one text: Tom F. Novacheck, "The biomechanics of running", Gait and Posture 7 (1998) 77-95. It is not under an open licence: it is cited for facts, by its section; no passage and no figure of it is in this repository, only single quoted words, and no copy of it is kept. It was read as text from a copy that is not the publisher's, and its figures were not read, so the nine rows are as coarse as its words: by halves of the time on the ground and of the time off it, with one per cent for the measured activity, the beginning of the quadriceps. That activity is from an older study with a stride of 0.6 seconds; the paper's own runners ran at 3.2 metres a second; the angles here are at 3.5, with a stride of 0.7 seconds. Seven rows are from its sections on the measured activity; two, the hip's flexors and gluteus medius, follow what it reckons from the joints' moments, and say so. Only the quadriceps' beginning is a number of the paper. Every other end of a row is a half that the builder reckoned or a place that the builder chose, and the row's note says which: the middle of stance, the middle of the swing, the whole swing for tibialis anterior, the end of "the first part of stance", and the times of the calf, which are taken from the quadriceps.
- A mark's end is not a muscle's rest. The quadriceps and the calf are not marked in the second half of the time on the ground, because their measured activity has ended; the text says that their force is still there and that they push the body forward then. The app says so under "Not shown".
- The toes are bent by the app so that they lie on the floor; the data set has no angle for them. The pelvis stands still, the trunk is not leaned, the arms hang and the body does not travel. The app lists these under "Not shown".
- Nobody with anatomical training has checked the file.

## Processes of the body

In the Move mode, under "Processes": "Quiet breathing", "A deep breath", "The heart's beat" and "After a meal". Each is something the body does in a round that repeats. "Play" and "Pause", a slider over the round, three speeds, "Go to …" for the view, and a link that holds the process and the place in its round. The parts that the text names stand out, solid or, where the panel says so, see-through; everything else is see-through or fainter still; the parts at work in each part of the round are marked, and a list names each with what it does and the passage it follows. Under "How it is drawn" the panel says of every moved part what moves it and where the number is from, and under "Not shown" what the drawing leaves out.

What this is and is not:

- A drawing from what named texts say, not a simulation. The app moves parts along a straight line, turns them as stiff pieces about a hinge, shrinks them toward their own middle and lets other parts follow; it knows nothing of pressure, flow or force. Nothing flows: no air, no blood, no food.
- Which part works when is from Gray, "Anatomy of the Human Body", 1918, cited row by row by its page, and beside it from a text of today where one was read: StatPearls for breathing and for the heart's cycle, named for what it says in the app's own words, since its licence allows no changed copy. Where the two differ, the row says so, or the list "Not shown" does. A muscle that a text names and that the app cannot show at work stands in the list in words and is not marked.
- Quiet breathing: the dome of the diaphragm goes down by 12.5 millimetres, Gray's X-ray measure, and the lungs, the liver, the stomach, the spleen and the heart go with it. One breath takes 4.27 seconds, the middle value of 21 adults at rest (Motamedi-Fakhr and others, Physiological Reports 5(3):e13124, 2017, CC BY). The ribs stand still, which is not as in life: no measure of a rib's turn in a quiet breath was found in a text that could be read.
- A deep breath: the breastbone rises by 30 millimetres and goes forward by 14, Gray's measures of its top piece, and the dome goes down by 30, his measure too. Every rib but the last turns about its end at the spine, first so that its front end rises and then so that its side rises, by the angles that Wilson, Legrand, Gevenois and De Troyer measured in five people lying on their backs whose chests were filled to full lungs (The Journal of Physiology 530(2), 2001; free to read, no open licence, cited for its numbers only). The paper gives ribs two to nine; the first, the tenth and the eleventh, and the lines about which a rib turns, are this app's. Turned so, the ribs' front ends go 10 to 13 millimetres from where the breastbone goes, most of it outward, and their cartilages bend between. The collarbones turn with the breastbone. The chest's muscles do not rise with the ribs: they are drawn faint and the ribs pass through them, and the skin, where it is switched on, stands still too. The liver, the stomach, the spleen and the heart follow the diaphragm and are drawn out of their shape where its edge rises with the ribs; the panel says so. The chest grows wider as the ribs turn, but the angle under the ribs is not held to Gray's 26 millimetres, and the 8 seconds of the breath are the app's, so the first speed reads "As played".
- The heart's beat: the atria contract, then the ventricles, then the whole heart rests, in Gray's times of one beat of 0.8 seconds. The blood in each chamber shrinks by the share that groups of healthy adults were measured to empty (Zhan and others, 2016; Maceira and others, 2016; both in the Journal of Cardiovascular Magnetic Resonance, CC BY), and the walls follow it. The blood that comes from the body is drawn blue and the blood from the lungs red: that is a convention of drawing, and the panel says so. The valves do not open or shut.
- "After a meal": nothing moves. The organs are marked in their turn from the stomach to the end of the fast that follows, in the order of Gray and of a review of today (Dimitriadis and others, Nutrients 13(1):159, 2021, CC BY 4.0). A second mark says whether an organ takes something up or stores it, gives something out, or works; where a row's words leave that open, the choice is the app's and the row says so. Twelve hours are drawn into 24 seconds, so the first speed reads "As played". The body's fat is named in words: the model has none.
- No text other than these is behind a number. A number that no text gives is marked "set by the builder" in the panel.
- Nobody with anatomical or medical training has checked the files.

## For developers and AI agents

- [docs/dev/handbook.md](docs/dev/handbook.md): read this first. Installing and running, which guide fits which change, whose word each step needs, how to look at a result, and what to update and hand over.
- `npm run check` runs the type check, the tests and a production build; `npm run smoke` serves that build and fetches every file.
- [docs/dev/architecture.md](docs/dev/architecture.md): how the app is put together and where to change what.
- [docs/dev/scripting-api.md](docs/dev/scripting-api.md): drive the running app from the browser console or a script.
- [docs/dev/add-a-movement.md](docs/dev/add-a-movement.md): add a movement or a joint to the Move mode, from a passage of the reference to the test.
- [docs/dev/add-an-animation.md](docs/dev/add-an-animation.md): add a predefined movement such as walking or running: one data file, written from a named text or from measured curves.
- [docs/dev/add-a-process.md](docs/dev/add-a-process.md): add a process of the body such as breathing or the heart's beat: one data file, every row and number from a text you have read.
- [docs/dev/add-a-place.md](docs/dev/add-a-place.md): add an entry to the "Places" list; the smallest complete change, good as a first one.
- [docs/dev/data-pipeline.md](docs/dev/data-pipeline.md): rebuild the model from the source data.
- [docs/data-sources.md](docs/data-sources.md): every download and tool with its source, size and licence.
- [AGENTS.md](AGENTS.md): how work is planned, checked and recorded in this repository; [docs/context.md](docs/context.md): the project's lasting facts and its working agreement.

## Licences

- Code and documents: [MIT](LICENSE).
- Body model data in `public/data/`: each source has a directory of its own for its model files and keeps its licence; the index beside them describes the parts of all sources. BodyParts3D is © The Database Center for Life Science, CC BY 4.0. The Z-Anatomy parts are CC BY-SA 4.0, share-alike: what you make from those files keeps that licence. See [DATA-LICENSE.md](DATA-LICENSE.md).
- The angles of running in `src/content/animations/running.json` and the means in `tools/running/measures.json` are worked out from the running data set of Fukuchi, Fukuchi and Duarte, CC BY 4.0: keep its credit when you pass them on. See [DATA-LICENSE.md](DATA-LICENSE.md).
- The process documents in `docs/framework/` come from [Progress-Driven SDLC](https://github.com/edwardansberg/progress-driven-sdlc) and keep [their notice](docs/framework/LICENSE).
