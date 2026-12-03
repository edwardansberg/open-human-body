# Active workstream: feat-movement-second-part

State revision: handover-2
Status: Ready for user validation
Current gate: The second half is handed over. The first half, `8c78c87` on `dev/feat-movement-second-part`, waits for the human's look, which the owner session asked for.
Next action: Owner session: its checks of the second half, and whether the points under "Open" need the human. Human: the look at both halves, then acceptance or what to change. Agent: nothing until then.
Repository / branch: `open-human-body`, `dev/feat-movement-second-half`, begun at `05b06cb`; draft pull request 10 onto the first half's branch
Implementation base: `dbb45f3` (the closeout of Movement, version 0.4.0)
Snapshot observation: 2026-12-04, agent, local checkout.

## Goal and scope

The second half of "Movement, second part", slices 4 to 6 of the [plan](/docs/workstreams/active/feat-movement-second-part/plan.md): fingers and toes as groups, the thumb, the big toe; the sole; marks for every moved joint; conditions; the narrow window; colours; the muscles under the tongue; skin and fasciae at shoulder and hip; the document for other agents and its trial, which added the turn of the bent knee.

Excluded: as in the plan. Single fingers and toes; the thumb's opposition.

## Decisions and authorization

- Request: the owner session's message of 2026-12-02; plan approved at `6abe7fb`. Agreement: [context](/docs/context.md#standing-working-agreement).
- Owner session, 2026-12-03: handover in two parts; fewer ends of turns, save and upload after each package. After its checks of `05b06cb`: the first half passed them; acceptance waits for the human's look; no word to merge or release.
- Owner session, 2026-12-03, 23:30: go on with slice 6 after the usage limit. The human's "Try again" approves nothing.
- The reference stays: Gray 1918 for the rows; OpenStax and StatPearls to compare, never a source of rows. Ranges from 38 CFR 4.71 and 4.71a where they have a figure, else set by eye.
- Decided by the agent, reversible. Slices 4 and 5: as in the plan's notes. Slice 6: the trial's commit is kept with its two new mechanisms; the knee turns 10 degrees inwards and 20 outwards, only as far as it is bent, whole from 90 degrees; the source's two exchanged meshes of the flexor pollicis brevis are read from each other's file, which gives the parts a new revision; a muscle that works in both movements of a pair is not listed as giving way.

## Acceptance criteria and plan

The second half answers criteria 4 to 10 of the plan.

- [x] 4. Fingers and toes, thumb and big toe. 2026-12-03.
- [x] 5. The sole; marks for all moved joints; conditions; narrow window; colours; muscles under the tongue; skin and fasciae. 2026-12-03.
- [x] 6. Document, trial, independent review, fixes, handover. 2026-12-04.

## Evidence and unresolved risks

Details: [verification](/docs/workstreams/active/feat-movement-second-part/verification.md).

- `npm run check` (217 tests) and `npm run smoke` passed on the development machine at `e554fef`. The host's three runs: read by the agent as passed at `d992969`; for later commits ask the host.
- Criterion 9: passed with a qualification. A sub-agent with the guide alone built the knee's turn, and had to read code and write two mechanisms that the guide lacked. The guide is corrected and was not tried again.
- Independent review of `05b06cb..28fa523`: four faults, all fixed (a thumb muscle marked in the other hand; a row that said "not marked" of a marked part; a nerve that had left the jaw; a stale page). Of four doubts two are fixed or measured, two named.
- In the app now: seventeen joints, thirty-two pairs, thirty-six rows marked "1918 and today differ".
- Seen by the agent in its browser: fist, toes, sole, two joints marked, 375 pixels, conditions, the knee's turn with a drag of its slider, the floor of the mouth.
- Failed by eye, named limits: a fold of skin under a raised arm; a sheet of skin between the big and the second toe when one moves alone.
- Open, for the owner or someone trained: OpenStax's table has the plantar interossei abduct, read as a slip, row unmarked; three more pairs of parts may be exchanged left for right (data-pipeline.md); the internal oblique's row; Plate V of 38 CFR 4.71a; rows no book of today speaks of; 15 of 16 finger limits, both of the sole and both of the knee's turn are set by eye.
- Not verified: the corrected guide by a new agent; the kneecap's place in the turn by measurement; the right knee by eye; anatomy by anyone trained; a phone.

## Human review and next gate

Next review: the owner session's checks of the second half; then the human's look at both halves and the owner session's acceptance. Merging and a release wait for the owner session's word.
