# Briefing: goal 13, one runner's legs in running, ready for your check

Date: 2026-12-18. Status: Ready for user validation. Revision handover-1, for the owner session.

Running now draws subject 01's own hips, knees and ankles under his own pelvis, which drops and turns as his did. All five slices of plan-1 are built and checked on the branch `dev/feat-running-legs`, pull request 25. The version is still 0.12.0; 0.13.0 is set at the close, after your acceptance.

## What you can see

- **The floor held your gate.** While the heel is down, the standing foot slides 23.3 mm (gate 25) and turns 3.2 degrees against 0.12.0 (gate 4). Over the whole time on the ground it slides 32.4 mm; his own foot slid 37.1.
- **The feet never cross.** They pass 45.5 mm apart at the least, where 0.12.0's passed 125 mm apart. The knees' bones pass 25 mm apart; nothing passes through.
- **The pelvis drops about 4 degrees and turns about 5.5 each way.** The trunk turns 12 each way against the room; his turned 13.4.
- **The head stays level** within 0.1 degrees.
- **The hip's 7.5 of mine is gone.** The count is now 7.01, worked out from his measures. It keeps his thigh in the room within 0.8 degrees; the words say so.
- **The muscles' rows are placed on his events:** his foot leaves at 35 per cent, the stride takes 0.702 seconds. The app says that the muscles were timed on other runners' strides.

## What is not right yet, and stays as measured

- **The body rises and falls 43 mm,** where his force says 81. In the air the feet are only 5 to 37 mm off the floor, 2 to 4 pixels in your window. So the fresh reader again saw "no flight phase". This is TD-003, rewritten from these figures, and it is under "Not shown".
- **The foot turns the wrong way late in stance.** It turns about 15 degrees outward, where his turned about 16 inward. The reason: this model's ankle axis lies about 24 degrees from his. This is under "Not shown".
- **The toes are held at their limit of 50 degrees** at 35 per cent, where the foot tilts 56. There it stands on the tips of its toes.

## Your decisions

1. **W12, the pelvis's drop.** The drop is 4.1 degrees, where the file's list says 3.7. The gap reaches 0.6, beyond W12's 0.5. The cause: his forward tilt tips the dropped line. His model turns in the same order, so his own hip bones would show the same. Recommended: read W12 as "his pelvis drawn as his model draws it", which passes. The other reading fails by 0.1.
2. **W8, smoothness.** Please count running's poses a second on screen at 380 by 719; the bar is 12. My pane is hidden, so I could only compare. A frame takes 75.7 ms, against 0.12.0's 72.8, which is within the spread.
3. **Acceptance.** If you accept, I set 0.13.0, close the workstream, merge and release by the playbooks.

## Small differences from your approval

- The stride is 0.702 s, his unrounded mean, not 0.705.
- His pelvis's 2.6 mm sway is not drawn and not named, because it cannot be seen.
- TD-015 is resolved, pending your acceptance.

## Checked

- `npm run check`: 503 tests and the build. Passed.
- `npm run smoke`: Passed.
- Every running tool's `--check`: Passed.
- A fresh reader looked at pictures from the side, the front and above, and a run of frames. Its faults are answered in the evidence.
- Two readers reviewed the change. Thirteen of their findings were corrected and three answered without a change.

Source: `docs/progress-agent.md`, revision handover-1; the evidence: `docs/workstreams/active/feat-running-legs/evidence.md`, slice 5.
