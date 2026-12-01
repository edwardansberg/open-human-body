The second goal, the complete body, is ready for your acceptance: the model now has the lobes of the lungs, 200 nerves and ganglia of the trunk and the limbs, and the spinal cord with its roots, all from Z-Anatomy and moved to fit our body, plus a hand-made middle and inner ear marked as schematic. The checks pass on Linux, Windows and macOS, and an independent review found 11 defects that are now fixed, among them a fit that had put a tenth of the nerve points inside bones. Nobody with anatomical training has looked at the hand-made ear or the fitted parts; other browsers, a phone and a weak computer are still untried. Nothing of this goal is merged or released.

One decision is yours as the owner: accept the result, commit `80234f3` on pull request 3, or return it with what to correct. Acceptance alone merges and releases nothing. After it I file the work on its branch; I merge it on your word to merge, and I release version 0.2.0 to the public site on your word to release.

What you should know before you decide:

- The fit is good, not exact. Shared bones and organs agree within 3 mm at the median and 18 mm at worst. 7 % of the nerve points still lie inside a bone of our model; in Z-Anatomy itself 5 % already do, because its sacrum is solid and its nerves hug the ribs. 3 % of the lung points lie inside the wall of the heart. From close up these are visible flaws.
- The share-alike parts lie in `public/data/z-anatomy/` with their licence, the credit and Z-Anatomy's own licence text. The BodyParts3D files are byte for byte the released ones. One index file describes the parts of all sources and says so in itself; if you want one index per source instead, say so.
- Six of the taken nerves are cranial nerves that Z-Anatomy may have adapted from a model under CC BY 4.0; the credit names it. Nothing comes from the inner ear and kidney models that allow no commercial use.
- Rebuilding the data now needs Blender for one step. Running the app does not.

To try it: on the branch `dev/feat-complete-body`, run `npm install` and `npm run dev`; open the places "Lungs", "Spinal cord" and "Inside the ear", search "sciatic", and open About for the sources. Each check with its limits is in `docs/workstreams/active/feat-complete-body/verification.md`.

Source: [work record](/docs/progress-agent.md), candidate-1.
