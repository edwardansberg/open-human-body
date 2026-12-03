Slice 2 of the second part is built and uploaded: the collarbone and the shoulder blade move, and the arm rises above the shoulder. Version 0.4.0 is live with its receipt, `live-2026-12-03`. One decision is still asked of you: the word to merge pull request 8, documents only.

Slice 2, what is new in the Move mode:

- Two joints on each side on which the arm hangs. "Collarbone": raise and lower the shoulder, draw it forwards and back. "Shoulder blade": turn it upwards and downwards. With the shoulder at 90 degrees and the blade at 60, the elbow stands 23 cm above the shoulder joint.
- Their muscles are drawn as bands and marked: 20 rows from Gray, pages 315, 320 and 435, each with its passage. Two are marked "1918 and today differ": the middle and the upper fibres of the trapezius in the turn upwards.
- Grabbing the top of the shoulder and pulling raises it. The blade's own turn has a slider and no handle.

To look, start the branch and open these addresses:

- `#layers=skeleton,muscles&view=0.15,1.45,-1,0.1,1.38,0.05&move=left-shoulder.abduction:90,left-scapula.upward_rotation:60` (from behind: the blade turned, the arm up)
- `#layers=skeleton,muscles&view=0,1.4,1.3,0,1.33,0.05&move=left-clavicle.elevation:30` (from the front: the shoulder raised)

Numbers, left side, the longest edge of a muscle against its rest length and the one that a thousandth exceed: blade turned under the raised arm 4.8 and 4.3; shoulder raised and drawn forwards 3.1 and 2.9; arm raised sideways alone 4.6 and 3.9 (slice 1: 4.5 and 3.7); hip bent 4.7 and 3.5, unchanged.

What did not come out as planned:

- The plan promised that the blade would stand off the ribs by some millimetres. It is some centimetres at the end of its turn: its lower corner swings out to 23 cm from the body's middle line. With muscles shown it reads as the fold behind the armpit; with bones alone the corner stands free. The README and the guide name it. A truer turn needs collarbone and blade moved by one slider, which is the mechanism of slice 3; I would try it there.
- A raised collarbone first tipped the blade and the arm outwards like one stiff piece. It now lifts them by its outer end and does not turn them.
- The rule "a point belongs to the nearest bone" needed eleven muscles named by hand at the two new joints, and closer stand-ins for ribs and blade. That moved the shoulder's numbers a little, as above.
- The first move of a joint takes over a second when the skin is shown; every further step 0.07 s. The trunk will sort more points, so slice 3 measures this first.
- Six rows were not compared with today's books, because the texts I could read say nothing of them: the sternocleidomastoid and the rhomboids in raising the shoulder, the serratus anterior in the turn upwards, three ligaments. StatPearls gave only its summaries. OpenStax was read by a sub-agent, not by me.
- All six new ranges are set by eye. The text of 38 CFR 4.71 has no word on the shoulder blade; its plates are drawings, which I have not read yet.

Checked on the development machine: `npm run check` (162 tests) and `npm run smoke` passed. Not verified: Linux and macOS until the pull request has run; the right side by measurement; the skin; anatomy by anyone trained.

Your decision, as before:

1. Merge pull request 8, which adds the release of 0.4.0 to the runbook.
2. Leave it open until the next release.

I recommend the first.

Next from me: slice 3, the spine: trunk and neck.

Source: [work record](/docs/progress-agent.md), slice-2; receipt `live-2026-12-03`.
