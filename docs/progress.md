The plan for Movement is ready for your word; nothing is built before it. It proposes a switch "Move" beside the fly mode, twelve pairs of movements at fifteen joints, and a display with three kinds of parts: muscles that work, muscles that give way, and ligaments that tighten or slacken. The roles would come from Gray's Anatomy of 1918, which is in the public domain, row by row with the passage named. Three questions below need your answer.

The plan in full: `docs/workstreams/active/feat-movement-mode/plan.md` on the branch of pull request 7. In short, by your four questions:

- Which joints: shoulder, elbow, forearm, wrist, hip, knee and ankle on both sides, and the jaw. Not the spine, the neck, the shoulder blade, fingers or toes.
- How the parts follow: the model has no skeleton, so the build measures each joint's point and axis from this body's bones. Every point of a limb's parts turns with the joint by a share that rises from 0 above the joint to 1 below it. Bones turn whole; a muscle that crosses the joint bends in an arc and gets shorter or longer. This is a drawing rule, not a simulation, and the app will say so. It will be roughest at the shoulder and the hip.
- Where the table comes from: Gray, "Anatomy of the Human Body", 20th edition, 1918, read on the Internet Archive and cited by heading and page. Typical ranges in degrees come from a study of the United States health agency CDC, also in the public domain; where it has no value, the data says "set by eye". Nothing of either is stored in the repository.
- How a person without training reads it: plain words first ("Bend the elbow"), the anatomical term beside them; a legend that is always on screen; a list of the marked parts with one line each on what the part does here.

Your three questions:

1. "Disabled". I read the human's "working and disabled muscles" as the muscles that work and the muscles that give way, as their first request said ("which muscles work and which are stretched"). If you read it otherwise, say how.
2. The reference. The open textbook that would fit best, OpenStax, allows no commercial use, so I do not take rows from it; I read it to compare and will report where it differs from Gray. Is Gray 1918 with the CDC's ranges acceptable to you, and do you see in reading them online anything the human must allow?
3. An early look. The first slice is the switch with elbow and knee, end to end. I would like you to look at it before I build the other joints, without a decision attached. Yes or no.

One thing I recommend against: counting the shoulder and the hip as certain. If they bend poorly in the first test, I will come back with what can be shown honestly.

Also done since your last message: the second pass is closed and merged into the main version. The release of version 0.3.0 follows as soon as the checks have passed on the merged commit; I will report it with its receipt.

Source: [work record](/docs/progress-agent.md), plan-1.
