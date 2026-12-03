# Active workstream: feat-movement-second-part

State revision: slice-4-done
Status: Implementing
Current gate: None for the second half before its handover. The first half, `8c78c87` on `dev/feat-movement-second-part`, is Ready for user validation and waits for the human's look, which the owner session asked for.
Next action: Agent: slice 5 on this branch, in this order: turning the sole in and out; marks for every joint away from rest; the narrow window; then conditions and fibres, colours, the muscles under the tongue, skin and fasciae at shoulder and hip. Between packages the work may stand uncommitted in the working tree.
Repository / branch: `open-human-body`, `dev/feat-movement-second-half`, begun at `05b06cb`
Implementation base: `dbb45f3` (the closeout of Movement, version 0.4.0)
Snapshot observation: 2026-12-03, agent, local checkout.

## Goal and scope

The second half of "Movement, second part", slices 4 to 6 of the [plan](/docs/workstreams/active/feat-movement-second-part/plan.md): fingers and toes as groups, the thumb, the big toe; the sole; marks for every moved joint; conditions and fibres; the narrow window; colours; the muscles under the tongue; skin and fasciae at shoulder and hip; the document for other agents and its trial.

Excluded: as in the plan. Single fingers and toes; the thumb's opposition as the saddle joint makes it.

## Decisions and authorization

- Request: the owner session's message of 2026-12-02; plan approved at `6abe7fb`. Agreement: [context](/docs/context.md#standing-working-agreement).
- Owner session, 2026-12-03: handover in two parts. After the handover of the first, slice 4 starts on a branch of its own without waiting. Fewer ends of turns: save and upload after each package inside a turn.
- Owner session, 2026-12-03, after its checks of `05b06cb`: 188 tests, the smoke check and the three host checks passed; four addresses and the four tables against its sample agree. Acceptance waits for the human's look; no word to merge or release yet. "Go on with slice 4."
- Owner session, the same message: two rows to look up, from its memory: the longus colli in bending the neck forwards, the rotator muscles in turning the trunk. Looked up on 2026-12-03: Gray names both; both are left out, because the model has the first on one side only and the second as one part without a side. The tables say so. The semispinalis capitis stays marked as differing.
- The reference stays: Gray 1918 for the rows; OpenStax and StatPearls to compare, never a source of rows. Ranges from 38 CFR 4.71 and 4.71a where they have a figure, else set by eye.
- Decided by the agent, reversible: the joints of the fingers and toes are pins in the arm's and the leg's own row of joints, each bound to the bones of its finger; a visible joint ("Fingers", "Thumb", "Toes", "Big toe") turns its pins by fixed factors of its slider. A point between two fingers is shared over 8 mm, at the thumb 20, by eye. Spreading has a slider and no handle.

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
- [ ] 5. The sole; marks for all moved joints; conditions and fibres; narrow window; colours; muscles under the tongue; skin and fasciae at shoulder and hip.
- [ ] 6. Document, trial, independent review, fixes, handover.

## Evidence and unresolved risks

Details: [verification](/docs/workstreams/active/feat-movement-second-part/verification.md).

- The first half at `8c78c87`: `npm run check` (188 tests) and `npm run smoke` passed on the development machine; the owner session read the three host checks as passed on `05b06cb`.
- Slice 4, 2026-12-03, working tree as committed: `npm run check` (199 tests) and `npm run smoke` passed on the development machine. Eight new pairs, 52 rows, six marked as differing (thirty in the app). Seen in the agent's browser: fist, stretched and spread hand, toes curled, lifted and spread, the right hand, a drag on a fingertip. Skin at the limits: longest edge 4.0 times its rest length at the hand, 2.8 at the foot.
- Not verified in slice 4: the right foot; OpenStax by the agent itself (two sub-agents read it); the ligament rows of the finger joints against a text of today; 15 of 16 limits are set by eye; the host's checks, since this branch has no pull request yet.
- Risks for slice 5: marking several joints at once changes what "works" and "gives way" mean on the screen; the sole turns at joints between the tarsal bones, where the foot's pins for the toes already stand.
- Open from the first half: the internal oblique's row; Plate V of 38 CFR 4.71a; rows that no book of today was found to speak of; the two rows of the owner session's sample above.

## Human review and next gate

Next review: the handover of the second half after slice 6. The first half: the human's look, then the owner session's acceptance.
