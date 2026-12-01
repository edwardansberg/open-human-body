# Verification: feat-complete-body-second-pass

Results for the second pass of the complete body, each as Check, Basis, Scope, Result and Limitations. The [work record](workstream.md) carries the summary. Environment "agent browser": the browser pane of the agent's tool on the development machine (Windows 11, Chromium, a strong graphics card), app served by the development server.

## The audit

Check: the audit and the model agree.
Basis: tests in `tests/data.test.ts`: the parts from Z-Anatomy in the model are exactly the ids the audit lists as taken; the audit's revision is the model's; the README's block carries the audit's figures; every reason in `tools/data/other-names.json` is printed in the standard list.
Scope: model `e731ab26d628`, development machine.
Result: Passed. Z-Anatomy: 3,218 objects with a shape; 1,378 in the model before, 1,331 taken, 206 not taken with a reason, 303 not structures. Standard list: 2,975 structures; 1,407 missing, about 440 of them named branches of nerves and vessels.
Limitations: the audit is made by rules and by pairs that two readers without anatomical training judged.

Check: no pair made by shape joins two structures.
Basis: every pair that the first rule had made by shape (209) was read by the owner session and by the agent; 17 structures were found to be counted as present and absent; they are taken now. A match by shape now needs names that agree in type, in every word of place and kind and in the words for the structure; 106 pairs are in `tools/audit/same-as.json`.
Scope: `84dc004` to `7d0ab16`.
Result: Passed for the pairs read. The remaining matches by shape and by cut are in the system documents under "In the model before", each with its basis.
Limitations: a reader with anatomical training has not seen the list.

Check: no part twice.
Basis: the sub-agent's review at `746df21` named about 48 parts from Z-Anatomy that BodyParts3D has under another name. Name rules (plurals, hyphens, "set", synonyms, bracket codes) and 25 pairs removed about 60 parts. `docs/audit/same-place.md` lists every taken part that still lies on a part of the model, about 100, each read and judged another structure. The build's own check finds 4 parts mostly inside a part of the same kind: two ejaculatory ducts in the prostate, the accessory pancreatic duct in the pancreas, a papillary muscle in the cavity of its ventricle.
Scope: model `e731ab26d628`.
Result: Passed for what was read.
Limitations: two different names for one structure whose boxes overlap by less than a third are not found by this check.

## The parts

Check: the head.
Basis: tests: all twelve cranial nerves on both sides; muscles of the face and of chewing; the oculomotor nerve as a trunk. Agent browser: the place "Face" shows the muscles and nerves of the face.
Scope: model `e731ab26d628`; the look at `a69b463` and again at `7d0ab16`.
Result: Passed.

Check: the hand-made parts.
Basis: tests on place and size against their neighbours; build report: 17 tracheal rings, the first below the cricoid; patellar ligament 45 mm; thoracic duct 0 % of points in bone; phrenic nerves 0.7 % in bone, both ending on the diaphragm. Agent browser: tracheal rings, phrenic nerves, thoracic duct, vestibulocochlear nerves and the patellar ligament seen in place.
Scope: model `e731ab26d628`; agent browser at `7d0ab16`.
Result: Passed.
Limitations: typical courses, not this body's; nobody with anatomical training has looked.

Check: tried and dropped.
Basis: nails and eyelashes from Z-Anatomy passed every check and lay under this body's skin in the agent browser, all but one thumb nail.
Scope: working tree before `7968638`.
Result: Failed; not taken, with the reason in the audit.

## The app

Check: search by other names.
Basis: tests and agent browser: "caecum" gives "Caecum: part of ascending colon"; "ductus deferens", "frontal sinus", "infraorbital nerve", "patellar ligament", "pharynx", "coracoacromial", "deep femoral artery", "masseter muscle" all find their part. 836 other names in the index.
Scope: `7d0ab16`, agent browser; tests at the handover commit.
Result: Passed.

Check: groups that start switched off.
Basis: fasciae, coverings of brain and cord, coverings of organs and joint capsules start off. Selecting one fascia shows one more mesh and deselecting hides it again (2,782, 2,783, 2,782 visible meshes).
Scope: `7d0ab16`, agent browser.
Result: Passed.

Check: drawing speed.
Basis: `renderer.render` with a pixel read after each frame, 20 frames, whole body, five layers.
Scope: agent browser, one strong laptop (NVIDIA RTX 5080 Laptop), window 464 x 693.
Result: 14 ms per frame at 3,012 parts (`a69b463`); 10.4 ms at 3,021 parts and 2,782 draw calls (`7d0ab16`); 9.4 ms with the parts of Z-Anatomy hidden.
Limitations: one machine; a weak one was not tried.

Check: type check, tests, production build, serving check.
Basis: `npm run check`, `npm run smoke`; GitHub-hosted runners `ubuntu-latest`, `windows-latest`, `macos-latest`.
Scope: `ce4f33a`, development machine and run 46727195194.
Result: Passed on all four. The macOS job was cancelled by the host once and passed when run again.
