Slice 3 of the second part is built and saved as `2cb1da4`: the trunk and the neck bend forwards, backwards and sideways and turn, and the head, the arms and the ribs go with them. The checks passed on the development machine; Linux and macOS are pending, and bending the trunk is slower than moving a limb. Pull request 8 is merged on your word. One decision is asked of you: whether slices 1 to 3 are handed over now as a first part.

What is new in the Move mode:

- Two joints without a side, "Trunk" and "Neck", each with three sliders: forwards and backwards, to the left and to the right, turning to the left and to the right. The head can be grabbed and pulled; the trunk has sliders only.
- The spine is a row of 25 pins, one at every disc and two under the skull. The vertebrae stay stiff and stay on one another. A bent arm stays bent on a bent trunk.
- 61 rows from Gray with their passages, pages 291 to 296, 391 to 402, 417, 418 and 467. Two are marked "1918 and today differ": the semispinalis capitis in both turns of the head.
- The twelve ranges are the ones that 38 CFR 4.71a counts as normal: trunk 90 forwards, 30 backwards, 30 to each side, 30 turning; neck 45, 45, 45 and 80.

To look, start the branch and open these addresses:

- `#layers=skeleton,muscles&view=1.6,1.2,0.4,0,1.1,0.1&move=trunk.flexion:60` (from the side: the trunk bent forwards)
- `#layers=skeleton,muscles&view=0,1.6,1.1,0,1.55,0.05&move=neck.rotation:60` (from the front: the head turned to the left, the muscles of the right side marked)
- `#layers=skeleton,muscles,skin&view=0,1.3,1.8,0,1.2,0.05&move=trunk.lateral_flexion:30,trunk.rotation:20,neck.flexion:30` (with the skin: three movements together)

Numbers, the longest edge of a muscle along the spine against its rest length, and the one that a thousandth exceed: trunk forwards 90 degrees 3.1 and 1.5; sideways 2.8 and 1.4; turned 3.5 and 1.7; neck forwards 1.6 and 1.3; head turned 80 degrees 4.1 and 2.6.

What did not come out as planned:

- Time. With five layers shown, a step of the trunk takes about 0.12 s, so the picture follows in about 8 steps a second, and its first step takes 2.9 s (4.6 s with the skin). A limb takes 0.04 s. I shortened the first step from 10.4 s; a further gain needs the bend computed on the graphics card, which I did not try. The plan asked for the figure and set no value at which it fails; that is yours to judge.
- The pelvis stands still. The regulation's 90 degrees forwards are measured on a standing person who also tips at the hips; here the spine makes all of it, so the back is rounder than a real one. The README, the help and the guide say so.
- When the head turns far, the floor of the mouth and the front of the throat are drawn out (the 4.1 above).
- The trunk has no handle: a pull on the chest turns the view. My decision, easy to change.
- One row is left out with a note: the internal oblique in turning the trunk. Gray gives one rule for all abdominal muscles of a side; I could not read a text of today that says to which side this one turns.
- Plate V of the regulation is a drawing and was not read; the ranges come from its text.
- Rows that neither book of today speaks of, so not compared: psoas major, longus capitis, the small muscles between skull and neck, the upper trapezius for the head, semispinalis cervicis, multifidus, iliocostalis cervicis and all ligaments. OpenStax was read by a sub-agent, not by me; StatPearls gave only summaries.
- How much of a bend each pin takes is set by eye after Gray's words; the book gives no degrees.

Checked on the development machine: `npm run check` (179 tests) and `npm run smoke` passed. Not verified: Linux and macOS until the pull request has run; whether meshes pass through one another; the skin and the organs by measurement; the shoulder blade on a far bent trunk; anatomy by anyone trained.

Your decision. You allowed me to offer a handover in two parts if, after the spine, the result is clearly better than version 0.4.0 and stands on its own. I think it is and does: muscles at shoulder and hip no longer tear, the arm rises above the shoulder, and trunk and neck move, each with its table. These are alternatives:

1. First part now. In my next turn a sub-agent reviews `2cb1da4` independently, I fix what it finds, measure the right side, and hand slices 1 to 3 over for your look. Fingers, toes, the sole and the smaller points follow as a second part. People get the spine sooner, and the review meets a smaller piece. It costs one more handover and one more release.
2. Go on. Slice 4 next, fingers and toes, and one handover after slice 6. Fewer messages for you; the review then meets everything at once.

I recommend the first, because the spine and the shoulder are the heavy part and are best looked at while they are fresh.

Source: [work record](/docs/progress-agent.md), slice-3.
