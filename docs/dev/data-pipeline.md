# Data Pipeline

How `public/data/` is made: from BodyParts3D, from Z-Anatomy for what BodyParts3D lacks and, where no open data exists, from shapes drawn by hand. You need this only to change the model: other colours or layers, another level of detail, or a new release of the source. Running the app does not need it.

Source, licence and exact files: [data sources](../data-sources.md). Another source of data is a new download; whose word a download needs is in the [handbook](handbook.md#whose-word-each-step-needs).

## Commands

```
npm run data:fetch      # downloads about 230 MB into .cache/ and checks each file
npm run data:inventory  # lets Blender list every object of Z-Anatomy
npm run data:plan       # the audit decides what is taken: tools/data/zanatomy/take.json
npm run data:export     # lets Blender export those parts (about two minutes)
npm run data:build      # writes public/data/ (about two minutes)
npm run data:joints     # only the joints of the Move mode, from the built model; the build runs it as its last step
npm run data:audit      # writes docs/audit/ and the README's figures from the built model
npm test                # checks the model against its index and against the audit
```

The order matters: the plan reads the model that is there and decides what Z-Anatomy adds to it; the audit then describes the model that was built. After any change of the parts, run the build and the audit; a test fails when the audit is of other parts. The index carries two hashes: `revision` of everything, which the app puts on the addresses of the files, and `partsRevision` of parts and sets alone, which the audit and the README name. `npm run data:joints` changes the first and not the second.

`data:inventory` and `data:export` need Blender from https://www.blender.org/download/ (checked with 4.5 LTS). Set the environment variable `BLENDER` to its program file, or have `blender` on the PATH. Blender runs without a window and with the scripts inside the Z-Anatomy file disabled.

`node tools/data/build.mjs --stats` prints the counts without writing anything.

The build is repeatable: the same input and the same package versions give byte-identical files. The model's `revision` in `index.json` is a hash of its content; the app adds it to the layer file addresses, so browsers fetch a changed model.

## Files

- `tools/data/source.mjs`: the source's address, licence, credit line, file names, sizes and checksums. The fetch refuses a file that does not match.
- `tools/data/fetch.mjs`: the download.
- `tools/data/tables.mjs`: reads the source's tables and derives the parts.
- `tools/data/classify.mjs`: layers, groups, colours and the rules that sort a part into a group.
- `tools/data/obj.mjs`: reads the source's mesh files.
- `tools/data/zanatomy/`: the Z-Anatomy import. `export.mjs` unpacks the download and starts Blender: with `inspect.py`, which lists every object of the atlas, or with `export.py`, which writes one OBJ file for each object named in `take.json` plus the anchors for the fit. `parts.mjs` names the parts (name, side, id), sorts them into layers and groups, and reads the export; `fit.mjs` moves the parts onto this model's body.
- `tools/audit/`: the audit. `audit.mjs` compares the model with Z-Anatomy and with the standard list and writes the plan or the documents; `names.mjs` brings the names of both vocabularies to one form; `same-as.json` holds the pairs a person has looked at.
- `tools/data/joints.mjs`: the joints of the Move mode, measured from the bones, and the parts of each limb. `tools/data/joints-file.mjs` reads the built layer files, measures, writes `public/data/joints.json` and sets the model's revision; it is the build's last step and runs alone as `npm run data:joints`. See [add-a-movement.md](add-a-movement.md).
- `tools/data/schematic/`: the hand-made parts. `shapes.mjs` has the generators (tube along a path, ellipsoid, cone, arc); `ear.mjs` lays out the middle and inner ear; `body.mjs` draws the other hand-made parts around parts of this body.
- `tools/data/build.mjs`: converts the meshes and writes the output.

## What the build does

1. Parts. The source has 2,234 mesh files ("elements") and, for each anatomical concept, the list of files that make it up. A part of this app is the smallest concept that contains a file; files that share it are merged. That gives 1,658 named parts.
2. Classification. Each part gets a group and a layer from its name and the names of its ancestors in the is-a tree: first by exact class names (`CLASS_RULES`), then by name patterns (`NAME_RULES`).
3. Geometry. For each part: merge its files; convert millimetres (x left, y back, z up) to metres (x left, y up, z front) with the floor at y = 0; weld equal positions; thin out dense meshes; compute smooth normals.
4. Output. For each source, one `.glb` per layer in a directory of its own, `public/data/<source>/<layer>.glb`, with 14-bit positions and meshopt compression. Sources never share a file, so each directory has one licence. `index.json` (format 2) lists the sources with licence and credit, the layers with their files, the groups, the parts (id, name, layer, group, source, schematic or not, side, kind, bounding box, triangle count) and the sets.
5. Sets. Every concept that is made of 2 to 800 parts becomes a set, from both the is-a tree ("femur", "muscle of forearm") and the part-of tree ("heart", "right hand").

## Level of detail

The source meshes differ a lot in density: a femur has 3,200 triangles, the sclera of an eye 39,000. The build thins a mesh only down to a common density per layer (`AREA_PER_TRIANGLE_MM2`), never moves the surface by more than 0.3 mm (`MAX_ERROR_M`) and never goes below 600 triangles (`MIN_TRIANGLES`). Bones keep all their triangles in practice. The result is 3.7 million triangles and 23 MB, from 6.7 million in BodyParts3D and the Z-Anatomy export. Hand-made parts are not thinned.

To change it, edit the constants at the top of `build.mjs`, rebuild, and look at the result in the app from close up. `public/data/` and the script go into one commit; where and whether you commit is in the [handbook](handbook.md#whose-word-each-step-needs).

## Changing a colour, a group or a layer

Edit `GROUPS` or the rules in `tools/data/classify.mjs`, add a case to `tests/classify.test.ts`, run `npm run data:build`, then the checks of the [handbook](handbook.md#install-and-run). The script and `public/data/` go into one commit, as above. The test `tests/data.test.ts` fails when they disagree.

## The fit of Z-Anatomy

Z-Anatomy was made from BodyParts3D, but its body was straightened and made symmetric, so the same bone lies 5 to 40 mm away in the two models, and nerves taken over unchanged would miss this model's bones. `fit.mjs` repairs that:

1. Anchors. Structures that both models have: the bones, matched by name (`modelNamesOf`), and a few organs around the lungs (`ORGAN_ANCHORS`). `export.py` writes Z-Anatomy's meshes of them; the build reads this model's.
2. Landmarks. Each anchor is cut into a 3 x 3 x 3 grid of its own box, in both models. The middle of the points in a cell is a landmark with a shift: from where Z-Anatomy has it to where this model has it. Landmarks so lie on the bones and follow their curves.
3. The shift at any point is the average shift of its twelve nearest landmarks, weighted by closeness. The weights fade to nothing at the edge of that neighbourhood, so the shift never jumps.
4. Safeguards. A pair whose boxes differ much in size is two different things under one name and is left out, as is an anchor that the others contradict by more than 3 cm. The build prints what it left out.

A part is simplified in its own shape first and moved afterwards.

The build measures the result and writes it into `index.json` under `reports.zAnatomyFit`: how far apart the anchors were and are, and what share of the nerve and lung points lies inside a bone or the heart's wall of this model. The same share is measured inside Z-Anatomy itself, because some of its nerves lie in its bones already. `tests/data.test.ts` fails when these figures get worse. If a new release of Z-Anatomy renames bones, extend `modelNamesOf`.

## The audit decides what is taken

`tools/audit/audit.mjs` goes through every object of Z-Anatomy that has a shape of its own and decides, in this order: is it a structure at all; has a person said what it is in the model (`same-as.json`); does the model have it under the same name once both names are brought to one form (`names.mjs`); does it lie on a part of the same kind (the boxes of the fitted object and the part overlap); is it the same thing cut into other pieces; is it a stretch of another part (`tools/data/other-names.json`); is it excluded (the atlas's collections of the ear and the names of the kidney, which Z-Anatomy adapted from models that allow no commercial use; the inside of the brain; nails and eyelashes). What is left is taken. A match by shape needs names that agree in type, in every word of place and kind and in the words for the structure itself; anything looser belongs in `same-as.json`. `npm run data:plan` writes that list, with the name, id, layer and group of each part, to `take.json`; the export and the build carry it out and name nothing anew. It also writes `names.json`: the atlas's name of every structure that the model has under another name, and the members of each collection of the atlas. The build turns the first into other names for the search (`aliases` in the index) and the second into sets.

To ask why an object was decided as it was: `OHB_WHY="thyroid|pleura" node tools/audit/audit.mjs --plan`. When the audit is wrong about a pair, add the pair to `same-as.json` rather than a special case to the code.

The audit also reads Terminologia Anatomica (`TA2.csv`) and says for each term whether it names a structure a model shows as a part, and whether the model has it. The rules for that (`FEATURE`, `STRUCTURE`, `GENERAL` in `audit.mjs`) are rough; the document says so.

A group that covers what lies under it (fasciae, the dura, the pleura) has `hiddenAtFirst` in `classify.mjs`: the app shows it only when the user switches it on or selects one of its parts.

`tools/data/other-names.json` is written by hand: structures drawn inside another part, other names, wholes that the model has as parts, and the reasons for what was considered for drawing by hand and not drawn. The build fails when a name in it finds no part.

The audit writes `docs/audit/same-place.md`: every taken part that lies on a part the model had. Read it after a change of the rules; a pair that is one structure belongs in `same-as.json`.

The build lists under `reports.takenTwice` the parts from Z-Anatomy that lie mostly inside one BodyParts3D part of the same kind: candidates for a pair the audit missed. The kidney is not used as an anchor for the fit.

## Hand-made parts

A part that no open data has is drawn by a script and marked `schematic` in the index; the app shows that mark wherever it shows the part. Two models to follow. `tools/data/schematic/body.mjs` draws a part around parts of this body, which the build hands to it as clouds of points: rings around the model's trachea, a duct along its vertebrae. Prefer this way: the part then follows the body. `tools/data/schematic/ear.mjs` works from one measured point: it states the anatomy it draws at the top, lays the shapes out in millimetres in a local frame (towards the middle of the head, up, towards the front) from one anchor point measured in the real model, builds the left side and mirrors it. Measure the anchor; do not guess it: the ear's first anchor put the eardrum inside the bone. To add such a part: write a function that returns a mesh from the generators, add it to the list of parts with a name, layer, group and kind, rebuild, and add a test in `tests/data.test.ts` for its place and size. Ids of hand-made parts start with `OHB-`; do not guess ids of the Foundational Model of Anatomy.

## Adding a source

Add its description to `SOURCES` in `build.mjs`, give its parts that source id, and the build writes them to their own directory. Record the download in [data sources](../data-sources.md) and the licence in `DATA-LICENSE.md`.

## Known gaps of the source

BodyParts3D 4.0 has no nerves outside the head, no spinal cord, no lung tissue, no muscles of the face, few ligaments, no lymph nodes and no middle or inner ear. The model is of one adult male. What Z-Anatomy has of these is taken from it; a few parts are hand-made; what is still missing is listed in [the audit](../audit/README.md).

Two files of BodyParts3D lie in each other's place: the mesh that its lists call the left flexor pollicis brevis is in the right hand, and the right one in the left. The build reads each from the other's file (`EXCHANGED_FILES` in `tools/data/build.mjs`), so that id, name, sets and place agree; `tests/movement.test.ts` asks of every part that a table of movements names that it lies in the half of the body its name says. Found by a review on 2026-12-03.

One file of BodyParts3D is listed in a part it is not part of: the right fibular vein has three files, two in the right calf and foot, the mirrors of the left fibular vein's two, and a third, FJ2190, high in the left thigh, where no fibular vein runs. The build leaves that file out (`DROPPED_FILES` in `tools/data/build.mjs`), of the part and of every set. Found by goal 14's review on 2026-12-18.

`tests/sides.test.ts` measures every part with a side on the shipped meshes: no point may lie more than 20 mm across the middle line. It lets pass the parts of the heart and the liver, organs that lie across the line, which it measures as such, and it names the 13 other parts it found on 2026-12-19; a part that newly reaches across fails it.

Not corrected, and not judged: of the 2,609 parts with a side, 39 have the middle of their box in the other half, all within 5 cm of the middle line. Most are parts of the liver, the heart and the stomach, which lie across it. Three pairs look exchanged by one to two centimetres, each at the same distance on either side: the middle pharyngeal constrictor, the ascending lumbar vein and the brachium of the superior colliculus. Nobody trained has looked at them.
