# Plan-2: slices 3 to 5, from the sources read

Written on 2026-12-17 on `dev/feat-arms-core-back`, after slice 0. It revises [plan-1](plan.md) for slices 3 to 5; plan-1's rules, the watcher's yardstick W1 to W11 and the criteria A1 to A9 stay as they are, except where this plan says otherwise. Every number below is from the notes in [sources](sources.md), which say who read each page and whether the builder checked it itself.

In this plan "the app's per cent" starts when the right foot touches the ground, as walking's and running's files do today; the left side plays half a stride later. "Set by the builder" marks what no text gives.

## What the texts give, and what they do not

Given, for walking, in numbers, by texts under CC BY:

- the arm's swing forward and back, its extremes and when they come;
- the elbow's bend and when it is greatest;
- the trunk's small rocking forward and back, and its turn;
- when the back's long muscles fire, level by level.

Given for walking under CC BY-NC, which needs the human's word: that the belly's muscles work all through the stride, and when the multifidus works.

Given for running only in words or under no open licence:

- the elbow's mean bend, about 92 degrees;
- that each arm is furthest forward near the other foot's contact;
- that the head barely turns;
- that the hands cross a little in front;
- that the back's long muscles fire twice a stride, and the trapezius and the back deltoid too.

Not found in any text that could be read:

- running's swing of the shoulder in degrees;
- running's own forward lean in degrees;
- the times of any running muscle in per cent;
- the times of the arm's muscles in walking, beyond the deltoid's peaks.

Two pages that might give running's lean refused automated reading on 2026-12-17: a bot check at the Royal Society and a CAPTCHA at ScienceDirect. Nothing was tried around them.

## Slice 3: walking

### The arms

The shoulder, forward and back (`shoulder`, flexion), the right side:

- Furthest back, −7.7 degrees, at 0 per cent:
  - the degrees are Kahn 2019, Table 2;
  - the moment is De Blasiis 2022, who has the elbow furthest behind the shoulder at the end of the swing and the foot's contact.
- Furthest forward, 16.7 degrees, at 50 per cent:
  - the degrees are Kahn 2019;
  - the moment is Yegian 2019, near the other foot's contact, which the app puts at 50.
  - De Blasiis has the arm in front from 40 to 60 per cent; La Scaleia 2014 has the swing turning in the middle of the cycle.
- Between the two, the app's curve through the keys. The curve's shape is the builder's.
- Kahn's mean, 4.3, sits where the midpoint of the two keys, 4.5, does.

The elbow (`elbow`, flexion):

- Most bent, 27.4 degrees, at 55 per cent:
  - the degrees are Kahn 2019;
  - the moment is De Blasiis 2022, "in the pre-swing, 50 to 60 per cent". The middle, 55, is the builder's.
- Least bent at 5 per cent, half a stride from the most, set by the builder: Kahn's least is −0.6, straight within its spread of 7.9, so the key is 0.
- The elbow at rest in the model is measured first. If it is not straight, the keys are counted from it, and the evidence says so.

The shoulder sideways (`shoulder`, abduction): held at 6.4 degrees all through, Kahn's mean. Its range of 5.8 is not drawn, because its timing is in a figure only; "Not shown" says so.

The shoulder's turn: not drawn. Kahn's mean is 10.3 degrees inward, with a spread of 12.1, larger than the mean. "Not shown" says so.

### The trunk and the head

Forward and back (`trunk`, flexion), from Ceccato 2009:

- The thorax rocks by 3 degrees, peak to peak, twice a stride.
- It leans most at 97 and 46 per cent, just before each heel's contact, and least at 24 and 73.
- That is the paper's 18, 67, 45 and 94 less its heel's contact at 21.2. The shift is the builder's reckoning.
- About the model's upright rest, as Perry has walking upright: plus and minus 1.5 degrees on the thorax.
- The paper measures the thorax as the line from T3 to the breastbone. The file's angle that gives 1.5 degrees on that line is measured on the model; that factor is the builder's, as W7 asks.

To the side: the size is in a figure only. "Not shown" says when the shoulders tilt most and toward which side, in words.

The turn (`trunk`, rotation), the thorax against the pelvis:

- 6.0 degrees from one side to the other, Prins 2016, at 1.06 m/s.
- Its turn reverses at 97 and 42 per cent, Ceccato's 18 and 63 shifted as above.
- It turns toward the swinging leg (Ceccato). At 42 per cent the left leg swings, so the right shoulder is forward.
- The pelvis cannot move, so the turn is all the trunk's.

