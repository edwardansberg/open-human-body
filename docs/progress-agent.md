# Active workstream: feat-complete-body-second-pass

State revision: plan-1
Status: Implementing
Current gate: Build the audit, then the imports it calls for
Next action: Agent: package 1, the audit tool and its first document.
Repository / branch: `open-human-body`, `dev/feat-complete-body-second-pass`
Implementation base: `6abfcc9` (the main version after the README correction)
Snapshot observation: 2026-12-01, agent, local checkout. Main is `6abfcc9`; receipts `live-2026-12-01.2` and `live-2026-12-01`; no open pull request; clean tree; the downloads and Blender are in `.cache/`.

## Goal and scope

The complete body, second pass. The first pass was accepted too early: the human saw a face without muscles and almost without nerves. This goal finds out what the body lacks, structure by structure, and closes what can be closed.

Included: an audit, system by system, of the model against the whole inventory of Z-Anatomy and against a standard list, published as documents; from Z-Anatomy, everything it has and the model lacks, starting with the muscles of the face and of chewing and the nerves of the head, then ligaments and joints, lymph nodes, coverings and whatever else the audit finds, fitted and licensed as before; by hand, marked as schematic, what no open source has; release 0.3.0.

Excluded: movement and animations (postponed by the owner session); anything from the models that Z-Anatomy lists under non-commercial licences.

## Decisions and authorization

- Request: the owner session's message of 2026-12-01, "a change of plan from the human": this goal, its order of work, and how it will be accepted. Agreement: [context](/docs/context.md#standing-working-agreement).
- The human, own messages in the agent's session, 2026-12-01: share-alike data from Z-Anatomy and the Open 3D Model is allowed; where no open data exists, model by hand.
- Decided by the agent, reversible: the standard list is Terminologia Anatomica 2 as Z-Anatomy ships it (`TA2.csv`, fetched from the allowed source), reduced by a stated rule to structures a body model shows as parts; "in the model" is decided by name with synonyms and, where names differ, by the fitted shape lying on a part of the same kind; coverings that hide what they cover are in the model but switched off at first.
- Open, owner session: organs of a female body cannot be added to one male body without a second variant of the model. The audit will list them as missing with that reason.
- Open, owner session: Z-Anatomy names two reference models for its brain without a licence ("Brainder", "White matter"). Until that is clear, the agent takes no part of the brain's inside from it.

## Acceptance criteria and plan

The owner session accepts by comparing the audit with the app, region by region (head and face, neck, chest, abdomen, pelvis, each limb, hand, foot), and asks the human to look. The result is ready for that when:

1. The audit documents list every reference structure as in the model, taken now, or missing with its reason; a command regenerates them, and a test fails when they and the model disagree.
2. The muscles of the face and of chewing and the nerves of the head are in the app, searchable and selectable.
3. Every structure that the audit marks "taken now" is in the app, in files apart from the credit-only data, with licence and credit.
4. What no open source has is either modelled by hand and marked as schematic, or listed with the reason why not.
5. The README's list of what is missing equals the audit's.
6. `npm run check` and `npm run smoke` pass on Linux, Windows and macOS; the app still draws at a usable speed with the added parts (measured).

- [ ] 1. Audit tool: inventory of Z-Anatomy, the standard list, matching, documents in `docs/audit/`.
- [ ] 2. Import by the audit's list: face and chewing muscles, nerves of the head first; then joints and ligaments, lymph nodes, coverings, glands and the rest.
- [ ] 3. App: groups that are switched off at first; places for the face; speed measured.
- [ ] 4. By hand: what the audit finds in no source and that can be drawn honestly.
- [ ] 5. Documents, README from the audit, review by a sub-agent, handover.

Agent execution: the audit decides what the export takes, so the order is audit, export, build, audit again. Assumption: most Z-Anatomy objects that seem missing by name are in BodyParts3D under another name; test: the shape match. Risk: about 1,500 more parts double the draw calls; test early, and merge small parts of one kind into one mesh if needed. Recovery: each package is a commit on this branch.

## Evidence and unresolved risks

- Verified, 2026-12-01, in the model's index: no muscle of the face or of chewing, no facial nerve, of the trigeminal nerve only the ophthalmic branch; no thyroid, parathyroid or parotid gland; 18 ligaments, none of a limb joint.
- Verified, first count by name only: Z-Anatomy has about 3,200 real objects; about 1,800 have no part of the same name in the model, among them 398 of 410 joint objects and 156 of 159 lymphoid objects.
- Not checkable by this team: anatomical correctness. The owner session will ask the human to look.

## Human review and next gate

Next review: the owner session, region by region, when the criteria above hold.
