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

## Not checked

- Firefox, Safari, a weak laptop, a phone with touch, a screen reader: as in goal 1.
- The live site: belongs to the release plan.
