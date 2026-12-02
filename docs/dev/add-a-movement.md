# Add a Movement

The Move mode turns the body at its joints and marks the muscles and ligaments by their role. Everything it knows is data: where the joints are (measured by the data build), and what each movement is called, how far it goes and which parts have which role in it (tables written by hand from a named reference). This page says how to add a movement to a joint, and how to add a joint.

Read first what the mode is and is not: a rule for drawing, not a simulation. Every joint is a pin. The roles are what a textbook says, not what the model computes.

## The pieces

- `tools/data/joints.mjs`: the list of joints, `JOINT_SPECS`, and how each is measured from the bones. `npm run data:joints` measures them on the built model in `public/data` and writes the result to `public/data/joints.json`: for each joint its point, its axes and the stretch over which parts bend; for each limb its parts; and the bones as lines and points.
- `src/content/movements/<joint>.json`: one table per joint, without its side. Each pair of opposite movements belongs to one axis of the joint.
- `src/content/movements.ts`: the list of tables, `MOVEMENTS`, in the order of the panel, and the types that the tables follow.
- `src/model/movement.ts`: the geometry. `src/viewer/mover.ts`: applies it to the meshes. Neither needs a change for a new movement.
- `tests/movement.test.ts`: fails when a table names a part the model does not have, a row without its passage, a range without its source, or an axis the build did not measure.

## The reference

Roles come from one book, cited row by row: Gray, "Anatomy of the Human Body", 20th edition, 1918, in the public domain. Its full text is on the Internet Archive as `anatomyofhumanbo1918gray`. The chapter Syndesmology has, for each joint, a paragraph "Movements" that names the muscles of each movement and often the ligaments that limit it. Passages already read are in `docs/workstreams/` under the Movement goal, in `gray-passages.md` (after the goal is closed: in its archive).

Rules for a row:

- Write only what the passage says. If it names no ligament, the table has none, and `notMarked` says so.
- `source` starts with `Gray 1918, p. <page>: ` and goes on with the words of the passage, shortened if need be. Do not cite from memory: read the passage.
- Gray's words differ from today's in places ("extension of the foot" is plantar flexion, "Peronaeus" is fibularis, "Pterygoideus internus" is the medial pterygoid). The table uses the model's names and today's terms; `does` and `notMarked` may explain.
- Compare each row with a textbook of today. Where the two disagree, add `today` with `differs: true`, what today's book says and where. The app then marks the part as "1918 and today differ", not as a fact. Do not correct Gray silently, and do not leave an outdated view standing as today's knowledge. OpenStax "Anatomy and Physiology 2e" may be read for this; it is under a non-commercial licence, so no row is taken from it.
- Ranges in degrees are typical values. Use the reference values of the CDC's Normal Joint Range of Motion Study where it has the movement (hip, knee, ankle, shoulder flexion, elbow, forearm), Gray where he gives one, and otherwise your own judgement, said as such: `limitSource` then reads "set by eye".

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

- `axis` is an axis of the joint in `joints.json`. A positive angle around it is `forth`; `back` is the opposite movement.
- `name` is what a person without training reads on the slider: "Bend the elbow". `term` is the anatomical term.
- `limit` is how far the movement goes from the rest position, in degrees. The rest position is the anatomical position: standing, arms at the sides, palms forwards. A movement that only leads back to rest has `limit` 0 ("Close the mouth").
- `parts` are names of the model's parts without their side: "long head of biceps brachii", not "long head of left biceps brachii". Each must be exactly one part on each side. Find names with the search of the app.
- `role` is `works` for a muscle that makes the movement, `tight` for a ligament that the movement stretches, `slack` for one it loosens. A muscle that works has a `share`: `main`, or `assists` where the book says "assisted by".
- The muscles that give way are not written down. They are the muscles that work in the opposite movement; the app says that this is its own rule.
- `does` is one plain line for the list in the panel, lower case, without a full stop.

## Add a movement to a joint that has its axis

1. Read the passage and write the rows into the joint's table: a new pair, or more rows of an existing movement.
2. `npm test`. Fix what the tests name.
3. `npm run dev`, switch on "Move", choose the joint, and move the slider through its whole range. Look at the body from two sides. Read the list: every line, every passage, every length.
4. If you added a row with `today`, add it to the list in the test "lists the rows where the textbook of 1918 and textbooks of today differ". That list goes into every handover.

## Add an axis to a joint, or a joint

A new axis or a new joint changes the data, so the model gets a new revision.

1. In `tools/data/joints.mjs`, add to `JOINT_SPECS`. The kinds:
   - `hinge`: `above` are the bones whose lower end is measured, `below` the bones that turn; `endShare` is how much of the bone's length counts as its end; `zone` the stretch in metres on both sides of the joint over which a part bends. `axes` names each axis and says which way a positive angle goes: `'forwards'` or `'backwards'` for the limb below the joint, `'toes up'` for the ankle, or `'outwards'` for a second axis from front to back, around which the limb goes sideways away from the body. `carries` are bones that lie at the joint and go with the lower part, like the kneecap.
   - `ball`: `bone` is the bone with the ball at its upper end, `next` the joint further down the limb. It gets three axes: `flexion`, `abduction`, `medial rotation`.
   - `turn`: the forearm, around the line from the upper end of `from` to the lower end of `to`.
   The jaw is measured in a block of its own in the same file, with the list of parts that go with the lower jaw.
   `order` is the joint's place in its limb, counted from the trunk. Give `measured` one sentence on how the point and the axis are found; the app and the file show it.
2. Measure the joints anew and bring the audit to the new revision:
   ```
   npm run data:joints
   npm run data:audit
   ```
   `data:joints` reads the model that is in `public/data`; it needs no download and no Blender. It prints the joints and how many parts each limb has. `data:audit` needs the list of Z-Anatomy's objects and the list of terms in `.cache/`; in a fresh copy of the repository, run `npm run data:fetch` and `npm run data:inventory` first (the second needs Blender; see [data-pipeline.md](data-pipeline.md)). Without them, the test "the audit was made from this very model" fails and names the reason; say so in your handover instead of editing the audit's files by hand.
3. Write the table `src/content/movements/<joint>.json`, with one pair for every axis, and add it to `MOVEMENTS` in `src/content/movements.ts`.
4. In `tests/movement.test.ts`, add the joint to the test that every joint lies in its bone and to the test that each limb turns the way the movement is named. Run `npm run check`.
5. Look at it in the app as above, at the end of the range as well: do the bones stay on one another, does anything stay behind, does anything tear?
6. Commit the scripts, `public/data/`, `docs/audit/` and `README.md` together: the last two carry the model's revision.

## From a script

```js
const app = await ohbReady;
await app.setMoveMode(true);
app.setJointAngle('left-elbow', 'flexion', 90);   // degrees from rest; negative is the opposite movement
app.state().move;                                  // { on, status, joints: { 'left-elbow flexion': 90 }, movement: 'flexion' }
app.restJoints();
```

A link keeps the position: `#move=left-elbow.flexion:90,jaw.opening:15`.

## What the mode cannot do

It has no spine, neck, shoulder blade, fingers or toes; the sole does not turn in or out; the jaw does not glide. The shoulder blade stays when the arm is raised, so the shoulder stops at a right angle. The skin of the face does not follow the jaw. Do not add a movement that needs one of these without saying in `notMarked` what is missing.
