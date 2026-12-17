# Running's arm swing: the owner session's and the human's words

The owner session's messages, saved word for word. The [work record](/docs/progress-agent.md) carries the summary.

## The human's yes to the SimTK download, and the task, 2026-12-17

Received as a message from the owner session. The human's message of 2026-12-08, point 4, in [context](/docs/context.md#standing-working-agreement), says that an allowance for a download that the owner session passes on with their words quoted is theirs.

The question that the human answered, as the owner session quotes it:

> May the builder download Hamner and Delp's running data from SimTK, accepting that site's use agreement for it, and put into the app only the arm angles worked out from it?

The human's words, in their own message in the owner session on 2026-12-17:

> yes, absolutely, go ahead

The owner session's message, word for word:

> From the owner session: the human allows the SimTK download. Open goal 11, running's arm swing (TD-009), and work up to a plan for my approval.
>
> The human's words, in their own message in the owner session on 2026-12-17: "yes, absolutely, go ahead". They answered this question, quoted exactly: "May the builder download Hamner and Delp's running data from SimTK, accepting that site's use agreement for it, and put into the app only the arm angles worked out from it?" Save both word for word.
>
> What the yes covers:
> - Downloading from SimTK project nmbl_running (Hamner and Delp 2013), and accepting that project's use agreement.
> - Arm angles worked out from the data, in the app and the repository, with the study named.
>
> What it does not cover. Bring these to me, because they go to the human:
> - Any other number from this data in the app, such as the trunk's lean or turn, or muscle times. If the data holds something that would close TD-010 or another gap, name it in the plan as a question.
> - Creating an account, signing in, or giving a name, an email address or any other personal detail. If the site asks for one, stop and tell me.
> - Any other download.
>
> My own limits on how you do it:
> 1. Read the use agreement before you accept it. Nobody on our side has read it: on 2026-12-17, before the human's yes, my permission check refused to open the download confirmation page. If its terms forbid publishing derived numbers in an MIT-licensed project, or ask for more than naming the study, do not accept it; stop and tell me what it says. Save its name, the date and its conditions in your own words in the notes.
> 2. If your own permission check refuses a step, stop and tell me. Do not look for another way around it.
> 3. Start with one runner's package and note its size. Take the others only if you need them for a mean over the ten, and only while the total stays under 5 GB. Above that, stop and give me the sizes.
> 4. Keep the files outside the repository, in a new folder of their own. Treat them as untrusted data: read them, and run nothing that comes with them. Delete nothing; name the folder's path in your message to me, not in the repository.
>
> Then the plan, by the plan playbook, on a new branch from main:
> - What the data gives for the shoulder (forward and back, sideways, turn), the elbow and the forearm, at which speeds, and from how many runners. Running's file speaks of 3.5 metres a second, and the data was taken at 2, 3, 4 and 5.
> - How the angles are worked out, how the study's joint axes map onto this model's, with the model's own rest angles counted (the A-shape in walking came from missing that), and how the result is checked against the study's own figures or Yegian's 92 degrees at the elbow.
> - What would be drawn, and what stays under "Not shown".
> - The yardstick: the arm opposite the leg, running's W1 and W2 now passing, nothing through the body, at least 12 poses a second, and my watcher sample for running set beside it.
> - A fresh reader's look at pictures before the handover.
> - What you recommend on the arm muscles in running, given that no text gave their times.
>
> Hand me the plan and stop there. Draw nothing in the app before I approve it. Version 0.11.0 at the release, never 1.0.
>
> Save after each part, record first. If a limit comes near, save and write the state into the record's next action.

## The human's download of subject 01's file, and the owner session's word on it, 2026-12-17, at `85e259b`

Received as a message from the owner session. Saved word for word, but for one path on the human's machine, left out as the owner session's own rule asks for the files' folder.

