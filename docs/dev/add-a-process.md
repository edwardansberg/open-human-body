# Add a Process

A process of the body in the Move mode, such as quiet breathing: something the body does in a round that repeats. A person chooses it under "Processes", plays it, stops it and steps through it with a slider; the parts that the text names stand out, and the parts at work in each part of the round are marked. This page says how to add one. It covers what the four processes of the app needed: quiet breathing, a deep breath, the heart's beat and "After a meal". Read the [handbook](handbook.md) first: it says how to install and run the app, whose word each step needs, how to look at the result, and which documents name every process and must name yours.

A process is one data file. You write the file, add one line to a list, run two commands, and look at the result. You do not change the code of the app. You do bring up to date the texts that name every process: the README, the help dialog in `index.html` and the scripting page; `tests/docs.test.ts` fails until they name yours.

Read first what a process is and is not. It is a drawing from what a named text says, not a simulation. The app moves named parts along a straight line, turns them as stiff pieces about a hinge, or shrinks them toward their own middle, by a number that goes through the round, and lets other parts follow them. It knows nothing of pressure, flow or force. The parts that are marked are the ones a text names, not ones the app works out.

## The pieces

- `src/content/processes/<id>.json`: your file. One file per process. `breathing.json` is the example of a real one; `deep-breath.json` is the one with parts that turn.
- `src/content/processes.ts`: the list `PROCESSES` and the meaning of every field. Add your file there: one `import` line and its name in the list. The order of the list is the order of the buttons.
- `tests/process.test.ts`: holds every file of the list to the rules below. You change it only to add what is yours alone: the list of the parts that your text names (below, "Before you write").
- Read, not changed: `src/model/process.ts`, the rules and their words; `public/data/index.json`, the model's parts with their names and layers.

## Before you write

Every row and every number needs a text that says it, and you must have read that text yourself, in this session. Do not write from memory, however sure you are.

- Whose word a new text, a fetch and a download need, which texts you may read, and what you may copy: the [handbook](handbook.md), "Whose word each step needs" and "Texts". When you ask for a new text, name its author, title, year, where it can be read, and what its licence allows. Take facts only, in your own words.
- Gray's book is the textbook; StatPearls may stand beside it for what it says. Any other text needs the owner's word first: "After a meal" takes most of its rows from a review of today (`dimitriadis` in its file), read on the owner's word.
- Before you write a row, list the parts that your text names, with the places in the text, and save the list in your notes: a file of your own outside `src/` and `public/`, which the [handbook](handbook.md) says where to keep. Then write that list into a test from the model's names, as `tests/process.test.ts` does for quiet breathing: every part that the text names and the model has stands under `takesPart`. Written first, the list cannot be fitted to the file afterwards. A named part that your drawing cannot show at work may stay out of `takesPart` only on the owner's word, as the chest's muscles of the deep breath do: it then stands in a row in words, see `rows`, and the test says so.
- Find the model's names in `public/data/index.json`. A name is written as the model has it, with the side: `inferior lobe of left lung`.

## The file

A whole file that keeps every rule. Its texts and numbers are made up; a test reads it from this page.

