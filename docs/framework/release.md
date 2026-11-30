# Release

Read when the human gives the word to release: to put accepted, merged work where people use it. A release is never routine, and each one needs the human's own word.

## 1. Before you deploy

1. Confirm the human's authority for this release and this environment.
2. Identify the exact commit: the merged commit on the default branch that contains the accepted work.
3. Find the environment and its release steps in `docs/context.md` and in the project's runbook in `docs/ops/`. If the human names a new environment only now, say back in one sentence what you understood and go on; you write it down after the release.
4. Name the rollback target: normally the commit of the newest release receipt. Tell the human when there is none.
5. Before the first receipt, check whether a tag or the release itself starts a pipeline in this repository.

## 2. Deploy and verify

1. Deploy that commit with the project's runbook, from a clean checkout or the project's pipeline. Never deploy from a working folder with local changes.
2. Run the checks from the release plan.
3. Record the receipt and report the result to the human.

## 3. Write down what the release established

A release can establish facts that no document holds yet: what the live environment is, or how to release to it. Write them into context and a runbook as a documents-only change on its own branch, with a draft pull request. This is routine upkeep. It is not a new goal and needs no acceptance of its own. Merging it needs the human's word; ask for that in the release report.

## Release receipts

A release receipt marks the exact commit that was released and verified. It is the one place that says what is live. No tracked file states what is live now. A dated note that a release was made and verified, with its commit, is an observation and may stand in a record or a runbook.

- Default form: an annotated Git tag `live-<YYYY-MM-DD>` on the released commit, pushed to the origin. Add `.2`, `.3` for further releases on the same day.
- Message: environment; who deployed and who verified; the rollback target; the checks and their results; the workstream key or archive path. Write "reported by" for a check you did not run yourself.
- A project that already uses version tags, host releases or a deployment record keeps that convention. Context names the one convention in use. A project without Git uses a dated entry in the record that context names.
- Creating and pushing the receipt belongs to the release authority; it needs no extra approval.

To read release state: `git tag --list "live-*" --sort=-creatordate` shows the receipts, and `git log <newest receipt>..origin/<default branch>` shows accepted work that is not live.

## Failed release

No commit follows a release only to announce it. A failed or rolled-back release gets no receipt: report it at once, get authority for the rollback or fix, and record what happened in the follow-up workstream. Do not rewrite the closed one.

## Variation

The human releases themselves. Give them the exact commit, the rollback target and the checks, then record the receipt from what they report, marked as reported.
