# Active workstream: feat-movement-second-part

State revision: handover-1
Status: Ready for user validation
Current gate: the owner session's acceptance of the first part, slices 1 to 3, at `8c78c87`
Next action: Owner session: look at `8c78c87` and accept it or name what to change. Agent: slice 4, fingers and toes, on a branch of its own that begins at `8c78c87`, without waiting.
Repository / branch: `open-human-body`, `dev/feat-movement-second-part`
Implementation base: `dbb45f3` (the closeout of Movement, version 0.4.0)
Snapshot observation: 2026-12-03, agent, local checkout; the result under review is `8c78c87`.

## Goal and scope

The first part of "Movement, second part", on the owner session's word of 2026-12-03 to hand over in two parts: muscles between trunk and limb that no longer tear; the collarbone and the shoulder blade, so that the arm rises above the shoulder; the trunk and the neck.

Left for the second part, on its own branch: fingers and toes, thumb and big toe; the sole; marks for every moved joint; conditions and fibres; the narrow window; colours; the muscles under the tongue; skin and fasciae at shoulder and hip; the document for other agents and its trial. Excluded from both: as in the [plan](/docs/workstreams/active/feat-movement-second-part/plan.md).

## Decisions and authorization

- Request: the owner session's message of 2026-12-02; plan approved at `6abe7fb`. Agreement: [context](/docs/context.md#standing-working-agreement).
- Owner session, 2026-12-02: ranges that the CDC's study lacks come from 38 CFR 4.71 and 4.71a, set by eye where it has no figure. Its sample stays out of the tables until the handover. Gray 1918 for the rows; OpenStax and StatPearls to compare, never a source of rows.
- Owner session, 2026-12-03: yes to the handover in two parts, in one turn: review by a sub-agent, fixes, the right side, handover with addresses. 0.12 s a step of the trunk is acceptable; the first step needs a sign on the screen; the graphics card is an open point for later. The row of the internal oblique in turning stays out and is listed as open. After the handover slice 4 starts on its own branch without waiting.
- Observed, 2026-12-03: pull request 8 merged as `bbcacfb` on the owner session's word.
- Decided by the agent, reversible: the girdle is two joints; the spine is one column of 25 pins with two joints; how much each pin takes is set by eye after Gray; the pelvis stands still; the trunk has sliders and no handle; the levator scapulae was added to the neck after the review.

## Acceptance criteria and plan

Of the plan's ten criteria the first part answers these:

1. With the arm raised sideways and the hip bent to their limits, no muscle between trunk and limb is torn; the longest stretch is measured before and after.
2. The shoulder blade moves, and with it the arm rises above the shoulder.
3. The trunk and the neck bend forwards, backwards and sideways and turn; head, arms and ribs go with them; the vertebrae stay on one another.
6. Every new row names its passage in Gray and is compared with the textbooks of today; differing rows are marked and listed by a test. Every new range names its source or says "set by eye".
8. The app's list of what cannot be moved names what is left.
10. `npm run check` and `npm run smoke` pass on Linux, Windows and macOS; time per step of the trunk is measured.

- [x] 1. The stretched muscles at shoulder and hip, as bands between two ends.
- [x] 2. Limbs hang on one another; the collarbone and the shoulder blade.
- [x] 3. The spine: trunk and neck.
- [x] The sign while a joint's first move is worked out; the right side; the independent review and its fixes.

## Evidence and unresolved risks

Details: [verification](/docs/workstreams/active/feat-movement-second-part/verification.md).

- `8c78c87`, development machine, 2026-12-03: `npm run check` (188 tests) and `npm run smoke` passed. Linux, Windows and macOS passed on the host at `e9b7818`, before the review's fixes.
- Longest edge of a muscle against its rest length: arm raised sideways 22.0 before, 4.6 now (right 4.8); hip bent 19.2 before, 4.7 now (right 4.1); blade turned 4.8 (5.0); trunk 90 degrees forwards 3.1; head turned 80 degrees 4.1.
- Independent review of `2cb1da4` by a sub-agent: one fault, fixed and tested (with the spine and a limb turned, "Rest" left the trunk bent); three points fixed or named; nine notes. Its report is not the agent's own check; each finding was reproduced or read before it was acted on.
- Time, five layers: a step of the trunk about 0.12 s, its first step 2.9 s with the sign "Working" shown first.
- Failed against the plan: the blade's lower corner stands some centimetres off the ribs at the end of its turn.
- Limits named in README and guide: the pelvis stands still; the arms do not hang; flesh slides on the hip bone by up to 19 mm; the floor of the mouth is drawn out when the head turns far.
- Open: the internal oblique's row; Plate V of 38 CFR 4.71a unread; rows that no book of today was found to speak of; two doubts of the reviewer from memory (semispinalis capitis, obliquus capitis superior).
- Not verified: the host's checks for `8c78c87`; whether meshes pass through one another; skin and organs by measurement; anatomy by anyone trained.

## Human review and next gate

Next review: now, by the owner session, with its sample of 2026-12-01. After acceptance: the word to merge and, if wanted, to release.