```json
{
  "id": "made-up-breath",
  "name": "A made-up breath",
  "about": "A small process that no body has, written for this page alone: its texts and its numbers are made up.",
  "sources": {
    "nobody": "Nobody, A Book That Does Not Exist, 1900, a made-up source for this page of the repository and for nothing else",
    "someone": "Someone, A Text of Today That Does Not Exist, 2020, a made-up source for this page of the repository and for nothing else"
  },
  "round": { "word": "breath", "seconds": 4, "source": "nobody: the first chapter, where the time stands" },
  "phases": [
    { "id": "down", "name": "Going down: the sheet sinks", "from": 0, "to": 40, "source": "nobody: the first chapter, second paragraph" },
    { "id": "back", "name": "Coming back: nothing works", "from": 40, "to": 100, "source": "nobody: the first chapter, third paragraph" }
  ],
  "takesPart": [
    { "name": "The sheet", "parts": ["diaphragm"], "source": "nobody: the second chapter, where the sheet is named" },
    { "name": "The lower lobes", "parts": ["inferior lobe of left lung", "inferior lobe of right lung"], "source": "nobody: the second chapter, where the lobes are named" },
    {
      "name": "The lowest ribs",
      "parts": ["left twelfth rib", "right twelfth rib"],
      "seeThrough": "Drawn see-through, so that the sheet behind them is seen.",
      "source": "nobody: the second chapter, where the ribs are named"
    }
  ],
  "rows": [
    {
      "name": "The sheet",
      "parts": ["diaphragm"],
      "active": [{ "from": 0, "to": 40 }],
      "does": "pulls itself flat and goes down, as the made-up book says",
      "source": "nobody: the third chapter, on the sheet"
    },
    {
      "name": "The lowest ribs",
      "parts": ["left twelfth rib", "right twelfth rib"],
      "active": [{ "from": 40, "to": 100 }],
      "does": "by the made-up book of 1900: push the sheet back up",
      "marks": false,
      "today": { "says": "The made-up text of today says that the sheet comes back by itself and names no part for it", "source": "someone: the chapter on coming back" },
      "note": "Not marked, and not given as a fact.",
      "source": "nobody: the third chapter, on the ribs"
    }
  ],
  "curves": [
    {
      "id": "depth",
      "says": "How far the breath has gone: 0 at its start, 1 at its deepest.",
      "keys": [
        { "at": 0, "value": 0, "source": "nobody: the fourth chapter, the start" },
        { "at": 40, "value": 1, "source": "nobody: the fourth chapter, the deepest place" }
      ]
    }
  ],
  "changes": [
    {
      "kind": "shift",
      "curve": "depth",
      "parts": ["diaphragm"],
      "direction": "down",
      "millimetres": 10,
      "held": { "by": ["left twelfth rib", "right twelfth rib"], "from": 4, "to": 30, "source": "builder: made up for this page, as the rest of the file" },
      "says": "The sheet goes down by 10 millimetres; where it lies at the lowest ribs it stays with them.",
      "source": "nobody: the fourth chapter, how far the sheet goes"
    },
    {
      "kind": "follow",
      "parts": ["inferior lobe of left lung", "inferior lobe of right lung"],
      "after": ["diaphragm", "left twelfth rib", "right twelfth rib"],
      "says": "The lower lobes follow the sheet under them, point by point. This is drawn, not measured.",
      "source": "builder: drawn and not measured; made up for this page"
    }
  ],
  "layers": ["skeleton", "muscles", "organs"],
  "frame": { "name": "the chest", "parts": ["diaphragm", "inferior lobe of left lung", "inferior lobe of right lung"] },
  "notShown": [{ "says": "Everything: this breath is made up, and no body does it.", "source": "builder: made up for this page, as the rest of the file" }]
}
```

In the panel, the rows of the part of the round that plays stand open. "Takes part", "How it is drawn", "Not shown" and the sources stand folded under their headings until a learner opens them, so write each of them to be read on its own.

### `id`, `name`, `about`

The id is small letters, with hyphens between words, and no movement or process has it yet: it is the key of the link. The name is what the button shows. `about` says in one or two sentences what is played and from what.

### `sources`, and how a line names one

Each text once, under a short key of small letters, named in full: author, title, year, where it is read, its licence. Every line that needs an origin then begins with a key, a colon and the place in the text: `gray: p. 407, the quiet breath`. The key `builder` is not listed. It means "set by the builder", and after it you say why: `builder: drawn and not measured`.

What needs a text and can never be the builder's: every entry of `takesPart`, every row, and a row's `today`. What may be the builder's, said plainly: a key of a curve, a change, the two distances of `held` and `reach`, a line under `notShown`.

### `round`

`word` is what one round is called, in small letters: "breath", "beat". `seconds` is how long the round is played at the first speed, more than 0.2 and at most 60, with its source. If life's time is another, as for something that takes hours, add `life`: life's time in words. The first speed is then not called "As in life".

### `phases`

The named parts of the round, each from a per cent to a per cent, with its source. Every place of the round lies in exactly one. A name reads "Breathing in: the diaphragm draws the lungs down": a term, a colon, plain words. A part that ends at 43 does not hold at 43: the next one begins there.

### `takesPart`

The parts that your text names, in groups with a name for the panel. They are drawn solid in their own colour through the whole round, and everything else is drawn see-through, the bones too. A group with `seeThrough` is drawn see-through like the rest, and the panel shows the line with its name: say why. Use it for what would hide the parts that matter: a sheet of muscle around the whole chest, the ribs in front of the lungs.

### `rows`

A part that works in a stretch of the round: its name for the list, the model's parts, the stretches in per cent, what the text says it does, and the place in the text. Its parts are marked while it holds: drawn solid in the colour of the mark, whatever else the file says of them, a group with `seeThrough` and a part with a colour of `colours` included. When the row stops holding, they are drawn again as the file says. Every part of a row stands under `takesPart`.

