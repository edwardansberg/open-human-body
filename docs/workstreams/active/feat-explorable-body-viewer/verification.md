# Verification: feat-explorable-body-viewer

Results for the explorable body, each as Check, Basis, Scope, Result and Limitations. The [work record](/docs/progress-agent.md) carries the summary; this file carries the detail. Results are tied to the commit and environment in Scope and are not extended to later commits unless a line says so.

Environment "agent browser": the browser pane of the agent's tool on the development machine, Windows 11, Chromium, NVIDIA GeForce RTX 5080 Laptop GPU, app served by `npm run dev`. The agent drove it with real pointer and key events and with the scripting API.

## Automatic checks

Check: type check, 61 unit and data tests, production build (`npm run check`).
Basis: `tests/`; the data tests open every committed layer file and compare it with the index.
Scope: `a682908`; GitHub-hosted runners `ubuntu-latest`, `windows-latest`, `macos-latest`, Node.js 22, from a fresh checkout with `npm ci`; run 46492735139. Also `79ae338`, run 46492421414.
Result: Passed on all three.
Limitations: installs with `npm ci`, not `npm install`; does not start the development server; draws nothing.

Check: the built site is served complete (`npm run smoke`).
Basis: page, script, style, model index and all six layer files answer with the right size.
Scope: `4243f11`; the same three GitHub-hosted runners; run 46493516337, which also repeated `npm run check`.
Result: Passed on all three.
Limitations: no browser.

Check: the documented install path from a fresh clone.
Basis: `git clone` of the branch into an empty folder, `npm install`, then the development server; the page, `src/main.ts`, the model index and a layer file answer.
Scope: `4243f11`, development machine (Windows 11, Node.js 24), 2026-11-30.
Result: Passed.
Limitations: one operating system; the answers were fetched with a command-line client, not drawn in a browser.

Check: the data build is repeatable.
Basis: two runs of `npm run data:build` give an identical `index.json`, which contains the checksum of each layer file.
Scope: working tree at `79ae338`, development machine.
Result: Passed.
Limitations: one machine, one set of package versions.

## Checks in the agent browser

Scope for all: working tree at or after `a682908`, 2026-11-30, agent browser.

Check: criterion 2, layers switch.
Basis: all five default layers reach status `ready`; 1,652 parts visible. Clicking the "Muscles" checkbox leaves 1,248 visible and the picture shows skeleton, organs and vessels. Switching "Veins" off inside "Vessels" leaves 1,435. The see-through slider sets the layer's opacity and the address bar records it.
Result: Passed.

Check: criterion 3, search and selection.
Basis: typing "heart" lists "Heart, 40 parts" first; Enter selects it, the panel shows its parts and the rest of the body turns see-through. A mouse click in the middle of the view selects "Linea alba". `partAt` at the head returns "left nasal bone".
Result: Passed.

Check: criterion 4, the camera goes anywhere.
Basis: the place "Inside the nose" puts the camera in the right nasal passage, a corridor about 11 mm wide and 10 cm long found by ray probing, and the picture shows the passage ahead. The place "Inside the ear" shows the left bony ear canal, a channel about 15 mm deep. Dragging turns, the wheel moves through surfaces, the near limit of the picture is 0.5 mm.
Result: Passed, with a limit.
Limitations: the source has no eardrum, middle ear or inner ear and no soft tissue of the nose, so "inside the ear" is a bony pit.

Check: keyboard.
Basis: with the view focused, a real F key press switches to fly mode and back and R resets the view. Holding W (a synthetic key event) for 1.5 s moves the camera 0.61 m forward; the left arrow turns the view; the camera stops when the key is released. "/" focuses the search field.
Result: Passed.
Limitations: the held keys were synthetic events, because the test tool cannot hold a key.

Check: criterion 5, source and licence are named.
Basis: the status line shows "Model data: BodyParts3D, © DBCLS, CC BY 4.0" with a link; the About dialog shows the full credit line and the licence link; `DATA-LICENSE.md` and the README carry it.
Result: Passed.

