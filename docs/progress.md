# Briefing: goal 10, the arms, the core and the back: walking, for your look

Date: 2026-12-17. Status: Implementing. Walking's handover after slice 3.

## Done

- Walking swings its arms and bends its elbows by Kahn 2019's healthy walkers:
  - the shoulder moves from 7.7 degrees back to 16.7 forward;
  - the elbow bends up to 27.4 degrees;
  - the arm is held out by 6.4 degrees.
- Each arm is furthest forward as the other heel lands (Yegian, De Blasiis). From the side the hand travels about 39 cm: 43 pixels at 380 by 719, 113 at 1280 by 800.
- The trunk rocks forward and back by 1.5 degrees either way, twice a stride, by Ceccato 2009. The head goes with it; it moves 27 mm, about 3 pixels from the side at 380 by 719.
- New rows of muscles, each with its text, under "Right arm", "Left arm", "Trunk" and "Trunk, right side" or "left side":
  - the back's long muscles, from the neck down, on the side of the standing leg (Ceccato);
  - the belly's straight and outer oblique muscles through the whole stride, and the multifidus (Mazaheri, on your word);
  - the front of one deltoid with the back of the other (La Scaleia, with Pontzer in the source and the note).
- "Not shown" now has the trunk's turn of about 6 degrees, its side bend, the arm's turn and side swing, the arm muscles without times, and the head.
- Your sample point "the shoulders turn a little against the hips" is not drawn: it is the turn, left under "Not shown" by your answer 3.
- A movement's panel has no "How it is drawn" section, so Pontzer's words sit in the deltoid rows' note.

## Checked

- Passed: W1, W2, W6, W7, and A7 by real clicks at both sizes. W3 to W5 Passed by the watcher test.
- W9: most of the back's muscles lie under the trapezius and the latissimus dorsi, where neither view button shows them. Each such row's note now says: click the row's name, then press G. I tried that on three of them, and they show.
- Two readers checked the change against plan-2, your answers and the sources notes. They found 16 defects, and I fixed them all. Among them: the elbow's straightest key is back to plan-2's 0, and the back row from Thompson's page now stands under the trunk, not under a leg.
- `npm run check` (472 tests) and `npm run smoke` passed on this machine.
- W10, a fresh reader's look at pictures: Pending, together with running at the end of slice 4.
- The Browser pane was not on screen, so poses drawn a second are Pending. Please measure them as you did for running.

## Your decision

The rocking trunk makes walking slow. A pose now takes 88.7 ms to work out, against the aim of 70 and about 30 before. The trunk's angle changes at every pose, so all 2,890 parts that the spine carries are bent again each time. Plan-2 said a rocking lean costs no more than a held one. That was my mistake.

- A. Hold the trunk upright and put the rocking under "Not shown", with Ceccato's 3 degrees. Walking goes back to about 30 ms a pose. The rocking moves the head by only 3 pixels at 380 by 719. I recommend this.
- B. Keep the rocking, and accept fewer poses a second, likely about 10, as with the turning trunk.
- C. Keep the rocking and give the trunk its own speed work, as a later slice: the upper body would move as one piece. It is larger work, and I have not tried it.

Until you choose, I build slice 4, running without the arm swing, and leave the rocking as it is.

Source: `docs/progress-agent.md`, revision build-8.