- `marks: false`: the row is named in the list and its parts are not marked. The `note` says why.
- An empty `parts` list: a row in words. The list shows it as "Named, not marked", nothing is drawn for it, and it needs a `note` that says why. Seven rows of the deep breath are such rows, and the two rows of the body's fat in "After a meal".
- `mark`: `"takes up"` or `"gives out"`, where the row's text has the part take something up or store it, or give something out. The part is then drawn in that mark's colour, and the list and the legend name each mark that your file uses. Write into `does` everything that your text has the part take or give there, and read the mark from those words, not from what you know of the organ. A row whose words have neither, or both, has no `mark` and is a part at work. Storing means what the body will use: a part that only holds the meal for a time, as the stomach does, is a part at work, on the owner's word of 2026-12-16, and its note says so. A row with `marks: false` may carry a mark: the list and the legend name it, and nothing is drawn in it. A test holds your file to three things: two rows that mark the same part at the same place carry the same mark, and a row without a `mark` counts there as a part at work; a row with `today` has no `mark`; and a file with `colours` has no `mark` at all, because the colours of the two lie too near each other.
- `today`: a text of today does not say what the row's text says. Give what it says, in your words, and where. The row then carries the mark "1918 and today differ" and is not shown as a part at work. Do not settle such a difference yourself, and do not leave it out.
- `note`: what the drawing leaves out of the row, or why it marks nothing. Three sentences at most: a learner reads it in the panel. The weighing of the texts belongs in your notes, not here.
- A stretch needs the text too. If your text does not say when in the round a part works, say so in the note.

### `curves`

A number that goes through the round, for the changes to follow: "how far the breath has gone in". It has an id of small letters, a line that says what the number is, and at least two keys in rising order: a per cent, a value, a source. Between the keys the app draws a smooth curve, closed over the end of the round, that never goes beyond two neighbouring keys. The numbers at the keys are the text's; the curve between them is the app's, and the panel says so.

### `changes`

What the drawing moves, in the order in which it is worked out. A change that follows a part, or is held by one, comes after every change that moves that part. The geometry of every change is `src/model/changes.ts`, and `tests/changes.test.ts` runs each on plain arrays of points; `src/app.ts` works them out with it, and the viewer only draws the points it is given.

- `shift`: the parts go along a straight line, `up`, `down`, `forward`, `backward`, `left` or `right` as the body stands, by `millimetres` where the curve stands at 1, more than 0 and at most 300. With `held`, a part that is fastened at its edge keeps that edge: its points within `from` millimetres of the parts named under `by` stay with them, its points farther away than `to` go the whole way, and between the two the way grows smoothly; `from` is 0 or more, and `to` larger than `from` and at most 500.
- `follow`: each point of the parts goes with the nearest points of the parts named under `after`. A leading part that no change moves holds its neighbours where they are: name the bones that a soft part lies at, and it stays at them. With `whole: true` the parts go as one stiff piece. With `reach`, the following fades with the distance from the leading parts, from `from` to `to` millimetres, `from` 0 or more and `to` larger and at most 500, with a `source` of its own; a part that goes whole has no `reach`.
- `turn`: each part turns as one stiff piece about a line through its own hinge, by its angle where the curve stands at 1. `hinge` says where the part is hinged: the middle of its own points that lie within `within` millimetres of the parts named under `by`, at rest, more than 0 and at most 50; a part with no point so near is hinged at its nearest point. Name there what the part is joined to, and only parts that no change moves: the hinge is found at rest, the turned part does not go with what it is hinged at, and a rib's hinge is at the vertebrae. The part turns about its hinge where that lies after the changes before this one, so a part may be shifted and then turned. The sense of the turn is taken from the part at rest. `about` is the way in which the line runs, as the body stands, and `far` is the way in which the part's point farthest from its hinge sets out: with these two the file never has to say which way round a left and a right part turn. `far` cannot run along the line. A part whose far end cannot set out that way at all, because it lies on the line or straight toward `far` from its hinge, is not turned by a guess: it stands still and is named under `waiting`. `each` gives the angles in degrees, above 0 and at most 90: every part of the change stands there once, and left and right of a pair may share an entry. The hinge has a source of its own, and so has the change; an angle that no text gives is yours and says so. A second turn of the same parts about another line comes as a second change, as the collarbones of the deep breath have it. The file knows no turn about a slanted line and none that bends the part.
- `shrink`: each part grows smaller toward its own middle, the same in every direction, and larger again. The curve gives the share of its volume at rest that the part has given up: 0 is the model's own size, 0.64 leaves 36 per cent of the volume, and no key may reach 1. A file cannot make a part larger than the model has it, one part is shrunk by one change alone, and a part that a change before has turned is not shrunk. The heart's beat uses it for the blood in the four chambers, and its walls follow.

Each change has `says`, one line for the panel under "How it is drawn", and its `source`. Say there what is drawn and not measured. A part that a change moves and that does not stand under `takesPart` is named in that line.

While a part that holds or leads a change is not loaded yet, the change waits and moves nothing.

### `colours`, `faint` and `drawing`

All three may be left out.

