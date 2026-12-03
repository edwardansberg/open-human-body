# Active workstream: feat-movement-second-part

State revision: handover-3
Status: Ready for user validation
Current gate: Both halves are handed over, with the repair that the human's first look asked for. Acceptance is one, for the whole goal.
Next action: Owner session: its checks of the second half and of the repair. Human: the second look. Agent: nothing until then.
Repository / branch: `open-human-body`, `dev/feat-movement-second-half`, begun at `05b06cb`; draft pull request 10 onto the first half's branch, `dev/feat-movement-second-part`
Implementation base: `dbb45f3` (the closeout of Movement, version 0.4.0)
Snapshot observation: 2026-12-04, agent, local checkout.

## Goal and scope

"Movement, second part", slices 4 to 6 of the [plan](/docs/workstreams/active/feat-movement-second-part/plan.md), and the repair after the human's first look: every movement that a slider makes is seen.

Excluded: as in the plan. Single fingers and toes; the thumb's opposition.

## Decisions and authorization

- Request: the owner session's message of 2026-12-02; plan approved at `6abe7fb`. Agreement: [context](/docs/context.md#standing-working-agreement).
- Owner session, 2026-12-03: handover in two parts; save and upload after each package.
- Human, 2026-12-03, through the owner session: "collarborne may be moved up but not down, back but not front. trunk and neck new movements seem to be looking okay." Made with the sliders.
- Owner session, 2026-12-04: the first half is not accepted yet. Requirement: at every joint a person reaches each direction the panel names, by slider and, where the joint can be grabbed, by a drag, and sees that it happened, at 380 pixels as well. On this branch. One acceptance for the whole goal, then one word to merge and one to release as 0.5.0; both pull requests stay drafts until then. The ranges stay unless a source is read.
- The reference stays: Gray 1918 for the rows; OpenStax and StatPearls to compare.
- Decided by the agent, reversible. Slices 4 to 6: as in the plan's notes. The repair: a slider moved by hand makes the view fly to the joint when its movement would cross under 10 pixels or lie less than 0.6 across the screen; the view is the front or the joint's side, as near as the smaller movement of the pair needs; "Show" beside each slider; scripts, links and drags do not move the view; a drag seen from the side of two axes follows the pointer in both. The drag from the front is otherwise unchanged.

## Acceptance criteria and plan

- [x] 4. Fingers and toes, thumb and big toe. 2026-12-03.
- [x] 5. The sole; marks for all moved joints; conditions; narrow window; colours; muscles under the tongue; skin and fasciae. 2026-12-03.
- [x] 6. Document, trial, independent review, fixes, handover. 2026-12-04.
- [x] The owner session's requirement after the human's look. 2026-12-04, `b8a1fa5`.

## Evidence and unresolved risks

Details: [verification](/docs/workstreams/active/feat-movement-second-part/verification.md).

- `npm run check` (231 tests) and `npm run smoke` passed on the development machine at `b8a1fa5`. The host's three runs: read by the agent as passed at `d992969`; for later commits ask the host.
- The human's finding reproduced at 380 by 719: lowering the shoulder crossed 2 pixels, drawing it forwards 3. After the repair 15 and 20, in the view the app goes to.
- All 60 movements with a range at rest, left side and middle, at 380 by 719: 57 cross 10 pixels or more in the app's view. Not: straightening the knee (1 degree), drawing the small toes together, drawing the big toe to the others.
- By real slider drags: the collarbone at 380 by 719, 768 by 1024 and 1280 by 800; the jaw and the neck at 380 by 719.
- A drag from the front makes 13 of 32 pairs, 7 more from another side, 12 by slider alone; `tests/look.test.ts` holds the list.
- Criterion 9: passed with a qualification; the corrected guide was not tried again.
- Independent review of `05b06cb..28fa523`: four faults, all fixed.
- Failed by eye, named limits: a fold of skin under a raised arm; a sheet of skin between the big and the second toe.
- Open, for the owner or someone trained: OpenStax's plantar interossei; three more pairs of parts that may be exchanged; the internal oblique's row; Plate V of 38 CFR 4.71a; limits set by eye.
- Not verified: a phone; the browser pane on screen (it was hidden while the agent tested); the corrected guide by a new agent; anatomy by anyone trained.

## Human review and next gate

Next review: the owner session's checks; then the human's second look and the owner session's acceptance. Merging and a release wait for the owner session's word.
