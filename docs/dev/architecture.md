# Architecture

How the app is put together, and where to change what. Written for a developer or an AI agent who has only this repository.

## In one paragraph

A static web app. `npm run build` writes plain files to `dist/`; there is no server code, no account and no stored user data. The body model is a set of files in `public/data/`, built by the scripts in `tools/data/` from BodyParts3D, Z-Anatomy and a few hand-made shapes, and committed. In the browser, the app reads the model's index, draws the layers with three.js and offers a panel-based interface in plain HTML.

## Map

```text
index.html               the page: every panel and dialog as static HTML
src/main.ts              entry: starts the app, publishes it as window.ohb
src/app.ts               the App class: all actions and the scripting API
src/url-state.ts         state in the address bar (shareable links)
src/content/places.ts    the list under "Places": data, no logic
src/content/movements.ts, movements/     the Move mode's tables: each joint's movements, ranges and roles
src/content/animations.ts, animations/   the predefined movements: data, no logic
src/content/processes.ts, processes/     the processes of the body: data, no logic
src/model/               the catalog: names, layers, sets, search. No 3D, no DOM
  types.ts               shape of public/data/index.json
  catalog.ts             lookups and bounding boxes
  search.ts              text search and ranking
  stride.ts              a predefined movement: the curve through its keys, the rows at work, the float
  process.ts             a process of the body: the rules of its file, its curves, the rows at work
  changes.ts             what a process moves: shift, turn, follow and shrink, on plain arrays of points
  movement.ts            the Move mode's geometry: how a joint bends the points of its limb
  look.ts                from where a movement is seen ("Show") and which movement a drag makes
src/viewer/              everything three.js
  body-model.ts          loads layer files; visibility, opacity, highlight
  viewer.ts              renderer, lights, frame loop, ray picking
  navigation.ts          camera: orbit, fly, wheel, keys, touch, flights
  mover.ts               applies the Move mode's geometry to the meshes
src/ui/                  the interface: draws state, reports clicks
  ui.ts, dom.ts
  move-panel.ts          the Move mode's panel: sliders, movements, processes, their lists
src/styles.css
public/data/             the built model (generated, committed)
tools/data/              the data build (Node scripts); joints.mjs measures the joints
tools/smoke.mjs          npm run smoke: serves the build and fetches every file
tools/running/           running's means and keys from the data set of measured runners (Node scripts)
tests/                   unit tests and checks of the built model
docs/dev/                these documents; handbook.md is the one to read first
```

## How the pieces talk

`App` owns the state and is the only place where the pieces meet.

- The interface never touches the 3D scene. A click calls one of the actions in `UiActions` (`src/ui/ui.ts`), which `App` implements. After any change, `App` hands the interface a fresh `UiState` snapshot and the interface redraws.
- `BodyModel` owns how parts look. It keeps one shared material per group (bones, arteries, …) with a selected and a hovered variant, so changing a layer's opacity is one material change.
- `Viewer` draws only when something changed (`invalidate()`), so an idle page uses no power.
- `Navigation` moves the camera and asks its host (the app) for the surface under the cursor. It knows nothing about parts or layers.
- `Catalog` knows every part's name and bounding box from the index alone. Search and "go to" therefore work before a layer's geometry has loaded.

## The model data

`public/data/index.json` lists sources, layers, groups, parts and sets. Each source of data has a directory of its own with one `.glb` file per layer, so a layer can consist of several files; a mesh node's name is the part's id. Details and the build: [data-pipeline.md](data-pipeline.md).

