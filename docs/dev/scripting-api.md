# Scripting API

The running app publishes itself as `window.ohb`. Everything the interface can do, a script can do: in the browser console, in a browser test, or from an AI agent that drives a browser. The object is the `App` instance from `src/app.ts`; this page lists the methods that are meant to be stable. How an agent gets a browser on the app, sets the window's size and takes a picture, and what it can learn without a browser, is in the [handbook](handbook.md#look-at-what-you-made).

## Start

```js
const app = await window.ohbReady; // null if the app could not start
await app.whenLoaded();            // visible layers are loaded, no flight is under way
```

## State in the address bar

The page keeps its shareable state in the hash and reads it on load:

```text
#layers=skeleton,organs&opacity=skin:0.3&select=FMA7088&view=0.13,1.35,0.54,0.02,1.31,0.12&mode=fly&ghost=1
```

- `layers`: visible layer ids. Without it, the default layers are shown.
- `opacity`: `layer:value` pairs for layers that are see-through.
- `select`: id of a part or a set, for example `FMA7088` or `OHB-left-cochlea`.
- `view`: camera position x,y,z and target x,y,z in metres.
- `mode`: `fly`, or absent for orbit.
- `ghost`: `1` when see-through mode is on.
- `move`: the Move mode is on; `rest`, or the joints that are away from rest, as `left-elbow.flexion:90`.
- `stride`: a predefined movement and the place in its stride in per cent, paused: `stride=walking:35`, `stride=running:43`. A process of the body is opened by the same key, with the place in its round: `stride=breathing:43`, `stride=deep-breath:50`, `stride=heartbeat:30`, `stride=after-a-meal:40`.

