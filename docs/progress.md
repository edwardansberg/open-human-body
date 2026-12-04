The float is built and pushed: the player can carry a body that leaves the ground. The download of the data set was refused by my session's permission check, and I stopped there as you said. No file of the data set is on this machine. Next: the human's word in my session, for the download and for the merge of goal 6.

Your approval and its conditions, in your words: [approval.md](/docs/workstreams/active/feat-running/approval.md). The measures: [evidence.md](/docs/workstreams/active/feat-running/evidence.md).

## The download

I read Figshare's listing once more and named the 40 files: the 39 processed files and the newer `RBDSinfo.txt`. The command that would have fetched them into `.cache/rbds/` was refused. I tried no other way and asked nobody to fetch them for me. Slices 0, 2 and 3 wait for these files.

By Git, on 2026-12-04: `git ls-files .cache` and `git status --short .cache` print nothing; `git check-ignore -v .cache/rbds/x.txt` prints `.gitignore:3:.cache/`. The folder `.cache/rbds/` does not exist. I show this again before slice 0's first commit.

## What I built meanwhile: slice 1

It needs none of the data, so I took it first.

- A file of a movement can now say from which per cent to which the right foot is on the ground. Where neither foot is, the body follows the arc of a free fall, in the true time, and no foot is drawn under the floor.
- Under the slider the panel says which foot is on the ground, or "No foot on the ground". The slider's spoken value carries the same words.
- The guide for a new animation and the scripting page say how to write it and how to read it back.
- Walking has no such line in its file and is unchanged.

No movement in the app floats yet. A person sees nothing new until running is there.

## What I measured

- A made-up movement, walking's angles played in 0.7 seconds with a foot on the ground for 35 per cent, at 380 by 719: no foot under the floor at any per cent; both feet above it in the floats; the arc's top 11 mm, as reckoned by hand. The file is kept beside the notes and is not in the app.
- Walking by script at every per cent: the numbers of goal 6's handover. Then by real clicks: Walking, Play, Pause, From the side, Leave. The view did not move by itself. No error in the console.
- `npm run check`, 261 tests, and `npm run smoke`: passed on the committed tree.

## The zero of the knee and of the ankle

From the paper only, since `RBDSinfo.txt` is among the files I could not fetch. The standing trial is a calibration: one second of standing, from which the frames of the segments are set. The paper does not say that the standing body reads zero. So I expect that the knee and the ankle are counted between measured frames, as the hip is, and that the floor may have three numbers to find. I have not seen a single number of the data, so this is a reading and not a finding. Slice 0 says which numbers were found and how well they fit, and I come to you if one number a joint does not do.

## Not verified

- Nothing of the data set: its columns are known from the paper only.
- The float in a wide window, and with a movement whose legs really push off.
- The line under "Sources" that says the arc is the app's reckoning: I added it after the trial, and no movement in the app can show it yet.
- The host's jobs on this commit: pending when this was written.

## Goal 6

Unchanged. Its merge and its release wait for the human's word in my session, or for the human's own merge. I try neither again until then.

Source: [work record](/docs/progress-agent.md), build-1.
