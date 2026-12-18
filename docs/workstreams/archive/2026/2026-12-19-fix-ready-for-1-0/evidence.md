# Goal 14: evidence

Each slice's checks, by the builder unless a line says otherwise. Results are Passed, Failed, Skipped or Pending.

## Slice 1: the first ten minutes

Check: in the page at 1280 by 800 and 380 by 719, on 2026-12-19, on the slice's commit `aaf3533`; the touch wording under the browser's phone preset.
Result: Passed.

- Move: with the panel scrolled to its end, pressing Move set its scroll to 0, and the Move section stood at its top.
- Help and About: both opened at scroll 0, with the focus on their heading. Help begins with "First steps". On a phone Help's entries stand in one column, each key above its words.
- Fault 3: choosing "The heart's beat" left the view exactly where it was (the view's numbers before and after are equal). The line "Go to the heart to see it." stood under the name; its button turned the view to the heart, and the line went. At 380 by 719, "After a meal" read "Go to the belly's organs to see it."
- The drawer closed when a place was chosen. The search box was empty after a choice. "Hepatovenous segment IV" in the result, the panel and the status line.
- "1 pose a second" while walking played in a hidden pane; both leg lines wrapped in full, none cut.
- "Processes" stands beside both rows of its buttons.
- `npm run check` (508 tests) and `npm run smoke` passed.

Limit: the line under a process goes by its own button or "Go to …" only, not when the user frames the place by hand.

## Slice 2: the skin, and the nerves that hang free

### The measure before any change

Check: in the page, 1280 by 800, every layer and the skin on, the whole body framed from the front, the back and both sides. The skin alone was drawn, then everything; where the pixels inside the skin differ, something stands in front of it. A ray through every 30th such pixel named the part and how far in front of the skin it lies.
Result, before any change: from the front 5.9 per cent of the skin's pixels differed, from the back 6.0, from the sides 9.3 and 10.9. Apart from the skin's own layer (hair, brows, lips, ears) and the eyes in their openings, the parts in front of the skin were:

- muscles by up to 8.2 mm: the sartorius, the internal obliques of the upper belly, the platysma of the neck, the gastrocnemius, the latissimus dorsi, the temporoparietalis (one ray 13.8), the frontalis;
- the iliotibial tracts by up to 15.6 mm and the lateral femoral cutaneous nerves by up to 16.6 mm;
- a few vessels and cartilages by up to 6.5 mm.

### The remedy, and the measure after it

Remedy, without moving any part's data, in `src/viewer/skin-depth.ts`:

- The skin's outer faces are drawn 20 mm nearer the viewer along the line of sight: the largest reach measured, 16.6 mm, rounded up to 2 cm. Their place on the screen does not change; a face seen from inside the body is drawn where it lies. A click where a part lies less than that in front of the skin selects the skin.
- Parts that reach beyond the skin's outline, where no skin lies behind them, were measured next: from the front 361 pixels outside the outline and from the back 420, at the inner calves (the great saphenous veins and the gastrocnemius), the thighs (the iliotibial tracts and the lateral femoral cutaneous nerves), the flanks from the side (the internal obliques) and the nose's cartilages, which reach beyond the skin's own nose. While the skin is shown and drawn solid, its layer is drawn first and marks its pixels in the stencil buffer, and every other part is drawn on the marked pixels only. Off with the skin, with "See through" and in a movement, where the skin is drawn faint.

Result after the remedy, the same views and the same measure with a ray through every differing pixel: Passed for whole-body pictures.

- Beyond the outline: 0 pixels from all four sides.
- In front of the skin: the eyes in their openings (95 pixels from the front), and one to nine single pixels a view, at the temples, the eyelids' rims, one finger and one thigh's edge, at 15 to 21 mm or where the skin's surface turns away from the eye.
- Pictures from the front, the side and the back at 1280 by 800 and 380 by 719 show no muscle, bone or vessel through the skin. Fifteen clicks over the belly, close up at 380 by 719, all selected the skin.
- Close up from the side, a speck of the eyelid's muscle shows at the eye's outer corner, 21.4 mm in front of the skin.

### The nerves that hang free (TD-014)

The plan said to pick "the nerves of the skin that lie at the skin". The measure did not bear that out: the posterior femoral cutaneous nerve, the wisp of TD-014, lies 66 mm from the skin at the median. What sets it apart is its distance from every other part.

Check: `tests/free-nerves.test.ts`, from the layer files: a nerve is free when one of its points lies more than 20 mm from every point of the muscles, the skeleton, the organs, the vessels and the brain, the cord and the meninges.
Result: of 274 nerves, the left and the right posterior femoral cutaneous nerves, and no other. Their farthest points stand 28.7 and 28.5 mm off; the next nerve, the sciatic, 15.4 mm. The lateral femoral cutaneous nerves stay within 10.3 mm of other parts; where they reach outside the skin, the skin's outline now holds them. The test fails if the list in `src/content/free-nerves.ts` and the measure part.

Remedy: from choosing a movement or a process until "Leave", while the skin is off, these two are not drawn; a selected one still is.
Result, in the page: Passed. Hidden during walking, shown again after "Leave". No nerve hangs free from the side in walking or running at 25, 50 and 75 per cent, at 380 by 719 and 1280 by 800.

## Slice 3: running's foot

Both parts of the slice were tried and measured, and neither is built: each failed a test set in the plan before it was tried. The running file and the keys tool are as they were at `51bda96`.

### The big toe within its own limit: not built

Change tried: `tools/running/keys.mjs` gave the big toe its own limit of 60, so that it followed the foot's tilt to 56.2 at 35 per cent, while the four small toes stayed held at their 50. `--write` and `--check` passed, and the tests, changed to hold each toe to its own limit, passed.
Check: in the page at 1280 by 800, on 2026-12-19, the right foot's bones at 33, 34, 34.5, 35 and 36 per cent of running, before and after, in the same page (before: the big toe given the small toes' keys again, in memory). The floor is at 7.6 mm; heights are the lowest point of each bone.

