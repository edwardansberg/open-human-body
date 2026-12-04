# Product Roadmap

Status: Confirmed by the owner session, 2026-12-04
Authority: Direction, not implementation or release authorization. The human described the product and appointed the starting session as the project's owner ([agreement](context.md#standing-working-agreement)). On 2026-12-01 the human chose movement and named the animation of the body's processes for the time after it. On 2026-12-02 the human tried the Move mode and left the order of the next goals to the owner session: "proceed with whatever order you prefer. i can move arms, legs and jaw in move mode." The owner session set the order below on the same day.

## Current

6. Predefined movements, walking: walking plays on the model and shows the active muscles through the stride. From the human's first request. Exit evidence: it plays in the app; an animation is one data file described by a document, and an agent with nothing but that document has tried it. Where a joint it needs cannot be moved, the app says so. Named as the current goal by the owner session on 2026-12-04, with walking and running together and with the right longus colli taken from Z-Anatomy ([debt register](techdebt.md), TD-002). On the same day the owner session took running out of it and made it goal 9, because running has no source yet and walking is whole without it.

## Next

7. The body's processes, animated: breathing, the work of the heart, metabolism. The human, 2026-12-01: "after movement we can schedule implementation of metabolic, breathing, and heart work processes animation." Exit evidence: each process plays in the app and names the parts that take part.
8. Agent handbook: an AI agent extends the app from the repository's documents alone. Exit evidence: an agent with no other context adds a new movement or animation by following the documents.
9. Running: running plays on the model and shows the active muscles through the stride, as walking does. From the human's first request; a goal of its own since 2026-12-04, by the owner session. It is begun when both of these are there, and its place in the order is the owner's to set then. Angles of the joints: a review gives the knee's in words (Novacheck 1998) and one page gives all three without a source or a speed (Physiopedia); the candidate for measured angles is a data set of runners measured on a treadmill (Fukuchi, Fukuchi and Duarte, at Figshare, version 5 of 2023-03-02, CC BY 4.0, 770.58 MB as the owner session read from its page), and its download waits for the human's word. Muscles: a text that can be read and says which muscle works in which part of a running stride; the same two texts were read on 2026-12-04, after running was taken out, and whether they carry the rows is the owner's to judge. What was read is in the notes of goal 6 (`sources.md` in its workspace, "Running: what goal 9 takes over"). What a file of an animation cannot say yet and running needs: a body that leaves the ground. Exit evidence: it plays in the app from one data file, every row with its source.

## Later

Version 1.0, on the human's word.

## Deferred

The gaps of the model, the organs of a female body among them: accepted and postponed by the human on 2026-12-01; [debt register](techdebt.md), TD-001. The audit is their list.

## Recently Completed or Parked

5. Movement, second part: muscles between trunk and limb drawn as bands; the collarbone and the shoulder blade, so that the arm rises above the shoulder; the trunk and the neck; fingers and toes, the thumb and the big toe, the sole, the turn of the bent knee; every joint away from rest marked; rows with a condition; sliders under the body on a narrow window; "Show" beside each slider, which brings a movement into view on a click. Seventeen joints, thirty-two pairs of movements. The human, 2026-12-04: "overall, i really like the job. very well done!" Left out, and the app says so: single fingers and toes, setting the thumb against the fingers, moving the jaw forwards and sideways. What it draws poorly and what stays open is listed in the archive. Completed 2026-12-04: [archive](workstreams/archive/2026/2026-12-04-feat-movement-second-part/workstream.md).
4. Movement: a mode "Move" behind a toggle, beside the fly mode; the limbs and the jaw move at their joints by sliders and by dragging, and the muscles and ligaments are marked by their role from a textbook of 1918, compared with two of today. The human, 2026-12-01: "movement should clearly visualize working and disabled muscles and ligaments. users should be able to move manually body parts and see how muscles work. i think movement should be enabled by toggle as another mode, so that the free fly mode remained usable." Completed 2026-12-02: [archive](workstreams/archive/2026/2026-12-02-feat-movement-mode/workstream.md).
3. Complete body, second pass: an audit against all of Z-Anatomy and a standard list; from Z-Anatomy what the model lacked, among it the muscles of the face and the nerves of the head; by hand what no open source has; a search under other names. Completed 2026-12-01: [archive](workstreams/archive/2026/2026-12-01-feat-complete-body-second-pass/workstream.md).
2. Complete body: lungs, nerves and spinal cord from open data, a hand-made middle and inner ear, every source with its own licence and credit. Completed 2026-12-01: [archive](workstreams/archive/2026/2026-12-01-feat-complete-body/workstream.md).
1. Explorable body: the whole body from open data in the browser, with layers, search, selection and a camera that flies anywhere. Completed 2026-12-01: [archive](workstreams/archive/2026/2026-12-01-feat-explorable-body-viewer/workstream.md).

This file does not say what is live; [release receipts](framework/release.md#release-receipts) do.
