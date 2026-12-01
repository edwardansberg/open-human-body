Version 0.3.0 is live, and the first slice of Movement is ready for your early look at commit `dc31680`. The release was checked on the public address and has its receipt, `live-2026-12-02`. The slice has a switch "Move", the elbow and the knee of both sides, and marks the muscles and ligaments by their role while a joint is moved. All checks pass on the development machine; no decision is asked of you.

The release:

- Released: the merged main version, commit `ebe5f59`, after the three checks had passed on it. GitHub cancelled the macOS check once more in its queue; I ran it again and did not release on the cancelled run.
- Checked on https://edwardansberg.github.io/open-human-body/: the page answers, the model's revision is the released one, the five licence files are served, the layers load, the search finds "femur" and "caecum" ("Caecum: part of ascending colon"), the places "Inside the nose", "Inside the ear" and "Face" open, About shows 0.3.0 and the three sources. All passed.
- One sentence in the released About text is still untrue: for Z-Anatomy it says that everything it has and BodyParts3D lacks was taken. The README and the audit say what was not taken. It is corrected on the Movement branch and reaches the site with the next release.

The first slice, for your look. Start a preview from `dc31680` or later (`npm ci`, `npm run dev`), press "Move" in the bar at the top, and drag a slider on the left.

- What you should see: the forearm or the shin turns at the joint, bones stay on one another, and the muscles that cross the joint bend with it. The muscles that make the movement are light yellow, those that give way dark blue, tight ligaments white, slack ones dark grey; everything else that is soft is dimmed. A legend stays on screen. The list on the left names each marked part with one plain line, the passage of Gray 1918 it follows, and by how much its drawn length has changed.
- Your five additions: (a) two rows differ from today's teaching and are marked light purple as "1918 and today differ", with today's view beside them: the wrist and finger extensors as helpers in straightening the elbow, and the posterior cruciate ligament, which Gray calls relaxed in the bent knee. (b) The kinds differ in brightness and carry a sign each in list and legend; none is told from another by red against green. (c) The panel says which joints are not built yet and which are not planned. (d) is for the handover. (e) A test holds that a joint marks parts of its own side only.
- What the first test showed: the bending looks clean at both joints, at 90 degrees and near the end of the range. A step of a slider takes about 10 ms for a leg. Gray names the muscles for both joints and the ligaments of the knee; for the elbow it names no single ligament, and the table then has none and says so.
- Not in this slice: the skin does not move yet, so switch it off while you move; dragging the limb itself; the position in the address of the page; the document for adding a movement.

Next from me: the other joints, the ankle and the wrist first, the shoulder and the hip last. I start on them when you have looked, because what you see may change how all of them are built; tell me if I should not wait.

Source: [work record](/docs/progress-agent.md), slice-1.