- Before: the lowest bone is the big toe's tip at 33 to 35. The ball of the foot, the lowest point of the metatarsals, at 11.2, 13.1, 14.2 and 15.1 mm.
- After: at 34, 34.5 and 35 the lowest bone is the second toe's tip, held at its 50, and the big toe's tip stands 0.6 to 3.3 mm above it. The ball at 11.6, 13.0 and 14.3: 0.4 to 1.5 mm lower than before from 34 on.

Result: Failed. The done-when asked for the big toe as the lowest bone, and the ball lower. The first already held before the change and did not hold after it: the foot would push off on its second toe. The change was taken back. What would let both toes follow is a higher limit for the small toes, set by eye; the plan leaves that to the owner session and does not propose it.

### TD-017: his ankle's axis, a trial in memory: not built

Trial: `trial/ankle14.js`, beside this file. Each ankle turned about his axis in place of this model's own, both through this model's ankle point: on the right (-0.979, -0.174, -0.105) in this model's room, to the right, 6 degrees back and 10 down, against this model's 30 degrees back and level; 26.5 degrees apart on the right, 27.4 on the left. Measured by goal 13's `feet13.js`, the right foot at every per cent, on the trial's own build, on 2026-12-19.
Check of the measure: today's build gave the figures goal 13 recorded, 15.2 degrees outward from 19.2 to 34.4, and a slide of 23.3 mm while the heel is down.

Result of the trial:

- Heading: Failed. Over the time on the ground the foot turns 7.8 degrees outward, from 23.8 at its least to 31.6 at the last per cent on the ground, against the gate of 5. His turned about 16 inward.
- Floor: Passed. While the heel is down, the heel slides 13.4 mm (gate 25) and the foot turns 1.3 degrees (gate 4). The feet's least gap is 38.7 mm.
- Beside the gates: the heel is down only from 0 to 5 per cent, against 0 to 15 today, and in the middle of stance it stands 13.2 to 16.3 mm above the floor, against 7.7 to 12.8 today.

So TD-017 stays under "Not shown" and in the register, with this trial added there.

## Slice 4: data faults a careful user can find

### The right fibular vein

Look first, on 2026-12-19, in the earlier allowed download of BodyParts3D in `.cache/bodyparts3d`, by the build's own readers: the source's lists give the right fibular vein (FMA44885) three files. FJ2194 and FJ2200 lie in the right foot and calf, mirrors of the left fibular vein's two files (FJ2184, FJ2187). FJ2190 lies at the left thigh, 618 to 796 mm above the floor, among the left deep femoral vein and the perforating veins, and no other part of the lists has it. So it is a file listed in the wrong part, not a stretch of the vein.
Remedy: the build leaves FJ2190 out (`DROPPED_FILES` in `tools/data/build.mjs`), of the part and of the sets, beside the thumb's exchanged files.
Check of the rebuild: an unchanged rebuild first gave identical files (revision `77ae86f74999` again). With the change, only the right fibular vein changed among the 3,022 parts, and none of the 1,765 sets. Its box is now 54 by 312 by 30 mm, 0.03 to 0.34 m up, on the right alone. The joints file changed with it: the right leg holds the vein whole, the left leg no longer partly. The parts revision is `fa21c8b9f687`, from `5b95150a4ca3`.
Result: Passed. In the page at 1280 by 800 the selected vein lights only the right calf and foot.

### The sides test

