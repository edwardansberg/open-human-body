Walking is built and waits for your look; running is not begun. One thing is wrong in it and I need your word on it: the landing foot hangs in the air.

Candidate: `b26794b` on `dev/feat-walking-running`, draft pull request 12. `npm run check` (255 tests) and `npm run smoke` passed there, on my machine.

## The question

The floor you wished is built: a slab, and the whole body lifted or lowered in every pose so that the lower foot stands on it. It was small. It shows this: from the landing until about a quarter of the stride the landing foot hangs above the floor, 103 mm at the landing, 75 mm at 12 per cent, and the foot that should be leaving still stands. From 32 per cent on the standing foot stands as it should. The same happens half a stride later with the left foot.

Why: Perry's chapter gives the hip 30 degrees forward at the landing and 10 behind at the end of stance. Under a pelvis that stands upright, a front leg at 30 and a rear leg at 10 cannot both reach a level floor. I had the chapter read again for this: every number is of the "hip", no angle of the thigh is given, and it does not say from where it counts. My reading, which no text I have read supports: the angles are counted from a pelvis that leans forward by about 10 degrees, so the thigh goes 20 forward and 20 back. Tried in the page with every angle of the hip 10 less: the landing foot stands from 4 per cent on, and no foot is further than 34 mm from the floor.

The file is as the chapter has it. The fault is said in the app under "Not shown" and in the README.

Your choices:

1. Let me look for a text that says how the hip's angle is counted in a walking body (reading only, no download), and count the hip by it. If I find none that can be read, we are at 2 or 3. Recommended.
2. Count every angle of the hip 10 degrees less, each key marked "set by the builder" with the reason. The feet then stand; five numbers of the drawing are mine and not a text's.
3. Leave the angles and take the floor away, with "no floor" under "Not shown", as you said for a floor that looks wrong. The fault is then still in the pose, only harder to see.
4. Leave it as it is, said as a fault.

## What to try

Start the app from the branch (`npm run dev`). In "Move", press "Walking", then "From the side". Or open a paused stride; these are the views I had in a window 380 by 719:

- The landing, where the foot hangs: `http://localhost:5173/#layers=skeleton,muscles&view=-3.1457,0.6583,0.1008,-0.0006,0.6583,0.1008&move=rest&stride=walking:0`
- The heel rising, where the standing foot stands: the same with `stride=walking:40`
- Midswing: the same with `stride=walking:75`

You should see: "Play" and "Pause"; a slider "Stride" that steps through it by hand; "As in life", "Half speed", "A quarter"; the working muscles marked on both legs and changing as the stride goes; under the controls each leg's part of the stride, its rows with what each muscle does, whether it brakes, pulls or holds, and its passage; "Not shown" with six lines; "Leave" brings the body to rest and the sliders back. The view moves only on "From the side" and "From the front".

## What I tried and what I did not

- At 380 by 719 and at 1280 by 800, with "skeleton" and "muscles", by real clicks: "Move", "Walking", "From the side", "Play", "Pause", "From the front", "Leave", the speed, and a drag of the stride's slider; a link with a stride opened. No error in the console, nothing runs over the side. The view was the same before and after six seconds of play and after the drag.
- Poses a second, drawn: not measured. My browser pane is not on a screen and draws about 2 frames a second whatever the page does; the panel read 2.3 and 2.5 there. Working out a pose without drawing it takes 34 ms with "skeleton" and "muscles" and 62 ms with the skin, so at most 29 and 16 a second on this machine. The panel shows the drawn number beside the slider when it plays; in your window it is the true one.
- Not tried: the skin and the other layers by hand, "A quarter", a phone, a weak machine. Nobody trained in anatomy has read the file.
- The right longus colli (slice 0) is in the app: found by search, in front of the neck's spine.

## The numbers and their sources

- 29 angles: 19 from the chapter; 6 with the chapter's angle at a per cent that I set; 4 set by me, the toes after the heel has risen.
- 7 parts of the stride: 4 from Thompson's page; the 3 of swing set by me.
- 20 rows of muscles, none set by me: 12 on both texts, 7 on the chapter, 1 on Thompson alone (the muscles along the spine). 10 say how the muscle works; 5 of them brake.
- The time of a stride, 1.1 seconds: set by me.

Your five passages, as the chapter has them (headings in the workspace's `sources.md`):

- Iliacus: terminal stance (it brakes), preswing, initial swing, midswing. Not in loading response, midstance or terminal swing.
- Tibialis posterior and the peroneals: named in terminal stance only.
- The long flexors of the toes: terminal stance, as a group; flexor hallucis longus alone in preswing.
- Rectus femoris: preswing only, briefly, against the knee's bending. Thompson has it on into initial swing; the row says so.
- The toes: 20 degrees bent up at the end of terminal stance; no angle in preswing, so the 20 is held until the foot leaves, set by me.

Where the texts differ the file follows the chapter: the calf stops when the other foot lands, where Thompson has it push off.

## Next

Yours: the look, and the choice above. Mine after it: the hip as you decide, then slice 2, from the front. Running stays for your decision after this look; I have read no source for its angles or for the arms.

Source: [work record](/docs/progress-agent.md), build-2; [notes of the sources](/docs/workstreams/active/feat-walking-running/sources.md).
