# Review of plan-1

Two readers, 2026-12-18, at `6e4a811`, with no other words than the files. One read the plan against the owner's task and the app's files; the other checked the figures, the arithmetic and the two scripts' code. Neither ran the scripts nor opened the data. 27 findings, several of them the same point. Each is answered below, and the plan, the sources and `floor13.mjs` were changed before the plan was handed over.

## The floor's measure

- **The pivot was not measured as goal 12 measured it** (task reader 1 and 15). Goal 12 took the pivot as the heading against the stride as released; the early test took the heading's own range. Accepted.
  - `floor13.mjs` now measures 0.12.0 the same way. It gives the pivot against 0.12.0 beside the heading's own range, over the time on the ground and while the heel is down.
  - The plan's headline changed: the pivot is 3.0 to 3.5 degrees while the heel is down, and 4.1 to 7.3 over the time on the ground. Before, it said the pivot was above 4 under every count.
  - The slide is now taken over per cents 0 to 35, as goal 12's `at < 36`.
- **The recommended option c failed its own figure, and its landmarks differ** (2, 16). Accepted. Option c now states its predicted fail on the heading by 0.7 degrees and that the landmarks differ. The recommendation moved to option b, the heel down, with its prediction at the edge.
- **The slide quoted with the sway drawn while question 3 recommends against it** (16). Accepted. Each figure is now given without the sway, with the sway in brackets.
- **"Only count 1 keeps the slide within 20 mm" was false** (22). Count 2 with the sway gives 19.9. Corrected.
- **The feet's gap compared edge to edge against his heels centre to centre** (6, 19). Accepted. The comparison is gone. The gap is given against 0.12.0 measured the same way, 115.8 mm on boxes.
- **The rise and fall left out the floats** (7, 18). Accepted. The test now draws the floats as the app does, with `arcLift`, and takes the range over the whole stride, as goal 12 did. With the recommended count it gives 47.3 mm, against 0.12.0's 25.2 measured the same way. Slice 1 measures it as goal 12 did.
- **The boxes' roughness was not shown.** It is not a reader's finding, but it follows from 19. 0.12.0 measured on boxes is now set beside goal 12's figures from the page. The heel heights differ by about 8 mm, the other figures by 2 to 9.

## The hip's count

- **6.94 was called measured, and the pelvis frames' match was unstated** (3). Accepted in part.
  - The count is now taken where the drawn tilt is made, on the tilt column: 13.51 less 6.5, 7.01. A reader noted the 0.07 between the two (24).
  - The plan now says what the count keeps: his thigh's line in the room. That needs no match of the two pelvises' frames, only his femur's knee place, which the survey now reads (0.6 degrees behind the femur's axis at a straight knee, and within about half a degree either way as the knee bends).
  - What the count does not keep, the hip's angle against the drawn pelvis, is said in question 2. The pelvis markers' line of his model, 8.7 to 9.5 degrees at zero, is reported and not used.
  - "Measured" is replaced by "worked out".
- **The before-and-after with the count are not printed by a script** (27). Accepted. The plan now says they are the printed figures less the count, worked by hand.

## The legs

- **"His left foot slides more" had no source** (4, 20). Accepted. It is gone. The plan now cites what the survey does measure, his feet's different facing against his pelvis, and slice 1 reports his left and right curves.
- **The directions were checked on the right leg only** (5). Accepted. `floor13.mjs` now checks both legs; the left moves as the mirror.
- **Question 4 asked what the task had decided** (21). Accepted. The halves are made symmetric by the builder's rule, as the task says, and the question is gone. The events' question became question 4.

## The rows and the words

- **Rows 2, 3 and 7 and the swing's halves at 66 instead of 67.5** (8, 17). Accepted. The file's 68 is half the swing by plain arithmetic, not the knee's most bend. They move to 67.5, and the phases keep the rule of halves.
- **"Not shown" entries left out** (9). Accepted. Entries 0, 1, 2, 3, 11, 14 and 16 are named, and so are the sources of `strideSeconds`, `ground` and the phases.
- **The About dialog's Fukuchi item** (10). Accepted, named.
- **README, DATA-LICENSE and data-sources passages left out** (11). Accepted. Each passage the readers named is listed, and `docs/dev/architecture.md`'s line on two sets of runners besides.
- **The task's limits not restated** (12). Accepted. A section "Limits" now holds them.
- **W13 on the drawn collarbones** (13, 23). Accepted. By the angles it is 13.4 each way at 40, and on the drawn collarbones about 11.7, from goal 12's measured 81 per cent. The plan gives both.
- **The heel's height left out of the plan's summary** (14). Accepted, now in the summary, marked as rough.
- **The turned-out foot compared on unlike landmarks** (25). Accepted. The "Not shown" line on it waits for a like-for-like measure in slice 1.
- **The leaving's two conventions** (26). Accepted. The plan says part of the 1.5 between his 35 and the runners' 36.5 lies in the measure.
