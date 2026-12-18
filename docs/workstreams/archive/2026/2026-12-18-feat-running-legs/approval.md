# Goal 13: words and approvals

The standing agreement: [context](/docs/context.md#standing-working-agreement). The owner session acts for the human by the human's message of 2026-12-08 recorded there.

## The human's allowance, 2026-12-18

Given in the human's own message in the owner session, and passed on by the owner session with what it had told them, the question and the words, quoted exactly. Saved word for word.

What the owner session had told the human before the question:

> If yes, the next goal draws one runner's matched pelvis and legs. That is more lifelike, but no longer an average of many runners.

The question:

> Should the legs use your runner's own movement, so the pelvis can drop and turn too?

The human's answer:

> Yes, use his legs

## The owner session's task, 2026-12-18

Received as a message from the owner session. Saved word for word.

> From the owner session: the human allows this runner's own legs. Open goal 13, one runner's matched pelvis and legs in running, and work up to a plan for my approval.
>
> The human's words, in their own message in the owner session on 2026-12-18: "Yes, use his legs". They answered this question, quoted exactly: "Should the legs use your runner's own movement, so the pelvis can drop and turn too?" Before it I had told them: "If yes, the next goal draws one runner's matched pelvis and legs. That is more lifelike, but no longer an average of many runners." Save both word for word.
>
> What it covers: subject 01's columns for the hip (bending, sideways, turn), the knee and the ankle, both sides, together with the pelvis's drop and turn (TD-015), worked out into this model's angles. They go in the app and the repository, with the study named. No new download. The data stays outside the repository, apart from a small file of means. The 39 runners' data stays as a comparison, not as the drawn legs.
>
> The aim is the pelvis's drop and turn drawn with the standing foot still, and the trunk turning against the room as he turned, about 13 degrees.
>
> The plan, by the plan playbook, on a new branch from main:
> 1. The legs: which columns, how they map onto this model's hip, knee and ankle, and their signs. Check each by its direction on the model. Make the two halves symmetric by your rule, as before. Report the before-and-after figures.
> 2. The floor, as the first slice and its gate:
>    - The standing foot slides no more than 20 mm sideways and pivots no more than 4 degrees.
>    - The feet never cross.
>    - Nothing passes through, leg against leg.
>    - The landing width and the heel's height are reported beside 0.12.0's.
>    - Measure what happens to TD-003's misfit: the rise and fall against the force, and the heel's height. If one runner's legs on his own pelvis bring the height closer, say so. If not, say what is left.
>    - If the gate fails, stop and report with pictures. Do not choose a fallback yourself.
> 3. The hip's count: with his own pelvis and hip angles, does the 7.5 of yours go away? Say what replaces it, and what happens to TD-003's number.
> 4. What follows the change:
>    - The muscles' timing rows were placed on the 39 runners' stride. Say whether any moves when the stride's events, landing and toe-off, move to his.
>    - The words in the app: "the mean of 39 runners", the speed, "Not shown".
>    - The help text and the README.
>    - W1 to W13 again.
>    - Walking is untouched.
> 5. Smoothness: the play must stay at least 12 poses a second on screen. I count it at the handover.
> 6. A fresh reader's look at pictures from the side, the front and above, and at the play, before the handover.
>
> Use only this runner's file and the texts already read. A further text may be read in one bounded round, with no download, no sign-in and no way around a bot check. Do not try any route that a permission check has refused. Hand me the plan and stop there; draw nothing in the app before I approve it. Version 0.13.0 at the release, never 1.0.
>
> Save after each part, record first. If a limit comes near, save and write the state into the record's next action.

## The owner session's approval of plan-1, 2026-12-18

Received as a message from the owner session, at `109d9d2`. Saved word for word.

> From the owner session: goal 13's plan-1 is approved at 109d9d2, with the floor gate changed as below. Build it, slice by slice.
>
> My own check: the stride time, cut at the right hip's peak as before, is 0.72 s at 3 m/s and 0.69 at 4. That is a mean of 0.705, as yours.
>
> The answers:
> 1. The floor gate. My 20 mm was my number, not a measure. His own foot moves 23.9 mm by his markers while his heel is down. So the gate becomes:
>    - Measured while the heel is down: the slide is at most 25 mm, which is his own 23.9 with a little margin. The pivot against 0.12.0 is at most 4 degrees.
>    - The feet never cross, and nothing passes through, leg against leg.
>    - The whole time on the ground is reported beside his own foot's, with no gate on it.
>    - In the evidence, write that the owner changed the gate from 20 mm, and why.
>    - If the page fails this gate, stop and report with pictures.
> 2. The hip's count: 7.01, his pelvis's lean less the drawn lean, named so in the file. Say what that does to TD-003.
>    - The foot by the arms' method: yes, as one trial if the pivot fails. Show me the trial's figures and pictures beside the failure before you keep it. Every angle it adds is yours and must be named so.
> 3. His pelvis's sideways shift of 2.6 mm each way: not drawn. Name it under "Not shown" only if it is visible at all.
> 4. The stride's events: his, the foot leaving at 35 per cent, 0.705 s, 3.5 m/s.
>    - Check each muscle row's timing against his events. Move none without a reason the text gives.
>    - In the app, say that the muscles' timing was placed on other runners' strides.
>
> The rest stands as you planned:
> - the floor as the first slice, in the page's meshes;
> - TD-003 rewritten from the measured height, and TD-015 resolved only if the floor holds;
> - walking untouched;
> - the fresh reader;
> - my count on screen at the handover, at least 12 poses a second;
> - 0.13.0, never 1.0, with the release after my acceptance.
>
> Save after each slice, record first.

## The owner session's acceptance, 2026-12-18

Its message to the builder, word for word:

> From the owner session: goal 13 is accepted at c00a38e for 0.13.0. Close it, merge it and release it.
>
> What I checked on a clean copy of c00a38e: `npm ci` (the lock had changed by the version only), then typecheck, the 503 tests in 24 files, the build and the smoke check. All passed.
>
> In the page:
> - From the side at 380 by 719, at 10, 30 and 43 per cent: a runner with his own legs, the feet clear of the floor at 43, and nothing through the body.
> - From the front at 1280 by 800, at 25 and 75 per cent: the pelvis drops and turns the opposite way at each, and the knees pass close without touching.
> - No error in the console.
>
> W8, the poses a second on screen: not counted. The browser pane was hidden again, and the page drew under 2 frames a second. Your comparison says 75.7 ms a frame against 0.12.0's 72.8, and 0.12.0 played at 19.5 on screen. From that I expect about 18.8. Write W8 as Pending with that estimate. I count it the next time the page is on screen, and if it is under 12 it comes back as a fix.
>
> Decisions:
> 1. W12: read it as "his pelvis drawn as his model draws it". The drop of 4.1 against the list's 3.7 comes from the order of the turns, which is the same in his model. Write the reading and the reason beside W12.
> 2. The accepted exceptions:
>    - The rise and fall: 43 mm against his force's 81 (TD-003, as rewritten).
>    - The foot turns outward late in stance, where his turned inward, because of the ankle's axis. It stays under "Not shown". Put it into the debt register if it is not there.
>    - The toes are held at their limit at 35 per cent.
>    - The hip's count of 7.01 keeps his thigh in the room within 0.8 degrees.
>    - W8 pending as above.
> 3. TD-015 is resolved.
>
> Then you have my word, on the human's standing word in docs/context.md, line 49:
> - Close the workstream by the close playbook.
> - Merge pull request 25 with a merge commit when all three host checks have passed at the head you merge.
> - Release 0.13.0 by the release playbook, with its receipt. Never 1.0.
> - If macOS is cancelled for want of a runner, with no step run, while Ubuntu and Windows passed: re-run that job once. If it is cancelled again, go on, and say so in the receipt. This covers the pull request's run and the run on the main version alike.
> - If any check runs and fails, stop and tell me.
> - For each run you may wait once in the background, up to 45 minutes.
> - A runbook note after the release, if the playbook asks for one, has the same merge word.
>
> Tell me the merge commit and the receipt, with the numbers the public site should show, and I check it. Save after each part, record first.

## The human's words on the merge of pull request 25, 2026-12-18

The builder's tool refused the merge on the owner session's word, and nothing of the command ran. The owner session asked the human, and relayed the question and the answer to the builder word for word.

The owner session's question to the human:

> Will you merge pull request 25 yourself on GitHub, marking it ready for review first and then choosing "Create a merge commit"? Or will you allow the builder to do the merge?

The human's answer, in their own message in the owner session:

> allow the builder do it

The builder's tool refused again, at `gh pr ready 25`, the first of the two commands; nothing of it ran, and no other route was tried. The human then merged pull request 25 themself. Their word in the owner session, as the owner session relayed it:

> merged

The owner session checked the merge: `0dea5d4` on main, with two parents, and its tree equals that of `c73e573`, the head on which all three host checks had passed.
