The hip is counted anew and the landing foot now meets the floor; slice 2, from the front, is done and is smaller than planned. Running is not begun: it has no source for its muscles. I wait for your look.

Candidate: `c571519` on `dev/feat-walking-running`, draft pull request 12. `npm run check` (255 tests) and `npm run smoke` passed there, on my machine.

## The hip

I looked for about half an hour for a text I could read that says the thigh goes 20 degrees forward and 20 back against the upright while the hip's 30 and 10 are counted against a tilted pelvis. None says it plainly. Two give the second set of numbers without saying from where they count: a handout of a physical therapy residency (Godges, 2007: 25 forward, 20 back) and a course's slide deck after the Rancho Los Amigos terms (20 forward, 20 back, called "apparent"). So your fallback holds:

- The six angles of the hip are the chapter's less 10: 20, 20, 17 behind, 10 behind, 10, 20. Each is marked "set by the builder" and names the chapter's number and the reason.
- 17 behind and not 20: this model's hip goes 17 degrees behind and no further.
- Measured: the landing foot is 28 mm above the floor at the landing and stands from 8 per cent of the stride on. It leaves at about 57 per cent, where the texts have 62. Late in its swing the swinging foot comes down to the floor's height for a moment. No foot is further than 36 mm from the floor.
- The line under "Not shown" and the README say what remains and why the hip is counted so. The guide for a new animation tells its reader to check the count by the floor.

## Slice 2, from the front

- "From the front" was built in slice 1. Tried again at both sizes: it turns the view, the play and the stepping do not.
- The hip's 4 degrees towards the middle are not drawn. This is a change from the plan, and mine. The chapter says the pelvis falls on the unsupported side and so gives the hip its adduction; a lecture of the University of Washington says the same. It is again the hip against the pelvis. This pelvis does not drop, so moving the thigh would draw the pelvis's movement as the leg's. "Not shown" says so. If you want it drawn all the same, it is one track in the file.
- The arms stay still. No text I could read gives the shoulder's angle forward and back and the elbow's bend with their moments in the stride. One paper gives the elbow's whole range, 30 degrees, and is at odds with itself about the shoulder.

## What to try

Start the app from the branch (`npm run dev`). In a window 380 by 719:

- The landing: `http://localhost:5173/#layers=skeleton,muscles&view=-3.1457,0.6583,0.1008,-0.0006,0.6583,0.1008&move=rest&stride=walking:0`
- Late in the left leg's swing, where the swinging foot comes down to the floor's height: the same with `stride=walking:34`
- Toe-off, a little early: the same with `stride=walking:58`

Then "From the front" and "Play".

## What I tried and what I did not

- At 380 by 719 and 1280 by 800, "skeleton" and "muscles", at this candidate: "From the front", "From the side", "Play" and "Pause" by real clicks; the stride stepped by script; the view the same before and after the play; no error in the console. The other buttons, the speed and the slider's drag were tried by clicks at `b26794b` and not again.
- Poses a second, drawn: your 21 at `21aa416` stands; I did not measure again, and my pane cannot.
- Not tried: the skin and the other layers by hand, "A quarter", a phone, a weak machine. Nobody trained in anatomy has read the file.

## The numbers and their sources

- 29 angles: 15 from the chapter; 4 with the chapter's angle at a per cent that I set; 10 set by me, the 6 of the hip and the 4 of the toes after the heel has risen.
- The parts of the stride, the rows of muscles and the time of a stride: as at the last handover.

## Running

- Angles: the data set waits for the human's word, as you wrote.
- Muscles: I have nothing that carries rows. Wikipedia's "Running" describes the stride in words, with a time when no foot is on the ground, and names a few muscles without per cent. A review in PLOS ONE is about a way of measuring. Physiopedia and PubMed refuse an automated reader. Thompson's page is of walking only.
- So both gaps are open, and running is not built.

## Next

Yours: the look. And one choice: slice 4, the trial of the guide by a sub-agent that has nothing else, can go ahead now while running waits, or wait for running. I recommend now: the guide is the part of this goal that outlasts it, and the hip showed what it has to warn of.

Source: [work record](/docs/progress-agent.md), build-4; [notes of the sources](/docs/workstreams/active/feat-walking-running/sources.md).
