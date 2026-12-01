# Data Pipeline

How `public/data/` is made: from BodyParts3D, from Z-Anatomy for what BodyParts3D lacks and, where no open data exists, from shapes drawn by hand. You need this only to change the model: other colours or layers, another level of detail, or a new release of the source. Running the app does not need it.

Source, licence and exact files: [data sources](../data-sources.md). Another source of data is a new download and needs the owner's word first ([context](../context.md#standing-working-agreement)).

## Commands

```
npm run data:fetch     # downloads about 230 MB into .cache/ and checks each file
npm run data:export    # lets Blender export the Z-Anatomy parts (about a minute)
npm run data:build     # writes public/data/ (about 30 seconds)
npm test               # checks the result against its index
```

`data:export` needs Blender from https://www.blender.org/download/ (checked with 4.5 LTS). Set the environment variable `BLENDER` to its program file, or have `blender` on the PATH. Blender runs without a window and with the scripts inside the Z-Anatomy file disabled.

`node tools/data/build.mjs --stats` prints the counts without writing anything.

The build is repeatable: the same input and the same package versions give byte-identical files. The model's `revision` in `index.json` is a hash of its content; the app adds it to the layer file addresses, so browsers fetch a changed model.

## Files

- `tools/data/source.mjs`: the source's address, licence, credit line, file names, sizes and checksums. The fetch refuses a file that does not match.
- `tools/data/fetch.mjs`: the download.
- `tools/data/tables.mjs`: reads the source's tables and derives the parts.
- `tools/data/classify.mjs`: layers, groups, colours and the rules that sort a part into a group.
- `tools/data/obj.mjs`: reads the source's mesh files.
- `tools/data/zanatomy/`: the Z-Anatomy import. `export.mjs` unpacks the download and starts Blender with `export.py`, which says what is taken and writes one OBJ file per part plus the anchors for the fit; `parts.mjs` turns that into parts and sets of this model; `fit.mjs` moves the parts onto this model's body; `inspect.py` lists what a Z-Anatomy file contains.
- `tools/data/schematic/`: the hand-made parts. `shapes.mjs` has the generators (tube along a path, ellipsoid, cone, arc); `ear.mjs` lays out the middle and inner ear.
- `tools/data/build.mjs`: converts the meshes and writes the output.

## What the build does

1. Parts. The source has 2,234 mesh files ("elements") and, for each anatomical concept, the list of files that make it up. A part of this app is the smallest concept that contains a file; files that share it are merged. That gives 1,658 named parts.
2. Classification. Each part gets a group and a layer from its name and the names of its ancestors in the is-a tree: first by exact class names (`CLASS_RULES`), then by name patterns (`NAME_RULES`).
3. Geometry. For each part: merge its files; convert millimetres (x left, y back, z up) to metres (x left, y up, z front) with the floor at y = 0; weld equal positions; thin out dense meshes; compute smooth normals.
4. Output. For each source, one `.glb` per layer in a directory of its own, `public/data/<source>/<layer>.glb`, with 14-bit positions and meshopt compression. Sources never share a file, so each directory has one licence. `index.json` (format 2) lists the sources with licence and credit, the layers with their files, the groups, the parts (id, name, layer, group, source, schematic or not, side, kind, bounding box, triangle count) and the sets.
5. Sets. Every concept that is made of 2 to 800 parts becomes a set, from both the is-a tree ("femur", "muscle of forearm") and the part-of tree ("heart", "right hand").

## Level of detail

The source meshes differ a lot in density: a femur has 3,200 triangles, the sclera of an eye 39,000. The build thins a mesh only down to a common density per layer (`AREA_PER_TRIANGLE_MM2`), never moves the surface by more than 0.3 mm (`MAX_ERROR_M`) and never goes below 600 triangles (`MIN_TRIANGLES`). Bones keep all their triangles in practice. The result is 2.6 million triangles and 16 MB, from 6.7 million in BodyParts3D and 1 million in the Z-Anatomy export. Hand-made parts are not thinned.

To change it, edit the constants at the top of `build.mjs`, rebuild, look at the result in the app from close up, and commit `public/data/` together with the script.

## Changing a colour, a group or a layer

Edit `GROUPS` or the rules in `tools/data/classify.mjs`, add a case to `tests/classify.test.ts`, run `npm run data:build` and `npm test`, and commit the script and `public/data/` together. The test `tests/data.test.ts` fails when they disagree.

## The fit of Z-Anatomy

Z-Anatomy was made from BodyParts3D, but its body was straightened and made symmetric, so the same bone lies 5 to 40 mm away in the two models, and nerves taken over unchanged would miss this model's bones. `fit.mjs` repairs that:

1. Anchors. Structures that both models have: the bones, matched by name (`modelNamesOf`), and a few organs around the lungs (`ORGAN_ANCHORS`). `export.py` writes Z-Anatomy's meshes of them; the build reads this model's.
2. Landmarks. Each anchor is cut into a 3 x 3 x 3 grid of its own box, in both models. The middle of the points in a cell is a landmark with a shift: from where Z-Anatomy has it to where this model has it. Landmarks so lie on the bones and follow their curves.
3. The shift at any point is the average shift of its twelve nearest landmarks, weighted by closeness. The weights fade to nothing at the edge of that neighbourhood, so the shift never jumps.
4. Safeguards. A pair whose boxes differ much in size is two different things under one name and is left out, as is an anchor that the others contradict by more than 3 cm. The build prints what it left out.

A part is simplified in its own shape first and moved afterwards.

The build measures the result and writes it into `index.json` under `reports.zAnatomyFit`: how far apart the anchors were and are, and what share of the nerve and lung points lies inside a bone or the heart's wall of this model. The same share is measured inside Z-Anatomy itself, because some of its nerves lie in its bones already. `tests/data.test.ts` fails when these figures get worse. If a new release of Z-Anatomy renames bones, extend `modelNamesOf`.

What is taken is decided in `export.py` by Z-Anatomy's own collections: nerves that are not only in the head, the lobes in "Lungs", and the listed parts of the spinal cord. Parts of the models that Z-Anatomy lists under non-commercial licences are excluded by name there; a test reads the names again, which is not proof of origin. The kidney is not used as an anchor either.

## Hand-made parts

A part that no open data has is drawn by a script and marked `schematic` in the index; the app shows that mark wherever it shows the part. `tools/data/schematic/ear.mjs` is the model to follow: it states the anatomy it draws at the top, lays the shapes out in millimetres in a local frame (towards the middle of the head, up, towards the front) from one anchor point measured in the real model, builds the left side and mirrors it. Measure the anchor; do not guess it: the ear's first anchor put the eardrum inside the bone. To add such a part: write a function that returns a mesh from the generators, add it to the list of parts with a name, layer, group and kind, rebuild, and add a test in `tests/data.test.ts` for its place and size. Ids of hand-made parts start with `OHB-`; do not guess ids of the Foundational Model of Anatomy.

## Adding a source

Add its description to `SOURCES` in `build.mjs`, give its parts that source id, and the build writes them to their own directory. Record the download in [data sources](../data-sources.md) and the licence in `DATA-LICENSE.md`.

## Known gaps of the source

BodyParts3D 4.0 has no nerves outside the head, no spinal cord, no lung tissue, and no middle or inner ear. The model is of one adult male. The middle and inner ear are hand-made; the others come from Z-Anatomy.
