# Add an Animation

A predefined movement of the Move mode, such as walking: the body goes through one stride again and again, a person can stop it and step through it with a slider, and the muscles that work at each place of the stride are marked. This page says how to add one. It is written so that you need nothing else: no other page, and no knowledge of the code.

An animation is one data file. You write the file, add one line to a list, run two commands, and look at the result. You do not change the code of the app.

Read first what an animation is and is not. It is a drawing from numbers that a named text gives, not a simulation. The app turns each joint to the angle the file gives for that moment; it knows nothing of forces, weight or balance. The muscles that are marked are the ones a text names, not ones the app works out.

## The pieces

- `src/content/animations/<id>.json`: your file. One file per movement. `walking.json` is the example to copy from.
- `src/content/animations.ts`: the list `ANIMATIONS` and the meaning of every field. Add your file there: one `import` line and its name in the list. The order of the list is the order of the buttons.
- `tests/stride.test.ts`: checks every file of the list. It fails with a sentence that says what is wrong.
- `src/model/stride.ts`, `src/app.ts`, `src/ui/move-panel.ts`: the curve, the play and the panel. A new file does not touch them. If your movement needs something they cannot do (below, "What a file cannot say"), stop and say so before you change them.

## Before you write: the source

Every number and every row of muscles needs a text that says it, and you must have read that text yourself, in this session. Do not write from memory, however sure you are.

- A new text is a new source, and a new source needs the owner's word before you use it. Ask, and name: author, title, year, where it can be read, and what its licence allows.
- Take facts only: a number of degrees, a per cent of the stride, which muscle works when and what it does. Say them in your own words. Copy none of the text's sentences, tables or figures into the repository, unless its licence allows it and the owner has said yes.
- A data set (measured curves as files) is a download. A download needs the owner's word, and the owner asks the human. Numbers that you read from a published table and cite are not a download.
- If a site answers an automated reader with a refusal or a check for robots, leave it alone and say so. Do not go around it.
- Two texts may be read to compare, and never as a source of rows: OpenStax "Anatomy and Physiology" and StatPearls.

## The file

```json
{
  "id": "walking",
  "name": "Walking",
  "about": "One stride of level walking at an easy pace, from the moment the right heel lands to its next landing. ...",
  "sources": {
    "perry": "Jacquelin Perry, Normal Gait, chapter 13 of the Atlas of Limb Prosthetics ..., 1992; read in ..., https://...",
    "thompson": "Dave Thompson, Muscle activity during the gait cycle, ..., https://..."
  },
  "strideSeconds": { "value": 1.1, "source": "builder: neither text gives the time of a stride; ..." },
  "phases": [
    { "id": "loading-response", "name": "Loading response: the heel has landed and the weight comes onto the leg", "from": 0, "to": 12, "source": "thompson: Loading Response (0 to 12 per cent of the cycle)" }
  ],
  "tracks": [
    {
      "joint": "knee",
      "axis": "flexion",
      "keys": [
        { "at": 0, "degrees": 3, "source": "perry: Stance, Initial Contact (0 to 5 degrees bent; the file takes 3)" },
        { "at": 12, "degrees": 15, "source": "perry: Stance, Loading Response, and Joint Motion (15 degrees)" }
      ]
    }
  ],
  "muscles": [
    {
      "name": "quadriceps, as the weight comes on",
      "parts": ["rectus femoris", "vastus lateralis", "vastus medialis", "vastus intermedius"],
      "active": [{ "from": 0, "to": 12 }],
      "does": "the knee bends a little under the body's weight and the four heads hold it back: they keep the leg from folding",
      "how": "lengthening",
      "source": "perry: Stance, Loading Response (restrain the knee's bending); thompson: Loading Response (eccentric)"
    }
  ],
  "notShown": [
    { "says": "The pelvis stands still. In a walking body it drops a little ...", "source": "perry: Functional Elements, Energy Conservation" }
  ]
}
```

### The stride and its two sides

