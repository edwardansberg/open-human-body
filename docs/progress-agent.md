# Active workstream: feat-complete-body-second-pass

State revision: review-1
Status: Ready for user validation
Current gate: The owner session's acceptance
Next action: Owner session: run its sample, read the pairs, walk the regions in the app; accept or name what is wrong.
Repository / branch: `open-human-body`, `dev/feat-complete-body-second-pass`
Implementation base: `6abfcc9` (the main version after the README correction)
Snapshot observation: 2026-12-01, agent, local checkout: clean tree, model revision `e731ab26d628`.

## Goal and scope

The complete body, second pass. The first pass was accepted too early: the human saw a face without muscles and almost without nerves. This goal finds out what the body lacks, structure by structure, and closes what can be closed.

Included: an audit of the model against all of Z-Anatomy and a standard list, in `docs/audit/`; from Z-Anatomy what it has and the model lacks; by hand, marked as schematic, what no open source has; release 0.3.0.

Excluded: movement and animations; anything from the models that Z-Anatomy lists under non-commercial licences; organs of a female body (a later goal); the inside of Z-Anatomy's brain.

## Decisions and authorization

- Request: the owner session's messages of 2026-12-01: the goal, and its early review with six points. Agreement: [context](/docs/context.md#standing-working-agreement).
- The human, own messages, 2026-12-01: share-alike data from Z-Anatomy and the Open 3D Model is allowed; where no open data exists, model by hand.
- Owner session, 2026-12-01: female organs and the inside of Z-Anatomy's brain are not in this goal; draw the vestibulocochlear nerve by hand; a structure drawn inside another part gets a class of its own and must be findable; a named nerve, artery or vein counts as a structure also as a branch.
- Decided by the agent, reversible: the standard list is Terminologia Anatomica 2 as Z-Anatomy ships it; a match by shape needs names that agree in every word of place and kind, anything else is a reviewed pair; nails and eyelashes are not taken; of the owner's list, drawn by hand: vestibulocochlear nerve, patellar ligament, cisterna chyli; the others have their reason in `tools/data/other-names.json` and in the standard list.
- Open, owner session: (1) the audit prints terms of Terminologia Anatomica (FIPAT, CC BY-ND 4.0) with numbers; whether that use is in order. (2) The sub-agent holds that Z-Anatomy's curves of the eighth nerve and the chorda tympani belong to its cranial nerves, not to its ear model, and could be taken; the agent followed the owner and drew the nerve by hand. (3) A weak computer was not tried: 2,782 draw calls.

## Acceptance criteria

1. The audit lists every reference structure as in the model, taken now, drawn inside another part, or missing with its reason; a command regenerates it; a test fails when it and the model disagree.
2. The muscles of the face and of chewing and the nerves of the head are in the app, searchable; all twelve cranial nerves.
3. Every "taken now" structure is in the app, in files apart from the credit-only data, with licence and credit; none twice.
4. What no open source has is hand-made and marked schematic, or listed with its reason: each entry of the owner's points 3 and 4.
5. The README's list of what is missing equals the audit's.
6. No pair made by shape joins two different structures.
7. `npm run check` and `npm run smoke` pass on Linux, Windows and macOS; drawing speed measured.

## Done

- [x] Audit, plan, import, hidden-at-first groups, places Face and Left knee (`a69b463`).
- [x] Hand-made parts of the trunk; exact boxes; names decided once (`7968638`); documents, version 0.3.0 (`746df21`).
- [x] Owner's point 1: strict shape rules, reviewed pairs, 30 parts that were counted as present are taken (`84dc004`).
- [x] No part twice; other names and "drawn inside" for audit and search; standard list read anew with named branches; sets whole and of one layer; eighth nerve, patellar ligament, cisterna chyli (`c959d1b`).
- [x] Inventory from evaluated objects; joint capsules hidden at first; a selected part of a hidden group shows alone (`3146da4`).
- [x] True statements in README and licence notes (`7d0ab16`); reasons for all that was not drawn (`cb99f8c`).

Not done, with reason: names of taken muscles keep the word "muscle" (the search ignores it); parts of the pharynx stay with the airways and salivary ducts with the digestive organs (both defensible); chorda tympani and the cords of the brachial plexus are not drawn.

## Evidence and unresolved risks

Details: [verification](/docs/workstreams/active/feat-complete-body-second-pass/verification.md).

- Passed, `cb99f8c`, development machine: `npm run check` (110 tests) and `npm run smoke`.
- Passed, GitHub runners on Linux, Windows and macOS: `7d0ab16`. Pending: the run on the handover commit.
- Verified, model `e731ab26d628`: 3,021 parts (1,658 BodyParts3D, 1,331 Z-Anatomy, 32 by hand), 836 other names; standard list 2,975 structures, 1,407 missing, about 440 of them named branches. The earlier figure of 785 counted no branches.
- Verified in the agent browser at `7d0ab16`: face, knee with patellar ligament, eighth nerve, search by other names, one fascia shown alone.
- Not checkable by this team: anatomical correctness. Neither reviewer nor builder has anatomical training.

## Human review and next gate

Next review: the owner session; then, on its word, the human's look. After acceptance: close, merge, release 0.3.0.
