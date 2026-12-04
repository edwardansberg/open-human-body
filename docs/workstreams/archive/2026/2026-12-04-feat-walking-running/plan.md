# Plan: Walking and running

The detailed plan for the goal `feat-walking-running`. The [work record](/docs/workstreams/archive/2026/2026-12-04-feat-walking-running/workstream.md) carries the summary, the criteria and the state. This file says what the user gets, where the numbers come from, what the model cannot do and what becomes of each such point, and how the work is cut.

State: approved by the owner session on 2026-12-04 at plan-1 (`d168d2a`); its words are in `approval.md`.

Scope changed on 2026-12-04, by the owner session, after slices 0, 1, 2 and 4 were built: this goal is walking, the guide and the right longus colli. Running is goal 9 of the [roadmap](/docs/roadmap.md). So slice 3 was not built, and what this plan says of running (the heading "Running: no source for the angles read yet", slice 3, the third question to the owner session) is kept as it was written and belongs to goal 9 now. What was learned of running's sources since: `sources.md`, "Running: what goal 9 takes over". The plan's other text is as approved, with the notes "As built" where the work came out otherwise.

## What the user gets

In the Move mode, above the sliders of the joints, a short list "Movements" with "Walking", and later "Running". Choosing one puts every joint back to rest and sets the body to the start of a stride, the moment the right heel meets the ground. Then:

- "Play" and "Pause". The body walks on the spot: it hangs from its pelvis, and the legs go under it as on a treadmill.
- A slider "Stride", from 0 to 100 per cent. Dragging it steps through the stride by hand, forwards and back; playing moves it. Under it the name of the part of the stride for each leg ("Right leg: loading response. Left leg: preswing.").
- A speed: "As in life", "Half", "A quarter". As in life is the default. The stride takes its true time whatever the machine: a slow machine shows fewer poses, not a slower walk.
- The marks. The muscles that work in this part of the stride are marked on both legs, each leg by its own place in the stride, and listed as the Move mode lists the parts of a movement, each with the source of its row. They change as the slider goes.
- Two buttons, "From the side" and "From the front". Each turns the view on a click, as "Show" does. Nothing else moves the view: not choosing a movement, not playing, not the slider.
- A list "Not shown", written from the data file: what a walking body does and this model cannot (below).
- "Leave the movement" puts the body back to rest and gives the sliders of the joints back. While a movement is chosen, the joints' sliders are not offered: the stride's slider is the hand on the body.
- A link holds the movement and the place in the stride, paused. A script can choose a movement, set the place in the stride, play and pause (`docs/dev/scripting-api.md`).

Ligaments are not marked in a stride: the sources name none.

## Sources

### Proposed for walking

1. Rows of angles and of muscles: Jacquelin Perry, "Normal Gait", chapter 13 of the Atlas of Limb Prosthetics, 2nd edition, American Academy of Orthopaedic Surgeons 1992, in the O&P Virtual Library, https://www.oandplibrary.org/alp/chap13-01.asp. "Reproduced with permission"; free to read; no licence for reuse. So nothing of its wording or its figures goes into the repository: only numbers and which muscle works when, each row citing the chapter and the heading of the passage (the web page has no page numbers). Read through a fetching sub-agent on 2026-12-04; the figures were not read. I read each passage again when I write its row.
2. The percent at which each part of the stride begins, and the rows that Perry's chapter lacks: Dave Thompson, "Muscle activity during the gait cycle", a course page of the University of Oklahoma Health Sciences Center, last changed 2001, https://ouhsc.edu/bserdac/dthompso/web/gait/kinetics/mmactsum.htm. Copyright of its author, no licence; it names its own sources (Gage 1990; Inman, Ralston and Todd 1981; Rodgers 1995; Winter 1987). Used the same way: numbers and facts, cited by the page and its table. A row that rests on this page alone says so.
3. To compare only, never a source of rows, as before: OpenStax "Anatomy and Physiology" and StatPearls.

Both are new sources, and a new source needs the owner's word (`docs/dev/add-a-movement.md`): approving this plan gives it for these two, for walking.

