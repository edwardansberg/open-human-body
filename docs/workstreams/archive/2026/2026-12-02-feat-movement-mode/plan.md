# Plan: Movement

The detailed plan for the goal `feat-movement-mode`. The [work record](/docs/workstreams/archive/2026/2026-12-02-feat-movement-mode/workstream.md) carries the summary, the criteria and the state. This file answers the owner session's four questions and says how the work is cut.

## What the user gets

A switch "Move" beside "Fly mode". With it on, the body can be moved at its joints; the camera works as before, in orbit and in fly mode. For each joint the panel offers its movements in plain words with the anatomical term beside them: "Bend the elbow (flexion)". The user drags a slider, or drags the limb itself. While a joint is away from its rest position, the display marks three kinds of parts and dims everything else:

- Works: the muscles that make this movement. They shorten and pull.
- Gives way: the muscles that make the opposite movement. They are lengthened.
- Ligament tight / ligament slack: the ligaments that this movement tightens, which stop it at its end, and those it slackens.

A legend with these words is always on screen in Move mode. The panel lists the marked parts by name, each with a short line on what it does here; a click selects one. "Rest position" puts the joint, or the whole body, back.

On "disabled": the human wrote on 2026-11-30 "users should be able to move body parts and see what muscles get tension and what muscle relaxes", and on 2026-12-01 "working and disabled muscles and ligaments". The plan reads both as the three kinds above; the owner session reads it the same way (2026-12-02).

## Which joints and movements are in

Both sides, 15 joints, 12 pairs of movements:

- Shoulder: forward and back (flexion, extension); away from the body and back (abduction, adduction); turning in and out (medial, lateral rotation).
- Elbow: bending and straightening (flexion, extension).
- Forearm: palm down and palm up (pronation, supination).
- Wrist: bending and straightening (flexion, extension).
- Hip: forward and back; away and back; turning in and out.
- Knee: bending and straightening.
- Ankle: foot up and foot down (dorsiflexion, plantar flexion).
- Jaw: opening and closing.

Not in this goal: the spine and the neck, the shoulder blade, fingers and toes, turning the sole in and out, combined movements such as walking (the next goal), forces, loads and gravity, and what a joint does when it is injured.

## How the parts follow a moving bone

The model has no skeleton to pull on: 3,021 separate meshes that do not know of one another. The plan gives it the smallest one that works.

1. A joint is a point and one axis for each of its movements, measured in the build from this body's own bones: the elbow's axis through the two epicondyles of the humerus, the knee's through the condyles of the femur, hip and shoulder at the middle of the ball of femur and humerus, the ankle's through the two malleoli, the jaw's through the two heads of the mandible. The build writes them into a data file and reports how each was measured.
2. A limb is a chain of joints: shoulder, elbow, forearm, wrist; hip, knee, ankle. A part belongs to a limb when it lies near the line of that limb's bones, on its side of the body.
3. Every point of every part of a limb gets, for each joint of its chain, a number from 0 to 1: 0 well above the joint, 1 well below, rising smoothly across a zone at the joint. When the joint turns by an angle, the point turns around the joint's axis by that angle times its number. Bones lie wholly on one side of a joint and turn as a whole. A muscle that crosses the joint bends with it in an arc: it gets shorter on the inside of the bend and longer on the outside, which is the thing to be shown.
4. The app computes this on the processor for the parts of the moved limb only, when the angle changes.

What this is and is not: a drawing rule, the same for skin, muscle, vessel and nerve. It is not a simulation of tissue. Muscles do not bulge, tendons do not slide, the kneecap follows the shin without its own path, and at the shoulder and the hip, where large muscles come from the trunk, the result will be the roughest. The app says so in its help text.

Alternative, if bent parts look torn at elbow and knee in the first test: only bones and parts that lie wholly beyond the joint move; parts that cross it stay and are drawn see-through. Switch when the first slice shows it; the owner session sees that slice.

## Where the table of muscles and ligaments comes from