When the hash is read, and what a changed one does, is in the [handbook](handbook.md#look-at-what-you-made); to show a changed hash, call `location.reload()`, or use the methods below.

## Methods

- `app.catalog.search(text, limit?)`: hits as `{ type: 'part' | 'set', index, score }`.
- `app.catalog.find(id)`: a selection for an id, or null. `app.catalog.nameOf(selection)`, `partsOf(selection)`, `boundsOf(partIndices)`.
- `app.selectById(id, focus = true, reveal = focus)`: select a part or a set. `focus` flies the camera to it; `reveal` makes everything else see-through. Returns false for an unknown id.
- `app.select(null)`: clear the selection.
- `app.setLayerVisible(id, visible)`: returns a promise that resolves when the layer has loaded or has failed to load; `app.state().layers` shows which.
- `app.setLayerOpacity(id, opacity)`: 0.05 to 1.
- `app.hideSelection()`, `app.isolateSelection()`, `app.showAll()`.
- `app.setGhost(true | false)`: see-through mode.
- `app.setMode('orbit' | 'fly')`.
- `app.getView()`, `app.setView({ position: [x, y, z], target: [x, y, z] })`.
- `app.goToPlace(id)`: a place from `src/content/places.ts`. `app.resetView()`.
- `await app.setMoveMode(true | false)`: the Move mode; on, it loads the joints and shows bones and muscles. `app.setJointAngle('left-elbow', 'flexion', 90)`: degrees from the rest position, held within the typical range; a negative number is the opposite movement. `app.restJoints()`. `app.showMovement('left-clavicle', 'protraction')` flies the view to where that movement is seen, from the front or from the joint's side; setting an angle never moves the view, from a script or by a slider. `app.showHelps('left-clavicle', 'protraction')` says whether a movement of that pair could not be seen as the view stands and would be seen there; the panel makes the "Show" button stand out by it. `app.state().move` shows the mode, the degrees of each moved joint (`joints`), the movement that is being made (`movement`) and every joint that is away from rest with the movement it is marked for (`marked`, the one being made first). Joints are `left-` or `right-` with `clavicle`, `scapula`, `shoulder`, `elbow`, `forearm`, `wrist`, `fingers`, `thumb`, `hip`, `knee`, `ankle`, `sole`, `toes` and `big-toe`, and `trunk`, `neck` and `jaw` without a side; their axes are in `public/data/joints.json`, and a joint has a slider for each axis that its table in `src/content/movements/` has. The knee's `medial rotation` goes only as far as the knee is bent: set `flexion` first. More in [add-a-movement.md](add-a-movement.md).
- `await app.chooseAnimation('walking')`, or `'running'`: a predefined movement from `src/content/animations.ts`; it switches the Move mode on, puts every joint to rest and sets the body to the start of the stride, paused, or to a per cent given as the second argument; it resolves when the body stands in that pose. `await app.chooseAnimation(null)` leaves it. While one is chosen, `setJointAngle` throws. `app.state().stride` then holds, beside `id`, `at`, `playing`, `speed`, `phases` and `posesPerSecond`: `pose`, the angle of every joint the file moves, in degrees from the standing body; `working`, the rows that hold, a leg's by its side (`"right soleus and gastrocnemius"`) and an arm's or the trunk's by its heading in the panel (`"Right arm: …"`, `"Trunk: …"`, `"Trunk, left side: …"`), and `marked`, the names of the marked parts; `clearance`, how high each foot's lowest point is above the floor, in metres by side; `lift`, by how much the app lifted the whole body to set the lower foot on the floor, or along the arc of a free fall while no foot is on the ground; `onGround`, the sides whose foot is on the ground as the file says it in its field `ground` (from which per cent of the stride to which the right foot is on the ground; the left follows half a stride later), none in a float, and both for a file without that field; `beyond`, the tracks that go further than the model's joint does, as the file says it (`"hip flexion back 3.5"`), empty for a movement that stays within the limits. `app.setStride(35)`: the place in the stride in per cent, for the right leg; it stops the play. `app.playStride(true | false)`. `app.setStrideSpeed(0.5)`: 1 is the speed of life. `app.showStride('side' | 'front')`: turns the view to the whole body; on a narrow window, and on a wide one where the feet would come under the legend's box, the feet and the floor are put above the legend, as far as four tenths of the view's height allow; nothing else of these moves the view. `app.state().stride` is null while no movement is chosen. Of its fields, `phases` is the named part of the stride for `right` and `left`, and `posesPerSecond` is counted over the last two seconds of the play and null before. See [add-an-animation.md](add-an-animation.md).
- `app.setColumnOnCard(true | false)`: where the spine's bend is made. From version 0.12.0 the graphics card makes it as it draws each point (`src/viewer/column-card.ts`), and that is the start. `false` makes the main processor do it, as before, for a check that the two draw the same picture; the app never switches it itself. It does nothing before the Move mode's joints have loaded.
- `await app.chooseAnimation('breathing')`, or `'deep-breath'`, `'heartbeat'`, `'after-a-meal'`: a process of the body from `src/content/processes.ts`, chosen, stepped, played and left by the same calls as a movement: `setStride`, `playStride`, `setStrideSpeed`, `chooseAnimation(null)`. It switches on the layers the process names and draws solid those parts that take part whose entry in the file does not say that they are drawn see-through (for quiet breathing the diaphragm and the five lobes of the lungs); every other part is see-through, the bones too, or fainter still where the file has `faint`, as the deep breath, the heart's beat and "After a meal" have. It moves no joint, and `setJointAngle` throws while a process is chosen; the view stays where it is. `app.showFrame()` turns the view to the process's own frame, for breathing the chest from the front, and puts it above the legend on a narrow window; it throws while no process is chosen, as `showStride` is for a movement. `app.state().stride` of a process holds `id`, `at`, `playing`, `speed` and `posesPerSecond` as for a movement, and beside them: `round`, the word for one round of it (`"breath"`), by which a process is told from a movement; `phase`, the id of the named part of the round; `working`, the names of the rows at work, `differs`, those of them where the text of 1918 and the text of today differ, `takesUp` and `givesOut`, those of them that carry one of a process's two marks of its own, and `marked`, the parts they mark; `takesPart`, every part the process names, and `seeThrough`, those of them that are drawn see-through; `curves`, where each of the file's curves stands, by its id (`depth` from 0 to 1 for breathing); `moved`, by a part's name how far its farthest point lies from its place at rest, in millimetres; `waiting`, the parts of the file's changes that are not loaded: such a part stands still, and a change that misses one of the parts that hold it or lead it moves nothing until they have arrived; `preparedMs`, how long the app took to sort each moved point to its neighbours before the first pose. A click selects a solid or a marked part first, through the see-through parts in front of it, as under "See through"; where no solid part lies under the click, it selects the nearest see-through part, whether that takes part or not.
- `app.boundsOf(id)`: `{ min, max }` in metres for a part or a set, or null.
- `app.partAt(clientX, clientY)`: the part a click at that screen position would select, or null.
- `app.state()`: a plain snapshot: layers with status, selection, mode, view, `flying`, counts of hidden and visible parts, frames drawn.

## Examples

Select the heart and wait until the camera has arrived:

```js
app.selectById('FMA7088');
await app.whenLoaded();
```

Show only bones and vessels:

```js
for (const layer of app.state().layers) await app.setLayerVisible(layer.id, ['skeleton', 'vessels'].includes(layer.id));
```

Find where a place should be: move the camera by hand, then

```js
JSON.stringify(app.getView());
```

Check that a click in the middle of the view would hit something:

```js
const box = document.getElementById('view').getBoundingClientRect();
app.partAt(box.left + box.width / 2, box.top + box.height / 2);
```

## Notes for automated checks

- The view draws only when something changed. `app.state().frames` rises when a frame was drawn.
- Flights are timed by the clock. `whenLoaded()` and `state()` finish a flight whose time is over, so a script does not hang when the browser draws no frames, as in a background tab.
- Ids of interface elements are stable: `search-input`, `layer-check-<layer>`, `layer-opacity-<layer>`, `btn-reset`, `btn-fly`, `btn-ghost`, `view`.
