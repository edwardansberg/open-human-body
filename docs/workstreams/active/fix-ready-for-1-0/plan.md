# Goal 14, plan-1: getting ready for version 1.0

Written 2026-12-18 by the builder, on `55965dd` and the [review](review.md); one reader tried to refute it, and its ten findings are answered here. For the owner session's approval. Nothing is drawn or changed in the app before that approval.

## The outcome

After this goal a first-time user meets, in ten minutes, no fault that blocks them or shows them something wrong. A fault "reads as broken" when the review ranks it "blocks", "nearly blocks" or "misleads". The faults that remain are stated, and what stands before 1.0 is in the human's hands: three questions, below. The version stays 0.13.0 until a release; at this goal's close it would be 0.14.0 at most, never 1.0.

## What I propose to repair, in this order

Each slice ends with `npm run check`, `npm run smoke`, pictures at 380 by 719 and 1280 by 800, a commit and a push. Every number that moves a part has a source or is marked as the builder's, and none is chosen to make a mark pass.

### Slice 1: the first ten minutes (faults 1, 2, 3, 7, 14 to 20)

- Fault 1: pressing Move brings its controls into view; the panel scrolls to them, at both sizes.
- Fault 2: Help and About open at their top. The focus goes to the dialog's heading, not to the Close button at the bottom (`index.html:197`, `:253`). Help gets a short "First steps" at its top, in plain words: turn, select, search, places, Move, a movement, a process. The long text stays below it.
- Fault 3, a product choice for the owner session. Today a recorded rule says that nothing but "From the side", "From the front", "Go to …" and "Show" moves the view. It was set in goal 6, and it is written in `index.html:145` and `:168`, `src/ui/move-panel.ts:306` and `src/app.ts:1033`. I propose a narrow exception:
  - When the user clicks a process in the chooser while the view shows the whole body, the view goes to the process's place, as its "Go to …" button does. "Leave" then goes back to the whole body.
  - It never happens in `chooseAnimation` called from a script, when a link is restored, or when the user has framed another view.
  - The three texts and the comment are rewritten. The runbook's checks, which call `chooseAnimation` from a script, keep their meaning.
  - The alternative, if the owner session keeps the rule: no view change, and the line under a process's name says "Go to the heart to see it" until the user goes there.
- Fault 7: on a phone, choosing a place closes the Layers drawer.
- Fault 14: the rate line says "1 pose a second". It stays shown, because the owner session counts W8 from it.
- Fault 15: the phase lines under the sliders wrap in full instead of ending in "…".
- Fault 16: on a phone, Help's entries stand in one column.
- Fault 17: Roman numerals in part names show in capitals ("segment IV"). This is display only; the data's names stay.
- Fault 18: the search box empties when its result is chosen or the selection changes.
- Fault 19: on a touch screen the status line says to pinch, not to scroll.
- Fault 20: "Processes" lines up with all four of its buttons.
- Done when: each has a test where a test can hold it, and pictures at both sizes show it. Size M.

### Slice 2: the skin and the nerves of the skin (fault 4, TD-014)

- First, measure in the page's memory which parts lie outside the skin's surface, and by how much. Write the measure down before any change. With the skin on today, muscles show through on the forehead, neck, upper belly, shins and calves.
- Then choose the remedy from that measure, without moving any part's data. The likely one is the skin drawn with a small depth offset toward the viewer, so that parts just under or through it stay hidden.
- TD-014: from choosing a movement or a process until "Leave", with the skin off, the nerves of the skin that lie at the skin are not drawn. They are picked by measure into a list held by a test, not by the word "cutaneous", which also names the deep musculocutaneous nerves and 16 bursae. The lateral femoral cutaneous nerve is measured too.
- Done when:
  - With every layer and the skin on, pictures from the front, the side and the back at both sizes show no muscle, bone or vessel through the skin. If a remedy cannot reach that, the slice is recorded as Failed for the skin, and the parts still showing are named in the app's text and the register.
  - No nerve hangs free from the side in walking or running at 25, 50 and 75 per cent, at both sizes.
