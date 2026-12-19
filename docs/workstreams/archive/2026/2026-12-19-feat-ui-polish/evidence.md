# Goal 16: evidence

The results of each slice and of the gates, moved here from the [work record](/docs/progress-agent.md) to keep it short. Each line names its date, its environment and its result.

- Slice 1 (C1, C2, C9), builder, 2026-12-19, on the branch with the dev server and a headless Chrome: `npm run check` Passed (535 tests, with `tests/contrast.test.ts`, which reads the colours from `src/styles.css`); `npm run smoke` Passed. Measured: panel 307 at 1280, 300 at 1024, 340 at 1780; view 723, 474, 1150; no text under 12 pixels; phone view 250, no sideways scroll, Show 24. "Walking" now stands 228 below Move's heading (199 before): the hint's lines are taller until slice 2 folds it.
- Slice 2 (C3 to C6, C8), builder, 2026-12-19, same environment: `npm run check` Passed (541 tests, with `tests/move-panel.test.ts`); `npm run smoke` Passed. In the page ([checks](/docs/workstreams/archive/2026/2026-12-19-feat-ui-polish/trial/checks.py)), at 1280 and 380: the live line keeps `role="status"`, is shown and empty when ready; both chooser groups are named by their headings; each slider keeps its label, ends and value text; each Show its name; an opened fold stays open and keeps the focus when its part is drawn anew (roles, "Takes part"); the focus goes to Play after a choice and back to its button after Leave. Measured: "Walking" 120 below Move's heading; the neck's titles take 1, 2, 1 lines at 1024, 1280 and 1780.
- Slice 3 (C7, C10), builder, 2026-12-19, same environment: `npm run check` Passed (542 tests); `npm run smoke` Passed. A process's "Go to …" is its button alone (question 1); the runbook's line for 0.14.0 says so. Measured: for all six movements at 1024, 1280, 1780 and 380, the name, Play and the speed stand on one line and the buttons on one line; at 380 with the neck: top bar 152, view 250, panel 402 to 693, first slider whole (ends at 674), next title at 686, chooser and Show 32, no sideways scroll.
- Slice 4 gates, builder, 2026-12-19, same environment, real key presses over Chrome's debugging protocol ([keys](/docs/workstreams/archive/2026/2026-12-19-feat-ui-polish/trial/keys.py)): Passed at 1280 and 380 through Move, How Move works, Walking (Play, Pause, the stride by arrows, From the side, About walking, Leave), A deep breath (Go to the chest, Takes part, Leave), a joint's slider by arrows, Show, the roles fold, Rest position and Layers; the focus ring 3:1. Chrome's accessibility tree: the groups named Movements and Processes, each fold a disclosure with its expanded state, each slider with its name and its ends as description, Play with its pressed state. Mended on the way, both older than this goal: "Rest position" dropped the focus to the page (now to the joint's chooser); "lateral flexion" put a space in a slider's id, so a screen reader never heard its ends. `npm run check` (542 tests) and `npm run smoke` Passed. Limitation: no screen reader was run; Chrome's tree reports a slider's value as its number, not the words of its `aria-valuetext`, as before this goal.
- The release runbook's interface lines, 45 to 54 of `docs/ops/release.md`, builder, 2026-12-19, at 380 by 719 in a headless Chrome on `ef43deb`: Passed. "Processes" holds four buttons; a collarbone's slider leaves the view as it was and its Show moves it; for the deep breath, Play moves `at` on and leaves the view, "Go to the chest" moves it, no line "… to see it." is left, and Leave brings the body to rest; for walking, "From the side", "From the front" and "Leave" stand above the phase lines; Help opens at its top and closes from the Close at its top.

## Pictures as built

Taken on 2026-12-19 from the dev server after the review's mends (the commit after `533e5d9`), with the picture tool and its [list](/docs/workstreams/archive/2026/2026-12-19-feat-ui-polish/trial/shots.py), the same states and sizes as the plan's pictures, with no trial laid over the app. The plan's "before" pictures are 0.14.0; its "after" pictures are the approved trial.

