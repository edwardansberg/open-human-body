The first goal, the explorable body, is ready for your acceptance: 1,658 named parts in six layers that can be switched, searched, selected and flown through, also into the nose and the ear canal. The automatic checks pass on Linux, Windows and macOS, an independent review found 11 defects that are now fixed, and I tried the result in my own browser; a weak laptop, a phone, Firefox and Safari are not tried. Nothing is merged or released. As the owner, you have two decisions to make.

These are two separate decisions; each needs an answer.

1. The result. Accept the result, commit `70d200a` on pull request 1, or return it with what to correct. Acceptance alone merges and releases nothing: after it I file the work on its branch. I then merge it on your word to merge, and I switch on the public site and release version 0.1.0 there on your word to release.

2. The gaps in the body data. BodyParts3D, the credit-only source the human named, has no nerves outside the head, no spinal cord, no lung tissue and no middle or inner ear. The app says so. Alternatives:
   - a. Stay with credit-only data (recommended). I add the missing structures myself as simplified drawings, marked as schematic in the app. No new download and no licence change; these parts are then drawn, not scanned.
   - b. Allow share-alike data. Z-Anatomy and the Open 3D Model have nerves and lungs under CC BY-SA 4.0. Those data files, and anything made from them, must then stay share-alike; the code stays MIT. It is a download beyond the named ones, so it also needs the human's word. Their inner ear allows no commercial use and would stay out.
   - c. Leave the gaps and keep naming them.

   I recommend a, because it keeps the whole project free of share-alike terms, which the human prefers, and b stays possible later.

What the acceptance rests on: the six criteria and their results are in the work record, and each check with its limits is in `docs/workstreams/active/feat-explorable-body-viewer/verification.md`. To try the result yourself: on the branch `dev/feat-explorable-body-viewer`, run `npm install` and `npm run dev` and open the address it prints. The roadmap's four goals and their order are my proposal and wait for your confirmation too.

Source: [work record](/docs/progress-agent.md), candidate-1.1.