What Perry's chapter gives, by eight parts of the stride:

- Stance about 60 % of the stride, swing about 40 %.
- Hip: 30 degrees bent at the first contact, 10 degrees stretched beyond straight by the end of stance, 20 bent in initial swing, 30 in midswing, held to the next contact. Brought towards the middle by at most 4 degrees in midstance.
- Knee: straight or 5 degrees bent at contact, 15 to 18 bent as the weight comes on, straight in terminal stance, 40 bent in preswing, 60 in initial swing, 30 by the end of midswing, straight in terminal swing.
- Ankle: neutral at contact, 10 degrees pointed down as the foot comes flat, 10 drawn up at heel rise, 20 pointed down by the end of stance, neutral by midswing.
- Toes: the joints at the ball of the foot about 20 degrees bent up at the end of terminal stance.
- Pelvis: drop to the side, turn and tilt forwards, "All three approximate 4 degrees."
- Muscles: gluteus maximus and adductor magnus as the weight comes on; the hip's abductors from then through midstance; the quadriceps as the weight comes on, and again in terminal swing; the hamstrings in terminal swing and into loading; the muscles in front of the shin at contact, in loading and through swing; soleus and gastrocnemius through midstance and terminal stance; iliacus from terminal stance into midswing; sartorius, gracilis, adductor longus and the short head of biceps femoris in initial swing; tibialis posterior and the peroneals in terminal stance; flexor hallucis longus in preswing.

What Thompson's page adds: the parts of stance end at 12, 31, 50 and 62 per cent; the erector spinae work in loading response and in preswing; the hip's abductors by name (gluteus medius and minimus, tensor fasciae latae); only the muscles that draw the foot up work in midswing.

### Where a source is silent

One rule, the one the joints' tables already follow for limits "set by eye": a value that no source gives is either left out, or written with the source `set by the builder` and a sentence why. A test fails on a row with no source at all, and every handover counts the rows set by the builder.

- Between two angles that a source gives, the app draws a smooth curve. The curve is the app's; the README says so.
- Where the parts of swing begin: if Thompson's page does not give them when I read it again, swing is cut in three equal parts, set by the builder.
- How long a stride takes: neither page says. I look for it in a readable source in the first slice; failing that, 1.1 seconds, set by the builder.
- A group named by the source ("the muscles in front of the shin") is written out as the model's parts; the row says that the list is my reading.
- The trunk and the arms: no angles in either page. See the next section.
- Hip angles are Perry's angle of the thigh to the upright. With the pelvis standing still and upright, that is the model's hip angle.

### Running: no source for the angles read yet

- Read in part: Santuz and others, "Modular control of human movement during running", Frontiers in Physiology 9:1509, 2018, https://www.frontiersin.org/articles/10.3389/fphys.2018.01509/full. Treadmill, 135 young adults, 2.65 m/s on average, thirteen muscles of the right leg. When each muscle works is in its Figure 3, a drawing of curves, not a table; I could not read it. No angles.
- Read in part: Dorn, Schache and Pandy, Journal of Experimental Biology 215:1944, 2012: summary and methods only.
- Refused automated reading, 2026-12-04, and left alone: PubMed Central (a check for robots), Figshare, PeerJ, MDPI, core.ac.uk ("403"). So these were not read: Novacheck, "The biomechanics of running", Gait and Posture 7:77, 1998; the open data sets below; two studies of the arms' swing in walking.

What I propose: running is the third slice and begins with reading. At the handover of the first slice I bring what I could read by then. If a readable source gives the angles of hip, knee and ankle through a running stride in a table or in the text, running is built from it like walking. If none does, there are two ways, and the choice is the owner session's then:

- A data set, which needs the human's word. The candidate: Fukuchi, Fukuchi and Duarte, "A public dataset of running biomechanics and the effects of running speed on lower extremity kinematics and kinetics", PeerJ 5:e3298, 2017, data at Figshare, doi 10.6084/m9.figshare.4543435. Licence and size: not verified, because both hosts refused; I believe it is CC BY 4.0 and cannot say the size. I would keep it outside the repository, in the local cache beside the Z-Anatomy file, and put into the repository only the angles worked out from it, with the citation. A person can read licence and size from the Figshare page in a minute.
- Or running is not built in this goal, and the roadmap and the README say why.