Check: recovery from a failed download.
Basis: with the request for `skin.glb` made to fail, the layer shows "did not load, Try again" and the status line explains; after the fault is removed, "Try again" loads the layer.
Result: Passed.

Check: narrow screen, 375 × 812.
Basis: the panels become a drawer under the top bar; the whole body and the head are framed to the window.
Result: Passed.
Limitations: emulated size, mouse events; no real phone, no touch gestures.

Check: drawing speed.
Basis: 30 forced frames with all six layers: 1,658 draw calls, 2.3 million triangles, median 3.9 ms.
Result: Passed on this machine.
Limitations: a strong graphics card. An ordinary or old laptop and a phone are Pending.

## Independent review

Check: review of the code against the criteria by a sub-agent that built none of it.
Basis: read-only reading of the whole app, the data build, the tests, the documents and the workflows at `a682908`; it also ran `npm run check`.
Scope: `a682908`, 2026-11-30. Reported evidence: the agent did not repeat the reviewer's reading.
Result: criteria 1, 2, 3 and 5 met by reading; criterion 4 "mechanism met, picture cannot be told from reading". No defect in the data build (881 meshes of three layers had the right orientation and matched the index) and no way to inject script through the link or the data. `release.yml` deploys only on a manual start on the main version. 11 defects in the interface and the camera.
Limitations: no browser; winding checked in three of six layer files.

The defects and what happened to each, in the candidate `70d200a`:

1. Wheel and pinch moved at least 4 mm per event, far too fast on a trackpad. Fixed; ten small wheel events now move 13 mm at 0.4 m distance.
2. A searched part stayed invisible after "Hide" or "Show only this". Fixed; checked: after showing only the femurs, selecting the heart shows it.
3. The layer list was rebuilt while layers loaded and could swallow a click. Fixed: the progress text changes in place.
4. See-through mode blocked clicks and was switched off by Esc. Fixed; checked: a click beside the selection selects the see-through part; a mode set by the user stays.
5. A script could hang on a flight in a background tab. Fixed; checked in the agent browser, whose pane was hidden.
6. A reloaded link came up see-through. Fixed: the mode is part of the link.
7. Arrow Up in the search list picked the wrong item. Fixed; checked with real keys.
8. The result list stayed open after Tab. Fixed; checked with real keys and a mouse choice.
9. A pinch jumped after a third finger lifted. Fixed by reading; no touch device.
10. Held shortcut keys repeated; a modifier could leave a key stuck. Fixed by reading for the stuck key; repeat checked by reading.
11. Documents disagreed with the code in six places. Fixed.

Found while re-checking: ray picking used the camera position of the last drawn frame. Fixed.

Check: automatic checks on the candidate.
Basis: `npm run check` (62 tests) and `npm run smoke`.
Scope: `70d200a`; GitHub-hosted runners, run 46494934058; and the development machine.
Result: Passed on `ubuntu-latest`, `windows-latest` and the development machine. `macos-latest`: Skipped; GitHub cancelled the queued job before it started (inspected 2026-12-01; no step ran).

Check: the same automatic checks on the candidate's code, all three systems.
Basis: `0f7088a` is the candidate plus four document files; `git diff 70d200a 0f7088a --stat` lists nothing else.
Scope: `0f7088a`; GitHub-hosted runners `ubuntu-latest`, `windows-latest`, `macos-latest`; run 46496745820.
Result: Passed on all three.
Limitations: as above: no browser, `npm ci` instead of `npm install`.

## Not checked

- Firefox and Safari: Pending.
- Touch gestures on a real device: Pending.
- Screen reader use: Pending. Roles and labels are in place; nobody listened to them.
- Anatomical correctness of names and of the sorting into layers beyond the 27 cases in `tests/classify.test.ts` and a reading of the full list: the names come from the source.