An outside reference, as the lesson of the last goal demands. Proposed: Gray, "Anatomy of the Human Body", 20th edition, edited by W. H. Lewis, Lea & Febiger, Philadelphia 1918. Published in the United States in 1918 and so in the public domain there. Its chapters on joints (Syndesmology) describe for each joint its movements, the muscles that produce each and the ligaments that limit it; its chapter on muscles gives the actions of each muscle. The full text is on the Internet Archive (`anatomyofhumanbo1918gray`).

How it is used: the agent reads the passages there and writes each role as a row of this project's own data: movement, part, role, and the heading and page of the passage it follows. No file of the book goes into the repository and no text of it beyond short quotations. A test fails for a row without its passage. Where the book names no muscle or ligament for a movement, the table has none.

Why not a current textbook: the open one that fits best, OpenStax "Anatomy and Physiology 2e", is under a non-commercial licence (CC BY-NC-SA 4.0) and forbids some uses outright. The agent will read it to check that the 1918 names and roles are still taught so, and will list in the handover every place where the two disagree; it will not be the source of a row.

Typical ranges of motion in degrees: Gray gives few. Proposed: the reference values of the Normal Joint Range of Motion Study of the United States Centers for Disease Control and Prevention (more than 600 people, 2003 to 2006; the page is in the CDC's archive). The CDC states that its web information is in the public domain. It covers hip, knee, ankle, shoulder and elbow with forearm; for the other movements the range is marked "set by eye" in the data.

For the owner session to confirm, and for the human if the owner session sees a download in it: reading these two sources online and citing them. Nothing of them is stored.

## Typical and measured

- Typical, from the reference: which muscles work, which give way, which ligaments tighten, and the range in degrees.
- Measured in this model: where each joint is and how its axis lies; and, shown as a number beside each marked muscle, by how much its drawn length changes in the current position. The panel labels the first "from the textbook" and the second "in this drawing".
- Neither: nobody with anatomical training has checked the table or the bending.

## The data files

Two kinds, both documented in `docs/dev/add-a-movement.md`, so that another agent can add a joint or a movement from the document alone:

- `public/data/joints.json`, written by the build: for each joint its id, name, side, chain, point, and axes, with how each was measured.
- `src/content/movements/<joint>.json`, written by hand: for each movement its id, joint, plain name, anatomical term, direction, range with its source, and the rows of roles: part or set by name, role (works, gives way, tight, slack), the passage of the reference, and one plain line on what the part does here.

Tests: every part named in a row exists in the model; every row has its passage; every movement has a range and a source for it; opposite movements name each other; a joint's axis lies inside the bone it was measured from.

## How it is cut

1. First slice, one real workflow end to end: the switch, the elbow and the knee of both sides, slider and "Rest position", the bending, the three kinds marked from a table with its passages, the legend. Evidence: tests; screenshots at 90 and 135 degrees; time per frame while a slider moves. An early look by the owner session at this slice, without a decision attached, would be welcome; it found the last goal's worst defect that way.
2. The other joints, with their rows. Evidence: tests on the table; each movement tried in the app.
3. Dragging the limb itself, keyboard use, the position kept in the address of the page.
4. Documents: `add-a-movement.md`, the help text, the README; a trial of the document by a sub-agent that adds a movement with no other context.
5. Review by a sub-agent on a fixed commit, fixes, handover.

Assumptions and their early tests:

- The joint axes can be measured from the bones' shapes well enough. Test: in slice 1, the forearm bones stay on the humerus through the whole bend, and the shin on the femur.
- Bending by position looks acceptable at hinge joints. Test: slice 1, by eye; the alternative is named above.
- The processor is fast enough: a leg has about 470 parts and 350,000 triangles. Test: slice 1 measures it; if a frame takes more than 30 ms on the development machine, the bending moves to the graphics card.
- Gray's text states the muscles for each movement of each joint in a form that can be cited. Test: the rows for elbow and knee, before anything else is written.

Risks: the shoulder and the hip may look poor whatever is done, and may have to be offered with fewer parts shown; the parts fitted from Z-Anatomy lie a few millimetres off the bones and may show it when moved; the skin layer stretches visibly at a bent joint.

How the result is tried: as before, the owner session starts a preview from a clean copy of the branch (`npm ci`, `npm run dev`); the agent names the commit.