- Size M.

### Slice 3: running's foot (the toes, TD-017)

- The toes. The big toe follows the foot within its own limit of 60, instead of being held at the small toes' 50 by the copy in `tools/running/keys.mjs:280`. Then `keys.mjs --write` and `--check`, and the floor and the figures of TD-003 measured again. The small toes stay at their limit, which is set by eye; raising it would be the owner session's decision, and I do not propose it.
  - Done when, measured before and after on the drawn bones: at 34 and 35 per cent the leaving foot's lowest bone is the big toe's, and the ball of the foot stands lower than it does today.
- TD-017, a trial first, in the page's memory only: running's ankle turned about his ankle's axis, placed in this model's shank. Two gates, both measured on the build of the trial itself, not against another version:
  - Heading: over the time on the ground the foot's heading changes by at most 5 degrees outward. Today it changes 15.2 outward; his turned about 16 inward. The 5 is the builder's number, set here before the trial.
  - Floor: while the heel is down, the standing foot slides at most 25 mm and turns at most 4 degrees. These are the owner session's gates of goal 13.
- If both gates hold, I build it, with the axis set per track so that walking does not change, then the keys, the floor and the words again. If either fails, the trial is recorded, TD-017 stays under "Not shown" and in the register, and the goal goes on.
- Done when: either the built foot passes both gates in the page at both sizes, or the trial's numbers are written in the evidence and the register.
- Size L, the largest risk of the goal. It comes after slices 1 and 2, so that a failure holds nothing else back.

### Slice 4: data faults a careful user can find (TD-002, TD-001)

- The "right fibular vein". First look at what its piece in the left thigh is. If it is a stretch of that vein mislabelled, the build drops it, the way it already swaps the thumb's files. A new test holds that every part named left or right lies on its side. Any other part it finds is shown to the owner session before anything is cut.
- The audit's doubled side ("Left atrium, left") is fixed, and the register's stale thumb point and revision are corrected.
- TD-001: a search for one of the 41 structures that the project knows it does not draw answers "not in this model", with the project's reason, instead of "No part is called …". The build carries that list into the shipped data. The 14 bare reasons are worded plainly: neither of the two models this app is drawn from has it.
- The rebuild reads the earlier, allowed downloads in `.cache`, which are on disk. If one is missing, I stop and ask; I do not fetch it again on my own.
- Done when: the vein lights only the right calf; the new test passes; the search answers those names at both sizes; the audit and the README agree with the new parts revision.
- Size M. If time runs short, this slice is the one cut, to a goal of its own.

### Slice 5: the words made true

- TD-005: walking's foot stands from about 6.5 per cent, not 8. The leaving per cent is measured again and written as measured.
- TD-008: the stomach's and spleen's lines give their volumes, 1.10 and 1.17, as the liver's gives 0.96.
- TD-012 and TD-016: the register's stale text and figures brought up to 0.13.0.
- TD-003: its figures again, after slice 3.
- TD-006: a test refuses OpenStax in any new row, and lists the 24 existing rows by name. The rows themselves stay as released until the human speaks.
- The roadmap's goal 9 entry gets the human's answer of 2026-12-16.
- Done when: `tests/docs.test.ts` passes, and a reader finds no figure that differs from the page. Size S.

### Slice 6: the yardstick and the handover

- A new fresh reader, told nothing, spends the first ten minutes at both sizes.
- Passed when:
  - none of the faults repaired in slices 1 and 2 is seen again;
  - no fault ranks "blocks", "nearly blocks" or "misleads";
  - no fault ranks "confuses" beyond those this plan leaves by name.
- Two readers at most review the change; their findings are answered.
- The handover goes to the owner session.
- Size M.

