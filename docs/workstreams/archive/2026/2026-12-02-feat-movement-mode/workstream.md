# Active workstream: feat-movement-mode

State revision: closed-1
Status: Completed
Current gate: None; closed
Next action: None for this goal. The next goal is Movement, second part.
Repository / branch: `open-human-body`, `dev/feat-movement-mode`
Implementation base: `ebe5f59` (the main version with the second pass of the complete body)
Snapshot observation: 2026-12-02, agent, local checkout.

## Goal and scope

Movement. The user moves body parts at the joints by hand and sees clearly which muscles and ligaments work and which do not.

The human, 2026-12-01: "movement should clearly visualize working and disabled muscles and ligaments. users should be able to move manually body parts and see how muscles work. i think movement should be enabled by toggle as another mode, so that the free fly mode remained usable."

Included: a mode "Move" behind a switch, beside the fly mode; shoulder, elbow, forearm, wrist, hip, knee, ankle of both sides and the jaw, 13 pairs of movements; the parts of a limb follow its bones; for each movement the muscles that work, help or give way and the ligaments that tighten or slacken, from a named outside reference; data files and a document from which another agent adds a movement.

Excluded: spine, neck, shoulder blade, fingers and toes; combined movements such as walking (next goal); forces and loads; injured joints; a release decision.

## Decisions and authorization

- Request: the owner session's message of 2026-12-01 with the human's words. Agreement: [context](/docs/context.md#standing-working-agreement).
- Owner session, 2026-12-02: the plan at `af315ba` is approved. "Disabled" means the muscles that give way. Gray 1918 for roles and the CDC's study for ranges; reading them online is research. Additions: (a) where 1918 and today differ, say so in the row and the panel and list the rows in the handover; (b) no kind told from another by red against green; (c) the mode says which joints cannot be moved; (d) what is left out goes on the roadmap as a second part of movement; (e) one side's joint marks that side only.
- Owner session, 2026-12-02, early look at `77b5d84`: the arm must not take the thigh; look up its four differences; the chooser follows a drag; helpers fainter. Done, see the briefing.
- Decided by the agent, reversible: a point belongs to the limb of the nearest bone, and a bone has no claim beyond its reach; the turns of one joint have a fixed order; "gives way" is the app's rule, said so; marks follow the joint's last change; the shoulder stops at a right angle (Gray, p. 320); a drag turns the axis that faces the viewer, and a hinge seen from the front bends when pulled up the screen; ranges count from where the model stands (its elbows are bent 14 degrees).
- Not a source: OpenStax "Anatomy and Physiology 2e" (CC BY-NC-SA 4.0); read to compare only.
- Owner session, 2026-12-02: the handover at `a01875b` passed its checks; acceptance waits for the human. StatPearls may be read online to compare; change only rows and their tests.

## Acceptance criteria and plan

Details: [plan](/docs/workstreams/archive/2026/2026-12-02-feat-movement-mode/plan.md).

1. A switch turns Move mode on and off; with it on, orbit and fly mode work as before.
2. Each pair of movements can be made by a slider and by dragging the limb, within a typical range, and undone by "Rest position"; the bones of the limb stay on one another through the whole range.
3. While a joint is moved, the parts are marked by role, everything else is dimmed, a legend in plain words is on screen, and the panel lists the marked parts with a line each.
4. Every role in the table names the passage of the reference it follows; every range names its source or says "set by eye"; tests fail otherwise.
5. The app says what is typical, what is measured in this model, and that the bending is a drawing and no simulation.
6. A sub-agent with no other context adds a movement by following `docs/dev/add-a-movement.md`.
7. `npm run check` and `npm run smoke` pass on Linux, Windows and macOS; time per frame while moving is measured.

- [x] 1. First slice and its three fixes (`dc31680`, `d00ca08`).
- [x] 2. The other joints, a chooser (`cebf7ab`).
- [x] 3. Dragging, the address, keyboard (`6826cd2`).
- [x] 4. Documents; `npm run data:joints`; the sub-agent's trial added the wrist's sideways movements from the document alone (`8f94b3a`).
- [x] 5. Review by a sub-agent at `413d19d`; its findings and what was done: [review](/docs/workstreams/archive/2026/2026-12-02-feat-movement-mode/review.md). The owner's early look and the review, fixed in `48c763c` to `5db2348`.

## Evidence and unresolved risks

Details: [verification](/docs/workstreams/archive/2026/2026-12-02-feat-movement-mode/verification.md).

- Passed, `5db2348`, development machine: `npm run check` (146 tests) and `npm run smoke`. GitHub, three systems: passed at `5db2348` and `a01875b`. `6fcf353`, development machine: `npm run check` passed (146 tests); the host started no run on it.
- Verified in the agent's browser, `5db2348`: with the skin on, no point of the thigh follows the arm (603 did); the colon stays when the mouth opens; the skin keeps its arm bent when a leg moves; two links with the same joints in another order give the same pose; drags from the front and the side; the chooser follows a drag.
- Twenty rows differ from a textbook of today and are marked as that, six of them from StatPearls; a test lists them by name.
- Not fixed, on the roadmap as the second part: muscles between trunk and limb stretched across the gap; a muscle marked whole where the book means some fibres; marks for one joint at a time; the panel on a narrow window.
- Not verified: a touch screen; a weak machine; anatomical correctness beyond the comparison; the review's lesser points listed as open in its file.

## Human review and outcome

The owner session accepted the result on 2026-12-02: "I accept the result of the goal Movement, commit 6fcf353." Its basis, as it gives it: its checks of `a01875b` in the app and by its tests and smoke test; its reading of the difference from `a01875b` to `6fcf353` and the 146 tests on its copy of `6fcf353`; and the human's own try in its preview. The human's message of 2026-12-02, as the owner session passes it on in full: "proceed with whatever order you prefer. i can move arms, legs and jaw in move mode." Not verified by anyone, in the owner session's words: a touch screen, a weak machine, anatomy beyond the two textbooks of today.

The human left the order of the next goals to the owner session, which set it on 2026-12-02: the second part of movement, then walking and running, then the body's processes, then the handbook for agents.

Development outcome: Movement as scoped above, candidate `6fcf35330fe852f038ed6a73df0c31a5ed354ac0`, accepted by the owner session, 2026-12-02.
Release plan: the public site on GitHub Pages, version 0.4.0. The agent releases on the owner session's word of 2026-12-02, with the [release runbook](/docs/ops/release.md) and its checks, the step for the Move mode among them, and names in the receipt what is known to be poor.
Release receipts: annotated `live-*` tags.

Follow-ups, none of them authorized by this record:

- What the mode draws poorly and what it leaves out: [roadmap](/docs/roadmap.md), Movement, second part.
- Rows not compared with a textbook of today: the pectineus in lateral rotation of the hip; the fibulares in plantar flexion, where StatPearls does not agree with itself ([notes](/docs/workstreams/archive/2026/2026-12-02-feat-movement-mode/statpearls-notes.md)).
- The lesser points of the review that stayed open: [review](/docs/workstreams/archive/2026/2026-12-02-feat-movement-mode/review.md).
- A touch screen; a weak machine; a look by someone trained in anatomy.
