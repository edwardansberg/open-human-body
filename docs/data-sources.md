# Data Sources and Tools

Everything this project downloaded or installed, with its source, size and licence. The owner's agreement asks for this list ([context](context.md#standing-working-agreement)). Add a line when something new comes in; another data download needs the human's word first, which may reach the builder through the owner session with the human's words quoted.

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

Not a download. Drawn by the scripts in `tools/data/schematic/` from textbook anatomy, because no open data with a usable licence has them: the middle and inner ear and the vestibulocochlear nerve (Z-Anatomy's ear allows no commercial use), the cartilages of the trachea, the pericardium, the thoracic duct with the cisterna chyli, the two phrenic nerves and the two patellar ligaments. These parts take their place from this body's own trachea, heart, vertebrae, veins, muscles and the hand-made ear. Output: `public/data/schematic/`, about 200 KB, MIT like the code. The app marks these parts as schematic.

### Z-Anatomy

Publisher: the Z-Anatomy project (Gauthier Kervyn and others), https://github.com/Z-Anatomy/Models-of-human-anatomy
Licence: Creative Commons Attribution-ShareAlike 4.0 International, share-alike. Allowed for this project by the human on 2026-12-01 ([context](context.md#purpose-and-boundaries)).
Required credit: its licence file, `License.txt` at commit `42cdefa`, 2,754 bytes, is kept word for word as `public/data/z-anatomy/LICENSE-Z-Anatomy.txt`, with its checksum in `tools/data/source.mjs`. It asks for the credits "Z-Anatomy - The libre 3D atlas of anatomy - CC-BY-SA 4.0" and "BodyParts3D - The Database Center for Life Science - CC-BY-SA 2.1 Japan" (BodyParts3D has since changed to CC BY 4.0). It also says: "The following models have been used as reference/included and adapted", among them "Cranial Nerves and Foramina - by University of Dundee, CAHID - CC-BY 4.0", which is credited here because cranial nerves are among the taken parts; and an inner ear (CC BY-NC-SA 4.0) and a kidney (CC BY-NC 4.0), from which nothing was taken.
Downloaded: 2026-12-01, `Z-Anatomy.zip` at commit `42cdefa6acc55e5ca8f47cc46be8ebc30c64f3f6` (the repository's state of 2026-11-29; the files inside the archive are older), 86,734,957 bytes; checksum in [`tools/data/source.mjs`](../tools/data/source.mjs). It unpacks to 294 MB: a Blender file and the template's scripts, which this project does not run.

Taken, about 1,330 objects (the audit's summary has the exact number for each revision of the model): what Z-Anatomy has as an object with a shape of its own and BodyParts3D lacks. The [audit](audit/README.md) decides it object by object and lists each one: joints, ligaments and membranes, muscles, fasciae and bursae (among them the muscles of the face and of chewing), nerves, ganglia and parts of the spinal cord, vessels, lymph nodes, sinuses, organs, glands and coverings. Not taken: what BodyParts3D already has, under whatever name; everything in Z-Anatomy's collections of the ear and everything named for the kidney, because Z-Anatomy adapted those from models that allow no commercial use and does not say which objects come from them; the inside of the brain, which Z-Anatomy built on two models whose licence it does not state; nails and eyelashes, which lie on Z-Anatomy's own skin; and the text labels and helper objects of the atlas.

Where it lives: the download stays in `.cache/z-anatomy/`, which Git ignores. The repository holds the derived parts in `public/data/z-anatomy/` (8.6 MB) with a `LICENSE.md` and the source's licence text, under the same licence.

What the build changes: Z-Anatomy's body is straighter and symmetric, so the same bone lies 15 mm away at the median, and up to 44 mm, once the two bodies are laid over each other. The build moves every point by the shift of the nearest landmarks on 218 structures that both models have: 212 bones and cartilages and 6 organs (heart, diaphragm, trachea, stomach, spleen, bladder). Measured by predicting each of them from the others, the fit is within 3.1 mm at the median and 18 mm at worst. 7.5 % of the nerve points end up inside a bone of this model; in Z-Anatomy itself 8.2 % already are, because its sacrum is solid and its nerves hug the ribs. 3 % of the lung points lie inside the wall of the heart. The build writes these figures into `index.json` and a test watches them.

Also downloaded on 2026-12-01 from the same commit: `TA2.csv`, 1,510,396 bytes, checksum in `tools/data/source.mjs`. It holds the 7,191 terms of Terminologia Anatomica, second edition, with their numbers, as Z-Anatomy ships them. The audit reads it as the standard list of structures and cites terms and numbers in `docs/audit/`. Nothing of it goes into `public/data/`. Terminologia Anatomica is the work of the Federative International Programme for Anatomical Terminology (FIPAT), which publishes it under CC BY-ND 4.0; the audit cites its English terms as Z-Anatomy's file has them, typing errors included, with the running numbers of that file, and names FIPAT and its licence. Open for the owner: whether that use is in order, or whether the audit should cite another list.

### The Open 3D Model (not downloaded)

Also allowed by the human on 2026-12-01, as a second source of share-alike data. Not needed so far: Z-Anatomy had every structure that was wanted.

## Movement data

### The running data set of Fukuchi, Fukuchi and Duarte

Publisher: Reginaldo K. Fukuchi, Claudiane A. Fukuchi and Marcos Duarte; described in "A public dataset of running biomechanics and the effects of running speed on lower extremity kinematics and kinetics", PeerJ 5:e3298, 2017. The paper describes 28 runners; version 5 of the data has 39.
Source: Figshare, version 5, https://doi.org/10.6084/m9.figshare.4543435.v5
Licence: Creative Commons Attribution 4.0 International, https://creativecommons.org/licenses/by/4.0/: credit only, no share-alike. The download of these 40 files, and of nothing else of the data set, is the human's own word of 2026-12-08 ([context](context.md#standing-working-agreement)).
Required credit: the authors, the title, the source, the licence with its address and what was changed. It stands in `src/content/animations/running.json`, in [DATA-LICENSE.md](../DATA-LICENSE.md), in this section and in the app's About dialog, and a test reads these four; `tools/running/measures.json` and the README carry it too.
Downloaded: 2026-12-08, 40 of the 428 files that the data set's page lists, 4,550,973 bytes: the 39 files `RBDSnnnprocessed.txt` and `RBDSinfo.txt`. Names, sizes, checksums and addresses: [`tools/running/files.txt`](../tools/running/files.txt). The page gives the whole data set as 770.58 MB; the rest was not fetched.

Where it lives: the download stays in `.cache/rbds/`, which Git ignores. The repository holds none of its files, only what was worked out from them: the mean curves of 39 runners at 3.5 m/s, their spread, the mean upward force and the leaving of the foot in `tools/running/measures.json`, written by `tools/running/measures.mjs`; and a few counts read by hand from `RBDSinfo.txt`. Until version 0.13.0 the keys of hip, knee and ankle in `src/content/animations/running.json` were written from these means; since then they are one runner's (below), and the file names some of these figures beside his as a comparison.

What the tools change: the mean over the runners and both legs is taken and rounded. Used for comparison since version 0.13.0. Until then the file kept it at 23 or 24 places of the stride, and 7.5 degrees were taken off the hip's angle, a number set by the builder.

Not downloaded: the marker files at 3.5 m/s and the standing trials, 164 MB.

### The running legs, arms, pelvis and trunk of Hamner and Delp

Publisher: Samuel R. Hamner and Scott L. Delp, Stanford University; described in "Muscle contributions to fore-aft and vertical body mass center accelerations over a range of running speeds", Journal of Biomechanics 46(4):780-787, 2013. Ten runners; one file for each.
Source: SimTK, project nmbl_running, https://simtk.org/projects/nmbl_running
Licence: MIT, https://opensource.org/license/mit, Copyright (c) 2013 Stanford University for subject 01. The copyright line and the permission go with every copy or substantial part of the files. The authors ask to cite the paper.
Allowed by: the human's own word of 2026-12-17, for the angles of the arms worked out from the data; the human's "yes, absolutely" of the same day, passed on by the owner session in goal 12, for the runner's trunk and pelvis movement; and the human's "Yes, use his legs" of 2026-12-18, in the owner session, for goal 13.
Required credit: the authors, the title, the source, the licence and what was changed. It stands in `src/content/animations/running.json`, in [DATA-LICENSE.md](../DATA-LICENSE.md), in this section and in the app's About dialog, and a test reads these four; `tools/running/leg-measures.json`, `tools/running/arm-measures.json` and the README carry it too.
Downloaded: 2026-12-17, by the human, for SimTK asks for an account: one file of eleven, `Subject01-latest.zip`, 207,415,296 bytes, SHA-256 `80b5a3468ed218b0d90e9a41dccae7e00b2b45b8fcdd0989497f94ea7dfcdaa0`.

Where it lives: outside the repository. `tools/running/arms.mjs` is given its path, compares the checksum, reads five of its files as plain text in memory and runs nothing of them. The repository holds only what was worked out: the legs' angles, the stride's events and the body's rise by his force in `tools/running/leg-measures.json`, written by `tools/running/legs.mjs`; the arms' angles in `tools/running/arm-measures.json`; and the keys of hip, knee, ankle, shoulder, elbow, forearm and pelvis in `src/content/animations/running.json`, written by `tools/running/keys.mjs`.

What the tools change: the study's angles are turned into this model's by the directions of the bones; the mean over 11 strides of the right arm and 12 of the left, at 3 and 4 metres a second, is taken and rounded; the file keeps it at 21 to 25 places of the stride, and the app draws its own curve between them. The shoulder's furthest back, 45.05 degrees, is held at the model's limit of 45. `tools/running/trunk.mjs` reads the same file the same way for the pelvis and the lumbar joint and for four lines between his markers, standing and running; `tools/running/trunk-measures.json` holds the means over 23 strides, the two halves made alike. Of these the app plays the pelvis's forward tilt, and since version 0.13.0 its drop and turn, and the lumbar joint's three angles, as the trunk against the pelvis. `tools/running/legs.mjs` reads the same file the same way for the hip's three angles, the knee and the ankle of both legs and the force on the plates: the mean over 23 strides of both legs, at each speed and then of the two speeds, both legs as one curve; the stride's time and the foot's leaving, at the first sample with no more than 50 newtons on its plate; and the body's rise and fall by the force. The keys take 7.01 degrees off the hip's bend, his pelvis's lean by the study's angles less the lean that is drawn; the toes, which his model holds still, are bent by the app.

Texts that were read and not kept have no entry here; each movement's file names its texts under `sources`. One of them came as a file: Novacheck's paper on running was fetched to be read on 2026-12-04 and again on 2026-12-10, from a copy that is not the publisher's; its text was extracted with `pdftotext` outside the repository, and the file and the extracts were removed after each reading.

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

Already on the development machine, not installed by the project: Node.js 24, Git, GitHub CLI, Python 3 (used only for one-off inspection of the downloads, not by the project), `pdftotext` (used only to read the one paper named above).

Blender 4.5.17 LTS: downloaded on 2026-12-01 from https://download.blender.org/release/Blender4.5/, `blender-4.5.17-windows-x64.zip`, 398,351,060 bytes, 893 MB unpacked; licence GPL-3.0-or-later. Its SHA-256 equals the one blender.org publishes beside it. It is unpacked in `.cache/blender/`, not installed into the system and not part of the app or the repository; it only reads the Z-Anatomy file during `npm run data:export`.
