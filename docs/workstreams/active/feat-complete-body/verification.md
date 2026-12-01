# Verification: feat-complete-body

Results for the complete body, each as Check, Basis, Scope, Result and Limitations. The [work record](/docs/progress-agent.md) carries the summary. Environment "agent browser": as in goal 1, the browser pane of the agent's tool on the development machine (Windows 11, Chromium, a strong graphics card), app served by `npm run dev`.

## Packages 1 and 2: several sources, hand-made ear

Check: type check, 70 tests, production build, serving check.
Basis: `npm run check`, `npm run smoke`. New tests: every part names a known source; hand-made parts, and only those, are schematic; each file holds exactly the parts of one layer and one source; the ear has ten parts a side, as mirror images, inside the temporal bone of its side (2 mm tolerance, the auditory tube apart), with a cochlea of 6 to 12 mm and a stapes of 2 to 5 mm; search finds "eardrum", "cochlea", "inner ear".
Scope: `2a5c76f`, development machine. GitHub-hosted runners `ubuntu-latest`, `windows-latest`, `macos-latest`, run 46542216132.
Result: Passed on all four.
Limitations: no browser in these checks.

Check: the credit-only data keeps its content.
Basis: the SHA-256 of each BodyParts3D layer file equals the one in the released index (`live-2026-12-01`): skeleton `18dd81aac38d`, muscles `01eacf9b94d8`, nervous `1990dc502098`, vessels `6dae25281b17`, organs `8a36c33cb504`, skin `386ae0492492` (first twelve characters). The files only moved to `public/data/bodyparts3d/`.
Scope: `2a5c76f`.
Result: Passed.

Check: the data build is repeatable.
Basis: two runs give an identical `index.json`, which holds every file's checksum.
Scope: `2a5c76f`, development machine.
Result: Passed.

Check: the ear in the app.
Basis: the place "Inside the ear" selects the set "Left middle and inner ear" (10 parts) and shows it through the see-through skull: eardrum, three ossicles, vestibule, cochlea with its turns, three canals, auditory tube. The panel shows "Source: Open Human Body, hand-made parts (MIT)", the id and a marked note "Schematic. Drawn by hand ...". A click in the middle of the view picks "left stapes". The search for "eardrum" lists both eardrums with "Organs, schematic".
Scope: working tree that became `2a5c76f`, agent browser, 2026-12-01.
Result: Passed.
Limitations: the picture in the agent's tool is about 570 pixels wide, too small to judge fine shape; nobody with anatomical training has looked. Sizes and places are typical textbook values.

Check: every source is named.
Basis: the status line reads "Model data: BodyParts3D (CC BY 4.0); Open Human Body (MIT)" with links; the About dialog lists both sources with credit line, licence link and what was done to the data.
Scope: as above.
Result: Passed.

## Package 3: lungs, nerves and spinal cord from Z-Anatomy

Results for the candidate `80234f3` unless a line says otherwise. An earlier state, `8f02e78`, was reviewed and corrected; its figures are not repeated here.

Check: what Z-Anatomy contains.
Basis: Blender 4.5.17, without a window, with factory settings and the file's scripts disabled, listed all 7,184 objects of `Startup.blend` with type, collections and bounding box (`tools/data/zanatomy/inspect.py`).
Scope: `Z-Anatomy.zip` at commit `42cdefa`, SHA-256 `e0296885...`, 2026-12-01.
Result: it has five lobes of the lungs as meshes, 253 nerve objects (54 of them only in the head), and the spinal cord as white matter, roots, ganglia and cauda equina. It also has a cochlea and a cochlear nerve, which belong to the inner ear model under a non-commercial licence.

Check: what was taken.
Basis: `export.py` takes by Z-Anatomy's collections and excludes by name everything of the inner ear and the kidney. The export has 213 objects: 200 nerves and ganglia, 8 parts of the spinal cord, 5 lobes; a test asserts these counts in the built model, so nothing is lost on the way. The reviewer re-ran the selection over the full object list and got the same 213; none is in an ear or kidney collection.
Scope: `80234f3`.
Result: Passed.
Limitations: the exclusion is by name and collection. Z-Anatomy does not say per object which third-party model it came from. Six taken nerves are cranial nerves (IX, X, XI, both sides), so the credit names the "Cranial Nerves and Foramina" model, CC BY 4.0.

Check: the fit onto this model's body.
Basis: the build's own report, `reports.zAnatomyFit` in `index.json`. 218 structures that both models have are used as anchors, 2,954 landmarks. With the two bodies laid over each other they were 15 mm apart at the median and up to 44 mm. Predicting each anchor from the others, the fit is within 3.1 mm at the median and 18 mm at worst. Six pairs were left out because their sizes differ: the right seventh costal cartilage, four metatarsals and the vomer.
Scope: `80234f3`, development machine.
Result: Passed for the purpose: nerves and lungs follow the body.
Limitations: the prediction test is about anchors, not about the nerves themselves.