- A stride is one whole cycle of the movement: from one event to the same event again. For walking: from the landing of the right heel to its next landing. Places in the stride are per cent, from 0 up to 100. 100 is 0 again.
- The file is written for the right side of the body. A track of a joint that the body has twice (`"hip"`) moves both: the right one by the file, the left one half a stride later. So the left heel lands at 50. Rows of muscles work the same way: a row marks the right leg's muscles in its stretches, and the left leg's half a stride later.
- A joint that the body has once (`"trunk"`, `"neck"`, `"jaw"`) is written for the whole stride, as it goes.
- A movement in which the two sides do not follow each other half a stride apart cannot be written yet. See "What a file cannot say".

### `sources`

Each text once, under a short key of small letters (`"perry"`). The value is the full citation: author, title, edition, publisher, year, where you read it, and one sentence on what its licence allows. Every other `source` in the file begins with one of these keys, a colon and a space, and then says where in the text the fact stands: the heading of the passage, the number of the table, the page. Several texts are joined with a semicolon.

The key `builder` is not listed and means "set by the builder". Use it where no text gives the value, and say why in the same string: `"builder: neither text gives the time of a stride; 1.1 seconds is set for an easy pace"`. The test accepts it for a key of a track, for a part of the stride and for the time of a stride. It does not accept it for a row of muscles: a row that no text carries is left out.

### `strideSeconds`

How long one stride takes at the speed of life. The play keeps this time on every machine.

### `phases`

The named parts of the stride. Together they must cover every place from 0 to 100 once, without a gap and without overlap. A part runs from `from` up to `to`; its end does not belong to it. `name` is what the panel shows: the term, a colon, and a plain sentence ("Midstance: the body passes over the standing foot"). `id` is small letters and hyphens.

### `tracks`

One track for one joint and one of its axes. `joint` is the joint's name without its side; `axis` is the name of the axis. The joints and axes of this model:

- `shoulder`: `flexion`, `abduction`, `medial rotation`
- `elbow`: `flexion`. `forearm`: `pronation`. `wrist`: `flexion`, `abduction`
- `clavicle`: `elevation`, `protraction`. `scapula`: `upward rotation`
- `fingers` (the four together), `thumb`: `flexion`, `abduction`
- `hip`: `flexion`, `abduction`, `medial rotation`
- `knee`: `flexion`, `medial rotation`. `ankle`: `dorsiflexion`. `sole`: `inversion`
- `toes` (the four small ones together), `big-toe`: `flexion`, `abduction`
- `trunk`, `neck`: `flexion`, `lateral flexion`, `rotation`. `jaw`: `opening`

The list in the data is `public/data/joints.json` (`joints[].id` and `axes`).

A key says: at this per cent of the stride the joint stands at this angle.

- `at`: 0 up to but not 100, in rising order. Do not write a key at 100: the curve closes by itself from the last key to the first.
- `degrees`: counted from the body as it stands, straight and upright. A positive number is the movement the axis is named after: `flexion` 60 is a knee bent by 60 degrees; `flexion` -10 at the hip is the thigh 10 degrees behind the upright; `dorsiflexion` -20 is the foot pointed down by 20. For the toes, `flexion` is curling down and a negative number is bending up.
- From where a text counts is not always from where the file counts. The file wants the part against the standing body: the thigh against the upright. A text may count the hip against a pelvis that leans forward, and not say so. Walking's chapter gave the hip 30 degrees at the landing; drawn so, the landing foot hung 10 centimetres above the floor. The floor is your check: if a foot that should stand hangs, or a foot that should swing stands, suspect the count before the curve, look for a text that states it, and ask the owner before you change a number.
- How far a joint goes is in its table, `src/content/movements/<joint>.json`: for each axis `forth.limit` (the positive direction) and `back.limit` (the negative one), in degrees. A key beyond them fails the test. If your text has the joint go further than the model, write the limit and say so in the key's source.
- A joint of this model may stand a little bent at rest (the knee by under two degrees, the elbow by 14). The app deals with that; you write the angles of a straight body.
- Between two keys the app draws a smooth curve that never goes beyond them. Two keys with the same angle give a flat stretch. If the text says where a joint stands in the middle of a part, write a key there; do not trust the curve to find it.
- Where the text gives a range ("0 to 5 degrees"), choose a value in it and say so in the source. Where two places of one text disagree, choose one and name the other.
- Where the text gives an angle and not the per cent, place the key yourself and say so: `"perry: Swing, Midswing (30 degrees at its end); the end of that part is set by the builder"`.