`colours` gives parts a colour of the process's own for as long as it is chosen: a name for the legend, `blue` or `red`, the parts, a line for the panel under "How it is drawn", and its source. Each part stands under `takesPart` and has one colour only; a part that is drawn see-through stays see-through, in the colour. If the colour is a convention of drawing and not what the part looks like, the line says so: the heart's beat draws the blood that comes from the body blue and says that in life it is dark red.

`faint` draws everything that takes no part fainter than see-through, so that what takes part stands out. It has the line for the panel and its source, which is yours. Use it where what matters lies behind much else, as the heart lies behind the ribs.

`drawing` holds further lines for the panel under "How it is drawn" that belong to no change: which of the model's parts stand for a tissue that the text names as one, and why the others are left out. Each has its words and its source, which is yours unless a text gives it. A process that moves nothing has an empty list of `changes`; its panel then says that nothing moves and that the parts are marked in their turn, and "After a meal" is the example.

### `layers`, `frame`, `notShown`

`layers` are switched on when the process is chosen, if they are off; every part that the file names lies in one of them. A process opened by a link switches on these layers beside the ones that the link names, and does not switch on the bones and the muscles as the Move mode's own switch does. A movement chosen afterwards switches those two on for itself. `frame` is what the button "Go to …" shows: a name, and the parts whose box is framed. The view moves on that click alone. `notShown` says, in words for the user, what the process needs and the drawing leaves out. Write it last and write it honestly: what stands still that moves in life, what the model does not have, which number is one group's or one side's.

## What a file cannot say

- A part that swells beyond its size in the model, or that changes its shape as it shrinks or turns: a ventricle that shortens from its base to its tip and twists, a rib that bends as it rises. A part that must bend follows, as the cartilages of the deep breath follow their ribs and the breastbone.
- A turn about a line that slants, or about two joints at once: a rib turns here about one line through its end at the spine, and how far its front end then lies from where the text puts it is for you to measure and to say.
- A layer of which only some parts are shown. A part that the file names lies in a layer that the file switches on, and that layer is then there whole: the deep breath needs the diaphragm, which the model keeps among the muscles, and so draws every other muscle faint.
- Two processes at once.
- A round that does not repeat, or whose parts change their order.
- Anything that flows: air, blood, food.

If your process needs one of these, say so and ask before you build it.

## Prove it

```
npm run check     # types, all tests, the build
npm run smoke     # the built site answers
npm run dev       # then open http://localhost:5173
```

Then look at it. In the page: "Move", then the button with your process's name under "Processes", then "Go to …". Or open it at a place of the round with a link:

```text
http://localhost:5173/#layers=skeleton,muscles,organs&move=rest&stride=breathing:43
```

A link is read when the page loads. Pasted into a tab that already shows the app, it changes nothing until you reload.

From a script (the app is `window.ohb`):

```js
const app = await window.ohbReady;
await app.chooseAnimation('breathing'); // switches the Move mode and the file's layers on, sets the body to the start of the round
app.showFrame();                        // the only thing that moves the view
app.setStride(43);                      // per cent of the round; stops the play
app.playStride(true);                   // and false to pause
app.state().stride;                     // see below
await app.chooseAnimation(null);        // leave it: every moved part goes back to rest
```

`state().stride` holds what an eye cannot judge:

- `phase`, the id of the named part of the round; `working`, the rows that hold; `differs`, those of them with a text of today; `takesUp` and `givesOut`, those of them with one of the two marks of a process; `marked`, the names of the parts that are marked.
- `curves`: where each curve stands, by its id.
- `moved`: by a part's name, how far its farthest point lies from its place at rest, in millimetres. Step through the round and hold the largest value to your file's number. After `chooseAnimation(null)` choose the process again at 0: every value is 0.
- `waiting`: the parts of your changes that are not loaded, and the parts that a `turn` could not turn: no point within half a metre of what they are hinged at, or a far end that cannot set out the way named. It should be empty once the layers are there.
- `takesPart`, `seeThrough`, `preparedMs`, `at`, `playing`, `speed`, `posesPerSecond`.

Then step through the whole round with the slider and look for what numbers do not show: a part that passes through another, a part that tears from what it lies at, a mark on the wrong part. Following is a drawing: where a soft part lies between something that moves and something that stays, it is pressed together, and you say under `says` by how much. Try a window of 380 by 719 pixels and a wide one, 1280 by 800: nothing may run over the side, and after "Go to …" no part of the frame lies under the legend.

## Your handover

Say in it:

- the texts, and that you read each passage yourself in this session; which passages you could not read;
- how many rows, keys and changes rest on a text and how many are set by the builder, and each of the latter by name;
- where the texts disagree, and that the file gives both;
- what you looked at in the app, at which window sizes, and what you did not try;
- what the drawing does not show.

The [handbook](handbook.md) has what every handover holds besides.

Nobody trained in anatomy checks these files before a user sees them. What you write is what the user reads.