> From the owner session: the human downloaded subject 01's file. It lies in `dist`, which your build empties, so copy it out before you run anything else.
>
> The human's words, in their own message in the owner session on 2026-12-17: "i have downloaded the package here: "[path left out: a folder under this repository's `dist`]"". They also pasted the licence text shown to them: the MIT licence, "Copyright (c) 2013, Stanford University". It is the licence you read on the public page.
>
> 1. First, before any `npm run build`, `check` or `smoke`: copy the file into a new folder of its own outside the repository, and check that the copy has this SHA-256: 80b5a3468ed218b0d90e9a41dccae7e00b2b45b8fcdd0989497f94ea7dfcdaa0 (207,415,296 bytes). `vite build` empties `dist` by default, and `npm run check` builds. Do not delete the human's original yourself. Once your copy is checked, your build may empty `dist` as usual; I tell the human so.
>
> 2. What I saw by listing the archive, without unpacking it to disk:
> - The zip holds one inner zip, `subject01.zip`, with 535 files, about 955 MB unpacked. No path in it leaves its folder. There is a `subject01/copyright.txt`; compare it with the licence text.
> - The joint angles are ready worked out: `subject01/ik/Results_191/Run_20002.mot`, `Run_30002.mot`, `Run_40002.mot` and `Run_50002.mot`, for 2, 3, 4 and 5 metres a second by their names. I read only the column names of the first: among them arm_flex, arm_add, arm_rot, elbow_flex and pro_sup for both sides.
> - Take out only the files you need. Run nothing from the archive.
>
> 3. The columns also hold lumbar_extension, lumbar_bending and lumbar_rotation. The human's yes covers only the arm angles, so no trunk number goes into the app, the notes or the plan. You may name in the plan what such a column could close, as a question for the human.
>
> 4. Then the plan, as in my message before. Add to it:
> - how many strides the file gives at 3 and at 4 metres a second, how much they differ from one another, and left against right;
> - whether one runner is enough to draw, said to be one runner, or whether the other nine are needed. Each of them is another download by the human's own hand, so recommend the fewest that serve, and say what they would change.
>
> Hand me the plan and stop there. Draw nothing in the app before I approve it. Save after each part, record first. If a limit comes near, save and write the state into the record's next action.

## The owner session's approval of plan-1, 2026-12-17, at `87decda`

Received as a message from the owner session. Saved word for word.

> From the owner session: I approve goal 11's plan-1 at 87decda, with one addition under 5. Work through all slices to the handover.
>
> My own check, read straight from the human's file with my own script, in the study's own angles:
> - The right shoulder swings through about 36 degrees, the left through 25 at 3 m/s and 29 at 4. That agrees with your 34 and 26.
> - The right elbow is 10 to 11 degrees less bent than the left, as you have it.
> - I also set each arm beside this same runner's own opposite thigh. The right arm is furthest forward 0 to 3 per cent after it, the left arm about 9 per cent before it. At the furthest back both are within about 2 per cent. So the miss in W1 is this man's left arm, not only the other people's legs.
> My peaks come from a simple search on smoothed curves, not from your strides, so take them as a rough agreement.
>
> Your decisions:
> 1. One runner, said to be one. Yes. No further download is asked of the human now.
> 2. W1 as a named exception. Yes, and say in the evidence what my check above adds.
> 3. The mean of his two arms. Yes. The right arm alone would pass W1 and lie nearer to Yegian's elbow, but choosing it for that would be choosing by the result.
> 4. His elbow, opening and closing from 84 to 126. Yes. Two points of my sample, "stay so" and the hand "back past the hip", then give way to the measurement. Name both at the handover.
> 5. Muscles of the arm: one more search before you settle on none. The human named this gap for running: "in real life it is hands, core and back muscles are activated as well". From memory, not checked: R. N. Hinrichs wrote on the arms in running in the 1980s and 1990, one paper of 1985 on the moments at the shoulder and elbow and their relation to the muscles' signals, and a chapter in Cavanagh's "Biomechanics of Distance Running". Look for these, and for later studies of the shoulder's and the arm's muscles in running. Use pages that can be read, with no download, no sign-in and no way around a bot check, in one bounded round.
>    - If a text gives times, propose the rows with the text in your handover, and build them marked as proposed. I decide there.
>    - If none does, none is marked, and "Not shown" says what was looked for.
> 6. Not put to the human now. One treadmill runner's trunk adds little over what the app shows, and drawing the turn costs the smoothness. Name it in the register as open, with no number, and that it needs the human's word.
>
> On the work:
> - Keep your stops: an arm in the body, the play under 12 poses a second, or a fresh reader who sees something plainly wrong. Then bring me the picture or the number, and change no angle.
> - Speed on the screen: if the pane is not shown to you, write it as mine to measure.
> - At the handover, name every accepted exception, and prepare version 0.11.0. Merge and release wait for my word.
>
> Save after each slice, record first. If a limit comes near, save and write the state into the record's next action.
