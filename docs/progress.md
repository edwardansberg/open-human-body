Walking is finished and waits for your acceptance; running is out of this goal and stands on the roadmap as goal 9. The checks pass, I tried the result by real clicks in a narrow and a wide window, and an agent that had only the guide added a movement with it. Not verified: the mended guide by a second agent, the anatomy by anyone trained, a phone. Next: your look, the human's chance to look, then your acceptance and your words to merge and to release.

Result: the code at `5096198` on `dev/feat-walking-running`, draft pull request 12; the handover's commit adds documents only. `npm run check` (255 tests) and `npm run smoke` passed on my machine with these documents.

## What a person gets, beyond version 0.5.0

- In the Move mode, "Walking": play, pause, a slider over the stride, three speeds, the working muscles marked on both legs as the stride goes, "From the side" and "From the front", a floor under the feet, and a list of what a walking body does and this model does not.
- The right longus colli, which the model lacked.
- For an agent: a guide by which a new movement is one data file and one line in a list.

## Slice 4: the guide tried

A sub-agent got the guide, an invented text about marching on the spot, and nothing else. In about ten minutes it wrote the file; the checks passed at its first run; it read none of the app's code. It wrote down 24 stumbles. What came of them:

- A fault of the app, which my own looks had missed: a movement opened by a link at a place where one leg stands straight drew the body 35 cm through the floor. Walking never showed it, because both of its legs are bent in every pose. Mended, and tried again by link with the trial's file.
- A script can now read what an eye could not check: the angle of every joint, the names of the marked parts, how high each foot is above the floor. Choosing a movement by script now waits until the body stands in its first pose.
- The guide says more: what to do when the model lacks what the text describes, in three cases; where the parts of a named group may come from, never from memory; thirteen small facts.
- Its movement is not shipped. Its file is kept with the notes of the trial.

What the trial does not show: one agent, one invented text. The mended guide was not tried again.

## Running, taken out

As you wrote, the documents change with this handover:

- The roadmap: goal 6 is walking; goal 9 is running, begun when its angles and its muscles both have a source. It names the data set, its licence and size as you read them, and that the download waits for the human.
- The README says that running is not in the app, and in one sentence for what it waits.
- The plan has a note at its head. The record's criterion AC8 points to goal 9.
- What I learned about running's sources is in one place: the notes of the sources, "Running: what goal 9 takes over". It names one more thing running needs and a file cannot say yet: a body that leaves the ground.

I have nothing that speaks against accepting walking alone.

## What to try

Start the app from the branch (`npm run dev`). In a window 380 by 719:

- The landing: `http://localhost:5173/#layers=skeleton,muscles&view=-3.1457,0.6583,0.1008,-0.0006,0.6583,0.1008&move=rest&stride=walking:0`
- Toe-off, a little early: the same with `stride=walking:58`
- "Play", then "From the front", then "Leave".

Load the page anew after pasting a link into a tab that already shows the app; a link is read when the page loads.

## What I tried and what I did not

- At `5096198`, at 380 by 719 and 1280 by 800, "skeleton" and "muscles", by real clicks: "Move", "Walking", "From the side", "Play", "Pause", "Leave". The view was the same before and after the play; nothing overflowed sideways; no error in the console; a link at 40 per cent opened at 40.
- Tried at earlier commits and not again: "From the front" (`c571519`); the speeds and a drag of the slider (`b26794b`).
- Poses a second, drawn: your 21 and 22 stand. I did not measure at `5096198`, and my pane cannot; the floor's reckoning there looks at a few more bones in each pose.
- Not tried: the skin and the other layers by hand, a phone, a weak machine. Nobody trained in anatomy has read the file.

## The numbers and their sources

- 29 angles: 15 from the chapter; 4 with the chapter's angle at a per cent that I set; 10 set by me, the 6 of the hip and the 4 of the toes.
- 7 parts of the stride: 4 from Thompson's page, 3 set by me.
- 20 rows of muscles, none set by me: 12 on both texts, 7 on the chapter alone, 1 on Thompson's page alone.
- The time of a stride: set by me.

## Running's two texts, read after the handover

Both could be read; the notes of the sources have what each says ("Two texts read on 2026-12-04").

- Physiopedia's page opened in the browser pane, where the fetcher had been refused. It has a list of angles of hip, knee and ankle at named moments of a running stride, and eight rows of muscles with per cents. Neither list cites a source row by row, no speed is named, the per cents are counted now of the cycle, now of stance, now of swing, and one sentence is plainly wrong. The page names no open licence.
- Novacheck's review: CORE's page asked for proof that I am no robot, and I left it. A copy on a physiotherapist's site, not the publisher's, came to the pane as a file to save. I did not save it; if a save dialog is still open on the human's screen, it can be closed. The fetcher read the same address, and I extracted the text outside the repository, as with the earlier texts. Its text gives the muscles by groups and by halves of stance and swing at 3.2 m/s, and the knee's angles in words. Hip and ankle are curves in figures, which I cannot read. It is the first text I read that names both counts of the hip, against the pelvis and against the vertical; it gives no number for the difference.
- My reading: the muscles are near what walking had, weaker in the per cents. The angles of hip and ankle still need the data set, or your word that Physiopedia's uncited list will do, marked for what it is. A body that leaves the ground is needed either way. The roadmap's goal 9 says this now; the README's sentence is shortened so that it stays true.

## Left as it is

- A link pasted into an open tab changes nothing until the page is loaded again. That holds for every field of a link since the first release. It is small and would be a change of its own.
- The arms stay still and the hip's 4 degrees sideways are not drawn, as you confirmed.
- The version's number is still 0.5.0; it changes with the release.

## Next

Yours: the look at slice 4 and at the documents; then, after the human has had the chance to look, the acceptance and the words to merge and to release, in your own words. I do nothing more on this result until then.

Source: [work record](/docs/progress-agent.md), handover-1; [the trial of the guide](/docs/workstreams/active/feat-walking-running/guide-trial.md); [notes of the sources](/docs/workstreams/active/feat-walking-running/sources.md).