- Part: one selectable mesh, for example "left femur". Its id is its id in the Foundational Model of Anatomy, for example `FMA24475`; a part from Z-Anatomy has an id that starts with `ZA-`, a hand-made part one that starts with `OHB-`. Each part names its source, and a hand-made one is marked schematic.
- Source: where data comes from, with its licence and credit, for example BodyParts3D. The app lists all sources in the About dialog and the status line. The data set behind running's angles is no source of the model: it stands in the About dialog under the model's sources, as static text in `index.html`.
- Set: a named collection of parts, for example "femur" (both), "muscle of forearm", "heart".
- Group: a tissue class inside a layer with one colour, for example "Arteries". A group marked `hiddenAtFirst`, such as the fasciae, covers what lies under it: it is drawn only after the user switches it on or selects one of its parts.
- Layer: skeleton, muscles, nervous, vessels, organs, skin. A layer loads all its files the first time it is shown.

Coordinates everywhere: metres; x to the body's left, y up from the floor, z to the front.

## The Move mode

The model has no skeleton: every part is a mesh of its own. The Move mode works from three things.

- `public/data/joints.json`, written by the build (`tools/data/joints.mjs`): each joint's point and axes, measured from the bones; the parts of each limb; the bones as lines and points; the spine's column of pins with the level of every vertebra.
- `src/model/movement.ts`: the geometry, with no drawing in it. A point of a part turns around a joint's axis by the joint's angle times a share that rises from 0 above the joint to 1 below it; a point belongs to the limb of the nearest bone. Each bone has a reach, about the distance to the skin over it; beyond that a bone counts as farther away than it is, so the thin hand that hangs beside the thick thigh does not take the thigh's skin. A muscle that lies partly on the trunk and partly in a limb is the exception at the limb's first joint (`spanOf`, and the `span` of a turn in `bend`): it is drawn as a band between the place where it leaves the trunk and its far end. A point keeps its place along the line between the two ends, and its place beside the line turns by the share of the angle that its place along the line gives. So the end on the trunk stays, the far end goes with the limb, and the stretch is spread over the whole run; `tests/tear.test.ts` measures it on the real meshes. The turns of one joint are made in a fixed order, around the axes as they lie at rest: around the limb's own length first, then sideways, then the rest; so the same slider values always give the same pose. A part that lies in several limbs, like the skin, is bent with the turns of all of them. The arm hangs on two joints nearer the trunk, the collarbone's (`order` -1) and the shoulder blade's (0). Such a joint has `from` and carries whole whatever hangs on it, wherever it lies; its lists `whole` and `partly` say which parts those are, by the bones their points lie nearest to, and each bone of the girdle has a level (`after`) that says from which joint on it counts. A muscle that hangs on such a joint only in part is a band there as well, so one muscle can have a band at three joints; a turn moves the far ends of the bands that are made after it (`carriesEnds`). Around the axes named in `slides` a joint turns its own bone alone and carries what hangs on the bone's far end without turning it (`carried`): the raised collarbone lifts the shoulder blade and the arm and does not tip them over. `src/viewer/mover.ts` holds the angles and writes the bent points into the meshes; `BodyModel.poseBuffers` turns a mesh's stored integers into plain numbers the first time it is bent.
- The spine is the one joint that is many. `joints.json` has a `column`: 25 pins from the joint between the fifth lumbar vertebra and the sacrum up to the joint between the atlas and the skull, 23 of them at the centres of the discs, one in the tooth of the axis and one between the upper facets of the atlas. The joints `trunk` (the lower 17 pins) and `neck` (the upper 8) have `pins` in place of a zone: `first`, and for each axis the `shares` of the angle that each pin takes, which add up to 1. `columnTable` in `src/model/movement.ts` turns the angles into a list of placements, some for every pin, and `alongColumn` places each point by its level, the number of pins under it. A vertebra's level is fixed (`column.levels`), so it stays stiff and stays on its neighbours. Ribs, breastbone, costal cartilages and discs (`column.bends`) and all soft parts take the level of each point from its height, over a short stretch around each pin. What belongs to the head by its nearest bone (the chain `head`) goes with the skull whole, and what hangs on a collarbone goes with the level at which the collarbone meets the breastbone. The column is applied after all turns of the limbs, so a bent arm stays bent on a bent trunk. The mover (`columnNow`, `levelsFor`, `apply`) computes the column anew at every step and leaves out the parts that lie wholly below the lowest pin that turned. `tests/spine.test.ts` holds all this on points, and `tests/tear.test.ts` measures the muscles along the spine on the real meshes.
- Fingers and toes are joints that lead. Every joint of every finger and toe is a pin in the row of joints of its arm or leg, after the wrist or the ankle (`DIGITS` in `tools/data/joints.mjs`): it has `ray`, its finger or toe, and `of`, the joint that leads it. The four joints a person moves, `fingers`, `thumb`, `toes` and `big-toe` on each side, have `leads` and turn nothing themselves: `turnsOf` in the mover gives each led pin the leader's angle times the pin's `gear` for that axis, one factor for each direction (`geared`). So one slider curls a finger at three joints, and the fingers, which stand a little bent in the model, all come straight at the same slider value. A pin turns only what belongs to its finger: among the points that belong to the limb, those whose nearest bone has the pin's `ray`, blended with the neighbouring fingers over the pin's `band` (`ofRay` and `inRay` in the mover, `nearer` in `src/model/movement.ts`); a bone goes whole with its own ray. Pins have no table, no slider and no handle; a grab on a finger goes to the joint that leads it. `tests/digits.test.ts` holds this on the real bones and measures the muscles that run to fingers and toes.
- The sole is a joint with a `block` (`SOLE` in `tools/data/joints.mjs`), in the row of the leg between the ankle and the toes. The bones of the foot without the talus carry the same `block` in `joints.json`, and the joint turns only the points whose nearest bone has it, blended over its `band`; its axis passes through `pivot`, on the line from the back of the heel bone to the head of the talus, and its `point` is only the height from which points are asked. The same two functions as for a finger do it (`ofRay`, `inRay`).
- Three kinds of part are bent by a rule of their own where they would be cut. A muscle between trunk and limb is a band (above). The muscles under the tongue are tied at both ends: the jaw has `ties`, for each of them places where it touches the mandible (`turns`) and places where it touches the hyoid bone, the tongue or the skull (`stays`), found by the build; a point takes the jaw's turn by how near it lies to which (`tied` in `src/model/movement.ts`). The skin and the fasciae pass from the trunk to a limb at the limb's first joint over six centimetres and not one and a half (`wrapped` and `WRAP_BAND` in the mover); towards another limb the step stays narrow, so the thigh beside the hanging hand does not follow the arm. `tests/tear.test.ts` and `tests/wrap.test.ts` measure both on the real meshes.
- `src/content/movements/*.json`: for each pair of movements its names, its typical range and the rows of roles with the passages they follow. `marksFor` in `src/content/movements.ts` turns a movement into the marks that `BodyModel.setMarks` draws and `src/ui/move-panel.ts` lists. Every joint that is away from rest is marked: `marksOfAll` takes the movement that is being made first and then the joints that are held, the one turned last before the others, and a part with a role in several is drawn for the first; the panel lists each held joint under its own heading and says in the row when the view shows a part for another movement. A whole pair may carry `needs`: the joint makes it only while it is turned around another of its axes, as the knee turns only while it is bent; `reachOf` says how far the pair goes as the joint stands, the app holds the slider within it and takes the turn back with the bend, and the end of the movement, for the ligaments, is the end of that reach. A row may carry `when`: it holds only while another joint of the same side stands so ("when the fingers are flexed"). `holds` asks the app where that joint stands; a row whose condition is not met is listed, says so and is not marked, and where another movement marks its part the row names that movement. A muscle that works in both movements of a pair is not listed as giving way in either. The ten colours of the marks (`MARK_COLORS` in `src/viewer/body-model.ts`): the eight of a movement stand ten steps of lightness apart, so none is told from another by its hue alone, and a process's two of its own keep those steps among the four marks that a process shows.
- A predefined movement, such as walking or running, is one file in `src/content/animations/`: the angles of joints at places of one stride, the named parts of the stride, and the rows of muscles with the stretches in which they work. `src/model/stride.ts` draws the curve through the angles, sets the left side half a stride after the right, and says which rows work at a place of the stride; it knows nothing of the view. In `src/app.ts`, `chooseAnimation`, `setStride`, `playStride` and `poseStride` are the play: at every frame the place in the stride goes on by the clock, `Mover.setAngles` turns all joints in one call so that each limb is bent once, the marks are set anew only when a row begins or ends, and the whole body is lifted (`Viewer.setBodyLift`) so that the lowest bone of the lower foot lies where the feet lie at rest; `Viewer.setFloor` draws the floor. A file with `ground` says when a foot is on the ground: `onGround`, `floatsOf` and `floatAt` in `src/model/stride.ts` find the stretches in which none is, and there `poseStride` lifts the body along `arcLift`, the arc of a free fall from its lift at the leaving to its lift at the landing, never lower than the lower foot would stand. A track with `beyond` passes its joint's limit by the number it names (`beyondTracks`, `beyondWords`). Running's tracks are written by `tools/running/keys.mjs` from the means in `tools/running/measures.json`, and `tests/running-keys.test.ts` fails when they differ. While something is marked, the model draws every soft part that is not marked see-through (`BodyModel.setMarks`) and draws the body solid where nothing is marked; a test holds that each movement marks a muscle at every place of its stride, so that this look does not switch while it plays. `showStride` frames the body with the floor above the legend (`legendShare`): on a narrow window always; on a wide one, from the side or from the front, only where the feet would come under the legend's box. While a movement is chosen the joints' sliders and the dragging of limbs are off, and nothing but `showStride` and the person's hand moves the view.
- A process of the body, such as breathing or the heart's beat, is one file in `src/content/processes/`: the texts it rests on, the round and its named parts, the parts that take part, the rows with the stretches in which they work, the curves, and the changes that move parts. `src/model/process.ts` holds a file to its rules (`processFaults`, which `tests/process.test.ts` runs over every file against the model's index) and says where the curves stand and which rows work at a place of the round. `src/model/changes.ts` is the geometry, with no drawing in it: `PreparedChanges` takes the file's changes and a way to get a part's points, sorts once which points go with which (`NearPoints`), and `pose` writes every moved point from its place at rest for the values of the curves. A `shift` moves parts along a straight line, with `held` only as far as their distance from what holds them allows; a `turn` turns each part as a stiff piece about a line through its own hinge, where the hinge lies after the changes before it; a `follow` carries each point with the nearest points of its leaders; a `shrink` draws each part toward its own middle. The changes are worked out in the file's order, and one that misses a leader waits whole. A process is played by the same calls as a predefined movement (`chooseAnimation`, `setStride`, `playStride`, `poseStride` in `src/app.ts`): it turns no joint; `BodyModel.setMarks` draws the parts that take part solid, the others see-through or, with `faint`, fainter, with the file's colours or the row's mark; `BodyModel.poseBuffers` hands out a part's points, and after a pose the app tells each moved part that it has changed. `src/ui/move-panel.ts` draws the list, the legend and the lines under "How it is drawn" and "Not shown".
- On a window up to 900 pixels wide the Move mode puts its section under the view as a sheet (`#app.move-on` in `src/styles.css`), so that sliders and body are seen together; the button for the layers opens the drawer over it.

