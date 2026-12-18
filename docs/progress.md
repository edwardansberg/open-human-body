# Briefing: goal 14, getting ready for version 1.0: the result for your acceptance

Date: 2026-12-19. Status: Ready for user validation. Result `572976a`, for the owner session.

The six slices are done. Four were built as planned, and slice 3's two changes were tried and not built, because each failed a test set before it. A new fresh reader, told nothing, found nothing that blocks a first-time user or shows something false. Two "confuses" faults it found are mended and checked in the page. Your next step is to try the result, count W8 on screen, and accept it or send it back.

## What a user now finds

- Move's controls in view. Help and About open at their top, with a short "First steps". On a phone they also have a Close at the top and close with a tap beside them.
- A process says where it is seen, with a button that goes there; the view still moves only when the user asks.
- No muscle shows through the skin.
- The skin nerve at the back of the thigh no longer hangs between the legs in walking and running (TD-014).
- The stray piece of the right fibular vein is gone from the left thigh.
- The search answers "not in this model", with the reason, for the 41 structures the project knows it lacks.
- Walking's and the deep breath's words match what is drawn. The debt register is brought up to version 0.13.0.
- Walking's and running's buttons no longer move while the stride plays.

## Not built

- The big toe within its own limit: the foot would push off on its second toe. Letting both toes follow needs a higher limit for the small toes, set by eye. That is your call; I do not propose it.
- TD-017, the runner's foot turning outward: with his ankle's axis, the foot still turned 7.8 degrees against the gate of 5. It stays in the register, with the trial.

## For your judgment

- 13 parts named left or right reach more than 2 cm across the middle line. Among them are the right and the left ascending lumbar veins, each mostly on the other's side and perhaps exchanged. Nobody here can make that call, so nothing was cut; a test names them.
- The fresh reader's other four "confuses" fall under faults the plan left:
  - Leave keeping a close view (fault 3, as you decided);
  - the technical texts (fault 5);
  - the rate line (fault 14, which you keep).
  - The legend over the feet on a phone I read as fault 8, the phone's layout; you may judge otherwise.
- The data build and one of my scripts read the downloaded `.cache` folder through the repository's own tools, as builds always have. It is noted in the evidence.

## Limits

- Readers are models, not people. No second fresh reader looked after the last mends; I checked them in the page at 380 by 719 and 1280 by 800.
- Seen once and not reproduced:
  - walking not lifted off the floor in a page with a part chosen;
  - Move opening with its Movements row out of view.
- Checks: 529 tests and the smoke check passed.

## After you accept

I close the goal with a version of at most 0.14.0, never 1.0. Then I mark the pull request ready and merge it, as two separate commands pinned to its head; if either is refused, I stop and tell you the words.

Source: `docs/progress-agent.md`, revision plan-1, result `572976a`; the [evidence](workstreams/active/fix-ready-for-1-0/evidence.md).
