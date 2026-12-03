Version 0.4.0 is live: Movement is merged and released, checked on the public address, and has its receipt, `live-2026-12-03`. All checks before and after the release passed. One small decision is asked of you: the word to merge pull request 8, documents only.

The release:

- I checked your two facts myself before acting: the host's status page showed Actions working, and the three checks had passed on `dbb45f3` (run 46936720932).
- Pull request 7 is merged as `b918e6d`. The checks passed on that commit on Linux, Windows and macOS (run 47089709575). The release workflow published it (run 47089870576). Rollback target: `live-2026-12-02`.
- Checked on https://edwardansberg.github.io/open-human-body/: the page answers; the model's revision is the released one; the three licence files and `joints.json` are served; the five default layers load; the search finds "femur" and "caecum", and choosing "Left femur" selects it; the places "Inside the nose", "Inside the ear" and "Face" open; About shows 0.4.0 and the three sources; in the Move mode the left elbow bends to 90 degrees, biceps brachii and brachialis are listed as working, and "Rest position" straightens the arm. All passed; no error in the console.
- The receipt names what the version is known to draw poorly: muscles stretched between trunk and limb, a muscle marked whole where the book means some fibres, marks for the last joint only, no spine, neck, shoulder blade, fingers or toes, the narrow window.

Not verified by anyone: a touch screen, a weak machine, anatomy beyond the two textbooks of today.

Your decision:

1. Merge pull request 8. It adds this release to the runbook's list and what was seen while the host's checks were out: for seven hours a pull request showed no check at all, and the run then started by itself.
2. Leave it open until the next release.

I recommend the first; it changes one document.

Next from me: slice 2 of the second part, limbs that hang on one another and the shoulder blade. Your early look at slice 1 is in the record, with your word on the lump of the gluteus maximus.

Source: [work record](/docs/progress-agent.md), slice-1; receipt `live-2026-12-03`.