The app (`src/app.ts`) connects them: `setMoveMode`, `setJointAngle`, `restJoints`, the drag on a limb (`grabLimb`, through the navigation's `grab` hook), and the degrees in the address of the page. A joint's first turn sorts every point of its parts to a bone and can hold the page for seconds. A turn asked for on the screen is therefore made one frame later, after the sign "Working" has been drawn (`turnOnScreen`, `afterSign`); so is the bending of a layer that arrives while the body is bent. `setJointAngle` from a script stays immediate.

A movement must be seen, not only made. `src/model/look.ts` is the geometry for that, without the camera. The view is moved by nothing but the person's hand, "Show" and "Reset view": a slider turns its joint and leaves the view where it is (the human, 2026-12-04, after a version in which the view went to the joint by itself: "disturbing"). "Show" beside a slider flies to `viewOfMovement` (`showMovement`): the front or the joint's own side, whichever shows more (`lookFrom`), and as near as the smaller of the pair's two movements needs to cross twice `SEEN_PIXELS`, never nearer than a box of 14 cm and never farther than the joint's reach (`reachFrom`, `sweptBox`). So that a person knows when to press it, the button stands out where it would help (`showHelps`): the app asks what a person would see of each of the slider's two movements as the view stands (`seenOf`), how many pixels the far end of what the joint moves crosses from rest to the end of the movement and which part of that way lies across the screen; if one is under `SEEN_PIXELS` or under `SEEN_ACROSS`, and would not be in the view of "Show", the button gets the class `move-show-helps`. The panel asks this for the sliders of the chosen joint whenever it is drawn, which is after every change of the view, of a joint or of the window's size. On a narrow window the legend lies over the lower edge of the view, and the box is put into what is left above it. The turning of a limb around itself is seen from any side: the view keeps its direction and only comes near.

A drag makes the movement whose axis points most nearly at the viewer (`draggedAxis`). Seen from the side of two of its axes at once, as the collarbone from the side of the body or the shoulder from above, a joint has two movements that both lie across the screen: there the grabbed place follows the pointer in both. `tests/look.test.ts` holds the rules on the measured joints, and the list of what a drag reaches from the front.

## Where to change what

- A new place in the "Places" list: [add-a-place.md](add-a-place.md). Data only.
- A new predefined movement, beside walking and running: [add-an-animation.md](add-an-animation.md). One data file and one line in a list.
- A new process of the body, beside breathing, the heart's beat and "After a meal": [add-a-process.md](add-a-process.md). One data file and one line in a list; a new kind of change is code in `src/model/changes.ts` with its rules in `src/model/process.ts`.
- A new movement or joint of the Move mode: [add-a-movement.md](add-a-movement.md). Data and one entry in the build's list of joints.
- A colour, a group, or which layer a part belongs to: `tools/data/classify.mjs`, then rebuild the data ([data-pipeline.md](data-pipeline.md)).
- A new button or panel: the HTML in `index.html`, the wiring in `src/ui/ui.ts`, the action in `UiActions` and `App`.
- A new keyboard shortcut: camera keys in `src/viewer/navigation.ts`; app shortcuts in `App.shortcut`; then the help dialog in `index.html`.
- How selection or hover looks: the materials at the top of `src/viewer/body-model.ts`.
- Camera feel (speeds, limits): the constants at the top of `src/viewer/navigation.ts`.
- Something a script should be able to do: a public method on `App`, documented in [scripting-api.md](scripting-api.md).

## Rules of the code

- TypeScript in strict mode. No framework, and one runtime dependency: three.js.
- `src/model/` must not import three.js or touch the DOM; it is tested in Node.
- No network requests except for the files in `public/data/`.
- Every control has a visible label or an `aria-label` and works with the keyboard.
- An error the user can do something about is shown on the page with a way to retry, not only in the console.

## Checks

`npm run check` runs the type check, the tests and a production build. `npm run smoke` then serves that build and fetches the page and every model file. The tests in `tests/data.test.ts` open the committed model and compare it with its index; they fail if someone edits one without the other. A workflow runs both commands on Linux, Windows and macOS for every pull request.

What the automatic checks do not cover: the 3D picture itself and the feel of the camera. Check those in a browser; [scripting-api.md](scripting-api.md) shows how to drive the app from a script.
