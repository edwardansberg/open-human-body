# Goal 10: evidence

What was read, done and measured. The [work record](/docs/progress-agent.md) carries the summary; the [plan](plan.md) the criteria; [ground](ground.md) what the repository said before planning.

## Cheap measures before the plan

Date: 2026-12-16. The builder, in the dev server (`npm run dev`), with the code of `879037a`. Chrome in the app's browser pane, the page shown (`document.hidden` false). Each number is the median of 30 calls, read with `performance.now()` around the call. These are times to work a pose out, not to draw it. They vary from one session to the next on the same machine, as the two sets show.

### First set: turns given straight to the mover

Tab at the pane's own size. `app.setStride` for the legs, and `app.mover.setAngles` called with the turns alone, angles alternating each call:

- walking's legs, one pose: 43.5 ms;
- both shoulders and both elbows: 23.7 ms;
- the trunk turned: 66.6 ms;
- the trunk bent forward: 70.6 ms;
- the neck turned: 68.3 ms;
- the legs, then the trunk, the neck, both shoulders and both elbows together: 136.3 ms.

Through `app.setJointAngle`, which also marks and writes the panel: the trunk's first turn 1,690 ms and then 48.4 ms; four arm joints, the first 800 ms and then 72.6 ms; running's legs 46.6 ms a pose.

### Second set: tracks added to the played movement

Tab of 768 by 1227 pixels. After `chooseAnimation`, tracks were added in the page's memory to the movement being played, `app.stride.tracks`, and `app.setStride` was timed at 30 places. Each pose's angles were read back from the mover, and the added tracks held. Nothing of this was saved to a file.

- walking, as released: 58.3 ms;
- walking with the trunk held bent forward 8 degrees: 55.1 ms;
- the same with the neck held bent back 8 degrees: 52.8 ms;
- walking with both arms swinging (shoulder 15 forward to 15 back, elbow 25 to 10): 79.0 ms;
- the same with the trunk held at 8: 85.2 ms;
- the arms swinging, the trunk turning 4 degrees each way and the neck turning back as much: 164.6 ms;
- running, as released: 51.6 ms;
- running with the trunk held at 8 and the arms swinging, the elbows held at 80: 90.9 ms.

A first try, which held the lean by calling the mover once before the play, measured nothing: `setStride` set the trunk back to rest at the next pose. The second set replaced it.

Observation: a lean held through the stride costs nothing that these measures can tell. Swinging arms add about 20 to 40 ms a pose. A trunk that turns, with the neck turned back, about doubles the pose. Goal 9's owner session saw 24 poses a second drawn where a pose took about 35 ms to work out (goal 9 [approval](/docs/workstreams/archive/2026/2026-12-10-feat-running/approval.md)), so drawing adds several milliseconds a pose.

### Where the arms hang and what the trunk carries

The first set's tab, by `app.mover.boundsNow` over the right capitate and the third and fifth right metacarpals, against the right femur:

- At rest the hand's box runs from x -0.272 to -0.225 m, the femur's from -0.150 to -0.032. The right vastus lateralis reaches x -0.160 at rest (`public/data/index.json`), so the hand hangs about 65 mm outside the thigh's muscles.
- The right shoulder turned 30 degrees forward: the hand 0.26 m forward and 22 mm towards the middle. Turned 30 degrees back: 0.29 m back and 7 mm towards the middle.
- The trunk turned 10 degrees to the left: the right hand 37 mm forward. The spine carries the arms.

## The plan read by two readers

Date: 2026-12-16, the draft before plan-1. Two sub-agents, each alone, read the draft with no network and nothing written: one against the code and data, one against the authority, scope and framework. 38 findings. Each is answered in [review](review.md), and the plan was changed with them.
