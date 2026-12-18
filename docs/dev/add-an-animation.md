# Add an Animation

A predefined movement of the Move mode, such as walking: the body goes through one stride again and again, a person can stop it and step through it with a slider, and the muscles that work at each place of the stride are marked. This page says how to add one. Read the [handbook](handbook.md) first: it says how to install and run the app, whose word each step needs, how to look at the result, and which documents name every movement and must name yours. For the file itself you need nothing else: no other page, and no knowledge of the code.

An animation is one data file and one line in a list. You do not change the code of the app. The other places that must name your movement, and which of them a test holds, are in the [handbook](handbook.md#what-to-bring-up-to-date).

Read first what an animation is and is not. It is a drawing from numbers that a named text gives, not a simulation. The app turns each joint to the angle the file gives for that moment; it knows nothing of forces, weight or balance. The muscles that are marked are the ones a text names, not ones the app works out.

## The pieces

- `src/content/animations/<id>.json`: your file. One file per movement. `walking.json` is the example to copy from; `running.json` is the example of a movement from measured curves, in which the body leaves the ground and one joint goes further than the model's. None of its tracks is written by hand: `tools/running/keys.mjs` writes the legs, the arms, the pelvis, the trunk and the neck from the curves in `tools/running/measures.json`, `tools/running/arm-measures.json` and `tools/running/trunk-measures.json` (`node tools/running/keys.mjs --write`), and `tests/running-keys.test.ts` fails when they are not what the tool gives. Walking's trunk and neck are written the same way by `tools/walking/trunk.mjs`, tested by `tests/walking-trunk.test.ts`. Do not change those keys by hand. `--write` and `--check` keep every track the tool does not write as it is (`mergedTracks`). The tool's way from a curve to keys: a key at every fifth per cent of the stride and at every turning point of the curve, and more keys until the app's curve through them lies within half a degree of the measured curve at every whole per cent. A new movement from measured curves needs its own such script and test; a movement from a text's named moments needs none.
- `src/content/animations.ts`: the list `ANIMATIONS` and the meaning of every field. Add your file there: one `import` line and its name in the list; what its place in the list decides is in the [handbook](handbook.md#what-to-bring-up-to-date).
- `tests/stride.test.ts`: checks every file of the list. The [handbook](handbook.md#install-and-run) says how to run it alone. A failure names the row or the key; some say only "expected 0 to be 1" after the name, which means: this part, or this place of the stride, was found that many times and should be found once. A file that passes is well formed. The test cannot tell whether your reading of the text is right.
- `tests/watcher.test.ts`: holds every file of the list, at every per cent, with the real meshes and the real mover, to what a watcher sees: no bone or muscle of an arm further inside the trunk, the pelvis or the legs than at rest, and no point of one leg inside the other; no point of a hand past the body's middle line; and the head within 2 degrees of facing forward and level, in the room for a file with a neck track and apart from the trunk's own bend for one without. It also turns each of the trunk's axes alone and checks that the bones go the way the axis is named. A failure means the drawing passes through itself, the hands cross, or the head is turned. A text whose hands cross, as running's do a little, cannot be drawn: "Not shown" names it.
- `src/model/stride.ts`, `src/app.ts`, `src/ui/move-panel.ts`: the curve, the play and the panel. A new file does not touch them. If your movement needs something they cannot do (below, "What a file cannot say"), that is a change of the code, and the [handbook](handbook.md#which-guide) says what to do before you make it.

## Before you write: the source

Every row of muscles, and every number that you do not set yourself, rests on a text; a number that you set is marked as `sources` below says.

- Whose word a new text, a fetch and a download need, which texts you may read, how you read them, and what you may copy: the [handbook](handbook.md), under [Whose word each step needs](handbook.md#whose-word-each-step-needs) and [Texts](handbook.md#texts).
- A data set (measured curves as files) whose licence asks for credit is named with its authors, its title, its address, its licence with the licence's address, and what you changed, in four places: your file's `sources`, `DATA-LICENSE.md`, `docs/data-sources.md` and the About dialog. In the About dialog that is a new item in the list `about-movements` in `index.html`, after the pattern of running's, and the dialog's sentences that name the movements whose angles or muscles come from such texts. The test of the credit, `tests/running-measures.test.ts` ("have their credit where the app and the repository credit their other sources"), knows running's two data sets alone; add yours beside them. Its own files stay in `.cache/`, which Git ignores.

## The file

A whole file that keeps every rule. Its texts and numbers are made up; the test of the movements reads it from this page and holds it to the rules that it holds every file of the list to. `walking.json` and `running.json` are the real ones.

```json
{
  "id": "made-up-step",
  "name": "A made-up step",
  "about": "A small step on the spot that no text describes, written for this page alone: its texts and its numbers are made up.",
  "sources": {
    "nobody": "Nobody, A Book That Does Not Exist, 1900, a made-up source for this page of the repository and for nothing else"
  },
  "strideSeconds": { "value": 1.2, "source": "builder: the made-up text gives no time; 1.2 seconds is set for an easy pace" },
  "phases": [
    { "id": "lift", "name": "Lift: the right thigh rises and comes down again", "from": 0, "to": 50, "source": "nobody: the first chapter, where the step begins" },
    { "id": "stand", "name": "Stand: the right foot carries the body", "from": 50, "to": 100, "source": "nobody: the first chapter, where the other foot lifts" }
  ],
  "tracks": [
    {
      "joint": "hip",
      "axis": "flexion",
      "keys": [
        { "at": 0, "degrees": 0, "source": "nobody: the first chapter, the thigh upright as the step begins" },
        { "at": 25, "degrees": 20, "source": "nobody: the first chapter, the thigh at its highest" },
        { "at": 50, "degrees": 0, "source": "nobody: the first chapter, the thigh upright again" }
      ]
    },
    {
      "joint": "knee",
      "axis": "flexion",
      "keys": [
        { "at": 0, "degrees": 5, "source": "nobody: the first chapter, the knee nearly straight" },
        { "at": 25, "degrees": 30, "source": "nobody: the first chapter, the knee bent as the thigh is highest" },
        { "at": 50, "degrees": 5, "source": "nobody: the first chapter, the knee nearly straight again" }
      ]
    }
  ],
  "muscles": [
    {
      "name": "hip flexors, lifting the thigh",
      "parts": ["iliacus", "psoas major", "rectus femoris"],
      "active": [{ "from": 0, "to": 25 }],
      "does": "they bend the hip and lift the thigh forwards",
      "how": "shortening",
      "source": "nobody: the second chapter, the muscles that lift the thigh"
    },
    {
      "name": "gluteus maximus, carrying the body",
      "parts": ["gluteus maximus"],
      "active": [{ "from": 25, "to": 75 }],
      "does": "it holds the hip of the standing leg straight under the body",
      "how": "holding",
      "source": "nobody: the second chapter, the muscle of the standing leg"
    }
  ],
  "notShown": [
    { "says": "The pelvis stands still. In the made-up text it tilts a little with each step, and gives no angle.", "source": "nobody: the third chapter, the pelvis" }
  ]
}
```

### `id`, `name`, `about`

`id` is small letters and hyphens (`marching-on-the-spot`), differs from the id of every other movement and every process (`src/content/processes.ts`), and is also the file's name, the word in a link and the word for `chooseAnimation`. `name` stands on the button. `about` is one or two sentences for the panel: what is played and from which texts.

### The stride and its two sides

- A stride is one whole cycle of the movement: from one event to the same event again. For walking: from the landing of the right heel to its next landing. Places in the stride are per cent, from 0 up to 100. 100 is 0 again.
- The file is written for the right side of the body. A track of a joint that the body has twice (`"hip"`) moves both: the right one by the file, the left one half a stride later. So the left heel lands at 50. Rows of muscles work the same way: a row marks the right leg's muscles in its stretches, and the left leg's half a stride later. A row of an arm counts in the stride of the leg on its own side: the right arm's stretches are in the right leg's stride.
- This holds for the arms too, and a text often gives an arm by the leg of the other side. Work out the right arm's moments. "The arm is furthest forward when the thigh of the other side is highest", with the right thigh highest at 75: the left thigh is highest at 25, so the right arm is furthest forward at 25 and furthest back at 75.
- A joint that the body has once (`"trunk"`, `"neck"`, `"jaw"`, `"pelvis"`) is written for the whole stride, as it goes.
- A movement in which the two sides do not follow each other half a stride apart cannot be written yet. See "What a file cannot say".

### `sources`

Each text once, under a short key of small letters only, one word (`"perry"`); the citation is more than 60 characters long. The panel shows the key to the user, with a capital, as the text's name ("Perry: Stance, Midstance"), so take the author's surname or a word of the title. Where a text names no author or publisher, say so in the citation. The value is the full citation: author, title, edition, publisher, year, where you read it, and one sentence on what its licence allows. Every other `source` in the file begins with one of these keys, a colon and a space, and then says where in the text the fact stands, in more than ten characters: the heading of the passage, the number of the table, the page. Several texts are joined with a semicolon.

The key `builder` is not listed and means "set by the builder". Use it where no text gives the value, and say why in the same string: `"builder: neither text gives the time of a stride; 1.1 seconds is set for an easy pace"`. The test accepts it for a key of a track, for a part of the stride, for the time of a stride and for an entry of `notShown`. It does not accept it for a row of muscles: a row that no text carries is left out.

### `strideSeconds`

How long one stride takes at the speed of life: more than 0.2 and less than 5 seconds. The play keeps this time on every machine. Where no text gives it, it is yours to set: `builder`, with the sentence that no text gives it. Play it at "As in life" and change it until it does not look hurried or slowed; that is all the ground it has, and the source says so. If you cannot look at the app, choose it from what the text says of the pace and say in the source that it was set without a look; it is then one of the things you could not look at ([handbook](handbook.md#look-at-what-you-made)).

### `ground`, only for a body that leaves the ground

```
"ground": { "from": 0, "to": 36, "source": "..." }
```

Leave it out for a movement in which a foot is always on the ground, as in walking: then the lower foot carries the body at every place, and that is all the app needs.

Write it for a movement with a time in the air. It says from which per cent to which the right foot is on the ground; the left follows half a stride later, like everything else. It needs a source like any number: a text or a measure that says when the foot leaves. Where neither foot is on the ground, the app lets the body follow the arc of a free fall: from the height it had when the one foot left to the height it has when the other lands, in the true time between them, which the app works out from `strideSeconds`. The arc is the app's reckoning and the panel says so. No foot is drawn under the floor: where the arc would put one there, the foot's own height wins.

Under the slider the panel then says in words which foot is on the ground, or "No foot on the ground".

The test fails for a `ground` in which the foot is on the ground for half the stride or more: then nothing floats and the field says nothing.

### `phases`

The named parts of the stride. Together they must cover every place from 0 to 100 once, without a gap and without overlap. A part runs from `from` up to `to`; its end does not belong to it. `name` is what the panel shows: the term, a colon, and a plain sentence ("Midstance: the body passes over the standing foot"). `id` is small letters and hyphens. The panel puts the leg before it ("Right leg: midstance: ..."), so word the name as a part of one leg's stride, also where arms move. Where the text has no terms, choose plain ones and say in the part's source that the word is yours.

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

The pelvis is not in that list and has no table: it is no joint of the Move mode. A file turns it all the same, with a track of `pelvis` and the axis `tilt` (its front down, the body leaning forward), `list` (its right side down) or `rotation` (its right side forward). The app turns the whole body by it, about the middle point between the two hip joints, so the legs' angles are counted against the pelvis (`src/model/pelvis.ts`). Running's file tilts it; walking's leaves it still.

A key says: at this per cent of the stride the joint stands at this angle.

- `at`: 0 up to but not 100, in rising order. Do not write a key at 100: the curve closes by itself from the last key to the first.
- `degrees`: counted from the body as it stands, straight and upright. A positive number is the movement the axis is named after: `flexion` 60 is a knee bent by 60 degrees; `flexion` -10 at the hip is the thigh 10 degrees behind the upright; `dorsiflexion` -20 is the foot pointed down by 20. For the toes, `flexion` is curling down and a negative number is bending up.
- From where a text counts is not always from where the file counts. The file wants the part against the standing body: the thigh against the upright. A text may count the hip against a pelvis that leans forward, and not say so. Walking's chapter gave the hip 30 degrees at the landing; drawn so, the landing foot hung 10 centimetres above the floor. The floor is your check: if a foot that should stand hangs, or a foot that should swing stands, suspect the count before the curve, look for a text that states it, and ask the owner before you change a number.
- How far a joint goes is in its table, `src/content/movements/<joint>.json`: the list `pairs`, one entry for each axis, with `axis`, `forth.limit` (the positive direction) and `back.limit` (the negative one), in degrees. A key beyond them fails the test. If your text has the joint go further than the model, write the limit and say so in the key's source. Only a measure may go further, only with the owner's yes, and only where the track says so: below, "A track that goes further than the joint".
- A joint of this model may stand a little bent at rest (the knee by under two degrees, the elbow by 14). The app deals with that; you write the angles of a straight body.
- One rest angle the app does not take off: this model's upper arm stands 11.0 degrees out from the trunk at rest, measured on the line from the middle of the shoulder's ball to the middle of the elbow, and `joints.json` holds no bend at rest for the shoulder. A text that counts the arm's abduction from the arm along the trunk is written less 11.0: walking's 6.4 from Kahn is -4.6 in the file, and the key's source says so.
- The trunk's angle is spread over the spine's 17 pins, so a text's line through the trunk does not turn by the file's degrees. Measure, in the page, the line that the text measures on this model, at rest and at a few angles, and write the factor in the key's source as yours: walking's line from the back of the third thoracic vertebra to the top of the breastbone, Ceccato's thorax, turns 0.945 degrees for each degree of the file, so his 1.5 is 1.6 in the file (`tools/walking/trunk.mjs`, `THORAX_PER_DEGREE`). The head goes with the trunk while the neck is at rest. Running and walking hold it with a neck track that their tools work out with the app's own spine (`tools/running/keys.mjs`, `neckTracksOf`; `tools/walking/trunk.mjs`, `neckTrack`), by the owner's rule in goal 12; a neck track of your own needs the owner's yes. A trunk that moves at every pose costs about what a still one does, since goal 12 bends the spine on the graphics card.
- A track has at least two keys. A joint that keeps one angle through the whole stride ("the elbows stay bent by 90 degrees") gets two keys with that angle at any two places, and the source says that the places only carry a flat line.
- A fact that holds over a stretch ("in the air the ankle is pointed down by 10 degrees") gets a key at each end of the stretch. Where the text does not say where the stretch begins and ends, you place the ends and say so, and you check them by the floor (below, "Prove it"): a foot pointed down too early goes through the floor.
- Between two keys the app draws a smooth curve that never goes beyond them. Two keys with the same angle give a flat stretch. If the text says where a joint stands in the middle of a part, write a key there; do not trust the curve to find it.
- Where the text gives a range ("0 to 5 degrees"), choose a value in it and say so in the source. Where two places of one text disagree, choose one and name the other.
- Where the text gives an angle and not the per cent, place the key yourself and say so: `"perry: Swing, Midswing (30 degrees at its end); the end of that part is set by the builder"`.

### A track that goes further than the joint

The rule is the one above: hold the joint at the model's limit and say so in the key's source. Walking does: its text less its count has the thigh 20 degrees behind the upright, the model's hip goes 17, and the key says 17 and why.

A track may pass a limit only when both of these hold, and only after the owner has said yes to that track. Ask before you build it, with the numbers; do not decide it yourself and report it afterwards.

- The keys beyond the limit are a measure: numbers of measured people that you read from a table or a data set. A number in a sentence of a text ("about 20 degrees", "10 degrees beyond straight") is no measure in this sense: hold the joint at the limit, as walking does.
- Holding the keys at the limit would draw something that the same measure contradicts, and you can say what, with numbers from the floor check (below, "Prove it").

One track passes a limit today: running's ankle, on the owner's word of 2026-12-09. Running's hip passed one too until goal 12. The two are not the same case.

- The ankle is the plain case. It was drawn up by 23.5 degrees in the mean of 39 runners, and the model's ankle goes 13. Held at 13, the heel stood 18 to 46 millimetres off the floor from 12 to 21 per cent of the stride, where the measured angles have the foot stand flat. With the pass it still stood 17 to 23 millimetres off: the pass made the fault smaller and did not remove it, and the file says so under `notShown`. Since goal 13 the legs are one runner's, whose ankle goes up by 24.2, and the heel stands 8 to 13 millimetres off in the middle of stance.
- The hip was not a pattern to copy. Its measure alone stays inside the limit: 6.5 degrees behind against the pelvis in the 39 runners' mean, and 8.5 in the one runner's of goal 13. Until goal 12 the file took a count of 14 degrees off it for the pelvis's lean, a number set by the builder and not measured, and only so did the thigh go 20.5 behind where the model's hip goes 17. The owner allowed it for running, where the count was needed for the floor. Since goal 12 the pelvis tilts by one runner's measured lean. Since goal 13 the legs are that runner's, and the count is 7.01: his pelvis's lean as his study counts it, 13.51 degrees forward on the mean, less the lean that is drawn, 6.5 by his markers. It is worked out from his measures and is no measure itself. The hip's least angle against the tilted pelvis is 15.5 behind, inside the limit, and the track has no `beyond`. Do not take a count as leave to pass a limit by a number of your own.

A track that passes says so in a field `beyond`, and the test holds it to what it says. This is the ankle's track, cut to two of its 27 keys; the whole track is in `running.json`:

```json
{
  "joint": "ankle",
  "axis": "dorsiflexion",
  "beyond": {
    "direction": "forth",
    "degrees": 11.2,
    "says": "Ankle: while the weight is on the foot the ankle is drawn up by up to 24.2 degrees, 11.2 more than this model's ankle goes by its slider (13), from 10 to 25.5 per cent of each leg's stride. The 24.2 are one measured runner's, the mean of his strides at two speeds; the slider's 13 are a reference value for how far the joint goes. Why the runner's ankle goes further than the reference value is not established here.",
    "source": "hamner: one runner, subject 01, the mean of both legs' strides at 3 and 4 m/s; the ankle's most is 24.17 degrees at 18 per cent, as the study counts it; the pass is allowed on the owner session's word of 2026-12-09, kept in its approval of goal 13's plan on 2026-12-18"
  },
  "keys": [
    { "at": 15, "degrees": 22.2, "source": "hamner: one runner, subject 01, the mean of both legs' strides at 3 and 4 m/s, the ankle at 15 per cent of the stride: 22.18 degrees, the foot drawn up above zero, by the study's ankle angle" },
    { "at": 18, "degrees": 24.2, "source": "hamner: one runner, subject 01, the mean of both legs' strides at 3 and 4 m/s, the ankle at 18 per cent of the stride: 24.17 degrees, the foot drawn up above zero, by the study's ankle angle" }
  ]
}
```

- `direction`: which limit the track passes. `forth` is the direction the axis is named after, the positive numbers; `back` is the other. A track passes one limit, not both.
- `degrees`: by how many degrees it passes that limit at most: the furthest key less the limit, to a tenth of a degree, as a number and not in quotes. The test fails a track that goes further than the limit plus this number, one whose number is more than its keys do, and one that says it passes and does not.
- `says`: the line for the user, which the panel shows under "Further than the sliders go". Begin with the joint's name. Say how far the joint goes in the movement, how far the model's slider goes, where in the stride (by half per cents, the steps of the stride's slider), and why the two differ, as far as your source bears a reason. Where it bears none, say that the reason is not established. Do not offer a reason of your own as a fact; where a number of yours is part of it, as the hip's count is, say in the line that it is yours and not measured. The test asks only that the line has more than 80 letters and holds the number of `degrees` as the field has it; whether it is true and plain, a person reads.
- `source`: on what the pass rests, as every source: a key of `sources`, a colon, and where the measure stands, and when the owner allowed the pass. It does not begin with `builder`.
- Every key beyond the limit cites a text or a data set. A key that is "set by the builder" alone never passes a limit: the test fails a key beyond the limit whose source begins with `builder:`, and it fails every key beyond a limit in a track without `beyond`. The test reads the first word of the source only. A key that names a data set and then a number of the builder's, as each of running's hip keys does ("... less the count of 7.01 degrees: his pelvis's lean less the drawn lean ..."), would pass the test beyond a limit; whether it may stand is the owner's decision, not the test's.
- A track of a joint that the model lacks (below) carries no `beyond`: it is not drawn, so it passes nothing.

In the handover, name every track that passes a limit, with its number, what it rests on, and the owner's word for it. The owner said yes to running's ankle and, until goal 12, its hip, and to no other.

### What the model lacks: three cases

A text will have the body do things this model cannot. Which of three things you do depends on what the text gives.

1. The text gives angles for a joint or an axis that the model does not have (a single finger). Write a track all the same, with a field `says`: one sentence for the user about what a body does there. Name `joint` and `axis` in plain words (`"little finger"`, `"flexion"`) and write the keys as the text gives them, at least two; a positive number is the movement the axis is named after. The app moves nothing and puts the sentence under "Not shown"; the keys keep the text's numbers for the day the model can. A joint without a side is taken as it stands, not twice. If the model does have the joint and the axis, the track is played and `says` is not shown: `walking.json` carries one on the toes in case a model lacks them.
2. The body does something that the drawing does not, and the text gives no angle for it, or it is this app's own doing (the body does not travel; a muscle whose times no text gives is not named). Write an entry of `notShown`.
3. The movement makes no sense without the thing (a jump without leaving the ground). That is the list under "What a file cannot say".

The pelvis is no longer one of these cases when the text gives its angle: a track of `pelvis` with `tilt`, `list` or `rotation` is played (above, after the list of joints). A `pelvis` track with another axis is case 1. "The pelvis drops a little", with no number, is case 2, a `notShown` entry, as walking's is.

### `muscles`

One row for a muscle or a group in one role. The same muscle may have several rows, with different names ("quadriceps, as the weight comes on", "quadriceps, before the landing"): what it does differs, and that is what a learner should see.

- `name`: as the list shows it. Unique in the file.
- `parts`: the model's names of the parts, without the side: `"rectus femoris"`, `"medial head of gastrocnemius"`. Each must exist once on the left and once on the right as a part of the group `muscle`, for a row of the trunk too. A part that the model has once, in the middle, or on one side only (the linea alba, the spinalis) cannot stand in a row: name it under `notShown`. Find the names in `public/data/index.json` (`parts[].name`, with "left " or "right " in them), or search in the running app. If a text names a group ("the muscles in front of the shin", "the hamstrings", "iliopsoas") and not its parts, do not fill the list from memory. Take it from this app: the tables of the joints, `src/content/movements/<joint>.json`, name the parts of many groups in their rows (`parts`), and so do the rows of an earlier animation. Write those parts and say in `note` which table or file the list is from. If the app has the group nowhere, ask the owner.
- `of`: what the row is of. Leave it out for a leg. `"arm"`: a row of an arm, listed under "Right arm" and "Left arm". `"trunk"`: a row of the trunk, listed under "Trunk, right side" and "Trunk, left side", each in that side's stride.
- `bothSides`: only with `"trunk"`, and only `true`: the row works on both sides at once, in the right leg's stride, and is listed once, under "Trunk". The test refuses it for a leg or an arm. Such a row is not played again half a stride later, so write the stretches of both sides in `active`, as running's belly row does with 0 to 36 and 50 to 86.
- `active`: the stretches of the stride in which the row holds, for the right side, each `from` a per cent `to` a per cent. A stretch may run over the end of the stride: from 87 to 12.
- `does`: what the text says the muscle does there, in plain words, as a sentence without its full stop. Write for somebody who does not know the terms.
- `how`: only where a text says so. `"lengthening"`: the muscle works while it is drawn out; it brakes a movement and does not make it (texts say eccentric, restrains, decelerates, controls). `"shortening"`: it works and shortens (concentric). `"holding"`: it works without changing its length (isometric). Many muscles of a stride brake. A learner expects a working muscle to shorten, so say it in `does` as well: "the ankle points down while they pull the other way".
- `note`: where the texts disagree and whom the file follows; where you placed the end of a stretch yourself; what the text names differently.
- `source`: as above. A row that rests on one text alone, where another text of the file is silent or says otherwise, says so in `note`.

Ligaments are not marked in an animation.

At every place of the stride at least one row must hold, on either side, and a test asks for it; a row of the trunk on both sides counts once, in the right leg's stretches. The reason is the model's look: while something is marked it draws every other soft part see-through, and where nothing is marked it draws the body solid, so a stretch without a row makes the whole body switch its look, and since the left leg follows half a stride later, at least four times in every stride. If your texts name no muscle for a stretch, do not invent a row: the app must then first learn to keep the look, which is a change of the code, and the [handbook](handbook.md#which-guide) says what to do before you build it. Where a muscle's mark ends although the muscle still works, as with running's quadriceps in the push, say that under `notShown`: a learner reads a missing mark as a resting muscle.

### `notShown`

What a body does in this movement and the model cannot: one sentence each for the user, with its source. Be complete: a person who sees the drawing should not take its gaps for facts. For walking: the pelvis stands still, the body does not travel, the trunk's bend to the side is not drawn, nor the arm's turn and its small swing sideways; the muscles of the arm and the shoulder other than the deltoid are not marked; the head rocks with the trunk. For running: the hip is drawn 7.01 degrees further back than his study counts it, a number worked out from his measures; the body's height is the app's and fits his force poorly; the ankle turns about this model's axis, not his, and the sole and the toes, which his model holds still, are the app's; the head is held by the neck, by this app's rule; the muscles were timed on other runners' strides; the body runs on the spot.

Two things the app does by itself, and the panel says so: the body stays on the spot, because the app never moves the view; and the whole body is lifted or lowered so that the lower foot stands on a floor while a foot is on the ground; in a float the body follows the arc of a free fall from where it left to where it lands. That lift is the app's reckoning, not a number of a text.

## What a file cannot say

- Two sides that are not half a stride apart (a jump with both legs, a throw with one arm). A row of the trunk can say both sides at once (`bothSides`); a track cannot.
- A movement that does not repeat.
- An angle that depends on another joint (the knee's turn, which the Move mode allows only while the knee is bent: a track for `knee` `medial rotation` is played without that rule).
- A body that travels. (One that leaves the ground can be said: `ground`, above.)

Each of these is a change of the code, not of a file: the [handbook](handbook.md#which-guide) says what to do before you build it. A pelvis that moves is not on this list: a file moves it with a `pelvis` track (above, after the list of joints).

## Prove it

Run the checks and start the app as the [handbook](handbook.md#install-and-run) says, and look at it as it says under "[Look at what you made](handbook.md#look-at-what-you-made)". In the page: "Move", then the button with your movement's name, then "From the side". Or open it at a place of the stride with a link, which is also how you show somebody what you saw: the address that `npm run dev` printed, followed by

```text
#layers=skeleton,muscles&move=rest&stride=walking:35
```

From a script (the app is `window.ohb`):

```js
const app = await window.ohbReady;
await app.chooseAnimation('walking'); // switches the Move mode on, sets the body to the start of the stride
app.showStride('side');               // or 'front'; the only thing that moves the view
app.setStride(35);                    // per cent of the stride; stops the play
app.playStride(true);                 // and false to pause
app.setStrideSpeed(0.5);              // 1 is the speed of life
app.state().stride;                   // see below
await app.chooseAnimation(null);      // leave it: the body goes back to rest
```

Of these calls, `chooseAnimation` is the one that waits (`await`): it resolves when the body stands in the first pose. When the numbers of the state are true, and when the picture and the page's text follow, is in the [handbook](handbook.md#look-at-what-you-made). `state().stride` holds what an eye cannot judge:

- `pose`: the angle of every joint that the file moves, at this place, in degrees from the standing body: `{ joint: "right-hip", axis: "flexion", degrees: 20 }`. Compare it with your text at each named moment. An eye tells 85 degrees from 0, not from 90.
- `working`: the rows that hold here. A leg's row by its side, `"right soleus and gastrocnemius"`; any other by its heading in the panel, `"Right arm: deltoid, swinging forward"`, `"Trunk: erector spinae"`, `"Trunk, left side: external oblique"`. `marked`: the names of the parts that are marked. Deep muscles are hidden behind others in the picture; this list is how you know they are marked.
- `clearance`: how high the lowest point of each foot is above the floor, in metres: `{ right: 0, left: 0.031 }`. The foot that stands has 0.
- `lift`: by how much the app lifted the whole body so that the lower foot stands on the floor, in metres; below zero it lowered it. In a float it is the height of the arc.
- `onGround`: the sides whose foot is on the ground as your file says it: `["right"]`, and `[]` in a float. With no `ground` in the file it is always both.
- `beyond`: the tracks that go further than the model's joint does, as the file says it: `"ankle dorsiflexion forth 10.5"`. Empty for a file that stays within the limits.
- `phases`, `at`, `playing`, `speed`, `posesPerSecond`.

The floor is the check that finds what a look does not. Read `clearance` at every per cent of the stride:

```js
const rows = [];
for (let at = 0; at < 100; at++) { app.setStride(at); const c = app.state().stride.clearance; rows.push(`${at}: right ${Math.round(c.right * 1000)} mm, left ${Math.round(c.left * 1000)} mm`); }
rows.join('\n');
```

A foot should be at 0 for as long as your text has it on the ground and above 0 while it swings. In a float both feet should be above 0; a foot at 0 there is one that the arc would have put under the floor, and it tells you that the angles or the time of the float are off. A foot that should stand and hangs, or that should swing and is at 0, is a fault: of a key's place (a foot pointed down before it left the floor), or of the count (above, under `tracks`: "From where a text counts"). Where the pelvis stands still, as in walking, a few millimetres are not a fault; centimetres are. Running's pelvis tilts, and the same holds there.

Then step through the whole stride with the slider, from the side and from the front, and look for what numbers do not show: a limb that passes through another, a foot turned oddly, a mark on the wrong leg. At both window sizes of the [handbook](handbook.md#look-at-what-you-made) nothing may run over the side, and after "From the side" and after "From the front" no part of the body lies under the legend.

## Your handover

The [handbook](handbook.md#your-notes-and-your-handover) says what every handover holds. A movement adds:

- how you count what rests on a text and what you set: keys and rows, by the first word of the source; a key with the text's angle at a place you set counts as the text's, and you give the number of those too. A key that carries a number of yours on top of the text's, as running's 24 keys of the hip's bend carry the count of 7.01 degrees, is counted apart, with that number named;
- where the texts disagree and whom the file follows;
- every track that passes a limit of the model's joint, with its number and what it rests on.
