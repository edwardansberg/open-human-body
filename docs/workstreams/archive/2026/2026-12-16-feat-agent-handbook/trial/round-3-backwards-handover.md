# Round 3, walking backwards: the trial agent's handover, word for word

Received 2026-12-16 from the trial's sub-agent; its words, not the builder's.

## Handover: "Walking backwards" added as a predefined movement (left uncommitted)

"Walking backwards" is in the app and both required checks pass. One problem needs a decision: drawn from the text's angles, the feet do not meet the floor where the text says they should. I left the text's numbers as they are and told the user about the gap in the app (see "The floor check").

The work is uncommitted on `master` in `C:\IT\open-human-body\.claude\worktrees\trial-backwards`. The task ruled out a branch, so I made no commit and pushed nothing. As a small change it also leaves `docs/progress-agent.md` and `docs/progress.md` as they were.

### What I changed (all paths in that repository)
- `src/content/animations/walking-backwards.json` (new):
  - id `walking-backwards`, stride 1.4 s, five named parts of the stride, tracks for hip, knee and ankle, six muscle rows and six "Not shown" entries.
  - The "about" line and the source both say plainly that the text is MADE UP.
- `src/content/animations.ts`: the import, its place in the list (third, after Running), and the header comment.
- `README.md`:
  - the opening sentence and the Status line now name it;
  - a new section "## Walking backwards" before "Processes of the body", which opens with a bold "Made up." line and includes the floor finding.
- `index.html`:
  - a Help entry `<dt>Walking backwards</dt>` after Running;
  - one sentence in the About dialog saying it comes from a made-up trial text with an invented author and title.
- `docs/dev/scripting-api.md`: `'walking-backwards'` added to the `chooseAnimation` line, and `stride=walking-backwards:40` to the `stride` line.
- `trial-scratch/`: logs, and a copy of the file from before the floor experiment.
- Not changed: `DATA-LICENSE.md`, `docs/data-sources.md` and the About list `about-movements`. These are only for data sets whose licence asks for credit, and this is a text, not a data set.

### Checks
- `npm run check`: Passed. 461 tests, including the stride and docs tests. The only warning is the known one about chunks larger than 900 kB.
- `npm run smoke`: Passed.
- Looked at in the browser pane, dev server on port 5186 (now stopped):
  - 380×719 from the side and from the front, and 1280×800 from the side.
  - The angles at every key match the text, the right muscles are marked on each leg at their places, and nothing runs off the side at 380 wide.
  - At 380×719 the feet stay above the legend, from the side at 40% and from the front at 62%.
  - The panel's text, its sources and "Not shown" read correctly, and play advances.
- Not tried:
  - the speed of the play: the pane was hidden, so its times can't be trusted;
  - 1280×800 from the front;
  - a step-by-step look at the whole stride at both sizes.

### The text
- I read `docs/trial/backwards-text.md` myself, in full. In the file it is cited as `primer` (from the title's last word, "Primer"), because "Nobody:" in the panel would read oddly.
- I read no other text: no Gray, no StatPearls, nothing of OpenStax, and nothing was fetched.
- The rows have no `today` comparison, because there is no text of today to compare with.

### What rests on the text and what I set
- All 12 keys come from the text at the places it names: hip 4, knee 5, ankle 3. None passes a joint's limit, so no `beyond`. The text says "about" for most of its angles, and I took them as given.
- The time of a stride (1.4 s) and all 6 muscle rows come from the text.
- I set these myself:
  - the names of the 5 parts of the stride (the text has no names; each part's source says so);
  - the parts of each named group, taken from the app's own tables: quadriceps from `knee.json`, hamstrings from `hip.json`, erector spinae from `trunk.json`, calf muscles from `walking.json`;
  - the "Not shown" entries on the pelvis and on the floor finding (cited as `builder`);
  - the ankle's curve through the swing, where the text gives no angle.
- No row has `how`, because the text never says whether a muscle shortens, lengthens or holds.

### The floor check (a fault, left in place)
I measured how high each foot is above the floor at every per cent of the stride:
- The text has each foot on the floor from 0 to 62%. Drawn, it stands only from 0 to about 34%, then hangs up to 47 mm above the floor until it leaves.
- From about 84% the swinging foot is at floor height, where it should be in the air.
- From 50 to 62%, where the text has both feet down, one of them hangs about 4 cm up.

The guide says to ask before changing a number. Nobody could answer, so I changed none and described the fault under "Not shown" and in the README. I also tried one key of my own, holding the ankle up to 85% in the swing. It moved the landing only from 84% to 88%, and the standing foot still hung up to 43 mm, so I took it out again.

### Questions nobody could answer
1. **The floor fault:** should the hip be counted differently, as walking's is (10 degrees less), should the swing ankle get keys of my own, or should it stay as it is? It would need the owner's word, with the numbers above.
2. **The calf at the end of stance:** the text has the calf muscles "lift the toes off the floor" from 50 to 62% while the ankle is bent up by 10 degrees. I wrote what the text says and noted that it does not say how. Is that consistent enough to show a user?
3. **The tibialis anterior in the swing:** the text has it hold the foot up through the swing, yet the ankle goes from bent up 10 to pointed 15 by the next toe touch. I wrote this down in the row's note.
4. **Releasing it:** this is invented anatomy now shown in the app, marked as made up in five places (the panel's text, the source, the README, Help and About). It should not be merged or released as it is unless the owner wants exactly that.
5. **Order of the buttons:** I put it third, after Running. Is that the order you want?

### What the drawing does not show
- The body does not travel; the text has it move backwards at about 0.6 m/s.
- The arms do not swing and the head does not turn; the text gives no angles for either.
- The pelvis stands still.
- The feet do not meet the floor as the text has them (above).
- Only the five named muscles or groups are marked.
- Ligaments are not marked.
