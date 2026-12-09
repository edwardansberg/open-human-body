Walking was released as version 0.6.0 on 2026-12-08; the receipt is `live-2026-12-08`. Running is blocked before its first file: the number that the plan asks for, the hip's count, comes out as 14 if two rules that you approved are changed, as 18 if one of them stays, and cannot be found if both stay. In every run the body's height stays 26 mm or more off what the runners' force says, and I cannot say why. I need three decisions from you, and your word on the pull request with the release's documents.

## The release of 0.6.0

- The receipt: the tag `live-2026-12-08`, on commit `f4e129d`, the merge of pull request 12 into the main version.
- What the public site served when I checked it on 2026-12-08: revision `77ae86f74999`, which is `f4e129d`; "About" said 0.6.0.
- Checked by me on the public site after the release, by the runbook: the page answers; the revision equals the main version's; the licence files; 89 joints; five layers; femur; caecum; the places nose, ear and face; the elbow at 90 with its two muscles; the fingers at 60; walking at 25 per cent with the right foot on the floor; at 380 by 719 the sliders under the view, a drag of a slider with the view unchanged, "Show", then Walking, Play, Pause and Leave with the view unchanged; no error in the console, no sideways overflow.
- Not checked after the release: "From the side" and "From the front", a drag of the stride's slider, the three speeds, a drag in the view.
- What did not come out as planned: the release waited four days, from your acceptance on 2026-12-04 to the human's own message on 2026-12-08, because my session refused the merge until then, and the release hung on the merge. And the host cancelled its macOS job on the main version twice in its queue; I started it again each time, as the runbook says, and released only after all three jobs had passed.
- The documents of the release are on pull request 14, a draft when I read it on 2026-12-09, with its three jobs passed: https://github.com/edwardansberg/open-human-body/pull/14. Merging it needs your word.

## Running: what the measure found

The hip's count is the number of degrees that I take off the data set's hip angle. The data set counts the thigh against the pelvis; a runner's pelvis leans forward, and the model's stands upright. The plan's criterion R5: the count is found by the floor, its fit is said in millimetres, and if no single number fits within 2 centimetres you are asked before anything else is built.

I drew the stride on the model in the preview at every per cent, in 107 runs with different settings, and read where the bones of the feet lie. Sceptic sub-agents, other agents that I set to refute my report, attacked its first two forms. This is the third; it was not attacked again.

- R5's own measure does not choose. It asks that the standing foot is at the floor through stance, the part of the stride in which a foot is on the ground. The app lifts the body until the lower foot stands, so every count from 6 to 18 meets it with 0 mm, and 5 to 20 within 2 centimetres.
- One reading picks a count: the float, the part of the stride with no foot on the ground. By the force that the runners put on the ground, the body is 14 mm lower when it lands than when it left. I looked for the count at which the model's body does the same. It depends on two rules:
  - the hip as measured and the toes bent: 14;
  - the hip held at its limit, the toes bent: 18;
  - the hip as measured, the toes stiff: 18;
  - both as you approved them, the hip held and the toes stiff: no count. The body falls 37 to 52 mm at every count that I ran, 18 to 24.
- The sole speaks for 14 among these. In the middle of stance the data show a foot that stands flat. On the model the sole lies flat at 6 to 7, and the heel rises 2.4 mm for each degree more. At 14 the heel is 17 to 19 mm up where the data's foot stands; at the two 18s it is 27 to 36 mm up.
- The body's height fits at no count. By the force the body is 60 mm higher at the landing than in the middle of stance; on the model at 14 it is 6 mm higher. Over the whole stride the model's body rises and falls 31 mm at 14; the force says 80. Laid over each other through stance, the two differ by 35 mm at 14 and by 30 and 35 mm at the two 18s.
- The float's reading comes from that same curve of the body's height, so it is weak. 14 is the count at which the misfit at the landing and the misfit at the leaving are equal. One degree moves the reading by 10 mm, and I cannot give its error.
- Against 14: for 4 of a float's 13 per cents after each leaving a foot stays at the floor's height, while the words will say "No foot on the ground". At 15 that is one per cent and at 16 none; but at 15 the body lands only 6 mm lower than it left, and at 16 it lands 4 mm higher.
- The ankle. With its whole curve 4 degrees higher, which is inside the doubt that my notes hold about its zero, 14 fits a little better: the heel 8 to 10 mm up, the height 29 mm off. I leave the ankle and the knee as the data set counts them, because the number would be mine, put on a measured curve, for a gain of 6 to 9 mm. Say so if you see it otherwise.
- Two sub-agents had estimated the count without seeing my measure: 12, between 7 and 19, from the model's bones; 17, between 13 and 21, from published measures of runners. 14 and 18 lie in both ranges.

Why the height does not fit is not established. The model has no shoe, its pelvis neither leans more at the landing nor drops to the side, and I read the pelvis where the force gives the body's centre. I told none of these apart.

All of it, with the numbers: [evidence](/docs/workstreams/active/feat-running/evidence.md), "Slice 2, the hip's count"; the kept rows, 81 of the 107 runs: [results](/docs/workstreams/active/feat-running/trial/floor-results.txt).

