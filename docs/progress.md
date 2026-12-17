# Briefing: goal 12, a living trunk in running

Date: 2026-12-18. Status: Ready for your acceptance.

Running's trunk now moves as one measured runner's did, and the neck keeps the head level and looking ahead. Walking's trunk turns and rocks a little. All checks pass, and a fresh reader saw nothing passing through. One thing is not yet checked: whether the play stays smooth, at least 12 poses a second. I could not time it, so your count on screen is the next step.

## What you will see

- Running:
  - The pelvis leans forward and rocks with each step, as the runner's did.
  - The trunk turns 9.2 degrees each way against the pelvis; seen from above, the shoulders turn 7.5 each way.
  - The trunk bends to the side and leans with the pelvis. From the sacrum to the base of the neck it leans 10.1 degrees on average; the runner leaned 10.9, Carson's runners 4.9.
  - The head stays within 0.1 degrees of level and straight ahead.
- Walking:
  - The trunk turns 3 degrees each way against the still pelvis, after Prins.
  - It rocks forward and back 1.5 degrees each way, after Ceccato.
  - The neck turns the head back, so it looks ahead; the head rocks with the trunk by 1.6 degrees.
- Not drawn, and said under "Not shown":
  - the pelvis's drop and turn in running, because no reading of the hip's other two angles kept the standing foot still (TD-015);
  - walking's pelvis.

## What was checked

- Typecheck, all 495 tests, the build, the smoke check and both tools' own checks passed.
- The tests hold that nothing passes through, leg against leg or arm against trunk, at every per cent of both movements.
- A fresh reader looked at six sheets: walking and running from the side, the front and above.
  - It named each movement and view, and found the arms and legs in opposition and the head steady.
  - It found "the pelvis and shoulders move a little without jerking". Goal 11's reader's main complaint, a trunk "square to the front", was not raised.
  - Like goal 11's reader, it found no moment with both feet in the air. That is the body's small rise and fall, TD-003; the feet stay within 4 mm of the floor in the floats.
  - It saw running's trunk as upright. The bones say otherwise: it leans 9 to 11 degrees, twice as far as in version 0.11.0. Why it reads as upright is not established.
- Two readers checked the change. They found no wrong number. Their 13 findings were out-of-date words in the documents, the app's texts, a test's name and a tool; all are corrected.
- The runner turned his trunk about 13 degrees each way against the room, because his pelvis turned too; here it is 9.2, against a pelvis that does not turn.

## Your decision

1. Count poses a second on screen, in running and in walking, at the size you use. The plan's bar is at least 12. In this goal's first slice a frame with a moving trunk took 55.8 ms in running and 48.5 in walking, against 63 as released; the final tracks were not timed.
2. Accept goal 12, or say what to change. After your acceptance I merge it and release it as version 0.12.0.

The two are one review: the count is part of the acceptance.

Evidence: `docs/workstreams/active/feat-running-trunk/evidence.md`; the six sheets and two front pictures are in your notes folder. Source: `docs/progress-agent.md`, revision build-7.
