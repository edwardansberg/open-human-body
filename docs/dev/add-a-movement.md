# Add a Movement

The Move mode turns the body at its joints and marks the muscles and ligaments by their role. Everything it knows is data: where the joints are (measured by the data build), and what each movement is called, how far it goes and which parts have which role in it (tables written by hand from a named reference). This page says how to add a movement to a joint, and how to add a joint.

Read first what the mode is and is not: a rule for drawing, not a simulation. Every joint is a pin. The roles are what a textbook says, not what the model computes.

Which of the two ways below is yours depends on the joint's axes. See them in `public/data/joints.json`, under `axes` of the joint, or in `JOINT_SPECS`: the elbow has `flexion` only, the shoulder `flexion`, `abduction` and `medial rotation`. A movement around an axis that the joint has needs a table entry only. A movement around another axis needs the axis first.

## The pieces

- `tools/data/joints.mjs`: the list of joints, `JOINT_SPECS`, and how each is measured from the bones. `npm run data:joints` measures them on the built model in `public/data` and writes the result to `public/data/joints.json`: for each joint its point, its axes and the stretch over which parts bend; for each limb its parts; and the bones as lines and points.
- `src/content/movements/<joint>.json`: one table per joint, without its side. Each pair of opposite movements belongs to one axis of the joint.
- `src/content/movements.ts`: the list of tables, `MOVEMENTS`, in the order of the panel, and the types that the tables follow.
- `src/model/movement.ts`: the geometry. `src/viewer/mover.ts`: applies it to the meshes. Neither needs a change for a new movement.
- `tests/movement.test.ts`: fails when a table names a part the model does not have, a row without its passage, a range without its source, or an axis the build did not measure.

## The reference

Roles come from one book, cited row by row: Gray, "Anatomy of the Human Body", 20th edition, 1918, in the public domain. Its full text is on the Internet Archive as `anatomyofhumanbo1918gray`. The chapter Syndesmology has, for each joint, a paragraph "Movements" that names the muscles of each movement and often the ligaments that limit it. Passages already read are in [gray-passages.md](gray-passages.md); add to it what you read.

Rules for a row:

- Write only what the passage says. If it names no ligament, the table has none, and `notMarked` says so.
- `source` starts with `Gray 1918, p. <page>: ` and goes on with the words of the passage, shortened if need be. Do not cite from memory: read the passage. If you cannot reach the book and the passage is in `gray-passages.md`, cite it from there and say in your handover that you did not read the book yourself.
- Gray's words differ from today's in places ("extension of the foot" is plantar flexion, "Peronaeus" is fibularis, "Pterygoideus internus" is the medial pterygoid). The table uses the model's names and today's terms; `does` and `notMarked` may explain.
- Compare each row with a textbook of today. Where the two disagree, add `today` with `differs: true`, what today's book says and where. The app then marks the part as "1918 and today differ", not as a fact. Do not correct Gray silently, and do not leave an outdated view standing as today's knowledge. OpenStax "Anatomy and Physiology 2e" may be read for this; it is under a non-commercial licence, so no row is taken from it. If you cannot read a textbook of today, add no `today` from memory: say in your handover which rows were not compared.
- Ranges in degrees are typical values. Use the reference values of the CDC's Normal Joint Range of Motion Study where it has the movement (hip, knee, ankle, shoulder flexion, elbow, forearm), Gray where he gives one, and otherwise your own judgement, said as such: `limitSource` then reads "set by eye". Choose the figure so that in the app the bones still lie on one another at the end of the range, and prefer too little to too much.

Another reference needs the owner's word, like any new source ([context](../context.md#standing-working-agreement)).

## A table