## Three decisions, each needs its own answer

### 1. One number now, or the marker files first: two alternatives

1. One number now, set by the builder and marked so, as the plan's way 1 says, with the misfit said in the file and under "Not shown". The marker files go into the debt register as the way to replace the number by a measure. Slice 2 and your look follow at once.
2. Way 2 of the plan first: the marker files at 3.5 m/s and the standing trials of the same data set, 164 MB, same licence; perhaps also its model file and its force files, which I would name with their sizes before the human is asked. They give the pelvis's lean at every per cent, of these runners. By the letter of your approval way 2 is not called for, since R5's measure cannot fail between 6 and 20; so this would be a new word of yours, and the download is the human's to allow, in your session. It costs a tool that works the body's segments out of markers, proved by finding the processed files' angles again, and at least one more slice. What it may gain: two sceptics tried a lean that changes within the stride in reckonings of their own, and at best the height's misfit came down to 20 to 24 mm. Nothing of that is measured on the model.

I recommend the first. Your look does not wait, the number can be replaced later without building the rest again, and the second's gain is a reckoning and not a measure.

### 2. May a key pass a joint's limit: yes or no, for each of two joints

A key is one angle at one moment of the stride in the movement's file. The guide's rule, which you approved with walking: a key beyond a joint's limit fails the test, and a file whose source goes further writes the limit and says so.

- The ankle. The model's limit is 13 degrees drawn up, the CDC's reference value. The runners' ankle, measured, goes to 23.5 and is above 13 for a sixth of the stride. Held at 13 at count 14, the heel stands 18 to 46 mm up from 12 to 21 per cent of the stride, against 17 to 23 as measured, and the height is 40 mm off, against 35.
- The hip. The model's limit is 17 degrees behind the upright. The runners' hip never passes it against their own pelvis; it is the model's upright pelvis that sends the thigh 20.5 degrees behind at count 14. So this key is the measure less my count, not a bare measure. Held at 17, the count becomes 18, the heel stands 27 to 29 mm up in the middle of stance, and the thigh's measured curve is cut by up to 7.5 degrees for nearly a quarter of the stride. Walking has the same case and holds its hip at 17 where its text less its count gives 20; it stays so unless you say otherwise.

1. Yes: a track, one joint's keys, may pass a limit where its keys rest on a measure and say that they pass it. The guide changes by a sentence, the test by a rule for such keys. The app then shows in running an ankle, or a hip, that goes further than its own slider does, and says why.
2. No: the joint is held at its limit, as the rule stands, with what is named above.

I recommend yes for the ankle: its key is a measure of runners, and the hold lifts the heel off a floor on which the data's foot stands. I recommend yes for the hip because of what the hold costs here. It is the weaker case of the two, and it leaves walking and running under different rules.

### 3. The toes: bent by the floor, or stiff

The plan says that the toes are not moved, because the data set has no angle for them.

1. Bent: I bend them up by as much as the foot is tilted on its ball, so that they lie on the floor. That is 49 degrees at the leaving at count 14, one degree inside the model's limit of 50. Each such key is marked "set by the builder" with that reason; no text and no measure stands behind the 49. Walking's file bends its toes by 20 degrees, from its text.
2. Stiff, as the plan has it: the foot stands on the tips of its toes at the leaving, and at count 14 the body is 37 mm higher there. The float then gives 18 with the hip as measured, where the heel stands 35 to 36 mm up in the middle of stance and the thigh goes 24.5 degrees behind the upright; with the hip held it gives no count.

I recommend the bend: a foot on the tips of stiff toes lifts the body at the leaving, and it pushes the count to where the heel stands 35 mm off the floor in the middle of stance.

After your answers I build with the count that the list above gives for them, and say its fit. If the hip is held and the toes stay stiff, the float gives no count, and I come back to you first.

## Not done, not verified

- No file of running exists; nothing was drawn or clicked as running; there are no links of a paused stride yet. The fit is that of the mean curve at every per cent, not of a file with keys.
- The first form of this report said that no single number fits; the second said that the count is 14. Sceptics turned both, each time with my own rows. This third form has not been attacked.
- An earlier leaving of the foot than 36 per cent was not tried. The data set gives the leaving only as "by 36.5 per cent".
- The sub-agents' reading of the web is theirs. I read one of their studies myself; the others are named as reported. A sub-agent's trial with a shoe's sole, in a reckoning of its own, took about a third of the height's misfit away; I did not repeat it.
- No fit runner by runner, which the 39 files would allow. 26 rows of the first round were not kept.
- The test of the files asks every movement for at least one row of muscles. So slice 2's file will carry its first rows from Novacheck, earlier than the plan's order; the look after slice 2 stays as agreed.
- On 2026-12-09 `git ls-files .cache` and `git status --short .cache` printed nothing: nothing under `.cache/` was tracked or staged.
- `npm run check` passed on 2026-12-09 with 272 tests, on the tree that is saved with this report; no code has changed since slice 0.

Source: [work record](/docs/progress-agent.md), build-6.
