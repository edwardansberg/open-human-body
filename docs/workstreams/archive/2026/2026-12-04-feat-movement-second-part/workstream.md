# Active workstream: feat-movement-second-part

State revision: closed-1
Status: Completed
Current gate: None; closed
Next action: None for this goal. The owner session names the next goal.
Repository / branch: `open-human-body`, `dev/feat-movement-second-half`, begun at `05b06cb`; pull request 10 onto the first half's branch, `dev/feat-movement-second-part`, whose pull request 9 goes to the main version
Implementation base: `dbb45f3` (the closeout of Movement, version 0.4.0)
Snapshot observation: 2026-12-04, agent, local checkout.

## Goal and scope

"Movement, second part", slices 4 to 6 of the [plan](/docs/workstreams/archive/2026/2026-12-04-feat-movement-second-part/plan.md), and the repair after the human's first look: every movement that a slider makes is seen.

Excluded: as in the plan. Single fingers and toes; the thumb's opposition.

## Decisions and authorization

- Request: the owner session's message of 2026-12-02; plan approved at `6abe7fb`. Agreement: [context](/docs/context.md#standing-working-agreement).
- Owner session, 2026-12-03: handover in two parts; save and upload after each package.
- Human, 2026-12-03, through the owner session: "collarborne may be moved up but not down, back but not front. trunk and neck new movements seem to be looking okay." Made with the sliders.
- Owner session, 2026-12-04: the first half is not accepted yet. Requirement: at every joint a person reaches each direction the panel names, by slider and, where the joint can be grabbed, by a drag, and sees that it happened, at 380 pixels as well. On this branch. One acceptance for the whole goal, then one word to merge and one to release as 0.5.0; both pull requests stay drafts until then. The ranges stay unless a source is read.
- Human, 2026-12-04, through the owner session, after trying the whole goal: "yes, the view moves by itself is disturbing. the button "show" is more than enough. user can click it whenever they want. but the custom view angle that user set manually should not be reset by that!"; "overall, i really like the job. very well done!"
- Owner session, 2026-12-04: a slider never moves the view, at any window size. "Show" and "Reset view" stay. A view set by hand is changed by nothing but the person's hand, "Show" and "Reset view" (the owner session's reading of the human's last sentence). Its own addition, if small: "Show" stands out a little where the slider's movement cannot be seen. The texts follow. The longus colli, on the left side only, goes on the published list of gaps.
- The reference stays: Gray 1918 for the rows; OpenStax and StatPearls to compare.
- Decided by the agent, reversible. Slices 4 to 6: as in the plan's notes. The view of "Show": the front or the joint's side, as near as the smaller movement of the pair needs. "Show" stands out where a movement of its slider would cross under 10 pixels or lie less than 0.6 across the screen, and would not in the view of "Show". A drag seen from the side of two axes follows the pointer in both. The longus colli: named by hand in the README and in TD-002; the audit's tools are not changed.

## Acceptance criteria and plan

- [x] 4. Fingers and toes, thumb and big toe. 2026-12-03.
- [x] 5. The sole; marks for all moved joints; conditions; narrow window; colours; muscles under the tongue; skin and fasciae. 2026-12-03.
- [x] 6. Document, trial, independent review, fixes, handover. 2026-12-04.
- [x] The owner session's requirement after the human's look. 2026-12-04, `b8a1fa5`.
- [x] The view does not move by itself; "Show" stands out; texts; the longus colli. 2026-12-04, `74371e2`.

## Evidence and unresolved risks

Details: [verification](/docs/workstreams/archive/2026/2026-12-04-feat-movement-second-part/verification.md).

- `npm run check` (233 tests) and `npm run smoke` passed on the development machine on the tree of `74371e2`. The host's three runs (Linux, Windows, macOS) passed at `767b945`, run 47225129999, read by the agent on 2026-12-04.
- The human's finding reproduced at 380 by 719: lowering the shoulder crossed 2 pixels, drawing it forwards 3. In the view of "Show" 15 and 20.
- All 60 movements with a range at rest, left side and middle, at 380 by 719: 57 cross 10 pixels or more in the view of "Show". Not: straightening the knee (1 degree), drawing the small toes together, drawing the big toe to the others.
- At `74371e2`, 380 by 719, by real drags: both sliders of the collarbone moved and the view stayed, also a view turned by hand; "Show" went to the joint and then stood calm. With the whole body from the front "Show" stands out at 26 of 32 sliders, at 1280 by 800 at 16; in its own view at none.
- A drag from the front makes 13 of 32 pairs, 7 more from another side, 12 by slider alone; `tests/look.test.ts` holds the list.
- Criterion 9: passed with a qualification; the corrected guide was not tried again.
- Independent review of `05b06cb..28fa523`: four faults, all fixed.
- Failed by eye, named limits: a fold of skin under a raised arm; a sheet of skin between the big and the second toe.
- Open, for the owner or someone trained: OpenStax's plantar interossei; three more pairs of parts that may be exchanged; the internal oblique's row; Plate V of 38 CFR 4.71a; limits set by eye.
- Not verified: a phone; the browser pane on screen (it was hidden while the agent tested); the corrected guide by a new agent; anatomy by anyone trained.

