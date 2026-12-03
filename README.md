# Open Human Body

An open-source 3D model of the human body that runs in a web browser. Switch layers on and off, search for a part by name, select it, and fly the camera anywhere, also inside the nose or the ear. Switch on "Move" to turn the body at its joints and see which muscles work, which give way and which ligaments tighten.

**Try it:** https://edwardansberg.github.io/open-human-body/

**Status: early.** The body can be explored and moved at its large joints, and it has gaps, listed below. Animations such as walking are the next goals; see the [roadmap](docs/roadmap.md).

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
3,021 named parts in six layers: skeleton, muscles, nervous system, vessels, organs and skin. 1,658 are from [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html) 4.0, a model of one adult male. 1,331 are from [Z-Anatomy](https://github.com/Z-Anatomy/Models-of-human-anatomy): what it has and BodyParts3D lacks, moved to fit that body: the muscles of the face and of chewing, nerves, joints and ligaments, lymph nodes, the lobes of the lungs, the spinal cord, coverings and more. Not taken from it: its ear and kidney, the inside of its brain, nails and eyelashes; the audit says why. 32 are drawn by hand.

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

These figures are for the parts of the model with revision `fb6fd75858d2`.
<!-- audit:end -->

Where no open data exists, parts are drawn by hand and marked as schematic in the app: the middle and inner ear (eardrum, ossicles, cochlea, semicircular canals, auditory tube) and its nerve, the cartilages of the trachea, the pericardium, the thoracic duct with the cisterna chyli, the phrenic nerves and the patellar ligaments. They show a typical shape and course, placed by this body's own bones and organs; they are not measured from it.

One muscle is in the model on one side only, and the audit does not show it: the longus colli, a deep muscle at the front of the neck, has its three parts on the left side and none on the right. The audit counts the right one as present, because it compares names and the model's set of that name has no side. The Move mode leaves the muscle out of the neck's rows and says so.

Nobody with anatomical training has reviewed the hand-made parts, the fit of the Z-Anatomy parts or the audit. Treat all three as careful work by someone who is not an anatomist.

This is an educational model. It is not a medical device.

## Moving the body

"Move" bends and turns the trunk and the neck, turns the collarbone and the shoulder blade, shoulder, elbow, forearm, wrist, hip, knee and ankle on both sides, turns the shin in and out at the bent knee, bends, stretches and spreads the four fingers of a hand together and the four small toes of a foot together, moves the thumb and the big toe by themselves, turns the sole of the foot in and out, and opens the jaw, thirty-two pairs of movements in all: drag a limb, a finger, a toe or the head, or choose a joint and use its sliders. While a joint moves, the muscles that make the movement, the muscles that give way and the ligaments that tighten or loosen are marked, and a list names each with the passage it follows. Every other joint that is away from rest stays marked as well, and the list names it under its own heading. On a narrow window the sliders stand under the body. "Show" beside a slider brings its joint near and turns the view to the front or to the joint's side, where the movement is seen; the button stands out where a movement of the slider could not be seen as the view stands, because it is small in the window or runs towards the viewer. A slider never moves the view.

What this is and is not:

- Which part has which role comes from a textbook: Gray, "Anatomy of the Human Body", 1918, cited row by row. The rows were compared with one textbook of today, OpenStax "Anatomy and Physiology 2e", and some of them with a second, StatPearls; thirty-six were found to differ, and the app marks those as "1918 and today differ" and says what today's books say.
- How far a joint goes is a typical value: from a study of the United States health agency CDC where it has one; for the trunk, the neck and the bending of the fingers from the ranges that the United States Department of Veterans Affairs counts as normal (38 CFR 4.71a); otherwise it is set by eye, and the app says so.
- The bending is a drawing, not a simulation. Every joint is a pin; nothing bulges or slides; the skin of the face does not follow the jaw; the shoulder blade turns on a pin at the outer end of the collarbone and does not glide on the ribs, so at the end of its turn its lower corner stands some centimetres off them; a muscle that runs from the trunk to a limb is drawn as a straight band from where it leaves the trunk to its far end, so it does not wrap around a bone and may pass through one. The spine is a row of pins between the vertebrae, and how much of a bend each pin takes is set by eye; the pelvis stands still, so the trunk's whole bend forwards is made in the spine, where a standing person tips the pelvis as well; the ribs and the breastbone bend a little with the column; the arms do not hang by their weight but go with the chest as they stood, so a hand passes into the thigh when the trunk bends far to its side; the flesh that lies on the hip bone slides on it by up to two centimetres when the trunk bends; when the head turns far, the floor of the mouth and the front of the throat are drawn out; the trunk is moved with its sliders only, and it follows more slowly than a limb; the first move of a joint takes some seconds, and the app says "Working" meanwhile. The four fingers of a hand move together, and so do the four small toes: one slider bends all their joints by fixed shares, a single finger or toe cannot be moved, and spreading is made with its slider only. The thumb turns around two fixed axes at its first joint, so it cannot be set against the fingers. Bent fingers can still be spread, which a hand cannot do. Between two fingers or toes the skin and the flesh are shared out by the nearest bone, blended over 8 millimetres, so the web between them is drawn out when they spread: at the limits the longest edge of the skin of the hand is about four times its rest length. The toes of this model's skin lie against one another: when the big toe is moved without the small toes, or the small toes without it, a sheet of skin is drawn out between the big and the second toe, eleven times its rest length at the limits. The sole turns on one pin under the talus, around a line from the back of the heel to the head of the talus, with a slider and no handle; a foot has several joints for this, and Gray puts the movement mainly in front of the talus and the heel bone. Where a limb leaves the trunk the skin is drawn out over a hand's breadth; under an arm raised to the side a fold of skin still hangs from the chest to the forearm, because the model's skin is grown together and folded there. The muscles under the tongue are drawn between the lower jaw and the hyoid bone, which stays in its place when the mouth opens. Four rows hold only while another joint stands so ("when the fingers are flexed"); the app counts thirty degrees on the slider as bent, which is its own reading. The knee turns only while it is bent, as the textbook has it; that the turn grows evenly with the bend, up to its whole range at a right angle, is the app's reading too. The kneecap goes with the shin in this turn and so leaves its groove on the thigh bone by up to a centimetre.
- Nobody with anatomical training has checked the tables or the bending.

## For developers and AI agents

- `npm run check` runs the type check, the tests and a production build; `npm run smoke` serves that build and fetches every file.
- [docs/dev/architecture.md](docs/dev/architecture.md): how the app is put together and where to change what.
- [docs/dev/scripting-api.md](docs/dev/scripting-api.md): drive the running app from the browser console or a script.
- [docs/dev/add-a-movement.md](docs/dev/add-a-movement.md): add a movement or a joint to the Move mode, from a passage of the reference to the test.
- [docs/dev/add-a-place.md](docs/dev/add-a-place.md): add an entry to the "Places" list; the smallest complete change, good as a first one.
- [docs/dev/data-pipeline.md](docs/dev/data-pipeline.md): rebuild the model from the source data.
- [docs/data-sources.md](docs/data-sources.md): every download and tool with its source, size and licence.
- [AGENTS.md](AGENTS.md): how work is planned, checked and recorded in this repository.

## Licences

- Code and documents: [MIT](LICENSE).
- Body model data in `public/data/`: each source has a directory of its own for its model files and keeps its licence; the index beside them describes the parts of all sources. BodyParts3D is © The Database Center for Life Science, CC BY 4.0. The Z-Anatomy parts are CC BY-SA 4.0, share-alike: what you make from those files keeps that licence. See [DATA-LICENSE.md](DATA-LICENSE.md).
- The process documents in `docs/framework/` come from [Progress-Driven SDLC](https://github.com/edwardansberg/progress-driven-sdlc) and keep [their notice](docs/framework/LICENSE).
