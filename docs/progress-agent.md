# Active workstream: feat-movement-mode

State revision: plan-1
Status: Awaiting plan approval
Current gate: The owner session's word on the plan
Next action: Owner session: read the plan, answer its three questions, say go or what to change. Agent: nothing is built before that.
Repository / branch: `open-human-body`, `dev/feat-movement-mode`
Implementation base: `ebe5f59` (the main version with the second pass of the complete body)
Snapshot observation: 2026-12-02, agent, local checkout: clean tree on the new branch.

## Goal and scope

Movement. The user moves body parts at the joints by hand and sees clearly which muscles and ligaments work and which do not.

The human, 2026-12-01: "movement should clearly visualize working and disabled muscles and ligaments. users should be able to move manually body parts and see how muscles work. i think movement should be enabled by toggle as another mode, so that the free fly mode remained usable."

Included: a mode "Move" behind a switch, beside the fly mode; shoulder, elbow, forearm, wrist, hip, knee and ankle of both sides and the jaw, 12 pairs of movements; the parts of a limb follow its bones; for each movement the muscles that work, the muscles that give way and the ligaments that tighten or slacken, from a named outside reference; data files and a document from which another agent adds a movement.

Excluded: spine, neck, shoulder blade, fingers and toes; combined movements such as walking (next goal); forces and loads; injured joints; a release decision.

## Decisions and authorization

- Request: the owner session's message of 2026-12-01 with the human's words; the plan is a review point, handed over before building. Agreement: [context](/docs/context.md#standing-working-agreement).
- Proposed by the agent, for the owner session to confirm: (1) "disabled" is read as the muscles that give way, and the display has three kinds: works, gives way, ligament tight or slack. (2) The reference for roles is Gray's "Anatomy of the Human Body", 1918, public domain, read on the Internet Archive and cited by heading and page; typical ranges come from the CDC's Normal Joint Range of Motion Study, public domain; nothing of either is stored in the repository. (3) Scope as above.
- Not used as a source: OpenStax "Anatomy and Physiology 2e" is under CC BY-NC-SA 4.0; the agent reads it to compare and reports differences.

## Acceptance criteria and plan

Details, the four answers the owner session asked for, assumptions and risks: [plan](/docs/workstreams/active/feat-movement-mode/plan.md).

1. A switch turns Move mode on and off; with it on, orbit and fly mode work as before.
2. Each of the 12 pairs of movements can be made by a slider and by dragging the limb, within a typical range, and undone by "Rest position"; the bones of the limb stay on one another through the whole range.
3. While a joint is moved, the parts are marked by role, everything else is dimmed, a legend in plain words is on screen, and the panel lists the marked parts with a line each.
4. Every role in the table names the passage of the reference it follows; every range names its source or says "set by eye"; tests fail otherwise.
5. The app says what is typical, what is measured in this model, and that the bending is a drawing and no simulation.
6. A sub-agent with no other context adds a movement by following `docs/dev/add-a-movement.md`.
7. `npm run check` and `npm run smoke` pass on Linux, Windows and macOS; time per frame while moving is measured.

The owner session accepts with its own sample of movements and their muscles, written before it reads the table, by trying the mode, and by asking the human to look.

- [ ] 1. First slice: switch, elbow and knee, slider, bending, roles with passages, legend. An early look by the owner session is asked for here.
- [ ] 2. The other joints and their rows.
- [ ] 3. Dragging the limb, keyboard, position in the address.
- [ ] 4. Documents; a sub-agent adds a movement from them.
- [ ] 5. Review by a sub-agent on a fixed commit, fixes, handover.

## Evidence and unresolved risks

- Verified, 2026-12-02, model `e731ab26d628`: no part has a skeleton or weights; a left arm is about 230 parts and 150,000 triangles, a left leg about 470 parts and 350,000.
- Verified by reading, 2026-12-02: the Internet Archive has the full text of Gray 1918 (`anatomyofhumanbo1918gray`), with "The Knee-joint" and "The Action of Muscles on Joints" among its headings; the passages on single muscles were not yet read. The CDC's archived page gives reference values for 11 movements of 5 joints.
- Risk: shoulder and hip, where muscles come from the trunk, may bend poorly. Open postponed problems of the data: [debt register](/docs/techdebt.md).

## Human review and next gate

Next review: the owner session, on this plan.