## Human review and outcome

The owner session accepted the result on 2026-12-04: "I accept "Movement, second part" at `767b945`, and give you the word to merge and the word to release as version 0.5.0." Its basis, as it gives it: the human's two looks, on 2026-12-03 and on 2026-12-04, the second with "overall, i really like the job. very well done!" and the one change that was then made; and its own checks at `767b945`: `npm run check` (233 tests) and `npm run smoke` on a clean copy; the host's three runs; at 380 by 719 with real clicks two slider moves left the whole-body view untouched, "Show" brought the collarbones near and its outline went, a view turned by hand stayed through two more slider moves, and "Reset view" brought the body back. Not tried by the owner session, in its words: dragging, a wide window, a phone, the right side.

The first half, slices 1 to 3 (bands of muscle between trunk and limb, the collarbone and the shoulder blade, the trunk and the neck), was handed over on 2026-12-03 on the branch `dev/feat-movement-second-part`; its criteria and checks are in the [plan](/docs/workstreams/archive/2026/2026-12-04-feat-movement-second-part/plan.md) and the [verification](/docs/workstreams/archive/2026/2026-12-04-feat-movement-second-part/verification.md). The acceptance is one, for both halves.

Development outcome: Movement, second part, both halves as scoped in the plan, with the changes after the human's two looks; candidate `767b945f55b0f721f072982e02031e9f431d70f2`, accepted by the owner session, 2026-12-04.
Release plan: the public site on GitHub Pages, version 0.5.0. The agent releases on the owner session's word of 2026-12-04, with the [release runbook](/docs/ops/release.md) and its checks, and names in the receipt what is known to be poor: what is not as it should be in both halves, the limits set by eye, the open rows, the pairs of parts that may lie left for right, and that nobody with anatomical training has looked.
Release receipts: annotated `live-*` tags.

Follow-ups, none of them authorized by this record:

- The human's sentence on "Show", 2026-12-04, has a second reading: "Show" keeps the direction that was set by hand and only comes near. The owner session has put it to the human; if the human chooses it, it is a small change after the release.
- The right longus colli, which the model lacks: [debt register](/docs/techdebt.md), TD-002. The owner session decides it with the next goal.
- What cannot be moved, and the app says so: single fingers and toes, setting the thumb against the fingers, moving the jaw forwards and sideways.
- Drawn poorly, first half: the shoulder blade's lower corner stands some centimetres off the ribs at the end of its turn; the pelvis stands still, so the back is rounder than a real one when the trunk bends far; the arms do not hang by their weight, so a hand passes into the thigh when the trunk bends to its side; the flesh on the hip bone slides on it by up to 19 mm; the floor of the mouth is drawn out when the head turns far; a step of the trunk takes 0.12 s.
- Drawn poorly, second half: a fold of skin under an arm raised to the side; a sheet of skin between the big and the second toe when the big toe moves alone; the kneecap leaves its groove in the knee's turn; the hyoid bone stays when the mouth opens; three movements under 10 pixels at 380 pixels also in the view of "Show"; in a small window "Show" stands out at most sliders; a drag from the front makes 13 of 32 pairs.
- Open rows and limits: OpenStax's plantar interossei; the internal oblique's row; Plate V of 38 CFR 4.71a; rows that no book of today was found to speak of; the limits set by eye.
- Three pairs of parts that may lie left for right in the source: the middle pharyngeal constrictor, the ascending lumbar vein, the brachium of the superior colliculus.
- The sub-agents' three working folders under `.claude/worktrees`: removing them is a deletion, and that is the human's (owner session, 2026-12-04).
- A phone; a weak machine; the corrected guide tried by a new agent; a look by someone trained in anatomy.