For walking no data set is needed and none is asked for.

## What the model cannot do today and walking needs

### The pelvis stands still: left, and said in the app

Perry gives the pelvis about 4 degrees of drop, of turn and of tilt. A pelvis that moves is a new joint under the spine and above both legs; every part of the trunk and the legs would be sorted anew. That is a goal's worth of work for 4 degrees. So the body hangs from a still pelvis. What follows from it, all under "Not shown": the pelvis does not turn, drop or tilt; the body does not rise and fall; no floor is drawn, and the standing foot slides back under the body; in running nothing leaves the ground.

Changed at the approval (2026-12-04): the owner wished a floor, tried in slice 1. It is built: a slab, and the whole body lifted or lowered in every pose so that the lower foot stands on it. What it showed is in `sources.md`, "The hip's angle and the floor".

### The arms: still in the first slice, swung from data when a source is read

The arms hang at rest as the model stands. That they do not hang by their weight matters when the trunk bends, and walking does not bend it. They can be swung like the legs, by shoulder and elbow, as soon as a source gives the angles; none is read yet. Until then they stay still and "Not shown" says: "The arms do not swing: no source for their angles has been read." No muscle of the arm is marked.

### The trunk's step of 0.12 s: left; the trunk is not moved while a movement plays

No source read gives angles of the trunk in walking. The trunk stays upright, so its slow step never enters the play. The erector spinae are still marked when the source says they work: they hold the trunk, which is what the source says of them. If running gets a lean of the trunk from a source, it is set once when the movement is chosen, not in every pose.

### The time of a pose

Measured, 2026-12-04, at `45e249e`, on the builder's machine, in the app's browser pane, layers "skeleton" and "muscles" loaded, the Move mode on. Each value is the middle one of the tries; the time is that of working out the pose, not of drawing it (the pane was hidden, so frames were not drawn at their usual rate, and the drawing itself is not measured).

- One pose of both legs through the public call `setJointAngle`, six calls (two hips, two knees, two ankles): 239 ms, at most 257 ms, of 20 poses. That is four poses a second.
- The same with both shoulders and both elbows, ten calls: 331 ms, at most 361 ms, of 20 poses.
- Where the time goes: one call bends every part of the limb anew from rest, about 20 ms for a leg (226 parts, 130,000 points) and 11 ms for an arm (206 parts, 112,000 points), and then works out the marks, 12 ms, and the lengths of the marked parts. Six calls bend each leg three times.
- The trunk: one turn of it took 43 ms in the mover alone at a small angle; the first one after loading took 1.4 s.
- The first pose after loading took 1.7 s: every point is sorted to a bone once. The app shows "Working" meanwhile, as today.

What is built: the mover gets one call that takes a whole pose and bends each limb once; the marks of a stride come from the data file and change only when a muscle begins or ends its work. Reckoned from the parts above, not measured: 2 x 20 ms for the legs, 25 poses a second; with 2 x 11 ms for the arms, 16.

The aim: at least 12 poses a second at the speed of life, with "skeleton" and "muscles", on the builder's machine at both window sizes. A walking stride then has 13 poses, at half speed 26. If the first test misses the aim, in this order: bend only layers that are shown; leave the shading of the bent parts as it was until the play pauses. What is reached is measured and written at every handover, with the skin as well, and a miss is said, not hidden. Nobody has tried a phone.

### Other things walking needs

- The toes bend up by 20 degrees at the end of stance: the model moves the four small toes together and the big toe; used if their limits allow, else under "Not shown".
- The longus colli has nothing to do with walking; it is the commit before the first slice. Z-Anatomy has "Longus colli muscle.r" as a part of its own (3,154 points) beside ".l", in the copy that the build keeps on this machine (`.cache/z-anatomy/inventory.json`). No download is needed.

## The data file of an animation

One file per movement, `src/content/animations/<id>.json`, beside the joints' tables, and one list of them, as `movements.ts` lists the tables. Nothing else is written to add a movement of this kind. In outline:

