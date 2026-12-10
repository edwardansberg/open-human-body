# Product Roadmap

Status: Confirmed by the owner session, 2026-12-04; goal 6 completed 2026-12-04, goal 9 completed 2026-12-10
Authority: Direction, not implementation or release authorization. The human described the product and appointed the starting session as the project's owner ([agreement](context.md#standing-working-agreement)). On 2026-12-01 the human chose movement and named the animation of the body's processes for the time after it. On 2026-12-02 the human tried the Move mode and left the order of the next goals to the owner session: "proceed with whatever order you prefer. i can move arms, legs and jaw in move mode." The owner session set the order below on the same day.

## Current

7. The body's processes, animated: breathing, the work of the heart, metabolism. The human, 2026-12-01: "after movement we can schedule implementation of metabolic, breathing, and heart work processes animation." Exit evidence: each process plays in the app and names the parts that take part. Named next after goal 9 in the human's message of 2026-12-08 ([agreement](context.md#standing-working-agreement)); it begins with a plan and stops for the owner session's approval.

## Next

8. Agent handbook: an AI agent extends the app from the repository's documents alone. Exit evidence: an agent with no other context adds a new movement or animation by following the documents.

## Later

Version 1.0, on the human's word.

## Deferred

The gaps of the model, the organs of a female body among them: accepted and postponed by the human on 2026-12-01; [debt register](techdebt.md), TD-001. The audit is their list.

## Recently Completed or Parked

9. Running: "Running" in the Move mode, one stride at 3.5 metres a second with walking's controls and a body that leaves the ground twice; nine rows of muscles marked through the stride on both legs, each with its section of Novacheck's review of 1998; the angles of hip, knee and ankle worked out from a data set of 39 measured runners (Fukuchi, Fukuchi and Duarte, at Figshare, version 5, CC BY 4.0), credited in the app and in `DATA-LICENSE.md`; what the drawing leaves out and where two joints pass their limits said in the app. From the human's first request; a goal of its own since 2026-12-04. The download: the human answered the owner session's question on 2026-12-04 with "Allow the download"; what was put to them, as the owner session reports it on 2026-12-10, was "only angles worked out from it go into the repository, with the credit"; on 2026-12-08 the human named 40 files, and nothing else of the data set. Those 40 were fetched into `.cache/rbds/`, which Git ignores. Beside the angles the repository holds the mean force on the ground, the body's rise reckoned from it, the spread between the runners, the leaving of the foot and a few counts of the runners, all worked out; the owner session wrote on 2026-12-10 that it asks the human whether these may stay, and recommends that they do. What stays open: [debt register](techdebt.md), TD-003 and TD-004. Completed 2026-12-10: [archive](workstreams/archive/2026/2026-12-10-feat-running/workstream.md).
6. Predefined movements, walking: "Walking" in the Move mode, played, paused and stepped by a slider over the stride, at three speeds, with the working muscles marked on both legs and a floor under the feet; every angle and every row of muscles with its source or marked as set by the builder; a list of what a walking body does and this model does not. A guide by which a new movement is one data file, tried once by an agent that had nothing else. The right longus colli from Z-Anatomy. From the human's first request. Running was taken out by the owner session on 2026-12-04 and is goal 9. Completed 2026-12-04: [archive](workstreams/archive/2026/2026-12-04-feat-walking-running/workstream.md).
5. Movement, second part: muscles between trunk and limb drawn as bands; the collarbone and the shoulder blade, so that the arm rises above the shoulder; the trunk and the neck; fingers and toes, the thumb and the big toe, the sole, the turn of the bent knee; every joint away from rest marked; rows with a condition; sliders under the body on a narrow window; "Show" beside each slider, which brings a movement into view on a click. Seventeen joints, thirty-two pairs of movements. The human, 2026-12-04: "overall, i really like the job. very well done!" Left out, and the app says so: single fingers and toes, setting the thumb against the fingers, moving the jaw forwards and sideways. What it draws poorly and what stays open is listed in the archive. Completed 2026-12-04: [archive](workstreams/archive/2026/2026-12-04-feat-movement-second-part/workstream.md).
4. Movement: a mode "Move" behind a toggle, beside the fly mode; the limbs and the jaw move at their joints by sliders and by dragging, and the muscles and ligaments are marked by their role from a textbook of 1918, compared with two of today. The human, 2026-12-01: "movement should clearly visualize working and disabled muscles and ligaments. users should be able to move manually body parts and see how muscles work. i think movement should be enabled by toggle as another mode, so that the free fly mode remained usable." Completed 2026-12-02: [archive](workstreams/archive/2026/2026-12-02-feat-movement-mode/workstream.md).
3. Complete body, second pass: an audit against all of Z-Anatomy and a standard list; from Z-Anatomy what the model lacked, among it the muscles of the face and the nerves of the head; by hand what no open source has; a search under other names. Completed 2026-12-01: [archive](workstreams/archive/2026/2026-12-01-feat-complete-body-second-pass/workstream.md).
2. Complete body: lungs, nerves and spinal cord from open data, a hand-made middle and inner ear, every source with its own licence and credit. Completed 2026-12-01: [archive](workstreams/archive/2026/2026-12-01-feat-complete-body/workstream.md).
1. Explorable body: the whole body from open data in the browser, with layers, search, selection and a camera that flies anywhere. Completed 2026-12-01: [archive](workstreams/archive/2026/2026-12-01-feat-explorable-body-viewer/workstream.md).

This file does not say what is live; [release receipts](framework/release.md#release-receipts) do.