Whether the turn is drawn is your choice, as plan-1 set out:

- Way 1: draw it. On 2026-12-16 a pose with the trunk and the neck turning took 67.6 ms to work out, and 10 poses a second were drawn, under the aim of 12.
- Way 2: "Not shown", with its 6 degrees and its timing. My recommendation: its 3 degrees each way would hardly be seen at 380 by 719, and it costs the aim of 12.
- Way 3: draw it at fewer poses a second.

The head: the neck stays at rest, so the head goes with the trunk's 1.5 degrees. That is within W5's 2 degrees. De Blasiis has the head's line move through 4.1 degrees in walking. If you choose way 1, the head would turn by 3 degrees each way with the trunk; it is then held facing forward by the neck, set by the builder, or left so, on your word.

### The muscles

The back, from Ceccato 2009:

- The erector spinae fire on the side of the standing leg. The right side's main bursts begin at:
  - 38 per cent at the neck's level;
  - 44 at T3;
  - 52 at T7;
  - 54 at T12;
  - 56 at L3.
- These are the paper's 59, 65, 73, 75 and 77 less 21.2.
- All end "just after the foot's lift-off"; the app's lift-off is at 62, so they end at 62, set by the builder from those words.
- The left side plays half a stride later.
- The model's nine parts of the erector spinae are matched to the levels by their names:
  - the parts of the neck ("cervicis", "capitis") to the neck's level;
  - the thoracic parts to T7;
  - the lumbar parts to L3.
  - The match is the builder's, and it is said.
  - `spinalis` has no side in the model and cannot be a row (plan-1).
- The weaker bursts of the other side are not drawn. The paper says that they are too variable to time.

The belly and the deep back, from Mazaheri 2016, CC BY-NC, so only on the human's word:

- rectus abdominis and external oblique: a row on both sides at once, 0 to 100 per cent;
- multifidus, by the phases of walking's file:
  - the loading, 0 to 12;
  - the push-off, 50 to 62;
  - the end of the swing, 87 to 100.
  - The phases are the paper's, and the per cents are walking's own phases from Thompson.

Without the human's word, these rows stay out, and "Not shown" names the paper's finding without its source's facts in the app.

The shoulder, from La Scaleia 2014:

- The right front deltoid and the left back deltoid peak together around the start of the right leg's swing, and the other pair at the start of the left leg's swing.
- No start or end is given. A row from 52 to 72, ten either side of the lift-off at 62, would be set by the builder. You choose:
  - such a row, said to be the builder's width around the paper's peak;
  - or "Not shown", in words.
- Pontzer 2009 says that the two parts fire largely together and steady the shoulder. "How it is drawn" would say both.

Not marked in walking, for want of times in a text: latissimus dorsi, trapezius, the rhomboids, pectoralis major, biceps, triceps. "Not shown" names them.

## Slice 4: running

The elbow: held at 92 degrees, Yegian 2019, no open licence, facts only. Its range is in a figure only; "Not shown" says so.

The shoulder's swing forward and back has no degrees in any text that could be read. Its timing is given: furthest forward near the other foot's contact (Yegian), the right arm with the left leg (Pontzer). This blocks the running arm. Options, for you, and for the human where a download is asked:

1. A download, the human's:
   - Hamner and Delp's running data on SimTK, project `nmbl_running`: 10 runners at 2 to 5 m/s, with models that move the arms. The licence is the "MIT Use Agreement". The page lists no sizes. The builder would read the shoulder's and the elbow's angles at 3 and 4 m/s and take them between.
   - Not recommended: the University of Bath's 50 runners, CC BY 4.0, about 28.9 GB.
2. Running's arms swing by walking's degrees from Kahn, marked as the builder's choice. Not recommended: it would put a walking number in a runner's arm.
3. Running's arms stay as today and "Not shown" says why, with the elbow still bent at 92 degrees.

My recommendation: 1, the SimTK download, if the human allows it. If not, 3.

The lean has no habitual degrees in any text that could be read. Carson 2024 has 4.9 degrees when runners were told to run as upright as they could. That is not their own lean, and plan-1 asks for a text's angle. Options:

1. A download, the human's: Braun and others' data set on Zenodo, CC BY 4.0, 187.8 MB. It holds one lean of the runners' own choosing, at 2.5 m/s.
2. The trunk stays upright, and "Not shown" says that runners lean forward more as they go faster (Preece 2016), with no degrees.

My recommendation: 2. The data set is at 2.5 m/s, not 3.5, and running's file speaks of 3.5.