```json
{
  "joint": "elbow",
  "label": "Elbow",
  "sources": {
    "roles": "Gray, Anatomy of the Human Body, 20th edition, 1918: Syndesmology, Elbow-joint, Movements, pp. 322-324",
    "ranges": "CDC, Normal Joint Range of Motion Study, reference values for males of 20 to 44 years"
  },
  "pairs": [
    {
      "axis": "flexion",
      "forth": {
        "id": "flexion",
        "name": "Bend the elbow",
        "term": "flexion of the forearm at the elbow",
        "limit": 145,
        "limitSource": "CDC: elbow flexion 144.6 degrees",
        "roles": [
          {
            "name": "brachialis",
            "parts": ["brachialis"],
            "role": "works",
            "share": "main",
            "does": "pulls the ulna up; it lies under the biceps",
            "source": "Gray 1918, p. 323: flexion is produced by the Biceps brachii and Brachialis"
          }
        ],
        "notMarked": ["Gray names no single ligament: ..."]
      },
      "back": { "id": "extension", "name": "Straighten the elbow", "...": "..." }
    }
  ]
}
```

- `axis` is an axis of the joint in `joints.json`. A positive angle around it is `forth`; `back` is the opposite movement. The axis carries the name of the `forth` movement, and `forth.id` is that name: axis `flexion`, movements `flexion` and `extension`. The slider's title is made of the two ids.
- `name` is what a person without training reads on the slider: "Bend the elbow". `term` is the anatomical term.
- `limit` is how far the movement goes from the rest position, in degrees. The rest position is the anatomical position: standing, arms at the sides, palms forwards. A movement that only leads back to rest has `limit` 0 ("Close the mouth").
- `parts` are names of the model's parts without their side: "long head of biceps brachii", not "long head of left biceps brachii". Each must be exactly one part on each side, or, for a part on the middle line such as a ligament of the spine, one part without a side. Find names with the search of the app, or without it: `node -e "const i=require('./public/data/index.json');console.log(i.parts.filter(p=>/carpi/.test(p.name)).map(p=>p.name).join('\n'))"`.
- `role` is `works` for a muscle that makes the movement, `tight` for a ligament that the movement stretches, `slack` for one it loosens. A muscle that works has a `share`: `main`, or `assists` where the book says "assisted by"; the app marks a helper more faintly, as "helps".
- The muscles that give way are not written down. They are the muscles that work in the opposite movement; the app says that this is its own rule.
- `when` is for a row that the book gives a condition: "when the fingers are flexed, flexion of the wrist is aided by the Flexores digitorum". It names another joint of the same side without its side, one of that joint's axes, and `from` or `below` in degrees of that joint's slider, and `says`, the condition in plain words with the figure: `"when": { "joint": "fingers", "axis": "flexion", "from": 30, "says": "when the fingers are bent, here by 30 degrees or more" }`. The book gives no figure; thirty degrees is this app's reading, and `says` must name it. While the condition is not met the row is listed as waiting and its parts are not marked. `does` then says what the muscle is, without the condition. If you add or remove such a row, correct the count in the test "marks a row with a condition only while the condition holds".
- `needs` is for a whole pair that the book gives a condition on the same joint: the knee turns only "when the joint is partially flexed". It stands beside `axis` and names another axis of the joint, `full`, the degrees of that axis' slider from which the pair has its whole range, and `says`, the condition in plain words with the figure, beginning with "while": `"needs": { "axis": "flexion", "full": 90, "says": "while the knee is bent: ..." }`. Below `full` the range grows evenly from nothing at rest (`reachOf` in `src/content/movements.ts`); the app holds the slider within it, takes the turn back when the other axis goes back, and writes the condition under the slider. That it grows evenly is the app's reading: say so in `notMarked`. A condition on another joint, or one that is not "the more, the further", is not built.
- `does` is one plain line for the list in the panel, lower case, without a full stop.

## Add a movement to a joint that has its axis

1. Read the passage and write the rows into the joint's table: more rows of a movement, or the pair of an axis that has none yet. Every axis has exactly one pair, and the test demands it.
2. `npm test`. Fix what the tests name.
3. `npm run dev`, switch on "Move", choose the joint, and move the slider through its whole range. Look at the body from two sides. Read the list: every line, every passage, every length.
4. A row for a muscle or ligament that today's book names and Gray does not is a row like any other, with `today.differs`, and its `source` reads `Gray 1918, p. <page>: does not name it for this movement; ` and then the passage. If you added a row with `today`, add it to the list in the test "lists the rows where the textbook of 1918 and textbooks of today differ", and correct the number of such rows in the README's section "Moving the body". That list goes into every handover.