Measured as built: at 1280, 1024 and 1780 with the neck chosen, the panel is 307, 300 and 340 pixels wide, the view 723, 474 and 1,150; "Walking" stands 120 pixels below Move's heading; the neck's titles take 1, 2 and 1 lines and its ends 2. At 380 by 719: top bar 152, view 250, panel 402 to 693, first slider's ends at 674, next title at 686, chooser and Show 32 pixels, no sideways scroll. No error in the page at any size.

- 1280 by 800, the neck: [before](pictures/before-1280-neck.png), [trial](pictures/after-1280-neck.png), [built](pictures/built-1280-neck.png).
- 1280, the neck bent: [before](pictures/before-1280-neck-moved.png), [trial](pictures/after-1280-neck-moved.png), [built](pictures/built-1280-neck-moved.png).
- 1280, the neck bent, the folds open: [before](pictures/before-1280-neck-moved-folds.png), [trial](pictures/after-1280-neck-moved-folds.png), [built](pictures/built-1280-neck-moved-folds.png).
- 1280, walking: [before](pictures/before-1280-walking.png), [trial](pictures/after-1280-walking.png), [built](pictures/built-1280-walking.png).
- 1280, a deep breath: [before](pictures/before-1280-deep-breath.png), [trial](pictures/after-1280-deep-breath.png), [built](pictures/built-1280-deep-breath.png).
- 1280, a selected part: [before](pictures/before-1280-selected.png), [trial](pictures/after-1280-selected.png), [built](pictures/built-1280-selected.png).
- 1024 by 640, the neck: [before](pictures/before-1024-neck.png), [trial](pictures/after-1024-neck.png), [built](pictures/built-1024-neck.png).
- 1780 by 1900, the neck bent: [before](pictures/before-1780x1900-neck-moved.png), [trial](pictures/after-1780x1900-neck-moved.png), [built](pictures/built-1780x1900-neck-moved.png).
- 380 by 719, the neck: [before](pictures/before-380-neck.png), [trial](pictures/after-380-neck.png), [built](pictures/built-380-neck.png).
- 380, the neck bent: [before](pictures/before-380-neck-moved.png), [trial](pictures/after-380-neck-moved.png), [built](pictures/built-380-neck-moved.png).
- 380, walking: [before](pictures/before-380-walking.png), [trial](pictures/after-380-walking.png), [built](pictures/built-380-walking.png).
- 380, a deep breath: [before](pictures/before-380-deep-breath.png), [trial](pictures/after-380-deep-breath.png), [built](pictures/built-380-deep-breath.png).
- 380, a selected part: [before](pictures/before-380-selected.png), [trial](pictures/after-380-selected.png), [built](pictures/built-380-selected.png).
- 380, the Layers drawer: [before](pictures/before-380-drawer.png), [trial](pictures/after-380-drawer.png), [built](pictures/built-380-drawer.png).

## The fresh reader's first ten minutes

On 2026-12-19, on `ef43deb`, in the dev server. The reader was a model told nothing of the project, not a person. It used the browser pane only, at 1280 by 800 and 380 by 719, by clicks, drags, typing and keys. The pane was hidden throughout and drew about one frame a second, so timing and held keys were not judged. There were no errors in the console at either size.

It ranked nothing as "blocks" in the parts this goal changed. What worked, in short: the landing page, Help's first steps, selecting, search in lay words, layers, places, the Move sliders and the joint chooser, dragging a limb, "Show", the rows of muscles, walking and the heart's beat with Play, Pause, the slider, "From the side", "Go to the heart" and Leave. Its picture of the layout: tidy at 1280 but long and dense in Move; at 380, targets big enough and text readable, but the view cramped.

Mended in this goal, from its report:
- Fault 4, confuses, 380: Move opened with its panel scrolled down. Reproduced by the builder: Move switched off and on again kept the panel's old scroll, because the reset ran while the phone's panel was still hidden. Goal 14's reader saw the same, left as Pending then. Mended: the reset runs after the panel is shown. Checked in 8 ways at 380 and 1280: the panel opens at its top every time.

