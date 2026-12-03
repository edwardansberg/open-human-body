# Active workstream: feat-movement-second-part

State revision: slice-3
Status: Implementing
Current gate: the owner session's answer to the offer of a handover in two parts
Next action: Owner session: say whether slices 1 to 3 are handed over as a first part. Agent, on yes: review of `2cb1da4` by a sub-agent, fixes, handover of the first part. On no: slice 4, fingers and toes, thumb and big toe; one slice a turn.
Repository / branch: `open-human-body`, `dev/feat-movement-second-part`
Implementation base: `dbb45f3` (the closeout of Movement, version 0.4.0)
Snapshot observation: 2026-12-03, agent, local checkout; slice 3 is `2cb1da4`.

## Goal and scope

What the first part of Movement left out and what it draws poorly. The owner session, 2026-12-02: scope "what your roadmap lists", in its order of weight: the stretched muscles between trunk and limbs at shoulder and hip; the shoulder blade, so that the arm rises above the shoulder; the spine and the neck; fingers and toes; turning the sole in and out; then the smaller points of the review.

Included: muscles between trunk and limb that no longer tear; shoulder blade and collarbone; trunk and neck; fingers and toes as groups, the thumb, the big toe; the sole; marks for every moved joint; the narrow window; the document for other agents.

Excluded: single fingers and toes; the jaw's gliding and its movement sideways; single joints between vertebrae; the ribs in breathing; muscles that wrap, bulge or slide; forces, loads, injured joints; walking and running (goal 6); a release decision.

## Decisions and authorization

- Request: the owner session's message of 2026-12-02. Agreement: [context](/docs/context.md#standing-working-agreement).
- Owner session, 2026-12-02: the plan at `6abe7fb` is approved. Ranges that the CDC's study lacks come from 38 CFR 4.71 and 4.71a with their plates, cited by plate; set by eye where it has no figure. Its sample stays out of the tables until the handover. One slice a turn. After the spine the agent may propose a handover in two parts.
- Owner session, 2026-12-03: slice 1 holds. If the lump of the gluteus maximus stays to the end, the app's list of what it draws poorly names it. The release of 0.4.0 is confirmed; the word to merge pull request 8. Observed the same day: merged as `bbcacfb`. Slice 2 is taken as reported and looked at with the handover.
- The reference stays: Gray 1918 for the rows; OpenStax and StatPearls to compare, never a source of rows.
- Decided by the agent, reversible: turning the bent knee is kept for the trial of the document. The shoulder girdle is two joints. The spine is one column of 25 pins with two joints, trunk and neck; how much each pin takes is set by eye after Gray; the pelvis stands still; the trunk has sliders and no handle.

## Acceptance criteria and plan

Details: [plan](/docs/workstreams/active/feat-movement-second-part/plan.md).

1. With the arm raised sideways and the hip bent to their limits, no muscle between trunk and limb is torn; the longest stretch is measured before and after.
2. The shoulder blade moves, and with it the arm rises above the shoulder.
3. The trunk and the neck bend forwards, backwards and sideways and turn; head, arms and ribs go with them; the vertebrae stay on one another.
4. Fingers and toes bend, stretch and spread as groups; thumb and big toe move by themselves; the sole turns in and out.
5. Every joint away from rest is marked, and the list says which joint a part's role belongs to.
6. Every new row names its passage in Gray and is compared with the two textbooks of today; differing rows are marked and listed by a test. Every new range names its source or says "set by eye".
7. At 375 pixels of width the sliders and the body are seen together.
8. The app's list of what cannot be moved names what this goal leaves.
9. A sub-agent with `docs/dev/add-a-movement.md` alone adds turning the bent knee.
10. `npm run check` and `npm run smoke` pass on Linux, Windows and macOS; time per frame while the trunk bends is measured.

- [x] 1. The stretched muscles at shoulder and hip, as bands between two ends.
- [x] 2. Limbs hang on one another; the collarbone and the shoulder blade.
- [x] 3. The spine: trunk and neck.
- [ ] 4. Fingers and toes, thumb and big toe.
- [ ] 5. The sole; marks for all moved joints; conditions and fibres; narrow window; colours; muscles under the tongue; skin and fasciae at shoulder and hip.
- [ ] 6. Document, trial, independent review, fixes, handover.

## Evidence and unresolved risks

Details: [verification](/docs/workstreams/active/feat-movement-second-part/verification.md).

- Slices 1 and 2: the longest edge of a muscle between trunk and limb fell from 22.0 to 4.5 times its rest length (arm) and from 19.2 to 4.7 (hip); the elbow rises 23 cm above the shoulder. Failed against the plan: the blade's lower corner stands some centimetres off the ribs.
- Slice 3 at `2cb1da4`, development machine, 2026-12-03: `npm run check` (179 tests) and `npm run smoke` passed. Vertebrae stay on one another in every pose tested. Longest edge of a muscle along the spine: 3.1 times with the trunk 90 degrees forwards, 3.5 turned, 4.1 with the head turned 80 degrees. 61 rows, two marked as differing. Seen in the agent's browser.
- Time, five layers: a step of the trunk about 0.12 s, its first step 2.9 s (4.6 s with the skin); a limb 0.04 s. No value was agreed beyond which this fails.
- Not as planned: one row left out (the internal oblique in turning; today's teaching on its side could not be read); Plate V of 38 CFR 4.71a not read; rows that neither book of today speaks of are listed in the verification.
- Not verified: Linux and macOS for `2cb1da4`, until its pull request has run; meshes passing through one another; the skin and the organs by measurement; anatomy by anyone trained.

## Human review and next gate

Next review: the handover of the first part if the owner session takes the offer; otherwise the handover after slice 6.
