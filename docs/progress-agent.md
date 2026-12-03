# Active workstream: feat-movement-second-part

State revision: slice-2
Status: Implementing
Current gate: None before the handover; the owner session may be offered a handover in two parts after the spine
Next action: Agent: slice 3, the spine: trunk and neck with their tables, and the time per frame; one slice a turn.
Repository / branch: `open-human-body`, `dev/feat-movement-second-part`
Implementation base: `dbb45f3` (the closeout of Movement, version 0.4.0)
Snapshot observation: 2026-12-03, agent, local checkout.

## Goal and scope

Movement, second part. What the first part left out and what it draws poorly.

The owner session, 2026-12-02: "Plan first and hand the plan to me before you build"; scope "what your roadmap lists", in its order of weight: "the stretched muscles between trunk and limbs at shoulder and hip, which is what a person sees first; the shoulder blade, so that the arm rises above the shoulder; the spine and the neck; fingers and toes; turning the sole in and out; then the smaller points of your review. Say in the plan what you can do well and what you would leave." The human, 2026-12-02, on the order of goals: "proceed with whatever order you prefer. i can move arms, legs and jaw in move mode."

Included: muscles between trunk and limb that no longer tear; the shoulder blade and collarbone; the trunk and the neck; fingers and toes as groups, the thumb, the big toe; the sole; marks for every moved joint; the narrow window; the document for other agents with the new kinds of joint.

Excluded: single fingers and toes; the jaw's gliding and its movement sideways; single joints between vertebrae; the ribs in breathing; muscles that wrap, bulge or slide; forces, loads, injured joints; walking and running (goal 6); a release decision.

## Decisions and authorization

- Request: the owner session's message of 2026-12-02. Agreement: [context](/docs/context.md#standing-working-agreement).
- Owner session, 2026-12-02: the plan at `6abe7fb` is approved. Ranges that the CDC's study lacks come from 38 CFR 4.71 and 4.71a with their plates, cited by plate; set by eye where it has no figure. Its sample stays out of the tables until the handover. One slice a turn. After the spine the agent may propose a handover in two parts.
- Observed, 2026-12-03: the first part is merged (`b918e6d`) and released as 0.4.0 on the owner session's word, receipt `live-2026-12-03`. Pull request 8 holds what the release established; merging it needs the owner session's word.
- Owner session, 2026-12-03, early look at `fe9ed1c`: slice 1 holds, no change asked. If the lump of the gluteus maximus stays to the end, the app's list of what it draws poorly names it.
- The reference stays (owner session, 2026-12-02): Gray 1918 for the rows; OpenStax and StatPearls to compare, in both directions, never a source of rows.
- Decided by the agent, reversible: the branch starts from `dbb45f3`. Turning the bent knee is kept for the trial of the document. The shoulder girdle is two joints, collarbone and shoulder blade, each with its sliders; the blade turns 60 degrees, by eye.

## Acceptance criteria and plan

Details: [plan](/docs/workstreams/active/feat-movement-second-part/plan.md).

1. With the arm raised sideways and the hip bent to their limits, no muscle between trunk and limb is torn: the longest stretch of an edge in these muscles is measured before and after and reported.
2. The shoulder blade moves, and with it the arm rises above the shoulder.
3. The trunk and the neck bend forwards, backwards and sideways and turn; head, arms and ribs go with them; the vertebrae stay on one another.
4. Fingers and toes bend, stretch and spread as groups; the thumb and the big toe move by themselves; the sole turns in and out.
5. Every joint away from rest is marked, and the list says which joint a part's role belongs to.
6. Every new row names its passage in Gray and is compared with the two textbooks of today; differing rows are marked and listed by a test. Every new range names its source or says "set by eye".
7. At 375 pixels of width the sliders and the body are seen together.
8. The app's list of what cannot be moved names what this goal leaves.
9. A sub-agent with `docs/dev/add-a-movement.md` alone adds turning the bent knee.
10. `npm run check` and `npm run smoke` pass on Linux, Windows and macOS; time per frame while the trunk bends is measured.

- [x] 1. The stretched muscles at shoulder and hip, as bands between two ends.
- [x] 2. Limbs hang on one another; the collarbone and the shoulder blade.
- [ ] 3. The spine: trunk and neck.
- [ ] 4. Fingers and toes, thumb and big toe.
- [ ] 5. The sole; marks for all moved joints; conditions and fibres; narrow window; colours; muscles under the tongue; skin and fasciae at shoulder and hip.
- [ ] 6. Document, trial, independent review, fixes, handover.

## Evidence and unresolved risks

Details: [verification](/docs/workstreams/active/feat-movement-second-part/verification.md).

- Slice 1, development machine: the longest edge of a muscle between trunk and limb against its rest length fell from 22.0 to 4.5 times with the arm raised sideways, from 19.2 to 4.7 with the hip bent.
- Slice 2, development machine, 2026-12-03: `npm run check` (162 tests) and `npm run smoke` passed. Blade turned 60 degrees under the raised arm: longest edge 4.8 times; the elbow 23 cm above the shoulder. Seen in the agent's browser.
- Failed against the plan: the blade's lower corner stands some centimetres off the ribs at the end of its turn. Named in README and guide.
- Risks: bending the trunk may be slow; the first move of a joint already takes over a second with the skin shown.
- Not verified: the three systems for slice 2, until its pull request has run; the right side by measurement; the skin; six rows not compared with today's books (listed in the verification).

## Human review and next gate

Next review: the handover, or the offer of a handover in two parts after slice 3.