A joint or an axis that the model does not have is no mistake. Write the track with a field `says`: one sentence for the user about what a body does there. The app does not move it and puts the sentence under "Not shown". That is how the app tells a person that a joint cannot be moved.

### `muscles`

One row for a muscle or a group in one role. The same muscle may have several rows, with different names ("quadriceps, as the weight comes on", "quadriceps, before the landing"): what it does differs, and that is what a learner should see.

- `name`: as the list shows it. Unique in the file.
- `parts`: the model's names of the parts, without the side: `"rectus femoris"`, `"medial head of gastrocnemius"`. Each must exist once on the left and once on the right as a part of the group `muscle`. Find the names in `public/data/index.json` (`parts[].name`, with "left " or "right " in them), or search in the running app. If a text names a group ("the muscles in front of the shin"), write out its parts and say in `note` that the list is your reading.
- `active`: the stretches of the stride in which the row holds, for the right side, each `from` a per cent `to` a per cent. A stretch may run over the end of the stride: from 87 to 12.
- `does`: what the text says the muscle does there, in plain words, as a sentence without its full stop. Write for somebody who does not know the terms.
- `how`: only where a text says so. `"lengthening"`: the muscle works while it is drawn out; it brakes a movement and does not make it (texts say eccentric, restrains, decelerates, controls). `"shortening"`: it works and shortens (concentric). `"holding"`: it works without changing its length (isometric). Many muscles of a stride brake. A learner expects a working muscle to shorten, so say it in `does` as well: "the ankle points down while they pull the other way".
- `note`: where the texts disagree and whom the file follows; where you placed the end of a stretch yourself; what the text names differently.
- `source`: as above. A row that rests on one text alone, where another text of the file is silent or says otherwise, says so in `note`.

Ligaments are not marked in an animation.

### `notShown`

What a body does in this movement and the model cannot: one sentence each for the user, with its source. Be complete: a person who sees the drawing should not take its gaps for facts. For walking: the pelvis stands still, the body does not travel, the arms and the trunk do not move.

Two things the app does by itself, and the panel says so: the body stays on the spot, because the app never moves the view; and the whole body is lifted or lowered in every pose so that the lower foot stands on a floor. That lift is the app's reckoning, not a number of a text.

## What a file cannot say

- Two sides that are not half a stride apart (a jump with both legs, a throw with one arm).
- A movement that does not repeat.
- An angle that depends on another joint (the knee's turn, which the Move mode allows only while the knee is bent: a track for `knee` `medial rotation` is played without that rule).
- A pelvis that moves, a body that travels or leaves the ground.

If your movement needs one of these, say so and ask before you build it.

## Prove it

```
npm run check     # types, all tests, the build
npm run smoke     # the built site answers
npm run dev       # then open http://localhost:5173
```

Then look at it. In the page: "Move", then the button with your movement's name. Or open it at a place of the stride with a link, which is also how you show somebody what you saw:

```text
http://localhost:5173/#layers=skeleton,muscles&move=rest&stride=walking:35
```

From a script (the app is `window.ohb`):

```js
const app = await window.ohbReady;
await app.chooseAnimation('walking'); // switches the Move mode on, sets the body to the start of the stride
app.showStride('side');               // or 'front'; the only thing that moves the view
app.setStride(35);                    // per cent of the stride; stops the play
app.playStride(true);                 // and false to pause
app.setStrideSpeed(0.5);              // 1 is the speed of life
app.state().stride;                   // id, at, playing, speed, phases of both legs, the rows that work, lift, posesPerSecond
await app.chooseAnimation(null);      // leave it: the body goes back to rest
```

Step through the whole stride with the slider, from the side and from the front, and check against your text: does each joint stand where the text says at the named moments; does a foot stand on the floor in stance and clear it in swing; is each muscle marked where the text has it work, on both legs. Try a window 380 pixels wide and a wide one.

## Your handover

Say in it:

- the texts, and that you read each passage yourself in this session; which passages you could not read (figures, pages behind a refusal);
- how many keys and rows rest on a text and how many are set by the builder, and each of the latter by name;
- where the texts disagree and whom the file follows;
- what you looked at in the app, at which window sizes, and what you did not try;
- what the model does not show.

Nobody trained in anatomy checks these files before a user sees them. What you write is what the user reads.