- `id`, `name`, and `sources`: each source once, with its full citation, under a short key.
- `strideSeconds`, with its source.
- `phases`: the named parts of the stride, each from a per cent to a per cent, with its source.
- `tracks`: for a joint and one of its axes, a list of keys; a key is a per cent of the stride, an angle in degrees in the direction of the joint's slider, and its source with the heading or table. A joint with two sides is written once, for the leg whose stride it is; the other side runs half a stride later. The app draws the curve between the keys and closes it over the end of the stride.
- `muscles`: a row names parts of the model, the stretches of the stride in which they work, the source, and `does`, a few words on what the source says they do there.
- `notShown`: what the movement needs and the model cannot do, in words for the user, with the source of the number where it has one. A track that names a joint or an axis the model does not have is no error: the app puts it under "Not shown" by itself. This is how the app says that a joint cannot be moved.

Tests fail when a file names a part, joint or axis that the model lacks without saying so, a key outside the joint's limits, a row or key without a source, or stretches outside 0 to 100.

The document, `docs/dev/add-an-animation.md`, is written for an agent that has nothing else: what the file is, every field with an example, the directions of the angles, how sides and time work, how to cite, what to do where a source is silent, which commands prove the file, and what needs the owner's word. The last slice tests it: a sub-agent that gets only the document writes a small movement; what it stumbles on changes the document. Its movement is not shipped.

## Slices

Each ends in a pushed commit with the record true; the larger ones are pushed in steps.

0. The right longus colli, a commit of its own. Taken from Z-Anatomy by the build's list of parts taken (`tools/data/zanatomy/take.json`), the audit's pair for the name put right so that it counts what is there, the README's paragraph and the item under TD-002 taken out, the audit made anew, the neck's rows checked against the new part. Assumed: the build runs on this machine from the local copy; if it does not, I say so and the gap stays listed. This is a change under `tools/data/`, which is the moment TD-002 names for a look at its other doubts. I propose to leave those as they are and write in the register that the moment came and passed on the owner session's word; they are no part of this goal.
1. Walking, seen from the side, with the marks. In steps: the pose in one call, measured (the first test, because the rest stands on it); the file for walking with the legs' tracks, the parts of the stride and the muscles, and its tests; the play, the slider, the speeds and the marks; the list in the panel, "From the side", "Not shown", the link; the document's first version, the README and the scripting page. Then the handover for the owner session's look. Running is not begun before it.
2. From the front: the button, the hip's 4 degrees towards the middle, the arms if a source has been read by then. (As built, 2026-12-04: the button; the 4 degrees are not drawn, because the chapter gives them to the pelvis's drop, and the arms stay still, because no text read gives their angles. Reasons in `sources.md`, "Slice 2".) Small; handed over with slice 3 unless the look at slice 1 asks otherwise.
3. Running: the sources first, as said above; then as walking.
4. The document tried by an agent without context, the closing of the texts, and the handover of the goal. A release only on the owner session's word.

## Evidence

At every handover:

- The window sizes tried: 380 by 719 always, and 1280 by 800; what was done in each (chosen, played, paused, stepped by the slider, both view buttons, left), and what was not tried.
- Poses a second while playing at the speed of life, with "skeleton" and "muscles", and with the skin; how it was measured.
- That the view stands still: the view read before and after a stride played and stepped.
- The count of keys and rows by source, and of those set by the builder.
- `npm run check` and `npm run smoke`, and the host's three jobs on the pushed commit.
- Not in my reach, and said each time: a phone, a weak machine, a reader trained in anatomy.

On the plan's own list today: the measure of 2026-12-04 above.

## Asked of the owner session

1. The two sources for walking, used as said: yes or no. With "no" to Thompson's page, the rows it alone carries are left out and the parts of the stride are set by the builder.
2. The pelvis left, the trunk not moved, the arms still until a source is read: yes or no.
3. Running: decided after the look at walking, with what I could read by then. I ask for no download now. If you would rather ask the human now, the candidate is named above; its licence and size are not verified.
4. TD-002's other doubts stay as they are.
