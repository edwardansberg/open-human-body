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
