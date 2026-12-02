# Product Roadmap

Status: Confirmed by the owner session, 2026-12-01; goals 5 to 8 proposed by the agent
Authority: Direction, not implementation or release authorization. The human described the product and appointed the starting session as the project's owner ([agreement](context.md#standing-working-agreement)). The owner session confirmed goals and order on 2026-12-01. On the same day the human looked at the second pass, chose movement as the next goal and named the animation of the body's processes for the time after it.

## Current

4. Movement: a mode of its own behind a toggle, beside the fly mode. The user moves body parts by hand at the joints and sees clearly which muscles and ligaments work and which do not: which get tension and which relax. Exit evidence: in the app, moving a joint moves the limb and marks its muscles and ligaments by their role; the roles come from a named outside reference; movements, limits and roles are data files that a document describes. The human's words, 2026-12-01: "movement should clearly visualize working and disabled muscles and ligaments. users should be able to move manually body parts and see how muscles work. i think movement should be enabled by toggle as another mode, so that the free fly mode remained usable."

## Next

The order of 5 to 8 is the agent's proposal; the owner session confirms it with the human when movement is handed over.

5. Predefined movements: walking and running play on the model and show the active muscles through the cycle. From the human's first request. Exit evidence: both play in the app; an animation is one data file described by a document. They can be built on the joints that goal 4 has; without toes, shoulder blade and spine they will look stiff, and the app has to say so.
6. Movement, second part: what goal 4 leaves out. The spine and the neck, the shoulder blade (so that the arm rises above the shoulder), fingers and toes, turning the sole in and out, the jaw's gliding and its movement sideways, turning the bent knee. And what goal 4 draws poorly, found by its review on 2026-12-02: a muscle that runs from the trunk to a limb is stretched across the gap; a muscle is marked whole where the reference speaks of some of its fibres; only the joint turned last is marked; the muscles under the tongue leave the hyoid bone when the mouth opens; on a narrow window the sliders and the body are not seen together; in the view the kinds of marks are told apart by colour alone. Exit evidence: each can be moved in the Move mode with its muscles marked from the reference. If walking and running are to look right from the start, this goal goes before goal 5; the agent proposes it after, because the human asked for walking and running first and they show which of these matter most.
7. The body's processes, animated: breathing, the work of the heart, metabolism. The human, 2026-12-01: "after movement we can schedule implementation of metabolic, breathing, and heart work processes animation." Exit evidence: each process plays in the app and names the parts that take part.
8. Agent handbook: an AI agent extends the app from the repository's documents alone. Exit evidence: an agent with no other context adds a new movement or animation by following the documents.

## Later

Version 1.0, on the human's word.

## Deferred

The gaps of the model, the organs of a female body among them: accepted and postponed by the human on 2026-12-01; [debt register](techdebt.md), TD-001. The audit is their list.

## Recently Completed or Parked

3. Complete body, second pass: an audit against all of Z-Anatomy and a standard list; from Z-Anatomy what the model lacked, among it the muscles of the face and the nerves of the head; by hand what no open source has; a search under other names. Completed 2026-12-01: [archive](workstreams/archive/2026/2026-12-01-feat-complete-body-second-pass/workstream.md).
2. Complete body: lungs, nerves and spinal cord from open data, a hand-made middle and inner ear, every source with its own licence and credit. Completed 2026-12-01: [archive](workstreams/archive/2026/2026-12-01-feat-complete-body/workstream.md).
1. Explorable body: the whole body from open data in the browser, with layers, search, selection and a camera that flies anywhere. Completed 2026-12-01: [archive](workstreams/archive/2026/2026-12-01-feat-explorable-body-viewer/workstream.md).

This file does not say what is live; [release receipts](framework/release.md#release-receipts) do.
