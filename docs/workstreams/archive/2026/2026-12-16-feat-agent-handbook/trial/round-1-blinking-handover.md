# Round 1, blinking: the trial agent's handover, word for word

Received 2026-12-16 from the trial's sub-agent; its words, not the builder's.

Handover: "Blinking" added to the app in C:\IT\open-human-body\.claude\worktrees\trial-blinking

"Blinking" is now a fifth process under "Processes" in the Move mode. Both required checks pass. I looked at it in the browser at 380 by 719 and at 1280 by 800. Nothing is committed: the trial folder is on `master`, the task said to make no branch, and AGENTS.md says never to work on the default branch. So all changes sit uncommitted in the working tree.

**What changed, by file** (all under C:\IT\open-human-body\.claude\worktrees\trial-blinking\)
- `src/content/processes/blinking.json` (new): the process.
  - Round: 4 seconds. Three phases: closing 0 to 2.5 %, opening 2.5 to 7.5 %, open 7.5 to 100 %.
  - Takes part, in 8 groups: the upper and lower tarsal plates, cornea and sclera, the palpebral part, the levator, the orbital part (drawn see-through), the lacrimal glands and lakes, and the skin (drawn see-through).
  - 3 rows: the palpebral part works 0 to 2.5 %; the levator works 2.5 to 100 %; the superior tarsal muscle stands in words only, 7.5 to 100 %, because the model has no such part.
  - 1 curve and 5 changes. "Not shown" has 7 lines, and the first says that the text is made up.
- `src/content/processes.ts`: the import, and the file added last in `PROCESSES`.
- `tests/process.test.ts`: a new "blinking" block:
  - the text's parts, written out from the model's names;
  - the timings;
  - which muscles are marked and when;
  - what stands still;
  - that the file says "made up".
- `README.md`: the "Status" line, the list of process names, a new "Blinking" bullet that names the made-up text, and the line "No text other than these…".
- `index.html`: a help-dialog entry `<dt>Blinking</dt>`. The About dialog names no process texts, so it is unchanged.
- `docs/dev/scripting-api.md`: `'blinking'` added to the `chooseAnimation` line, and `stride=blinking:2.5` to the `stride` line.
- `trial-scratch/`:
  - my notes on the text's parts and the measurements: `blinking-notes.md`;
  - the measuring harness on the real meshes: `measure.test.ts` with `load.mjs`, run with `npx vitest run --config trial-scratch/vitest.config.ts --root .`;
  - the probe scripts and the two edit scripts.
- Not changed: `docs/progress-agent.md`, `docs/progress.md`, `docs/field-notes.md` (questions 3 and 4 below).

**Checks**
- `npm run check`: Passed (type check, 460 tests in 18 files, build). The build warns that the bundle is over 900 kB; the bundle was about that size already, and the new file adds only about 12 kB.
- `npm run smoke`: Passed. Its preview server takes port 4173 on its own, not 5183.
- Dev server: ran on port 5183 and is now stopped. No console errors.

**What I looked at in the app**
- At 1280 by 800 and 380 by 719: front view at 0, 2 and 2.5 %, and one oblique view from the left side at 1 %.
- At 380 nothing runs over the side, and after "Go to the eyes" the eyes sit above the legend.
- `state().stride` at full closure: every moved part 9.22 mm, `waiting` empty, `preparedMs` 57.
- After "Leave" and choosing the process again, every part is back at 0.
- Read in full in the panel: "Takes part", "How it is drawn" and "Not shown".
- Not tried:
  - Play speed is not judged: it played at about 1 pose a second in the pane, which is not a real timing.
  - No straight side view.
  - Mobile touch not tried.
  - The help dialog was not opened in the browser; the docs test holds its entry.

**Texts**
Only `docs/trial/blinking-text.md` was used, and I read it in full in this session. Nothing was fetched; Gray and StatPearls were not read, and OpenStax was not touched.

**What rests on the text and what I set myself**
- From the text:
  - every "takes part" entry and every row;
  - the round, the three phases and the curve's three keys (0, 2.5, 7.5 %);
  - the 9 mm fall;
  - that the skin of the upper lid goes with the plate.
- Set by me, each marked "builder" in the file:
  - The upper plate is held by the lower plate, fully within 2 mm, moving freely beyond 10 mm. Without this, its ends pass over the lower lid at the corners of the eye.
  - A 2 mm forward shift. The text says the plate glides over the eye's curve; a straight drop would put up to 55 of its 302 points 1.5 mm inside the eye. With the shift, at most 6 points lie at most 0.2 mm inside, around 1 % and 6 % of the round. The panel says so.
  - The palpebral part follows the plates (reach 3 to 12 mm). It stretches up to 2.6 times.
  - The front of the levator follows the plate (reach 0 to 20 mm). It stretches up to 1.6 times.
  - The skin follows the lids (reach 1 to 8 mm). It stretches up to 3.9 times between lid and brow; the brow and cheek do not move.

**What the drawing does not show**
- The tear film and the draining of tears.
- The lower lid's rise of 1 to 2 mm.
- The superior tarsal muscle.
- The forced blink.
- Eyelashes, the lid's crease and fold.
- The plate's true curved path: it moves in a slanted straight line and bends at its ends.
- Uneven timing between blinks.

**Questions nobody could answer, and what I did instead**
1. Should this be committed, and where? AGENTS.md says to use a development branch and never the default branch; the task said to make no branch. I made no commit and left everything uncommitted on `master`.
2. Should it go to users at all? Every number rests on a text marked made up. The panel, README and help dialog all say so, but it should not be merged or released as is without the owner's word.
3. Should the work record and briefing be updated? I treated this as the small-change shortcut, so this handover is the report and `docs/progress-agent.md` is untouched.
4. Do the field notes apply to me? They are kept by the project's builder, and I am a trial agent, so I did not write to `docs/field-notes.md`.
5. Should the skin be listed under "takes part"? The text names "the skin of the upper lid", but the model has only one skin for the whole body. I listed it, drawn see-through, and said why in the panel.
6. Should the levator's tendon be marked? The model has a separate tendon on the right side only. I marked it with the muscle and said so in the file.
7. Two small display points:
   - The source key shows in the panel as "Nobody: 2.3", which a reader could take for "nobody says". It is the invented author's surname.
   - The slider label rounds 2.5 % to "3 %".

   I changed no code for either.

Nobody trained in anatomy has checked this file.
