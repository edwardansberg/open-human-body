# Round 2, lunges: the trial agent's handover, word for word

Received 2026-12-16 from the trial's sub-agent; its words, not the builder's.

## Handover: "Alternating forward lunges" (trial repository `C:\IT\open-human-body\.claude\worktrees\trial-lunges`)

The movement is in the app, both required checks pass, and I looked at it in the browser at both window sizes. Nothing is committed: the repository is on `master`, the default branch, and the task forbids a branch, so the handbook says to leave the change uncommitted. Nothing was pushed, fetched or downloaded, and I opened nothing outside the repository, nothing under `.cache/` and nothing of OpenStax.

### What I changed
- **New file** `src/content/animations/alternating-forward-lunges.json`, id `alternating-forward-lunges`. It has:
  - one source, key `nobody`;
  - a stride of 4 seconds;
  - 6 named parts of the stride;
  - 5 joint tracks: hip, knee, ankle, toes and big toe;
  - 7 muscle rows;
  - 6 entries under "Not shown".
- `src/content/animations.ts`: the import, the third place in the list (after running), and the header comment.
- `README.md`: the opening sentence, the "Status" line, and a new section "## Alternating forward lunges" before "Processes of the body".
- `index.html`: a help entry `<dt>Alternating forward lunges</dt>` after Running, and a sentence in the About dialog saying the text was made up and describes no measured body.
- `docs/dev/scripting-api.md`: the new id in the `chooseAnimation` line and `stride=alternating-forward-lunges:25` in the `stride` line.
- **Not changed:** `DATA-LICENSE.md` and `docs/data-sources.md`, because there is no data set. Also `docs/dev/architecture.md` line 92 ("beside walking and running"), which the handbook doesn't list. The work record, the briefing and the field notes are untouched, since this is a small change done by an agent other than the builder.
- **Scratch:** `trial-scratch/` holds `dev.log`, `check.log`, `smoke.log` and `docs-edit.py` (the script that edited the docs). It is untracked and can be deleted.

### Checks
- `npm run check`: Passed (18 files, 461 tests, build).
- `npm run smoke`: Passed. Its own preview server uses port 4173.
- The dev server ran on port 5184 and is stopped now.

### The text
- I read all of `docs/trial/lunges-text.md` myself in this session. No other text was used; Gray and StatPearls were not needed or read.
- The text is cited by section (7.1 to 7.5). It says it was made up, and the file, the panel, the README, the help entry and the About dialog all say so.

### What rests on the text and what I set
- **Keys:** all 22 cite the text, and each sits at a per cent the text names.
  - Two are held at the model's limit instead of the text's angle:
    - back leg's hip at 75: -17 instead of -25 (the model's hip goes 17 behind);
    - front ankle at 25: 13 instead of 20 (the model's ankle goes 13 up).
  - No track goes past a limit, and no track has `beyond`.
  - Two readings are mine:
    - the toes stay at 0 from 0 to 50, because section 7.2 gives the front leg no toe angle;
    - the big toe gets the toes' -50, because the text only says "the toes".
- **Muscle rows:** all 7 cite the text. I filled in the parts of the groups from the app's joint tables:
  - quadriceps and gastrocnemius from `knee.json`;
  - hamstrings from the "hamstring muscles" row of `hip.json`.
- **`how`:** left out of every row, because the text never names the kind of work. The two quadriceps rows that "hold" say this in their note.
- **Parts of the stride:** the per cents are the text's. The words for five of the six parts are mine ("Step", "Sinking in front", "Return", "Sinking behind", "Rising behind"); "Push back" is the text's own.
- **Stride time:** 4 seconds, from section 7.1.
- **"Not shown" entries:**
  - the arms hang;
  - the body does not travel;
  - hip and ankle are held at the limits;
  - the floor results below;
  - the iliopsoas is stretched but not working.
  - The floor entry cites `builder` (my measurement in the app) and the text.
- The iliopsoas gets no row, because the text says it does not work.

### Where the text disagrees with itself
- Section 7.4 gives the gluteus medius to the times "the body stands on both feet": 0–10, 40–60 and 90–100. By section 7.2, one foot is in the air at exactly those times.
- I followed the per cents it gives, which also keeps a muscle marked at every point of the stride, and the row's note says so.

### What I looked at in the app (port 5184)
- **Floor measurement** (`clearance` and `lift`) at every half per cent from 0 to 49.5; the second half was spot-checked at every 2.5 per cent.
  - Only one foot stands at a time; the text has both feet down from 10 to 40.
  - The stepping foot is still 130 mm above the floor at 10, where the text sets it down. It stands from 16.
  - The back foot hangs from 16.5 to 37, by 135 mm at the bottom of the lunge, where the text has the weight on its ball.
  - The body is lowered 356 mm at the bottom, against the text's "about 30 centimetres".
  - The left leg mirrors all of this half a stride later.
  - I did not change any number. The guide says to ask the owner before changing a count, and nobody can answer here.
- **Pictures:**
  - 380 × 719, side view at 25 and front view at 25;
  - 1280 × 800, side view at 75 and at 10.
  - Nothing runs over the side of the page, and the body stays clear of the legend.
  - At 380 the two phase lines under the slider are cut off with "…", as walking's are; the heading below shows the full name.
  - Opening the movement from a link (`stride=...:60`) after a reload works, and the help entry is there.
- **Not tried:** playing it at each speed and judging the time (I took no timings from the pane), stepping through the whole stride by hand with the slider, and checking closely whether the hanging hand passes into the front thigh at the bottom (from the side it looks close).

### Questions nobody could answer, and what I left out because of them
1. **The floor fault.** The back foot hangs 13 cm at the bottom of the lunge. Should the hip be counted differently, the way walking takes 10 degrees off? I left the numbers as the text gives them and say so under "Not shown".
2. **The gluteus medius contradiction** above: which reading should win?
3. **`how` on the rows.** Should "straightens" and "extends" count as shortening, and "holds the knee as the body sinks" as lengthening? I left `how` out.
4. **The arms.** The text has the hands on the hips but gives no angles. Should the builder set arm angles? I left the arms hanging.
5. **A body that travels.** A lunge moves the body forward over the front foot. I handled it as walking does (on the spot, with a "Not shown" line) rather than stopping under "What a file cannot say".
6. **The id.** I used the long `alternating-forward-lunges`, matching the name. A shorter one is easy to change now if wanted.

### What the drawing does not show
- The real foot contact.
- The hands on the hips.
- The pelvis moving forward over the front foot.
- The full 25 degrees of the back hip and 20 of the front ankle.
- The iliopsoas stretch.
- Anything a measured body would add. The text is invented, and nobody trained in anatomy has checked this file.
