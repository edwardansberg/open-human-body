# Plan: Walking and running

The detailed plan for the goal `feat-walking-running`. The [work record](/docs/progress-agent.md) carries the summary, the criteria and the state. This file says what the user gets, where the numbers come from, what the model cannot do and what becomes of each such point, and how the work is cut.

State: an outline, 2026-12-04. The sections below are filled as the investigation goes; a section that says "to be written" is not yet a proposal.

## What the user gets

To be written.

## Sources

Notes of the investigation, 2026-12-04; the proposal is written from them when the reading is done.

Read, walking: Jacquelin Perry, "Normal Gait", chapter 13 of the Atlas of Limb Prosthetics, 2nd edition, American Academy of Orthopaedic Surgeons 1992, in the O&P Virtual Library of the Digital Resource Foundation, https://www.oandplibrary.org/alp/chap13-01.asp. The page says "Reproduced with permission"; it is free to read and states no licence for reuse. Read through a fetching sub-agent on 2026-12-04; the figures were not read. It gives, phase by phase of eight phases:

- Stance about 60 % of the stride and swing about 40 %; double stance in the first and the last tenth of stance.
- Hip: 30 degrees bent at the first contact, 10 degrees stretched beyond straight by the end of stance, 20 degrees bent in initial swing, 30 in midswing, held to the next contact.
- Knee: straight or 5 degrees bent at contact, 15 to 18 bent as the weight comes on, straight again in terminal stance, 40 bent in preswing, 60 in initial swing, 30 by the end of midswing, straight in terminal swing.
- Ankle: neutral at contact, 10 degrees pointed down as the foot comes flat, 10 degrees drawn up at heel rise, 20 pointed down by the end of stance, back to neutral by midswing.
- Toes: the joints at the ball of the foot about 20 degrees bent up at the end of terminal stance.
- Pelvis: drop to the side, turn and tilt forwards, "All three approximate 4 degrees."
- Muscles by phase: gluteus maximus and adductor magnus as the weight comes on; the hip's abductors from then through midstance; the quadriceps as the weight comes on and to the onset of midstance, and again in terminal swing; the hamstrings in terminal swing and into loading; the muscles in front of the shin at contact, in loading and through swing; soleus and gastrocnemius through midstance and terminal stance, ending when single stance ends; iliacus from terminal stance into midswing; sartorius, gracilis and adductor longus in initial swing; the short head of biceps femoris in initial swing; tibialis posterior and the peroneals in terminal stance; flexor hallucis longus in preswing.
- Silent: angles of the trunk and the arms (the arm's swing is called "primarily a passive reaction"); the erector spinae; the gluteus medius by name; cadence and speed; the percent at which each phase begins, beyond the tenths above; running.

Refused: PubMed Central answered the fetching sub-agent with a check for robots, and Figshare with "403 Forbidden". Neither was tried again or worked around. So the two open data sets of Fukuchi, Fukuchi and Duarte (walking, PeerJ 2018; running, PeerJ 2017) and the one of Lencioni and others (Scientific Data 2019, with EMG) are not read yet: their licences and sizes are not verified.

Read, walking, to compare: Dave Thompson, "Muscle activity during the gait cycle", a course page of the University of Oklahoma Health Sciences Center, last changed 2001, https://ouhsc.edu/bserdac/dthompso/web/gait/kinetics/mmactsum.htm. Copyright of its author, no licence. It names its own sources (Gage 1990; Inman, Ralston and Todd 1981; Rodgers 1995; Winter 1987). It gives the percent at which the phases of stance end: loading response 0 to 12, midstance 12 to 31, terminal stance 31 to 50, preswing 50 to 62. It adds what Perry's chapter does not say: the erector spinae work in loading response and in preswing; the hip's abductors are named (gluteus medius and minimus, tensor fasciae latae); the muscles that draw the foot up are the only ones at work in midswing. Nothing on the arms or the belly.

Read in part, running: Santuz and others, "Modular control of human movement during running", Frontiers in Physiology 9:1509, 2018, https://www.frontiersin.org/articles/10.3389/fphys.2018.01509/full. The page was cut after its methods. Running on a treadmill, 135 young adults, 2.65 m/s on average; thirteen muscles of the right leg were measured; a stride is cut into 100 points of stance and 100 of swing. In which part of the stride each muscle works is in its Figure 3, which was not read. No angles of joints. Its data lie at Zenodo (doi 10.5281/zenodo.1254380); licence and size not read.

Read in part, running: Dorn, Schache and Pandy, Journal of Experimental Biology 215:1944, 2012: only the summary and the methods could be read (running at 3.5 to 9 m/s, nine people, eleven groups of muscles); no numbers of angles.

Also refused: PeerJ and core.ac.uk ("403"). Not read, so not proposed as read: Novacheck, "The biomechanics of running", Gait and Posture 7:77, 1998. For running no source for the angles of the joints has been read yet.

To be written: the proposal; what is done where a source is silent.

## What the model cannot do today and walking needs

Measured, 2026-12-04, at `45e249e`, on the builder's machine, in the app's browser pane, layers "skeleton" and "muscles" loaded, the Move mode on. Each value is the middle one of the tries; the time is that of working out the pose, not of drawing it (the pane was hidden, so frames were not drawn at their usual rate, and the drawing itself is not measured).

- One pose of both legs through the public call `setJointAngle`, six calls (two hips, two knees, two ankles): 239 ms, at most 257 ms, of 20 poses. That is four poses a second.
- The same with both shoulders and both elbows, ten calls: 331 ms, at most 361 ms, of 20 poses.
- Where the time goes: one call bends every part of the limb anew from rest, about 20 ms for a leg (226 parts, 130,000 points) and 11 ms for an arm (206 parts, 112,000 points), and then works out the marks, 12 ms, and the lengths of the marked parts. Six calls bend each leg three times.
- The trunk: one turn of it took 43 ms in the mover alone at a small angle; the first one after loading took 1.4 s.
- So a pose that is set in one call, each limb bent once, would take about 2 x 20 + 2 x 11 = 62 ms for legs and arms: 16 poses a second. This is reckoned, not measured.

The longus colli: Z-Anatomy has "Longus colli muscle.r" as a part of its own (3,154 points) beside ".l", in the copy that the build already keeps on this machine (`.cache/z-anatomy/inventory.json`). No download is needed.

To be written: the pelvis, the arms, the time of a step of the trunk; for each, built, simplified, or left and said in the app.

## The data file of an animation

To be written.

## Slices

To be written. The first slice is walking, seen from the side, with the marks.

## Evidence

To be written.