The whole goal is about six to eight days of work by the review's scale: slices of M, M, L, M, S and M. Slice 4 is the cut if that proves too long.

## What I propose to leave, with the reason

- TD-004, the calf in the push from the paper's moments: it reverses the owner session's own earlier choice. I recommend leaving it, unless the owner session wants it; it is S.
- TD-011, the ribs about their own planes (fault 13 too): M, and it risks the lungs' mark that passed by a hair; the app states the miss. Next after 1.0, unless time remains and the owner session asks for it.
- TD-003's diagnosis of the height: M, with no certain result. After 1.0.
- TD-007 and TD-008's drawing, TD-012's pelvis, TD-005's foot: L or larger, or they need a source.
- TD-002's papillary muscle, its doubted pairs and the three search names that may lead to the wrong part: anatomical calls nobody here is trained to make.
- The faults left, each with its reason:
  - 5, the builder's notes in the user's text: a rewrite of every panel, L. The plain "First steps" of slice 1 is the part I propose now.
  - 6, the selection's colour through a movement; 9, the camera after a search; 10, "Leave" resetting the user's pose; 11, the Move mode turning layers on. Each is a product choice and S. The owner session may add any of them to slice 1.
  - 8, the phone's header: a new layout for the phone, M to L.
  - 12, the muscles' lengths: the note already says it is a drawing; changing how lengths are told is a product choice.
  - 21, the iliotibial tract's group: an anatomical call.
- W8: the owner session's, counted on screen.

## Three questions for the human

The owner session puts them. Each has my recommendation.

1. OpenStax. Twenty-four rows of the Move mode name OpenStax as "today's text", a book the project no longer reads. Should they move to StatPearls, read through Europe PMC as the handbook allows, with a mark dropped wherever no allowed text says the same? Or keep naming OpenStax, or ask its publisher? I recommend moving them, before 1.0, as a short goal of its own after this one. Some marks may go.
2. What "finished" means for 1.0. The app is one male body. About half the structures of a standard list are missing, a female body's among them. Nobody trained in anatomy has read it, and it has been tried only in one desktop browser, by models. May version 1.0 be called finished with these written as its limits, in About and the README? I recommend yes. I also recommend that the human, or someone they choose, tries it on a phone for ten minutes before giving the word.
3. Measured data before 1.0. The movements could become truer in three ways:
   - running's muscle times, from the study's measured muscle signals, which would be a new download;
   - walking's hip and pelvis, from a text or a data set that says from where the hip is counted, which would be a new source;
   - running's body height, from the study's pelvis height, which is already downloaded. The question there is whether the human's "yes, absolutely" of 2026-12-17 covers it.
   Should any of them come before 1.0? I recommend none before 1.0, and after it one at a time.

The sub-agents' old worktrees under `.claude/worktrees` are the human's to remove when they wish; they hold old copies of the OpenStax rows. This is not a question.

## For the agent

- Assumptions, each with an early test:
  - The skin's show-through is a few millimetres of overlap that a depth offset hides. Test: slice 2's measure, before any change.
  - The big toe's own limit holds the foot without new floor faults. Test: the floor measure at 33 to 36 per cent, right after `keys.mjs --write`.
  - His ankle axis can be placed in this shank. Test: slice 3's trial, before any code.
  - The vein's piece is the vein's. Test: look at it in the page before the build changes.
  - Fault 3's narrow exception breaks no link and no runbook check. Test: the link tests and the runbook's process lines run against it before it is committed.
- Recovery: each slice is its own commit. A slice that fails its gate is recorded and left. The slices after it do not depend on it, except slice 5's TD-003 figures, which wait for slice 3.
- Publication: the branch `dev/fix-ready-for-1-0` and its draft pull request. At the merge: `gh pr ready` and `gh pr merge` as two separate commands, pinned to the head; if either is refused, stop and tell the owner session the words.
- Not authorized by this plan: any download, any new source, reading for TD-006, the version 1.0.
