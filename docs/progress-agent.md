# Active workstream: feat-complete-body-second-pass

State revision: plan-2
Status: Implementing
Current gate: Close the findings of two reviews, then hand over
Next action: Agent: the list under "Findings to close", top to bottom; tick each with its commit.
Repository / branch: `open-human-body`, `dev/feat-complete-body-second-pass`
Implementation base: `6abfcc9` (the main version after the README correction)
Snapshot observation: 2026-12-01, agent, local checkout, after the owner session's early review at `c92cc3a` and the sub-agent's review at `746df21`.

## Goal and scope

The complete body, second pass. The first pass was accepted too early: the human saw a face without muscles and almost without nerves. This goal finds out what the body lacks, structure by structure, and closes what can be closed.

Included: an audit of the model against all of Z-Anatomy and a standard list, published in `docs/audit/`; from Z-Anatomy everything it has and the model lacks; by hand, marked as schematic, what no open source has; release 0.3.0.

Excluded: movement and animations; anything from the models that Z-Anatomy lists under non-commercial licences; organs of a female body (a later goal: a second variant); the inside of Z-Anatomy's brain.

## Decisions and authorization

- Request: the owner session's messages of 2026-12-01: the goal, and its early review with six points. Agreement: [context](/docs/context.md#standing-working-agreement).
- The human, own messages, 2026-12-01: share-alike data from Z-Anatomy and the Open 3D Model is allowed; where no open data exists, model by hand.
- Owner session, 2026-12-01: female organs are not in this goal, "missing, with that reason" is right; do not take the inside of Z-Anatomy's brain; draw the vestibulocochlear nerve by hand with the ear; a part drawn inside another part gets a class of its own in the audit and must be findable by search; a named nerve, artery or vein counts as a structure also when it is a branch.
- Decided by the agent, reversible: the standard list is Terminologia Anatomica 2 as Z-Anatomy ships it; a match by shape needs names that agree in every word of place and kind, anything else is a reviewed pair in `tools/audit/same-as.json`; nails and eyelashes are not taken (they end up under this body's skin).
- Open, owner session: the audit prints terms of Terminologia Anatomica (FIPAT, CC BY-ND 4.0) with their numbers; whether that use is in order.

## Acceptance criteria

The owner session accepts by its own sample of 641 structures, by reading the shape pairs, and by walking the regions in the app; then asks the human to look.

1. The audit lists every reference structure as in the model, taken now, drawn inside another part, or missing with its reason; a command regenerates it; a test fails when it and the model disagree.
2. The muscles of the face and of chewing and the nerves of the head are in the app, searchable; all twelve cranial nerves.
3. Every "taken now" structure is in the app, in files apart from the credit-only data, with licence and credit; none twice.
4. What no open source has is hand-made and marked schematic, or listed with its reason: each entry of the owner's points 3 and 4.
5. The README's list of what is missing equals the audit's.
6. No pair made by shape joins two different structures.
7. `npm run check` and `npm run smoke` pass on Linux, Windows and macOS; drawing speed measured.

## Done

- [x] Audit tool, plan, import of the audit's list, hidden-at-first groups, places Face and Left knee (`a69b463`).
- [x] Hand-made: tracheal cartilages, pericardium, thoracic duct, phrenic nerves; exact boxes; names decided once (`7968638`).
- [x] Documents, sources, version 0.3.0 (`746df21`).
- [x] Strict shape rules; 56 reviewed pairs; 30 parts that had been counted as present are taken (this commit).

## Findings to close

Owner session (O) and sub-agent (R); the sub-agent's full report is in the session, its data in the scratchpad.

- [ ] R3: about 48 taken parts duplicate a BodyParts3D part: name rules ("set", plurals, hyphens, synonyms, "(BVII)"), pairs, a check by name and box that fails the build.
- [ ] R2, O5: the standard list: kinds and headings first, all words compared, sides kept; named branches of nerves and vessels counted.
- [ ] R4: sets made from Z-Anatomy's collections that mislead ("facial nerve" full of muscles).
- [ ] R6: inventory boxes from the evaluated mesh; 26 edge-only objects in no list.
- [ ] O2, R7: vestibulocochlear nerve by hand, chorda tympani if honest; true reasons for what is refused by name.
- [ ] O3: patellar ligament as a part; search by other names and inside the holding part; audit class "drawn inside another part".
- [ ] O4: hand-made parts from the owner's list, or reasons.
- [ ] R8 to R12: names and kinds of taken parts, groups, the knee's capsule, hand-made fixes, licence statements, tests.
- [ ] Rebuild, look in the app, documents, record, briefing, handover.

## Evidence and unresolved risks

- Verified, 2026-12-01, model `df8f102a6aab`: 3,047 parts; 98 tests pass locally; full-body frame 14 ms at 3,012 parts on one strong laptop (9.4 ms before).
- Checks on GitHub: passed on all three systems at `7968638`; macOS jobs were cancelled in GitHub's queue on two earlier commits (Skipped).
- Failed, sub-agent's review at `746df21`: criteria 1 to 3. Its evidence is the list above.
- Not checkable by this team: anatomical correctness. Neither reviewer has anatomical training.

## Human review and next gate

Next review: the owner session, when the list above is closed.
