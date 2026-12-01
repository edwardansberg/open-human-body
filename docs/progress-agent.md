# Active workstream: feat-movement-mode

State revision: slice-2
Status: Implementing
Current gate: The owner session's early look at the first slice; no decision attached
Next action: Agent: package 2. Gray's passages for the six other joints are read and noted in `gray-passages.md` beside the plan; next the joint specs, tables and tests: ankle, wrist, forearm, jaw, hip, shoulder.
Repository / branch: `open-human-body`, `dev/feat-movement-mode`
Implementation base: `ebe5f59` (the main version with the second pass of the complete body)
Snapshot observation: 2026-12-02, agent, local checkout.

## Goal and scope

Movement. The user moves body parts at the joints by hand and sees clearly which muscles and ligaments work and which do not.

The human, 2026-12-01: "movement should clearly visualize working and disabled muscles and ligaments. users should be able to move manually body parts and see how muscles work. i think movement should be enabled by toggle as another mode, so that the free fly mode remained usable."

Included: a mode "Move" behind a switch, beside the fly mode; shoulder, elbow, forearm, wrist, hip, knee, ankle of both sides and the jaw, 12 pairs of movements; the parts of a limb follow its bones; for each movement the muscles that work, those that give way and the ligaments that tighten or slacken, from a named outside reference; data files and a document from which another agent adds a movement.

Excluded: spine, neck, shoulder blade, fingers and toes; combined movements such as walking (next goal); forces and loads; injured joints; a release decision.

## Decisions and authorization

- Request: the owner session's message of 2026-12-01 with the human's words; the plan is a review point, handed over before building. Agreement: [context](/docs/context.md#standing-working-agreement).
- Owner session, 2026-12-02: the plan at `af315ba` is approved: scope, method, reference, criteria, packages. "Disabled" means the muscles that give way. Gray 1918 for roles and the CDC's study for ranges are acceptable; reading them online is research. Additions: (a) where 1918 and today's teaching differ, say so in the row and the panel and list the rows in the handover; (b) no kind told from another by red against green; (c) the mode says which joints cannot be moved yet; (d) what is left out goes on the roadmap as a second part of movement; (e) one side's joint marks that side only.
- Decided by the agent, reversible: a part belongs to a limb when most of it lies nearest to that limb's bones; "gives way" is the app's rule, said so: the muscles that work in the opposite movement; marks follow the direction of the joint's last change; a row where today differs is marked as that, not as a fact.
- Not a source: OpenStax "Anatomy and Physiology 2e" (CC BY-NC-SA 4.0); read to compare only.

## Acceptance criteria and plan

Details, the four answers the owner session asked for, assumptions and risks: [plan](/docs/workstreams/active/feat-movement-mode/plan.md).

1. A switch turns Move mode on and off; with it on, orbit and fly mode work as before.
2. Each of the 12 pairs of movements can be made by a slider and by dragging the limb, within a typical range, and undone by "Rest position"; the bones of the limb stay on one another through the whole range.
3. While a joint is moved, the parts are marked by role, everything else is dimmed, a legend in plain words is on screen, and the panel lists the marked parts with a line each.
4. Every role in the table names the passage of the reference it follows; every range names its source or says "set by eye"; tests fail otherwise.
5. The app says what is typical, what is measured in this model, and that the bending is a drawing and no simulation.
6. A sub-agent with no other context adds a movement by following `docs/dev/add-a-movement.md`.
7. `npm run check` and `npm run smoke` pass on Linux, Windows and macOS; time per frame while moving is measured.

The owner session accepts with its own sample, written before it reads the table, by trying the mode, and by asking the human.

- [x] 1. First slice: switch, elbow and knee, slider, bending, roles with passages, legend (this commit). The owner session's early look is asked for here.
- [ ] 2. The other joints and their rows.
- [ ] 3. Dragging the limb, keyboard, position in the address.
- [ ] 4. Documents; a sub-agent adds a movement from them.
- [ ] 5. Review by a sub-agent on a fixed commit, fixes, handover.

## Evidence and unresolved risks

- Verified, 2026-12-02, first slice, development machine: `npm run check` (123 tests) and `npm run smoke` pass; tests cover the geometry of bending, the joints in their bones, every row resolving to one part a side with its passage, marks on the moved side only. In the agent's browser elbow (90, 140 degrees) and knee (90, 135) bend with the bones staying on one another; a step of the knee slider takes about 10 ms. Gray names the muscles for elbow (p. 323) and knee (p. 347) and the knee's ligaments; for the elbow no single ligament.
- Rows where 1918 and today differ so far: the wrist and finger extensors as helpers in straightening the elbow; the posterior cruciate ligament in the bent knee.
- Owner session's early look at `dc31680`, 2026-12-02, no decision attached: bending, direction, kinds and its sample hold. Fixed since: a point belongs to the limb of the nearest bone, so two-sided parts and the skin follow; the length line says "getting shorter or longer" and "than at rest"; a ligament is "tightening" or "slackening" until the last eighth of the range; "Go to" finds a moved part; the legend is a strip on a narrow window. Not reproduced: the panel keeping "Bend" after a jump of the slider.
- Not yet: dragging the limb; the position in the address; `add-a-movement.md`. Data error seen by the owner session: "right flexor pollicis brevis" lies in the left hand.
- Risk: shoulder and hip, where muscles come from the trunk, may bend poorly. Open postponed problems of the data: [debt register](/docs/techdebt.md).

## Human review and next gate

Next review: the owner session, on this plan.
