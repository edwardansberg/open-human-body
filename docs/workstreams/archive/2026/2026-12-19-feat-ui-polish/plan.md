# Goal 16, plan-1: polishing the interface

Written 2026-12-19 by the builder, on `87453be`, after the [research](research.md) and a trial whose pictures are below. One reader tried to refute a first draft. It found 14 problems, two of which blocked approval. Each is answered in this text, and the last section lists them. Not yet approved.

## The outcome

The panels read as groups instead of one stacked run of text and buttons. Each control stands beside the words that belong to it. The long explanations are folded under named lines, and nothing a user needs in order to act is folded. Every text keeps at least WCAG AA contrast, and every control's edge reaches 3:1. Keyboard use, the screen-reader names and the live line are kept. A phone shows at least as much as now, with larger targets.

It is a polish of the existing components:
- no new framework, package or font;
- no change to what the app shows or says, beyond the short lines named below;
- the rule that only the view buttons move the view stays.

The version at the close is 0.15.0, the number the owner session allowed on 2026-12-19, never 1.0.

## What the app looks like now

I looked at version 0.14.0's code, at `b5a6c3a`, in a headless Chrome at four sizes:
- 1280 by 800;
- 1780 by 1900, the size of the human's screen;
- 1024 by 640, which a 1280 window at 125 per cent zoom draws;
- 380 by 719.

The states shown: the Neck joint chosen, the neck bent, walking at 30 per cent, the deep breath at 50, a selected part, and the phone's drawer. The numbers below were measured in the page; the pictures are linked at the end.

- The left panel is 270 pixels wide at every desktop size, and 245 of them hold content. At 1780 by 1900 the view takes 1,220 pixels, and the right panel holds only "Nothing is selected" until a part is chosen.
- Move opens with a 10-line paragraph. Its first button, "Walking", stands 199 pixels below the heading.
- "Processes" has one button beside its label and three below it, each on its own line, and "Movements" has two. Nothing lines up. This is the human's arrow.
- The neck's three slider titles take 1, 2 and 2 lines, at every desktop size. Each title shares one line of 245 pixels with its value and "Show", and each pair of end labels takes two lines. This is the human's bracket. The human's own screen breaks even "Flexion and extension" over two lines, which mine do not. So their browser draws the panel narrower or its text larger, by zoom, display scaling or another system font. That is why I took the 1024 pictures.
- Under the sliders come a technical paragraph on where the joint turns, then "Rest position", then two more paragraphs. With the neck bent 25 degrees, Move is 4,466 pixels long at 1280.
- A movement shows its "about" paragraph between its controls and its rows of muscles: 13 lines for walking. A process shows "Go to the chest to see it." and then a second "Go to the chest" button two lines lower. The speed menu wraps onto a line of its own.
- In the panel and the legend, text comes in seven sizes, from 9.9 to 14 pixels. The notes are 11.9, the sources under each muscle 10.5, and the small print of the legend 9.9.
- Contrast, by my own count from WCAG's formula:
  - Text is 13.16 to 1 on the panel, muted text 6.35 and the accent 6.46.
  - A muscle's row whose condition is not met is faded to 45 per cent opacity. Its kind and its sign fall to about 2.4 to 1, under AA.
  - The edges of buttons, menus and the search box are 1.41 to 1, under the 3 to 1 of WCAG 1.4.11.
- A ringed "Show" means that its movement cannot be seen from where one looks. The paragraph at the top of Move says so, and so do Help, the README and the button's tooltip; a tooltip does not open on a touch screen.
- On a phone:
  - The top bar is 170 of the 719 pixels and the view 250.
  - With the neck chosen, the panel under the view, from 420 to 693, shows the chooser and the whole first slider, and the next slider's title begins at its lower edge.
  - The chooser's buttons are 27 pixels tall. "Show" is 20, under the 24 of WCAG 2.5.8.

## What the research says

The [research](research.md) holds the pages read and not read, with a link for each point. In short:

