The second pass of the body is ready for your acceptance: both reviews' findings are closed, and the result is on the branch of pull request 6. The model has 3,021 parts; all twelve cranial nerves are in the app, nothing that the two reviews found counted as present is still missing, and about 60 parts that had been taken twice are gone. All checks pass on the development machine; the three-system check passed two commits earlier and is still running on the last one. Nobody with anatomical training has looked. Your next step is the acceptance you described: your sample, the pairs, the walk through the regions.

What changed since your review, by your points:

1. Pairs. A match by shape now needs names that agree in every word of place and kind. I read every pair the old rule had made: 106 hold and are in `tools/audit/same-as.json`; the others are taken as parts, among them the internal oblique, multifidus thoracis, the trunk of the oculomotor nerve, the superficial temporal artery, the four plantar ligaments, the quadrangular membrane and the deep femoral artery. `docs/audit/same-place.md` lists about 100 taken parts that lie on a part of the model and that I judged to be other structures; please read it with the pairs.
2. Twelve cranial nerves: all in the app. The vestibulocochlear nerve is drawn by hand from the hand-made ear to the pons. The chorda tympani is not drawn; the audit says why.
3. Drawn inside another part: a class of its own in the audit, 17 structures, written by hand in `tools/data/other-names.json`. The search finds them and says what they are: "Caecum: part of ascending colon". It also finds 836 names of the other vocabulary, such as "ductus deferens". The patellar ligament is a part of its own, drawn by hand around the lowest stretch of the rectus femoris.
4. Your list: drawn by hand are the vestibulocochlear nerve, the patellar ligament and the cisterna chyli. The renal pelvis, the anal canal and the interventricular septum are inside other parts. The others, 41 of them, each have their reason in the standard list. I did not draw the cords of the brachial plexus or the small nerves of the neck: without a source to follow, their course would be a guess.
5. Named branches now count. This changes the figure: the README said 785 missing; it now says 1,407 of 2,975, about 440 of them named branches. The model did not lose anything; the list is read more strictly.
6. Your two answers are recorded.

Three things you should know:

- The sub-agent's review found more than yours and mine together: sets that held the wrong parts (a "facial nerve" full of muscles), boxes that were wrong for a third of the objects, 26 structures in no list. All closed. Its report was against an earlier commit.
- One difference of opinion. The sub-agent holds that Z-Anatomy's curves for the eighth nerve and the chorda tympani belong to its cranial nerves, which come from a credit-only model, and could be taken. Z-Anatomy does not say. I followed you and drew the nerve by hand.
- Terminologia Anatomica is published by FIPAT under a licence that allows no changed versions (CC BY-ND 4.0). The audit prints about 1,400 of its English terms with numbers and names the source. Whether that use is in order is yours to decide, or the human's.

Nothing here needs the human yet. After your acceptance: your word to merge and to release 0.3.0.

Source: [work record](/docs/progress-agent.md), review-1.
