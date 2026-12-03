# Active workstream: feat-movement-second-part

State revision: slice-5-done
Status: Implementing
Current gate: None for the second half before its handover. The first half, `8c78c87` on `dev/feat-movement-second-part`, is Ready for user validation and waits for the human's look, which the owner session asked for.
Next action: Agent: slice 6 on this branch: the guide for other agents is complete for the new kinds; a sub-agent with the guide alone adds turning the bent knee; an independent review by a sub-agent; fixes; the handover of the second half with a draft pull request.
Repository / branch: `open-human-body`, `dev/feat-movement-second-half`, begun at `05b06cb`
Implementation base: `dbb45f3` (the closeout of Movement, version 0.4.0)
Snapshot observation: 2026-12-03, agent, local checkout.

## Goal and scope

The second half of "Movement, second part", slices 4 to 6 of the [plan](/docs/workstreams/active/feat-movement-second-part/plan.md): fingers and toes as groups, the thumb, the big toe; the sole; marks for every moved joint; conditions and fibres; the narrow window; colours; the muscles under the tongue; skin and fasciae at shoulder and hip; the document for other agents and its trial.

Excluded: as in the plan. Single fingers and toes; the thumb's opposition as the saddle joint makes it.

## Decisions and authorization

- Request: the owner session's message of 2026-12-02; plan approved at `6abe7fb`. Agreement: [context](/docs/context.md#standing-working-agreement).
- Owner session, 2026-12-03: handover in two parts. After the handover of the first, slice 4 starts on a branch of its own without waiting. Fewer ends of turns: save and upload after each package inside a turn.
- Owner session, 2026-12-03, after its checks of `05b06cb`: the first half passed them; acceptance waits for the human's look; no word to merge or release yet. "Go on with slice 4." Its two rows from memory (longus colli, rotators) were looked up and left out, with the reason in the tables.
- The reference stays: Gray 1918 for the rows; OpenStax and StatPearls to compare, never a source of rows. Ranges from 38 CFR 4.71 and 4.71a where they have a figure, else set by eye.
- Decided by the agent, reversible. Slice 4: fingers and toes are pins in the limb's own row of joints, led by four visible joints; a point between two fingers is shared over 8 mm. Slice 5: the sole is one pin under the talus, with a slider and no handle, limits by eye; a row's condition counts 30 degrees as bent; the muscles under the tongue are tied to mandible and hyoid bone; skin and fasciae pass from trunk to limb over 6 cm.

## Acceptance criteria and plan

Of the plan's ten criteria the second half answers these:

4. Fingers and toes bend, stretch and spread as groups; thumb and big toe move by themselves; the sole turns in and out.
5. Every joint away from rest is marked, and the list says which joint a part's role belongs to.
6. Every new row names its passage in Gray and is compared with the textbooks of today; differing rows are marked. Every new range names its source or says "set by eye".
7. At 375 pixels of width the sliders and the body are seen together.
8. The app's list of what cannot be moved names what this goal leaves.
9. A sub-agent with `docs/dev/add-a-movement.md` alone adds turning the bent knee.
10. `npm run check` and `npm run smoke` pass on Linux, Windows and macOS.

- [x] 4. Fingers and toes, thumb and big toe. 2026-12-03.
- [x] 5. The sole; marks for all moved joints; conditions and fibres; narrow window; colours; muscles under the tongue; skin and fasciae at shoulder and hip. 2026-12-03.
- [ ] 6. Document, trial, independent review, fixes, handover.

## Evidence and unresolved risks

Details: [verification](/docs/workstreams/active/feat-movement-second-part/verification.md).

- The first half at `8c78c87`: `npm run check` (188 tests) and `npm run smoke` passed on the development machine; the owner session read the three host checks as passed on `05b06cb`.
- Slice 4, 2026-12-03: `npm run check` (199 tests) and `npm run smoke` passed on the development machine. Eight new pairs, 52 rows, six differing. Seen in the agent's browser: fist, spread hand, toes, the right hand, a drag on a fingertip.
- Slice 5, 2026-12-03, at `0a82dec`: `npm run check` (211 tests) and `npm run smoke` passed on the development machine. One new pair, 7 rows, two differing (thirty-two in the app). Seen in the agent's browser: the sole both ways, two joints marked together, the window at 375 pixels, a row with its condition met and not met. Measured: the jaw's muscles hold to the hyoid bone; the skin at the raised arm 20.2 times its rest length before, 7.8 now.
- Failed by eye, left as a named limit: under a raised arm a fold of skin still hangs from the chest. A sheet of skin between the big and the second toe when one moves without the other.
- Not verified: the right foot by eye; the floor of the mouth by eye; OpenStax by the agent itself (sub-agents read it, and report its licence as CC BY-NC-SA 4.0 where our documents say CC BY 4.0); 15 of 16 finger limits and both of the sole are set by eye; the host's checks, since this branch has no pull request yet.
- Open from the first half: the internal oblique's row; Plate V of 38 CFR 4.71a; rows that no book of today was found to speak of.

## Human review and next gate

Next review: the handover of the second half after slice 6. The first half: the human's look, then the owner session's acceptance.