The trunk's turn: Pontzer has the shoulders' line turn through 23.75 degrees at 3.0 m/s in the room's frame, and Lang 2023 has 34 to 45 against the room. Neither is the thorax against the pelvis, and the pelvis cannot move. My recommendation: way 2, "Not shown", with both numbers.

The head stays as the trunk carries it; Pontzer has it turn through 6.1 degrees.

The hands: Arellano 2014 has them cross a little in front of the trunk. Without degrees for the shoulder's sideways move, the crossing is not drawn. W4 then reports where the hands go, and "Not shown" names the crossing.

The muscles: no text that could be read gives a per cent. Bach 2021, CC BY, says in words:

- the lower back's erector spinae fire in early stance and in the middle of the swing;
- the trapezius and the back deltoid have two clear peaks a stride.

Pontzer says the deltoid's two parts fire together. Plan-1 said that you decide what running shows if no text gives the times:

1. Rows from Bach's words, the per cents taken from running's own phases:
   - early stance as the first half of stance, 0 to 18;
   - the middle of the swing as 52 to 84, the middle half of the swing.
   - The per cents are the builder's, from the phases' names. The trapezius and the deltoid get no row, for their peaks have no place in the words.
2. No rows in running, and "Not shown" says what Bach and Pontzer say.

My recommendation: 1 for the erector spinae only, marked as the builder's per cents around the paper's words.

Engeler 2025, CC BY-NC, has the erector spinae, the external oblique and the rectus abdominis working while the foot is on the ground. It could add a row for the belly from 0 to 36 on the human's word.

## Slice 5: the handover

As plan-1: every criterion, the watcher's look W10 with your sample, the guides, the README, About, the runbook, version 0.10.0.

## Speed

Measured on 2026-12-16 after the speed work: arms and a held lean, 16 to 17 poses a second drawn at 380 by 719. A rocking lean is as cheap as a held one by the measures of plan-1. The trunk's turn, at 10 poses a second, is the one choice above that costs the aim of 12.

## The yardstick, changed

- W1, as plan-1: the right shoulder's furthest forward, at 50, against the left hip's furthest forward in walking's file, within 5 per cent. The arm's key comes from a text, not from the leg, so W1 is a real test here.
- W4: in running a text has the hands cross a little. The app does not draw it, and W4 reports the hand's place, not a pass.
- W7: walking's thorax rocks by 3 degrees about rest, measured on the line from T3 to the breastbone at the model's spine. Running's, by the choice above.
- W11: only if a turn is drawn.

## The texts, for your word

Under CC BY, used for numbers or times:
- Kahn 2019;
- De Blasiis 2022;
- Ceccato 2009;
- Prins 2016, if the turn is drawn or named;
- La Scaleia 2014;
- Bach 2021.

Under no open licence, cited for facts in the app's words, no copy kept:
- Yegian 2019, the moment of the arm's extreme and running's elbow;
- Pontzer 2009, the deltoid's co-firing, running's head and the shoulders' turn;
- Arellano and Kram 2014, the hands' crossing, named in "Not shown";
- Lang 2023, CC BY, the shoulders' turn in running, named in "Not shown".

Under CC BY-NC, which needs the human's word as well:
- Mazaheri 2016, walking's belly and multifidus;
- Engeler 2025, running's belly, only if you want that row.

Words only, in "Not shown": Preece 2016's abstract, the lean growing with speed.

Downloads, the human's, each only if chosen above:
- Hamner and Delp, SimTK `nmbl_running`, the "MIT Use Agreement", sizes not listed;
- Braun and others, Zenodo 17076278, CC BY 4.0, 187.8 MB.

## Asked of you

1. Your word on the texts above, each one, or the ones you strike.
2. The human's word, through you, on Mazaheri 2016 (CC BY-NC) for walking's belly and multifidus.
3. Walking's trunk turn: way 1, 2 or 3. I recommend 2.
4. Walking's deltoid: the builder's 20 per cent around the paper's peak, or "Not shown".
5. Running's arm: the SimTK download, put to the human (recommended), or walking's degrees, or no swing.
6. Running's lean: the Zenodo download, or upright with words (recommended).
7. Running's turn: "Not shown" (recommended), or drawn by Pontzer's shoulders' line.
8. Running's muscles: rows for the erector spinae from Bach's words with the builder's per cents (recommended), or none.

Slice 3 can begin on your word on 1 to 4. Slice 4 waits for 5 to 8 and any download.