`tests/sides.test.ts` measures every part with a side, all 2,610, on the shipped meshes: a point more than 20 mm across the middle line is out of place.
Result, before the vein's remedy: 37 parts. After it, 36: 23 of the heart and the liver, by the model's own sets, organs that the test measures as lying across the line; and 13 others. Whether these 13 are faults is an anatomical call that was not made, and nothing was cut. They are named in the test and shown to the owner session: the right and the left ascending lumbar vein, each mostly on the other's side, as `docs/dev/data-pipeline.md` already noted; a septal branch of the right posterior interventricular artery; a branch of the left hepatic artery and a tributary of the left hepatic vein; the right vagus nerve, up to 70 mm across; the right pulmonary artery; the right gastro-epiploic artery and vein; the left brachiocephalic vein; the right gastric artery; the right rectus capitis anterior, by one point; the right seventh costal cartilage, by three points, 50 mm across.

### The audit, the register and the search

- The audit no longer prints a side twice ("Superior lobe of left lung, left"): the side is added only to a name that does not say it. Regenerated, it changed only in those names, in the reworded reason below and in the revision. The README names `fa21c8b9f687`; the data test holds the two together.
- The register's TD-001 named `e731ab26d628`; it names `fa21c8b9f687`. TD-002's thumb and vein are marked mended, and the 13 parts added.
- The 14 bare reasons "neither source has it" read "neither of the two models this app is drawn from has it".
- The build ships the 41 structures of `notDrawn` with their reasons in the index. A search answers "not in this model" and the reason, for a name that nothing of the model matches, and beside the model's matches for a name that begins with the text. Tests in `tests/search.test.ts` and `tests/data.test.ts`; all 41 names are answered.
- In the page on 2026-12-19: "chorda tympani", "great auricular", "recurrent laryngeal", "ischiocavernosus muscle" and "arachnoid" each answered so at 1280 by 800; "zzqx" still "No part is called"; "brachial plexus" listed its 29 parts and nothing more. At 380 by 719 "arachnoid" gave both answers, each wrapped to two lines within the list, which stands 12 to 368 px in the window.
- `npm run check` (525 tests) and `npm run smoke` passed.

Limit: the other 27 reasons still begin "neither source has it;" or similar; only the 14 bare ones were reworded, as the plan said. How `.cache` was read: by the build itself, by a node script in the builder's scratch folder that calls the build's own readers, and by `grep` of the source's table files; nothing that came with the download was run.

## Slice 5: the words made true

Checks in the page at 380 by 719 on 2026-12-19, by goal 13's `feet13.js` and goal 10's archived `deep-measures.js`, on this goal's build.

- TD-005, walking: at every half per cent, the landing foot is 28.4 mm above the floor at the landing (the left 28.9 at 50), stands from 6.5 per cent (the left from 57), and the other foot leaves then, 6.5 and 57; the body rises and falls 35.8 mm. These are goal 10's figures, unchanged. The line under "Not shown" said "from 8 per cent", from a measure at every second per cent; it now says 6.5, that the other foot leaves then where the texts keep it down until 12, and that the leaving foot leaves at 57; its source says every half per cent. Passed: the line shows in the page.
- TD-008, the deep breath at its deepest: the liver 0.964 of its volume at rest, the stomach 1.100, the spleen 1.169; 39 of 3,392 points of the sheet in the organs, 7 at rest. The stomach's and the spleen's lines now give 110 and 117 hundredths, as the liver's gives 96. Passed: both lines show under "How it is drawn".
- TD-003, running, measured again after slice 3, which built nothing: lands 5.2 mm lower than it left (his force 12.7); strays up to 28.7 mm through stance; rises and falls 43.2 mm (81.3); the heel 7.7 to 12.8 mm off the floor in mid-stance. The register's figures, unchanged; a line added.
- TD-012 rewritten as of version 0.13.0: the Move mode has no pelvis, walking's pelvis stands still; running's moves since goals 12 and 13. TD-016 carries goal 13's figures, 8.9 to 11.3 degrees, 10.0 on the mean, and its reader.
- TD-006: `tests/movement.test.ts` names the 24 rows that name OpenStax and fails on any other. The rows are as released.
- The roadmap's goal 9 entry gives the human's answer of 2026-12-16, "yes, on both", as the owner session quoted it.
- `npm run check` (526 tests, `tests/docs.test.ts` among them) and `npm run smoke` passed.

Seen once and not reproduced: in a page where the right fibular vein had been chosen by the search and "See through" was on, walking's body was not lifted at all (a lift of 0 at every place). On a fresh page, four tries with a part chosen, "See through", or fewer layers all lifted it as they should. Pending: the cause is not known.

## Slice 6: the yardstick, two reviewers, and what they found