## Add an axis to a joint, or a joint

A new axis or a new joint changes `public/data/joints.json`, so the model gets a new revision.

1. In `tools/data/joints.mjs`, add to `JOINT_SPECS`. The kinds:
   - `hinge`: `above` are the bones whose lower end is measured, `below` the bones that turn; `endShare` is how much of the bone's length counts as its end; `zone` the stretch in metres on both sides of the joint over which a part bends. `axes` names each axis and says which way a positive angle goes: `'forwards'` or `'backwards'` for the limb below the joint, `'toes up'` for the ankle, or `'outwards'` for a second axis from front to back, around which the limb goes sideways away from the body, or `'front inwards'` for an axis down the limb below the joint, around which that limb turns around its own length and its front goes towards the middle of the body: the shin at the bent knee. Such an axis runs from the joint's point to the middle of the lower ends of `below`; give it a name with "rotation" in it, so that it has a slider and no handle and is turned before the bend (`turnRank`), and write no `bentAtRest` for it. `carries` are bones that lie at the joint and go with the lower part, like the kneecap. A second axis is one more entry in `axes` of the same joint; say in `measured` how it lies as well.
   - `ball`: `bone` is the bone with the ball at its upper end, `next` the joint further down the limb. It gets three axes: `flexion`, `abduction`, `medial rotation`.
   - `turn`: the forearm, around the line from the upper end of `from` to the lower end of `to`.
   - `girdle`: the collarbone and the shoulder blade, the two joints on which the arm hangs; their `order` is -1 and 0. Such a joint carries whole whatever hangs on it. The build lists these parts with the joint (`whole`, `partly`), by the bone each of their points lies nearest to; `carries` and `stays` name the few muscles this rule gets wrong, without their side. Both are measured in a block of their own; a third joint of this kind needs its own lines there and a level for its bone in `GIRDLE_BONES`.
   - `spine`: the trunk and the neck, two joints on one column of pins. They are measured in a block of their own from `SPINE`: the vertebrae from below upwards, and for each of the two joints its first pin, the pin where its point is shown and, for each of its three axes, how much of the angle each pin takes (`weights`, set by eye after Gray, pp. 291-292; the build makes them add up to 1). Such a joint has `pins` and no zone, and no side. A positive angle bends forwards, bends to the left and turns to the left. Other weights or a third joint on the column are a change in `SPINE`.
   - fingers and toes: the four groups in `DIGITS`, measured by `digitsOf`. A group names its limb and `order`, the two bones between which the hand or foot is `across`, the `pins` of one finger from the hand outwards (each with a name and a `zone`), and its `rays`: for each finger or toe its bones in a row and how much of the spreading it takes (`spread`). The build makes one hidden joint for every pin of every ray, with `ray`, `of` and `gear`, and one joint that leads them, with `leads`. `gear` says for each axis how much of the leader's angle the pin takes, backwards and forwards. For the fingers it is worked out from `ends`, the angles at which the three joints end, and from the bend measured in the resting model, so that all joints are straight together and at their ends together; for thumb and toes it is written by hand and set by eye. `band` is the width in metres over which a point between two fingers is shared between them, set by eye. `bySlider` lists axes that get no handle in the view. A fifth group, or single fingers, is a change in `DIGITS` and in `tests/digits.test.ts`; a table for a group is written like any other, and the table's `joint` is the group's id.
   - the sole: `SOLE`, measured by `soleOf`. It is a joint with a `block`: it turns only the points whose nearest bone belongs to the block, here the bones of the foot without the talus (`SOLE.block`, a pattern of bone names), blended over `band` metres. Its axis is measured as a line between two bones and passes through `pivot`; its `point` and `along` are borrowed from the ankle and only say from which height points are asked. `bySlider` gives it a slider and no handle. Another joint that turns one group of bones under a bone that stays, inside a limb, is built the same way: a spec with `block`, a function that measures the line, the `block` on the bones, and its tests in `tests/digits.test.ts` ("the sole").
   The jaw is measured in a block of its own in the same file, with the list of parts that go with the lower jaw (`JAW`): `whole` turns with the mandible, `bends` bends between skull and mandible, and `tied` are the muscles from the mandible to a part that stays. For a tied muscle the build finds the places where it touches the mandible and the places where it touches what it holds to (`JAW.holds`), and writes them to the joint as `ties`; the app turns each point by how near it lies to which. A muscle that goes with a joint whole and so leaves the bone at its other end is a case for this: add it to `tied` and name in `holds` what it holds to. `tests/tear.test.ts` ("the muscles under the tongue") then asks that both ends hold.
   A hinge whose widest direction is not its axis can be measured through the outermost points of the bone's end on either side: `throughTheSides`, as at the knee. For a hinge the build also measures how far the joint is bent as the model stands, `bentAtRest`; the app counts the typical ranges, which start at a straight limb, from there.
   `order` is the joint's place in its limb, counted from the trunk. Give `measured` one sentence on how the point and the axis are found; the app and the file show it.
