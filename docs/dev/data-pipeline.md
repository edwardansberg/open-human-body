# Data Pipeline

How `public/data/` is made from BodyParts3D. You need this only to change the model: other colours or layers, another level of detail, or a new release of the source. Running the app does not need it.

Source, licence and exact files: [data sources](../data-sources.md). Another source of data is a new download and needs the owner's word first ([context](../context.md#standing-working-agreement)).

## Commands

```
npm run data:fetch     # downloads about 145 MB into .cache/bodyparts3d/ and checks each file
npm run data:build     # writes public/data/ (about 15 seconds)
npm test               # checks the result against its index
```

`node tools/data/build.mjs --stats` prints the counts without writing anything.

The build is repeatable: the same input and the same package versions give byte-identical files. The model's `revision` in `index.json` is a hash of its content; the app adds it to the layer file addresses, so browsers fetch a changed model.

## Files

- `tools/data/source.mjs`: the source's address, licence, credit line, file names, sizes and checksums. The fetch refuses a file that does not match.
- `tools/data/fetch.mjs`: the download.
- `tools/data/tables.mjs`: reads the source's tables and derives the parts.
- `tools/data/classify.mjs`: layers, groups, colours and the rules that sort a part into a group.
- `tools/data/obj.mjs`: reads the source's mesh files.
- `tools/data/build.mjs`: converts the meshes and writes the output.

## What the build does

1. Parts. The source has 2,234 mesh files ("elements") and, for each anatomical concept, the list of files that make it up. A part of this app is the smallest concept that contains a file; files that share it are merged. That gives 1,658 named parts.
2. Classification. Each part gets a group and a layer from its name and the names of its ancestors in the is-a tree: first by exact class names (`CLASS_RULES`), then by name patterns (`NAME_RULES`).
3. Geometry. For each part: merge its files; convert millimetres (x left, y back, z up) to metres (x left, y up, z front) with the floor at y = 0; weld equal positions; thin out dense meshes; compute smooth normals.
4. Output. One `.glb` per layer with 14-bit positions and meshopt compression, and `index.json` with layers, groups, parts (id, name, layer, group, side, kind, bounding box, triangle count) and sets.
5. Sets. Every concept that is made of 2 to 800 parts becomes a set, from both the is-a tree ("femur", "muscle of forearm") and the part-of tree ("heart", "right hand").

## Level of detail

The source meshes differ a lot in density: a femur has 3,200 triangles, the sclera of an eye 39,000. The build thins a mesh only down to a common density per layer (`AREA_PER_TRIANGLE_MM2`), never moves the surface by more than 0.3 mm (`MAX_ERROR_M`) and never goes below 600 triangles (`MIN_TRIANGLES`). Bones keep all their triangles in practice. The result is 2.3 million triangles and 14 MB, from 6.7 million in the source.

To change it, edit the constants at the top of `build.mjs`, rebuild, look at the result in the app from close up, and commit `public/data/` together with the script.

## Changing a colour, a group or a layer

Edit `GROUPS` or the rules in `tools/data/classify.mjs`, add a case to `tests/classify.test.ts`, run `npm run data:build` and `npm test`, and commit the script and `public/data/` together. The test `tests/data.test.ts` fails when they disagree.

## Known gaps of the source

BodyParts3D 4.0 has no nerves outside the head, no spinal cord, no lung tissue, and no middle or inner ear. The model is of one adult male. The build does not invent geometry.