Left, outside this goal's scope (the panels' layout and texts as the plan names them), for the owner session to weigh:
- Fault 1, nearly blocks: "See through", switched on by search and by places, clouds a process's subject. This is the view's behaviour.
- Fault 2: on a phone in Move, a selected part's details give way to the Move panel. This is the phone layout of goal 5, unchanged.
- Fault 3, misleads, minor: "Size" of a picked pair spans both sides.
- Fault 5: on a phone in Move the view is short, and the legend lies over its lower edge. The plan kept the view at 250 pixels and the legend as it was; goal 14's fault 8.
- Fault 6: a movement throws away poses set by hand, and after Leave the joint chooser returns to its first joint. Behaviour older than this goal; the second could be a small mend.
- Fault 7: some words are hard for a newcomer ("Kind: Body of organ", an FMA id, "the builder", "0 poses a second", a muscle named two ways, the line "Cannot be moved here" under a process).
- Faults 8 to 11: Help speaks of a mouse and keys on a phone; Layers covers the phone's view; a drag in a close view swings the part away; the search's colour dots have no key; the legend has no close button.
- Fault 12: Fly mode's keys were not judged at one frame a second.

## The code review

On 2026-12-19, one reviewer, a model, read the change `b5a6c3a..ef43deb` against the plan and tried to refute it. It ran no browser. It found nothing lost in the names, groups and states, and nothing that moves the view by itself. Its findings, and what was done (`npm run check` 543 tests and `npm run smoke` Passed after the mends):

1. Two kinds of small print, the legend's and the sources under "How it is drawn", fell to about 10.8 pixels through the browser's own size for `small`. Mended: `small` has 12 pixels and the legend's 13. The claim "no text under 12" in slice 1's line was false until then. Checked in the page: every visible text in ten states at 1280 and 380 is 12 pixels or more.
2. An unmet row's sign, on its button's fill, was 4.25 to 1. Mended: `--faint` is `#8892a2`, 5.14 on the panel and 4.58 on the fill; the test checks both, and the signs on both.
3. "About …" was drawn anew while a movement played, so a click on it could be lost. Mended: it is built once for each choice, outside the rows that are drawn anew; the roles fold likewise, when its words change. Checked in the page: both stay the same element through three seconds of walking, the heart's beat, and a dragged elbow.
4. At 380 with a mouse, "Show" was 24 pixels, not 32. Mended: 32 at phone width with a mouse or a finger.
5. The tests missed these faults. The contrast test now checks the faint colour and the signs on both fills, opacity in per cent, and `small`. The panel's test still reads the code, not a drawn page; the behaviour is checked in the browser by `checks.py` and `keys.py`.
6. The movement's buttons lost their hover and a pressed button its fill, already so in 0.14.0. Mended.
7. A process's folds were bolder than Move's own. Mended.
8. A fold's line on a touch screen was 39.6 pixels. Mended: at least 40.
9. A stray line and space at the top of the phone's Layers drawer in Move. Mended.
10. The focus could jump to Play after the user had moved it elsewhere. Mended: it moves only when the focus is lost to the page or still in the chooser.
11. A screen reader might repeat a fold's name at each redraw. The folds are no longer drawn anew while a movement plays; not checked with a screen reader.
12. The rest mark assumes a thumb 16 pixels wide, as Chrome and Firefox draw it; Safari's may sit a few pixels off near the ends. Left.

Rerun after the mends, on the working tree that became the next commit, in a headless Chrome: the page checks, the keyboard walk at both sizes, the runbook's lines at 380, and the pictures as built. All Passed. In that browser, which draws without a graphics card, Play and Pause by Enter took up to about 1.5 seconds to show. Two runs of the walk read Pause as not yet taken after half a second and one read Go to the chest as not yet done; two more runs and a poll every quarter second showed each one taken.

## The repair at the acceptance

On 2026-12-19, at the owner session's acceptance at `7e046e2`: the owner measured no space between the fold "How Move works" and the heading "Movements" at 1280 (both at 163). The cause: the folds' own `margin: 0`, later in `src/styles.css`, undid the fold's step of 12 pixels. Mended with a rule that outweighs it, and a test holds it. Measured in a headless Chrome on the dev server, Move on and the neck at 27 degrees: from the fold to "Movements" 12 pixels at 1280, 1024 and 1780, the same as from "Movements" to "Processes" and from "Processes" to "Joint"; at 380 the fold is hidden while Move is on, as planned. "Walking" now stands 132 pixels below Move's heading, where the pictures as built show 120 and 0.14.0 had 199. `npm run check` and `npm run smoke` Passed on the closeout tree.