2. Measure the joints anew:
   ```
   npm run data:joints
   ```
   It reads the model that is in `public/data`, so it needs no download and no Blender. It prints the joints and how many parts each limb has, writes `public/data/joints.json` and gives the model a new revision in `public/data/index.json`. The audit in `docs/audit` is about the parts and stays as it is.
3. Write the table `src/content/movements/<joint>.json`, with one pair for every axis, and add it to `MOVEMENTS` in `src/content/movements.ts`. In the tables of the trunk and the neck, which have no side, a row may carry `side: 'left'` or `'right'`: then the parts of that side alone are marked, as for the muscle that turns the head to the other side. A row without it marks both sides.
4. In `tests/movement.test.ts`, add a new joint to the test that every joint lies in its bone, and every new axis to the test that each limb turns the way the movement is named: one line that a point below the joint goes the way the name says, on both sides. That holds for a hinge, a ball and a turn. The joints of the shoulder girdle have their tests in `tests/mover.test.ts` ("the collarbone and the shoulder blade"), fingers and toes in `tests/digits.test.ts`, and the spine in `tests/spine.test.ts` ("bend and turn the way their sliders say", "come back to rest when a limb was turned as well"): a new joint of those kinds gets its lines there. Run `npm run check`.
5. Look at it in the app as above, at the end of the range as well: do the bones stay on one another, does anything stay behind, does anything tear? Switch the skin on for this. Drag the limb in the view from the front and from the side: a drag turns the axis that points most nearly at the viewer, and never one whose name has "rotation" or "pronation" in it (`NO_HANDLE` in `src/model/movement.ts`); such a turn is made with its slider. A joint that has only such axes, like the shoulder blade, is not grabbed at all: the drag goes to the next joint towards the trunk. The neck is grabbed at the head and the upper neck; the trunk has no handle and is moved by its sliders, so a drag on the chest turns the view.
6. Take the movement out of the list of what cannot be moved, `NOT_YET` in `src/content/movements.ts`, if it stands there, and correct the number of pairs and the names of the joints in the README's section "Moving the body" and in the help text of `index.html`. A joint that belongs to no arm, no leg and not to the jaw needs a new limb in `tools/data/joints.mjs` first (`LIMB_BONES`, the list of chains), which is more than this page covers.
7. Commit the script, the table, the tests and `public/data/joints.json` and `public/data/index.json` together.

The wrist's sideways movements were added this way, by an agent that had this page and nothing else: the entry `abduction: 'outwards'` in the wrist's `axes`, the second pair in `src/content/movements/wrist.json`, and two lines in the test.

## From a script

```js
const app = await ohbReady;
await app.setMoveMode(true);
app.setJointAngle('left-elbow', 'flexion', 90);   // degrees from rest; negative is the opposite movement
app.state().move;                                  // { on, status, joints: { 'left-elbow flexion': 90 }, movement: 'flexion' }
app.setJointAngle('trunk', 'flexion', 60);        // the trunk and the neck have no side
app.setJointAngle('neck', 'rotation', -40);       // sideways and turning: positive is to the left
app.restJoints();
```

A link keeps the position: `#move=left-elbow.flexion:90,jaw.opening:15`.

## What the mode cannot do

