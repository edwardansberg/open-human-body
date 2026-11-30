# Build

Read when you implement and check an authorized plan.

## 1. Work in verified increments

Carry the authorized packages through implementation, checks and corrections, normally over several cycles. Keep each increment small, reviewable, verified and recoverable. A long session must not become one large unchecked patch. Prefer compatible, reversible changes when they are sufficient.

[Publish](publish.md) after each meaningful verified increment and before any planned handoff.

## 2. Stay inside the outcome

Refine technical sequencing and reversible details yourself. Never silently change a business goal, weaken an acceptance criterion or build a speculative follow-on feature. Record an opportunity as a proposal in the work record; it adds no authority.

Raise blocking or time-sensitive issues at once, and consult the human earlier as uncertainty, consequences or irreversible effects grow. Group related non-urgent decisions. While a decision is open or evidence is missing, continue the independent authorized work that does not depend on it.

## 3. Verify

Use existing tools, the smallest meaningful checks and every mandatory project check. Broaden the checks for affected dependencies, a failure, changed evidence or an unresolved risk. Stop checking when the agreed criteria and required checks are satisfied. An optional suggestion neither extends the scope nor becomes accepted debt.

Record each relevant result in the work record as Check, Basis, Scope, Result and Limitations. Scope names the revision and the environment. Results are Passed, Failed, Skipped or Pending. After a change, recheck the evidence it affects and keep unaffected evidence with its original scope. When the record passes 6,000 bytes, move superseded results to the workspace and leave a line with a link.

## 4. Try it in a test environment

If the project has a test environment:

1. Confirm that the agreement in `docs/context.md` names it. If not, ask once, or prepare the steps for the human.
2. Deploy the identified candidate commit with the project's runbook in `docs/ops/`.
3. Run the smoke checks and record the result against that commit and environment.

This is an observation about one commit in one environment. It is not a live release and not acceptance.

## 5. Hand over for review

When the agreed work and required checks are complete:

1. Set the status to Ready for user validation and state the candidate commit. For a repeated review, also state the commit that was reviewed before.
2. Give the human concrete things to try and what they should see, plus how to recover if something looks wrong. Use the review path that context names. If the human cannot run the project themselves, start it for them or show the result, and say which you did.
3. [Publish](publish.md), then send the [checkpoint](checkpoint.md).

Then stop for review. Do not invent extra tasks or review rounds. Feedback inside the authorized scope returns the work to Implementing; a material change needs new approval. When the human accepts, open the close playbook, `docs/framework/close.md`.

## If you must stop early

When context, tools or access end the session before the review point, save a resumable state in the work record: scope, the snapshot, completed steps, outstanding checks, pending operations and the next owner and action. Publish it if you can, and say plainly what remains. Promise background or future work only through a mechanism that exists and is authorized.
