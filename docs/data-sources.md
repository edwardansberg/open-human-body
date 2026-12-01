# Data Sources and Tools

Everything this project downloaded or installed, with its source, size and licence. The owner's agreement asks for this list ([context](context.md#standing-working-agreement)). Add a line when something new comes in; another data download needs the owner's word first.

## Body data

### BodyParts3D 4.0

Publisher: Database Center for Life Science (DBCLS), Research Organization of Information and Systems, Japan.
Source: Life Science Database Archive, https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html
Licence: Creative Commons Attribution 4.0 International (credit only, no share-alike). Licence page, last updated 2025-02-27: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html
Required credit: "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International".
Downloaded: 2026-11-30, from `https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/`.

Files used by the build; sizes in bytes; checksums in [`tools/data/source.mjs`](../tools/data/source.mjs):

- `isa_BP3D_4.0_obj_99.zip`: 142,717,267. The meshes: 2,234 OBJ files, 479 MB unpacked.
- `isa_parts_list_e.txt`: 128,086. Concept ids and names, is-a tree.
- `isa_element_parts.txt`: 1,142,159. Which mesh files make up each concept, is-a tree.
- `isa_inclusion_relation_list.txt`: 207,664. The is-a tree.
- `partof_parts_list_e.txt`: 59,351. Concept ids and names, part-of tree.
- `partof_element_parts.txt`: 651,179. Mesh files of each concept, part-of tree.
- `partof_inclusion_relation_list.txt`: 91,241. The part-of tree.

Also downloaded on 2026-11-30 and not used: `partof_BP3D_4.0_obj_99.zip`, 64,785,437 bytes (its 1,258 mesh files are all contained in the is-a archive), and `README_e.html`, 19,263 bytes.

Where it lives: the download stays in `.cache/bodyparts3d/`, which Git ignores. The repository holds the derived web model in `public/data/bodyparts3d/` (about 14 MB), under the same licence; see [DATA-LICENSE.md](../DATA-LICENSE.md).

What the build changes: files that belong to one named part are merged; coordinates are converted from millimetres to metres with the y axis up; equal vertices are welded; dense meshes are thinned to a common density per layer, staying within 0.3 mm of the source surface; normals are recomputed; positions are stored with 14 bits per axis.

Known gaps of the source, verified in the name tables on 2026-11-30: no peripheral nerves, no spinal cord, no lung tissue, no middle or inner ear. One adult male body.

### Hand-made parts

Not a download. The middle and inner ear are drawn by the scripts in `tools/data/schematic/` from textbook anatomy, because no open data with a usable licence has them (Z-Anatomy's inner ear allows no commercial use). Output: `public/data/schematic/`, about 90 KB, MIT like the code. The app marks these parts as schematic.

### Z-Anatomy (not downloaded)

Planned for lungs, nerves outside the head and the spinal cord. Source: https://github.com/Z-Anatomy/Models-of-human-anatomy, file `Z-Anatomy.zip`, 86,734,957 bytes. Licence: CC BY-SA 4.0, share-alike; its licence file, read on 2026-12-01, asks for credit to Z-Anatomy and to BodyParts3D and lists third-party models, of which the inner ear (CC BY-NC-SA 4.0) and the kidney (CC BY-NC 4.0) will not be used. Share-alike data and this download wait for the human's own word.

## Software

Installed with `npm install` from the npm registry, https://registry.npmjs.org; `node_modules/` is about 140 MB and is not committed. Exact versions: `package-lock.json`.

- `three`: MIT. The 3D engine; the only package that ships in the app.
- `vite`: MIT. Development server and build.
- `typescript`: Apache-2.0. Type check.
- `vitest`: MIT. Tests.
- `@types/three`, `@types/node`: MIT. Type declarations.
- `@gltf-transform/core`, `@gltf-transform/extensions`, `@gltf-transform/functions`: MIT. Writing glTF files in the data build.
- `meshoptimizer`: MIT. Mesh simplification and compression in the data build; its decoder ships inside `three`.
- `fflate`: MIT. Reading the source archive in the data build.

Already on the development machine, not installed by the project: Node.js 24, Git, GitHub CLI, Python 3 (used only for one-off inspection of the download, not by the project).

Blender: not installed; not needed so far.
