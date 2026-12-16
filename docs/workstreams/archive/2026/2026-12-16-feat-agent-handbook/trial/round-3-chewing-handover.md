# Round 3, chewing: the trial agent's handover, word for word

Received 2026-12-16 from the trial's sub-agent; its words, not the builder's.

## Handover: "Chewing" added as a process

"Chewing" is now a process in the app, in the trial worktree `C:\IT\open-human-body\.claude\worktrees\trial-chewing`. `npm run check` and `npm run smoke` both pass. Nothing is committed: the repository is on its default branch (`master`), and the task allowed no branch, so every change is in the working tree.

### What I changed
- `src/content/processes/chewing.json` (new): the process. Its id is `chewing` and its button is the fifth, after "After a meal".
- `src/content/processes.ts`: an import line, and the file's name in `PROCESSES`.
- `tests/process.test.ts`: a new `describe('chewing')` block. It holds the list of named parts, written from the model's names before the rows. It also checks that the panel says the text is made up, the three phases, which muscles are marked in each stretch, the jaw's numbers and the curves.
- `README.md`:
  - the Status line;
  - the process names in "Processes of the body";
  - the Gray bullet, now "for all but chewing";
  - a new Chewing bullet that names the made-up text.
- `index.html`: a help-dialog entry, `<dt>Chewing</dt>`.
- `docs/dev/scripting-api.md`: `'chewing'` added to the `chooseAnimation` line, `stride=chewing:35` to the `stride` line, and chewing to the `faint` list.
- Not changed:
  - **README opening sentence:** it names no process today, so I left it alone.
  - **About dialog:** it names no process texts.
  - **Work record and briefing:** this was handled as a small change, which leaves them as they are.
- My notes are in `trial-scratch/`:
  - `notes.md` is the list of parts the text names, saved before I wrote the file.
  - `make.mjs` wrote the first draft of the file.
  - the rest are scratch measurement tests, with their own `vitest.config.ts`.

### Checks
- `npm run check`: Passed. 460 tests in 18 files. The only build warning is the known "chunks larger than 900 kB".
- `npm run smoke`: Passed.
- In the browser (dev server on port 5187, stopped afterwards):
  - Window sizes looked at: 1280×800 and 380×719.
  - At 380 nothing runs over the side, and after "Go to the jaw" nothing in the frame lies under the legend.
  - Looked at: from the front at 20%, 35% and 82.5%; from the right side at 30% and 34%, with and without the fainter look; and close to the jaw joint with the muscles switched off.
  - Readings: `waiting` is empty. Over the round the mandible's farthest point moves at most 19.8 mm, a lower incisor 18.4 mm, and the upper teeth 0. After leaving and choosing again at 0, every part is back at 0.
  - Play runs. I did not judge its timing, because the pane was hidden and draws only about one frame a second.

### Texts
- The only text is `docs/trial/chewing-text.md`. I read all of it myself in this session.
- It is cited under the key `nobody`, marked MADE UP. The panel says it is made up in "about", first under "Not shown", and in the source line.
- I read nothing else and fetched nothing.

### What rests on the text and what I set
- **From the text:**
  - every `takesPart` entry and all 7 rows;
  - the 3 phases (0–35, 35–65, 65–100);
  - one stroke a second;
  - 7 of the 8 curve keys;
  - three changes: forward 4 mm, right 3 mm, and a 12° turn;
  - the lower teeth going with the jaw.
- **Set by me, each marked "set by the builder" in the file:**
  - the hinge: the middle of the mandible's points within 3 mm of the two temporal bones;
  - where the jaw is farthest to the side: at 82.5%, the middle of pressing, which the text does not give;
  - marking the muscles of both sides, since the text gives no side;
  - the fainter look for everything that takes no part;
  - every following change of the soft parts, with a reach of 2 to 20 mm for the buccinators, the geniohyoids and the chin and lip parts;
  - which skull bones stand for "the skull": the model's "skull" set without the mandible and the hyoid bone (21 bones);
  - three parts of the model counted as "the two joints": the capsule, the disc and the lateral ligament on each side.
- **Measured, and said in the panel:**
  - The lower teeth's crowns lag behind a stiff turn by up to 2 mm when the jaw is open most.
  - The buccinators leave the bone they are fastened to by up to about 6 mm.
  - The muscles that stay fastened to the skull are stretched: in the 99th percentile of edges up to about 2.5 times, with single edges up to 8 times at the right lateral pterygoid's upper head.

### What the drawing does not show
- The bread is not drawn.
- The tongue stands still, and the model has no part for the cheek.
- The jaw's heads glide in a straight line. I could not judge by eye whether a head passes into the temporal bone.
- The hyoid bone, the glands, the throat, the skin with the lips, and the nerves and vessels stand still, and the jaw passes through them.
- The muscles do not thicken as they work.

### Questions nobody could answer
1. Is "the skull" as 21 bones, and "the two joints" as capsule, disc and lateral ligament, the reading you want, or should they be smaller groups?
2. The tongue row covers the whole round but marks nothing, because the text gives it no stretch. Should it instead be a row with no parts, or be left out?
3. Should the README's opening sentence name the processes? It names none today, so I added nothing there.
4. Should a process from a made-up trial text ship in the app at all, or only be kept for the trial?

### Not mine to fix, seen in passing
- The Sources section says "One stroke takes 1 seconds": the app's own wording breaks for a value of 1.
- The Move mode's note says moving the jaw forwards and sideways "cannot be moved here", while this process does move it that way. The two may read as contradicting each other.

### Field notes (for the builder's record)
- The handbook's "what to bring up to date" asks to change the README's opening sentence. But that sentence names no process today, so the rule and the README do not match.
- The scratch tests needed their own vitest config, because `vite.config.ts` only includes `tests/**`.