On 2026-12-19, on `9cec73d`. A fresh reader, a model told nothing of the project, used the app through the browser only, at 1280 by 800 and 380 by 719. Two reviewers read the change from `55965dd` to `9cec73d`: one the app's code, one the data tools, the tests and the documents. Readers are models, not people.

### The fresh reader

No fault ranked "blocks", "nearly blocks" or "misleads". No error in the console at either size. What worked, in the reader's words, shortened: a quick load; turning, selecting and the panel; search with lay words, and the honest "not in this model" for the chorda tympani and the arachnoid; places, and the phone's drawer closing after one; the skin; dragging a joint; walking and running from the side; the four processes and their "Go to" buttons.

Ranked "confuses", six:

1. On a phone, Help is about 3,700 pixels tall with Close only at its end, and a tap beside it does nothing; About the same. New, not left by the plan. Mended: a Close at the top beside the heading, which stays in view while the text scrolls, and a tap on the shade closes either dialog.
2. While a stride plays, the phase lines change length and the buttons below them move; two taps on Leave missed. New, and caused by slice 1's mend of fault 15, which let the lines wrap. Mended: the buttons stand above the phase lines.
3. On a phone in the Move mode, the legend lies over the feet. Read by the builder as fault 8, the phone's layout, which the plan leaves; the owner session may judge otherwise.
4. After "The heart's beat", "Leave" keeps the close view, and with the skin back it shows only skin. Fault 3, as the owner session decided it: the view does not move by itself.
5. The texts of walking and running read as method notes; Help is long; About names the README and `docs/audit` with no link to them. Fault 5, left by the plan.
6. The rate read "0 poses a second" while the reader's pane was in the background. Fault 14; the line stays by the owner session's word.

Seen again of slices 1 and 2: none ranked above cosmetic. The reader once found the Move panel opened scrolled down with the Movements row out of view; the builder did not reproduce it at 380 by 719, with a part chosen and then Move pressed, or with the panel scrolled and Move pressed again: the row stood at 431 pixels with its panel at its top. Pending. The line "Go to … to see it" had a button that looked disabled; mended, it is drawn like the other buttons.

Cosmetic or unclear, and left: white eyes with the skin on; the names of the external and internal obliques worded unlike each other; no search for misspelt names; "Group" repeating "Layer"; the Skin layer's count of 6 parts beside 2 entries; the selection panel keeping its scroll after a place; the internal oblique picked at the front of the upper belly where the external lies over it; one click after Leave that did nothing, not tried by the builder.

### The two reviewers

Eight findings, all answered:

- The skin's lead also moved the skin's inner faces, in the see-through skin's back-face pass, where three.js turns the normal round. Checked in three.js's own shader code; mended in `src/viewer/skin-depth.ts`, with a test.
- A nerve left out of a movement vanished when isolated and then unselected. Mended: it is drawn while isolated.
- This file gave 25 parts of the heart and liver among the 36; the builder counted 23 with the test itself. Mended.
- TD-014 still read as if nothing was tried. Mended: it states the remedy built in slice 2 and awaits acceptance.
- The sides test's list held a part 0.023 mm beyond the 20 mm, so a harmless rebuild could fail it; and "all measured" asked for more than 1,500 of 2,610. Mended: a part that newly reaches across still fails; a listed part must reach at least 18 mm; all 2,610 parts with a side must be measured.
- A comment in `tools/data/build.mjs` named the wrong test, and `trial/ankle14.js` did not put the stride back where it began. Mended.

### Checks after the mends

In the page, on 2026-12-19:
- At 380 by 719, Help's Close stays at 32 to 63 pixels from the top after the dialog scrolled 1,500 pixels; a tap on the shade closed Help, a tap inside About's edge did not close it, and its top Close did.
- Leave stood at 504 pixels at all 40 places of walking, while each phase line was one or two lines tall.
- At 1280 by 800, it stood at 368 pixels at 20 places of running; Help's Close sat at the dialog's top right.
- Walking with the skin on drew the see-through skin with no error.
- The left posterior femoral cutaneous nerve was hidden in walking, shown when chosen and when isolated, hidden again after.

`npm run check`, 529 tests, and `npm run smoke` passed. No second fresh reader looked after the mends.

## Acceptance

The owner session accepted the goal at `572976a` and `bda2ed3` on 2026-12-19, word for word in the [approval](approval.md). Reported by the owner session, not run by the builder: on a clean copy at `bda2ed3`, `npm ci`, the typecheck, 529 tests in 28 files, the build and the smoke check passed; in the page at both sizes, Help at its top with "First steps", Move's heading 64 pixels from the top after the panel was scrolled to its end, the heart's beat's line with the view kept, the skin covering from the front, no console error. W8, counted on screen with the pane shown: running 19.2 frames a second, walking 25.7, against the bar of 12: Passed, as reported. Checked by the builder: the host's three check jobs passed on `bda2ed3`.
