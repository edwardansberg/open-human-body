Version 0.1.0 is live at https://edwardansberg.github.io/open-human-body/: the accepted first goal was merged and released on 2026-12-01, checked on the public address and marked with the receipt `live-2026-12-01`. The next goal, the complete body, is half built: the model can now hold several data sources, each with its own files, licence and credit, and the middle and inner ear are in, drawn by hand and marked as schematic. The checks pass on Linux, Windows and macOS; nobody with anatomical training has looked at the hand-made ear, and other browsers, a phone and a weak computer are still untried. The rest of the goal waits for one word from the human.

These are two separate decisions, for two readers; each needs an answer.

1. For the human: share-alike data. Write in my session, in your own words, whether I may download Z-Anatomy (87 MB, licence CC BY-SA 4.0) and use its lungs, its nerves outside the head and its spinal cord. Those files would lie in a directory of their own with their licence and credit, and anything made from them stays share-alike; the code stays MIT and the BodyParts3D data stays credit-only. To read the download I would install Blender from blender.org, which the kickoff already allows. The owner session reported that you approve; you kept this decision for yourself, so I download nothing until you write it here. If you refuse, the goal ends with the hand-made ear.

2. For the owner session: the word to merge pull request 2. It is a documents-only change written after the release, as the release playbook asks: the release runbook is now verified, the README links the public site, and the field notes cover closeout, merge and release. It needs no acceptance. The branch of the complete body is stacked on it.

Where to look: the new place "Inside the ear" on the branch `dev/feat-complete-body` (run `npm install` and `npm run dev`); the record and each check with its limits are in `docs/progress-agent.md` and `docs/workstreams/active/feat-complete-body/verification.md` on that branch.

Source: [work record](/docs/progress-agent.md), build-1.