- Proximity: within a group the space is smaller than between groups, and a heading sits nearer its own content (NN/g). Use a small spacing scale, set as the gap of the container (Material). One level of container at most, with whitespace first and no nested borders (NN/g, common region).
- Labels: above the control when they are long, never under a slider's thumb, and the value where a finger does not hide it (NN/g sliders and forms). A slider's two end marks stand at its two ends (Material, Apple). A neutral default is marked on the track and can be returned to (NN/g).
- A chooser of a few options: equal widths, with the options of one kind grouped under one label (Apple segmented controls, NN/g). Material lets chips wrap only with even gaps.
- Explanations: the gist first, and the detail one level down, never two. Never fold what the task needs. A fold is named for what it holds, not "More". No help in tooltips, which a touch screen cannot open (NN/g progressive disclosure, accordions, help).
- Type: about three sizes, with hierarchy by weight and place (NN/g, Material's scale). Nothing under 12 pixels (Apple; Material has an 11-pixel label size).
- Contrast: 4.5 to 1 for text, and 3 to 1 for a control's edges, its states and the focus ring (WCAG 1.4.3, 1.4.11, 2.4.7).
- Phones: one column, the main point first, and no sideways scrolling (WCAG 1.4.10). Targets of 24 pixels at the least (WCAG 2.5.8), and better near 44 (Apple 44, NN/g about 1 cm, Material 48).
- Other viewers:
  - Complete Anatomy keeps its motion slider in a bar of its own, apart from its text.
  - Sketchfab and Visible Body put one short line on screen and open the longer text on demand.
  - The three.js editor uses one padding, one row height and a line between its panels.
  - BodyParts3D shows the stacked look this goal is meant to leave.
  - BioDigital refused the reading. The live viewers, which need an account, were not opened.

## What I propose, each change and its reason

The changes are in `src/styles.css` and `src/ui/move-panel.ts`. `index.html` changes only if the slice needs a wrapper there. No data changes.

- **C1, the panel's room.** The left column grows with the window, between 300 and 340 pixels: 300 at 1024, 307 at 1280 and 340 at 1780. The right column lies between 250 and 290.
  - Measured view widths: 474 at 1024 (464 today), 723 at 1280 (720 today), 1,150 at 1780 (1,220 today).
  - Reason, the builder's: research puts the chooser in two even columns, and at 245 pixels "Quiet breathing" does not fit in one of them. It also gives the slider titles room.
- **C2, three steps of space.** 6 pixels inside a group, 12 between slider cards and rows, 24 between sections, with a thin line between sections. The panel's side padding is 16.
  - Reason: proximity and the spacing scale. This answers the human's "stacked".
- **C3, Move's hint.** One line: "Choose a joint, drag a limb in the view, or play a movement." Below it, a fold "How Move works" holds today's paragraph word for word.
  - While a movement or a process is chosen, both stand aside.
  - The live line (`role="status"`) stays in the page and is never hidden. It is empty while things are ready and holds "Working" or an error when one comes. A screen reader then hears the change, which a line that goes from hidden to shown can miss. The same is done on phones, where the line is hidden today.
  - Reason: progressive disclosure, the gist first. The controls are named on the line, so nothing a task needs is folded.
- **C4, the chooser.** "Movements" and "Processes" become real small headings above their buttons, each group a `role="group"` named by its heading. The buttons fill two equal columns: two, then two by two.
  - On a phone the heading stands in a column of its own beside its buttons, so the chooser keeps its three rows.
  - When a button is pressed, the chooser gives its place to the movement's controls, and the focus goes to that movement's "Play". Today it falls to the page.
  - Reason: equal widths, grouping, and the human's arrow. These buttons start a movement at once and then disappear, so they stay buttons. A radio group would announce a choice that stays shown. That is my inference from the code (`move-panel.ts:353`), not a finding of the research.
- **C5, a slider's row.** Each row is a card, drawn as a shared background with no border.
  - The first line holds the title, in semibold, with the value at the right; "at rest" never breaks. The second line holds the track, with "Show" beside it. The third holds the two ends, each arrow kept with its last word.
  - A small mark under the track shows where the joint is at rest. Its place comes from one formula over the slider's own minimum and maximum.
  - While a "Show" is ringed, one line under the sliders says what the ring means: 'A ringed "Show": that movement is hard to see from where you look. Show turns the view to it.' The paragraph that says it today goes into the fold, and phones never showed that paragraph.
  - Measured: the neck's titles take 1, 2 and 1 lines at 1024, 1280 and 1780, where today they take 1, 2 and 2. The end labels keep two lines. They are the joints' own words, and shortening them is a change of words that I do not propose.
  - Reason: common region without nested borders, the label above with the value beside it, the end marks at the ends, a marked default, and the human's bracket.
- **C6, the paragraphs under the sliders.** "Where this joint turns" becomes a fold holding today's words. The textbook paragraph becomes a fold "Where the roles and ranges come from"; it holds the source of the roles, the source of the ranges, the rule for "Gives way" and the note on lengths. The rows of muscles stay open.
  - Reason: progressive disclosure. The rows are the task, and the method is the detail.
- **C7, a movement or a process.**
  - The name, "Play" and the speed menu stand on one line. Under the slider, one line of buttons: "From the side", "From the front" and "Leave", or "Go to the chest" and "Leave".
  - The about paragraph becomes a fold: "About walking", "About a deep breath", and so on.
  - The process's line "Go to the chest to see it." gives way to its button, which names the place by its own words. The button keeps today's look. The accent stays only for "Play", a pressed button and a ringed "Show".
  - Reason: one control for one action, and the gist first. Goal 14 made that line so that a process names where it is seen, so I ask below.
- **C8, the folds.** Every fold looks the same: a triangle, then its name in the text's colour, in semibold. That includes the process's "Takes part", "How it is drawn", "Not shown" and "Sources".
  - Each is a native `details` element, which a keyboard opens with Enter or Space. That a screen reader announces it as expanded or collapsed is the common behaviour; the keyboard gate checks it in the accessibility tree and does not assume it.
  - A fold that a user opened stays open, and keeps the focus, while the app draws its part anew. Today only the process's own folds are kept so (`unfolded`). The new folds sit in parts that are rebuilt at every step of a slider, or whenever a muscle begins or ends its work. Each one gets the same keeping.
  - Reason: consistency (Nielsen's fourth heuristic).
- **C9, type and contrast.**
  - Type: 15 for names, 14 for text and controls, 13 for notes, and 12 for small print, never under 12. That is one size more than the research's "about three". I keep 13 for the notes so that a list of muscles stays short enough to read in a 300-pixel column; the 14 of the text would lengthen it by about a twelfth. Line height is 1.5 in the long texts.
  - Edges: controls get an edge colour of 3.48 to 1 on the panel and 3.10 on a card. The thin lines between sections keep today's colour.
  - Hover turns the edge to the text's colour, 3.78 to 1 against the edge.
  - The states keep a change of more than colour:
    - a pressed button has its blue fill;
    - a ringed "Show" has a 2-pixel ring and the accent's text;
    - "Play" has the accent's text.
  - Against the panel, each state's colour is 6.46 to 1. Against the new edge, the accent is only 1.86 to 1. That is why each state also changes its fill, its width or its text, and not only the colour of an edge.
  - The unmet row's faded sign and kind get a colour of 4.76 to 1 instead of an opacity of 45 per cent.
  - The legend's small print goes to 13 pixels. Its backing stays as it is, so that on a phone the legs show through it.
  - Reason: the type scale, WCAG 1.4.3 and 1.4.11, and the states.
- **C10, a phone.**
  - A tighter top bar, 152 pixels instead of 170. The 18 it gives back go to the panel, so the view keeps its 250 pixels.
  - On a touch screen:
    - the chooser's buttons and "Show" are 32 pixels tall;
    - the movement's buttons and the folds' lines are 40;
    - a slider's track is a target 28 pixels tall.
  - Measured with the neck chosen: the whole first slider shows without scrolling, and the next title begins inside the panel's edge, as today.
  - Reason: targets, and the main point first. The 44 of the research would push the first slider out of the panel, so I stop at 32 for the chooser and "Show". That is above WCAG's 24 and under the platforms' 44. I ask below.

## The questions for the owner session

Each can be answered on its own; there are six:

1. C7: may the line "Go to the chest to see it." give way to its button, as the pictures show? If not, the line stays and the second button goes.
2. C1: on the human's tall wide screen the view is 70 pixels narrower, 1,150 instead of 1,220. At 1280 and at 1024 it is a little wider than today. Is that worth the wider panel?
3. C9: the stronger edges make every control a clearer box. If that reads as too heavy, a lighter edge at 3 to 1 is the floor.
4. C10: are 32-pixel targets for the chooser and "Show" on a phone enough? They are 27 and 20 today. 44 would cost the first slider its place in the panel.
5. Which browser, zoom and system does the human use? Their screen breaks a title that mine do not. The 1024 pictures stand in for a 125 per cent zoom; one picture from the human's own screen after the first slice would settle it.
6. No new package or font is needed for this plan. The system's own font stays.

## What I propose to leave, with the reason

- The right panel when nothing is selected. Putting Move's texts there would move a panel's job, and that is more than polish.
- Shorter end labels for the sliders. They are the joints' own words, held by the data and its tests.
- Turning words in a text into view buttons, as Visible Body does. That is a new way to work, not a polish.
- The rows of muscles, their words and their sources, in full.

## Slices

Each slice ends with:
- `npm run check` and `npm run smoke`;
- pictures at 380 by 719, 1024 by 640, 1280 by 800 and 1780 by 1900;
- the record first, then a commit and a push.

- **Slice 1: C1, C2 and C9, in the styles only.** A test reads the colours from `src/styles.css` and checks each pair of text, edge, state and panel against its WCAG floor. It also fails on any opacity under 1 on a rule for text.
- **Slice 2: C3 to C6 and C8,** in `move-panel.ts` and the styles. Tests:
  - the hint's fold holds the whole of today's paragraph;
  - the live line is in the page and is not hidden;
  - each slider keeps its label, its `aria-describedby` and its value text;
  - "Show" keeps its `aria-label`;
  - each fold is a `details` with a `summary`, and stays open when its part is drawn anew;
  - the chooser's groups are named by their headings.
- **Slice 3: C7 and C10.** The release runbook's checks after a release, lines 45 to 54 of `docs/ops/release.md`, are checked against the new panel. Its line for 0.14.0, which names "Go to the chest to see it.", is changed to match the answer to question 1.
- **Slice 4: the gates and the handover.**
  - Only the keyboard, through Move, a movement and a process, at both sizes. The focus goes where C4 says.
  - The accessibility tree, read through the browser pane, for the names and states of the chooser, the sliders, "Show" and the folds.
  - The contrast test.
  - A fresh reader's first ten minutes, by a model, not a person.
  - The pictures before and after, and W8 for the owner session.

## Acceptance

- At 1024, 1280 and 1780 with the neck chosen:
  - each slider's title and value stand on the title's line, and no title takes more lines than today;
  - "Show" stands beside its track;
  - the chooser's buttons stand in two even columns.
- "Walking" stands within 140 pixels of Move's heading at 1280. Today it stands 199 below; in the trial it is 132.
- At 380 by 719:
  - there is no sideways scrolling;
  - the view keeps its 250 pixels;
  - the chooser takes three rows;
  - with the neck chosen, the whole first slider shows without scrolling the panel;
  - every button and fold line is at least 24 pixels tall, and the chooser's buttons and "Show" are 32.
- Every text is at least 4.5 to 1, and every control's edge, state and focus ring at least 3 to 1, by the test.
- `npm run check` and `npm run smoke` pass. Keyboard use, the names and the live line are as before or better. The fresh reader finds nothing that blocks or misleads.

## Pictures, before and after

Taken on 2026-12-19 from the dev server at `87453be`. The "after" pictures lay the trial's [styles](trial/polish.css) and [script](trial/polish.js) over the app; no file of the app was changed. The [picture tool](trial/shoot.mjs), with [its list](trial/shots.py), drives a headless Chrome on a throwaway profile. The phone pictures are drawn at twice the pixels, 760 by 1438, as a phone's screen draws them.

Desktop, 1280 by 800:
- The neck chosen: [before](pictures/before-1280-neck.png), [after](pictures/after-1280-neck.png).
- The neck bent 25 degrees: [before](pictures/before-1280-neck-moved.png), [after](pictures/after-1280-neck-moved.png).
- The neck bent, the panel scrolled down and every fold opened: [before](pictures/before-1280-neck-moved-folds.png), [after](pictures/after-1280-neck-moved-folds.png).
- Walking at 30 per cent: [before](pictures/before-1280-walking.png), [after](pictures/after-1280-walking.png).
- A deep breath at 50 per cent: [before](pictures/before-1280-deep-breath.png), [after](pictures/after-1280-deep-breath.png).
- A selected part, the left femur, with Layers, Places and the right panel: [before](pictures/before-1280-selected.png), [after](pictures/after-1280-selected.png).

Other desktop sizes:
- 1024 by 640, for a 125 per cent zoom, the neck chosen: [before](pictures/before-1024-neck.png), [after](pictures/after-1024-neck.png).
- 1780 by 1900, the neck bent: [before](pictures/before-1780x1900-neck-moved.png), [after](pictures/after-1780x1900-neck-moved.png).

Phone, 380 by 719:
- The neck chosen: [before](pictures/before-380-neck.png), [after](pictures/after-380-neck.png).
- The neck bent: [before](pictures/before-380-neck-moved.png), [after](pictures/after-380-neck-moved.png).
- Walking: [before](pictures/before-380-walking.png), [after](pictures/after-380-walking.png).
- A deep breath: [before](pictures/before-380-deep-breath.png), [after](pictures/after-380-deep-breath.png).
- A selected part: [before](pictures/before-380-selected.png), [after](pictures/after-380-selected.png).
- The Layers drawer: [before](pictures/before-380-drawer.png), [after](pictures/after-380-drawer.png).

## The reader's findings and their answers

A reader with no part in the draft tried to refute it, on the plan, the pictures and the code.

1. The draft claimed one-line titles and ends that its own pictures did not show. The claim is gone. "Show" moved beside the track, the titles are measured, and the ends are said to keep two lines (C5).
2. The pictures did not reproduce the human's screen. That is now stated, with the 1024 pictures and question 5.
3. The phone got worse, and two numbers were wrong. The top bar's numbers are now measured. The view keeps its height, the legend keeps its see-through backing, and the next title shows again (C10).
4. "First control" compared two different things. Both numbers are now taken to "Walking".
5. The new folds would close while the app redraws. The plan now requires them to stay open (C8).
6. Hiding the live line could silence "Working". The line now stays in the page (C3).
7. The draft missed an opacity under AA, and the accent states against the new edge. Both are now in C9 and in the test.
8. The draft claimed that nothing says what the ring means. That was false. A line now says it (C5).
9. The accent gained a fourth meaning. The "Go to" button now keeps its plain look (C7).
10. The pictures did not show every changed panel. They now cover the folds, the lower panel, a selection, Layers and Places, and the phone drawer.
11. Several reasons were not in the research. Where a choice is the builder's own or departs from the research (C1, C4, C9, C10), it is now marked as such. The card has no border, the spacing numbers match the trial, and the rest mark is built.
12. Some counts were off. The 10 and 13 lines and the 4,466 pixels are now measured.
13. The draft lacked headings, a place for the focus, and an inference marked as one. All three are now in C4 and C8.
14. `index.html`, the name of a fold, and the runbook's lines were loose ends. They are now in the changes and Slice 3.

## For the agent

- Files: `src/styles.css`, `src/ui/move-panel.ts`, and tests in `tests/` beside `tests/docs.test.ts`.
- The trial's script moves text after the app has drawn it, and it uses `:has()`. The slice draws each part so from the start and sets a class instead.
- Risks:
  - Keeping the folds open across redraws: a fold is keyed by its part and title, as `unfolded` keys a process's folds.
  - The rest mark sits a pixel from the end labels on a phone; the slice places it inside the track's own height.
  - A chooser two columns wide must not grow past 340 pixels.
- Recovery: each slice is its own commit, and a slice that fails its pictures is reverted, never rewritten.