Check: do the fitted parts run through solid things?
Basis: the build tests every fourth point of the taken parts against the closed meshes of this model's bones and of the heart's walls. 7.0 % of the nerve points lie inside a bone. The same test inside Z-Anatomy, before any fit, gives 5.1 %: its sacrum is solid around the cauda equina, and its intercostal nerves hug the ribs. 0.7 % of the lung points lie inside a bone and 3.0 % inside the heart's wall.
Scope: `80234f3`.
Result: Passed against the limits set in the tests (the fit may add at most 3 points to Z-Anatomy's own share; lungs under 2 % in bone and 5 % in the heart's wall).
Limitations: these limits are the agent's, set after seeing the figures. A point inside a bone is a visible flaw from close up. Nobody with anatomical training has looked.

Check: the parts in the app.
Basis: with skeleton, nervous system and organs shown, the lobes lie inside the rib cage on both sides, the brachial plexus and intercostal nerves follow arms and ribs, the digital nerves run along the fingers of the right hand, and the spinal cord lies in the canal of the vertebrae with its roots and the cauda equina. The places "Lungs" and "Spinal cord" open and select their sets. Search: "sciatic" lists the set and both nerves; "lung" lists "lungs", "left lung", "right lung". The panel of the lungs shows the source with "CC BY-SA 4.0"; the About dialog shows version 0.2.0 and three sources.
Scope: working tree that became `80234f3`, agent browser, 2026-12-01; the hand and spinal cord views at `8f02e78`.
Result: Passed.
Limitations: a small picture, about 800 pixels wide at best.

Check: the hand-made ear after the corrections.
Basis: eleven parts a side. Seen alone: eardrum, malleus, incus and stapes in a chain, vestibule, cochlea in front, three canals behind and above with a common crus, auditory tube forwards and down. Seen from inside the bony canal with solid bone: the eardrum closes the canal. The build's report says 53 % of the eardrum's points lie in bone: its rim, because the model's canal (7 by 4 mm, measured) is narrower than a real eardrum.
Scope: `80234f3`, agent browser and build report.
Result: Passed.
Limitations: the reviewer, not an anatomist either, named the errors that were corrected. Coil direction of the cochlea and exact angles were not checked against a source.

Check: criterion 4, share-alike data apart, credit-only data unchanged.
Basis: Z-Anatomy parts are only in `public/data/z-anatomy/nervous.glb` and `organs.glb`; tests assert one source per file, a `LICENSE.md` with licence and credit in every source directory, and Z-Anatomy's own licence text by checksum; the serving check fetches the licence files. The six BodyParts3D files have the released checksums (listed above). `index.json` describes the parts of all sources in one file and says so in its `licenceNote`.
Scope: `80234f3`.
Result: Passed.
Limitations: whether one index for sources under different licences is what the owner wants is a judgment, not a check; the alternative is one index per source.

Check: the whole data pipeline from the downloads.
Basis: `npm run data:fetch` (checksums), `npm run data:export` (Blender), `npm run data:build`, in this order; a second build gives the same `index.json`.
Scope: `80234f3`, development machine, Windows.
Result: Passed.
Limitations: the export was run with Blender 4.5.17 on Windows only.

Check: automatic checks on the result.
Basis: `npm run check` (85 tests) and `npm run smoke`.
Scope: `80234f3`; development machine; GitHub-hosted runners `ubuntu-latest`, `windows-latest`, `macos-latest`, run 46548469893.
Result: Passed on all four.

## Independent review

Check: review by a sub-agent that built none of it.
Basis: read-only reading of the changes since the release, the export manifest and the object list of Z-Anatomy; it ran `npm run check` and `npm run smoke` and its own measurements (points inside meshes, flipped triangles).
Scope: `8f02e78`, 2026-12-01. Reported evidence.
Result: all five criteria met by reading; no part from the non-commercial models; the BodyParts3D files are pure renames. 11 defects.
Limitations: no browser, no Blender run, Windows only.

The defects and what happened to each in the candidate `80234f3`:

1. One wrongly paired bone distorted the right chest by up to 19 mm. Fixed: pairs whose sizes differ are left out and listed.
2. Landmarks were box middles, not bone shapes; 9.7 % of nerve points lay inside bones. Improved: landmarks on the bones, organ anchors, and a measurement in the build: 7.0 %, against 5.1 % in the source itself.
3. The shift jumped between neighbouring points and flipped 5,144 triangles. Fixed by weights that fade out. Not re-measured: flipped triangles.
4. The source's licence text was not kept. Fixed: stored word for word with a checksum; the credit quotes it literally; the release label says what it is.
5. The ear: eardrum tilted the wrong way and inside the bone, posterior canal not reaching the vestibule, no common crus, lateral canal tilted wrongly. Fixed, the eardrum's place by measurement.
6. `index.json` mixes sources without saying so on the site. Fixed by a note in the index and a licence file beside it; not split.
7. A nerve without its side; two misleading sets. Fixed.
8. Parts could be dropped silently. Fixed: logged, and counted by a test.
9. Tests whose names promised more than they checked. Fixed or renamed; the measurements of the build are now tested.
10. A failed download could be overwritten by late progress. Fixed. A layer still shows nothing when one of its files fails; that is kept on purpose, with the retry.
11. Documents against code. Fixed.

## Not checked

- Firefox, Safari, a weak laptop, a phone with touch, a screen reader: as in goal 1.
- The live site: belongs to the release plan.
