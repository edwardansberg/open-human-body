# Round 2, swallow: the trial agent's handover, word for word

Received 2026-12-16 from the trial's sub-agent; its words, not the builder's.

# Handover: "A swallow, repeated"

The new process is in the app. `npm run check` and `npm run smoke` both pass. I made no branch and no commit, and pushed nothing, so all changes are uncommitted in the working tree of `C:\IT\open-human-body\.claude\worktrees\trial-swallow` (branch `master`, HEAD 753afae).

## What I changed, by file
- **New file** `src/content/processes/swallow.json` (id `swallow`).
  - Round: 3 seconds, played as in life. Four parts of the round: rising 0–10 per cent, held up 10–20, coming down 20–33, resting 33–100.
  - "Takes part": 11 groups.
  - Rows: 8. Curves: 1 (`rise`). Changes: 12.
  - Everything that takes no part is drawn faint. Layers switched on: skeleton, muscles, organs. The frame is "the throat".
  - Five lines under "Not shown". The first says the text is made up.
- `src/content/processes.ts`: one import, and the file added last to `PROCESSES`.
- `tests/process.test.ts`: a new block, `a swallow, repeated`.
  - It holds the list of parts that the text names, written from my notes before the file existed.
  - It also checks that the file rests on the trial text alone, the four parts of the round, each muscle's stretch, the 15 and 10 mm and the 60 degrees, the larynx moving as one piece with the hyoid bone, and which named parts stay still.
- `README.md`:
  - The Status line now mentions swallowing and says its text is made up.
  - The process is named in the first sentence of "Processes of the body", and has a bullet of its own.
  - The Gray bullet now says "In the first four", because Gray is not behind this one.
- `index.html`: a help entry `<dt>A swallow, repeated</dt>`. The About dialog names no process texts, so I left it alone.
- `docs/dev/scripting-api.md`: `'swallow'` added to the `chooseAnimation` line, `stride=swallow:15` added to the `stride` line, and the swallow added to the processes drawn faint.
- `trial-scratch/` holds my scratch work:
  - `notes.md`: the parts the text names, with their places, and my choices.
  - `look.test.ts` and `vitest.config.ts`: a harness that measures the changes on the real meshes.
  - `look-out.txt` and `edit1.py` to `edit3.py`.

I did not change `docs/dev/add-a-process.md`. It still says the guide covers "the four processes". I did not change the work record or the briefing either: the handbook says a small change leaves them as they are.

## Checks
- `npm run check`: **Passed** (18 test files, 459 tests, then the build). The build prints a chunk-size warning of about 1.1 MB. I believe it was there before, since my file is only 24 KB, but I did not confirm that.
- `npm run smoke`: **Passed**.
- A look in the browser: **Passed**, details below. This was on my own dev server on port 5185, which I have since stopped.

## The text
- The only text is `docs/trial/swallow-text.md` (key `nobody`). It is made up and allowed for this trial. I read every passage of it myself in this session.
- I read no other text: no Gray, no StatPearls, no OpenStax, and I fetched nothing. So the file has no rows of "today", and I could not compare it with any other text.

## What rests on the text and what I set
- **From the text:**
  - All 8 rows and all 11 "Takes part" groups.
  - The round, the 4 parts of the round, and the 4 keys of the curve.
  - The two shifts of the hyoid bone (15 mm up, 10 mm forward).
  - The 60-degree turn of the epiglottis.
- **Set by me (each marked `builder:` in the file, or said in its line):**
  - **The larynx:** it goes the hyoid bone's whole way as one piece. The text only says it "follows closely".
  - **Which parts stand for "the larynx":** the 8 cartilages in the model's own set "laryngeal cartilage".
  - **The epiglottis:** its tip is driven by the same curve as the throat's rise. Its hinge is where it meets the model's thyro-epiglottic ligament, within 3 mm.
  - **Nine follow changes**, so that nothing tears:
    - the larynx's small muscles and ligaments;
    - the hyo-epiglottic ligament;
    - the aryepiglottic muscles and quadrangular membranes;
    - the muscles above the hyoid bone and the glands near them (reach 0–25 mm);
    - the muscles below it (5–60 mm);
    - the pharynx and its muscles (3–25 mm);
    - the tongue (5–30 mm);
    - the oesophagus, windpipe, thyroid gland and parathyroid glands (5–40 mm).
  - **The tongue row** stands from 0 to 33 per cent, because the text gives it no time, and it is not marked.
  - **The faint drawing.**

## What I looked at in the app
- **At 1280 by 800:**
  - From the front after "Go to the throat": the frame shows, and the legend covers nothing that moves.
  - From the side at 0, 15, 25 and 40 per cent.
  - Close up with the muscles hidden: the epiglottis tips back over the small cartilages behind it.
- **At 380 by 719:** nothing runs over the side (page width 380). The frame sits above the legend. The long panel lines wrap.
- **Numbers from `state().stride`:**
  - The hyoid bone and larynx move at most 18.03 mm, which is √(15²+10²). The epiglottis moves at most 20.39 mm.
  - Everything is 0 from 33 per cent on, and 0 again after leaving the process and choosing it again.
  - `waiting` is empty, and the slider advances while playing.
- **Not tried:** timings or poses per second, which mean nothing from a hidden pane. I also did not check closely whether the tipped epiglottis touches the back wall of the pharynx: it looked clear from the side, but I measured no distance.

## What the drawing does not show
These are listed in the panel too.
- **Front view:** "Go to …" always looks from the front, and a file cannot choose the side. From the front the epiglottis is hard to see, and the muscles marked while they work cover the larynx, even the ones drawn see-through.
- **Soft palate and tongue:** the soft palate does not rise, and the tongue does not press or push. The text gives no measure for either.
- **No flow:** the mouthful and the squeeze of the pharynx are not drawn.
- **The hinge ligament:** the thyro-epiglottic ligament stands still, because a hinge's part may not move, so it is left up to 18 mm behind. It is drawn faint.
- **Muscles at the jaw:** the muscles above the hyoid bone slide along the jaw by up to 7 mm where they attach. That was my trade-off: holding them at the jaw crumpled them.
- **Stretched parts:**
  - The small ligaments and folds around the tipping epiglottis stretch a lot (in the harness, some short edges up to 7 to 15 times their length).
  - The muscles look stretched, not shortened.
- **Nerves, vessels and skin** stand still. The page had both of those layers on when I opened it.

## Questions nobody could answer, and what I did about them
1. **No branch is allowed, but `AGENTS.md` forbids work on the default branch.** I left everything uncommitted, as the handbook says to when a task forbids a branch. Should it be committed, and where?
2. **The text's "the palate" (the tongue presses against it)** matches no single model part. I left it out of "Takes part" and kept it in words in the tongue's row. Should it be the palatine bones?
3. **"The larynx" as the 8 laryngeal cartilages** was my choice. The larynx's own small muscles and ligaments are moved along and named in a panel line, not listed under "Takes part". Is that right?
4. **Should a made-up text be in the app's lists at all?** The task asked for it, so I added it and marked it as made up in the "about" line, in "Not shown", the README and the help. Whether it goes beyond this trial is the owner's decision.
5. **A data fault in the model:** its "left middle pharyngeal constrictor" lies on the body's right, and the "right" one on the left. Both are in one row, so the drawing is not affected.

## What I would have put in field notes
- The rule that a hinge's part may never move makes a part hinged to something that moves (here, the epiglottis on the rising larynx) need a stand-in part, which is then left behind.
- A file cannot choose the side view for "Go to …".
- The test asks for every moved part outside "Takes part" to be named in a panel line, which made one line list 29 parts.
