The handover of the first part (slices 1 to 3) is half done and was cut by a usage limit; nothing is handed over yet. Saved and uploaded as `890774e`: a sign on the screen while a joint's first move is worked out, and the right side measured, which lies within the bounds of the left. The independent review of `2cb1da4` by a sub-agent was still running when the turn was cut, and I have read no report from it. No decision is asked of you.

Done in this turn:

- The sign. Before a joint is turned on the screen for the first time, the Move panel and the status line read "Working: the points of the body are sorted to their joints ..." and the pointer shows progress; the turn is made one frame later. The same when a layer arrives in a body that is bent. Checked by logged times in the agent's browser, not by a picture.
- The right side, longest edge and the edge that a thousandth exceed, right against left: arm raised sideways 4.8 and 4.0 (4.6 and 3.9); hip bent 4.1 and 3.1 (4.7 and 3.5); blade turned 5.0 and 4.4 (4.8 and 4.3); shoulder raised and drawn forwards 3.3 and 3.0 (3.1 and 2.9).
- `npm run check` (184 tests) and `npm run smoke` passed on the development machine at `890774e`.
- The plan names the open points: the graphics card, the row of the internal oblique, the plates, the rows not compared.

Addresses, each tried in the agent's browser:

- `#layers=skeleton,muscles&view=1.6,1.2,0.4,0,1.1,0.1&move=trunk.flexion:60`
- `#layers=skeleton,muscles&view=0,1.6,1.1,0,1.55,0.05&move=neck.rotation:60`
- `#layers=skeleton,muscles&view=0.15,1.45,-1,0.1,1.38,0.05&move=left-shoulder.abduction:90,left-scapula.upward_rotation:60`
- `#layers=skeleton,muscles&view=-0.15,1.45,-1,-0.1,1.38,0.05&move=right-shoulder.abduction:90,right-scapula.upward_rotation:60`
- `#layers=skeleton,muscles,skin&view=1.8,1.3,0.9,0,1.15,0.1&move=trunk.flexion:70,neck.flexion:-30,left-shoulder.flexion:90,left-elbow.flexion:60`

Left for my next turn: read the review's report or start the review anew, fix what it finds, write the record and the briefing of the handover, hand over; then slice 4 on a branch of its own.

Source: [work record](/docs/progress-agent.md), handover-1-cut.