The four fingers of a hand move together and by one rule, and so do the four small toes: no single finger or toe moves, every joint of a finger takes a fixed part of the slider's angle, and the knuckles of all four fingers bend by the same angle. Bent fingers can still be spread. The thumb's first joint turns around two fixed axes, so the thumb is not set against the fingers. Lifting the toes turns the joints at the ball of the foot alone. A point between two fingers or toes is shared between them by its nearest bones over 8 millimetres (20 at the thumb), so the web is drawn out when they spread: with all limits reached, the longest edge of the skin is 4.0 times its rest length at the hand and 2.8 times at the foot, measured in the agent's browser on 2026-12-03. When the big toe moves without the small toes, or they without it, the skin between the big and the second toe is drawn out as a sheet, up to 11 times its rest length: the toes of the skin lie against one another. The sole turns on one pin under the talus (`SOLE` in `tools/data/joints.mjs`), where a foot has several joints and Gray puts the movement mainly in front of the talus and the heel bone; it has a slider and no handle. The jaw does not glide. The muscles under the tongue are drawn out or pushed together between the mandible and the hyoid bone, which stays where it is when the mouth opens; in a body it moves. The skin and the fasciae pass from trunk to limb over six centimetres at the shoulder and the hip: with the arm raised sideways to a right angle the longest edge of the skin is still 7.8 times its rest length, and a fold of skin hangs under the arm from the chest to the forearm, because the model's skin is grown together and folded between arm and chest. The shoulder blade turns on a pin at the outer end of the collarbone and does not glide on the ribs: at the end of its turn its lower corner stands some centimetres off them, and when the shoulder is drawn forwards the blade swings around the breastbone's end of the collarbone. The collarbone and the blade are moved one by one; in a body they move together when the arm is raised. A muscle that runs from the trunk to a limb is drawn as a straight band between the place where it leaves the trunk and its far end (`spanOf` in `src/model/movement.ts`); it does not wrap around a bone and may pass through one. A muscle is marked whole where the model has it whole, also where the book speaks of some of its fibres: the gluteus medius and maximus are such; the deltoid and the trapezius are three parts each in the model, and a row names the part. A row with a condition (`when`) is judged by one joint and one threshold of thirty degrees. Every joint away from rest is marked; a part with a role in two of them is drawn for the movement that is being made, or else for the joint turned last (`marksOfAll` in `src/content/movements.ts`), and the list says so in the row. A joint that is held is marked for the movement from rest to where it stands, also when it was reached from the other side. The shoulder itself stops at a right angle, as Gray has it; the rest of the way up is the shoulder blade's slider. The skin of the face does not follow the jaw. The spine is a row of pins: a vertebra does not glide or tilt on its neighbour, a disc is bent and not squeezed, and how much of an angle each pin takes is set by eye. The pelvis stands still, so the trunk's 90 degrees forwards are all made in the spine; a standing person makes much of them at the hips. The ribs and the breastbone bend a little with the column and do not move for breathing. The hyoid bone, the larynx and the muscles of the floor of the mouth follow the neck by their height and the skull by nearness, so they are drawn out when the head turns far: the longest edge 4 times its rest length at 80 degrees. The shoulder blade and the arm are carried whole at the level where the collarbone meets the breastbone: the arm does not hang by its weight but goes with the chest as it stood, so with the trunk bent 30 degrees to the left the left hand comes within 2 cm of the thigh bone, inside the thigh. The hip bone stays while the flesh on it follows the column by its height: points on the bone slide by up to 19 mm when the trunk is bent 90 degrees forwards. When the head turns, the first ribs and the disc under the seventh cervical vertebra move by 1 to 2.5 mm, because they bend by height and reach into the lowest pin of the neck. In the neck, bending sideways and turning are two sliders; in a body they go together. A step of the trunk computes every part above the pelvis anew: about an eighth of a second with five layers on the development machine, and some seconds for the first step, where a limb takes 0.04 s. Before a joint is turned on the screen for the first time the app shows "Working" and makes the turn one frame later (`turnOnScreen` in `src/app.ts`); a new joint gets this without any change. Computing the bend on the graphics card would make the trunk as quick as a limb; it is not built. Do not add a movement that needs one of these without saying in `notMarked` what is missing.
