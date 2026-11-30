# Close

Read when the human accepts a result, or when work is cancelled, rejected or superseded. A release has its own page, `docs/framework/release.md`; open it only when the human gives the word to release.

Default order: accept, close out on the workstream branch, merge, release. The default branch then never holds unfinished work, and a release is exactly the commit that was reviewed and merged.

## 1. Confirm the outcome

Successful closeout needs the human's actual acceptance of an identified candidate, and every required check Passed. A Failed required check blocks it. Pending and Skipped never count as Passed. Acceptance covers the final cumulative candidate; it need not repeat superseded checklists.

A human who wants to see live behavior before calling the work finished accepts the candidate for release. The live checks then belong to the release plan, and a failure is handled as a failed release.

For Cancelled, Rejected or Superseded work, record the human's decision, the unfinished work and the retained evidence. Do not present it as success.

## 2. Close out on the workstream branch

1. Finish the record: outcome, human reference, accepted candidate commit, all check results with their limits, and follow-ups. Add three closeout lines:
   - `Development outcome:` the accepted scope, the candidate commit, the human reference and the date.
   - `Release plan:` the target environment, who releases, and the checks to run afterwards or their runbook; or "Nothing to deploy". If nobody is named to release, resolve that with the human before you archive.
   - `Release receipts:` the project's convention and nothing else, for example "annotated `live-*` tags". Do not say whether a receipt exists.
2. Update the roadmap with confirmed direction and the debt register with accepted postponements only. Link this workstream's archive from them.
3. Sort the supporting files: retain, promote to a maintained home, or remove with permission. Nothing that runs may depend on the archive: check imports, pipelines, deployment commands and runbooks.
4. Archive. Move the record to `docs/workstreams/archive/<year>/<YYYY-MM-DD>-<key>/workstream.md` and move the workspace into the same directory. Use the real closure date and never overwrite an existing path. Preserve the record as it is; do not condense it.
5. Fix links. Root-relative links survive the move. Rewrite the record's links into its own workspace, then check every link in the bundle from its new location.
6. Reset `docs/progress-agent.md` to `No active workstream` with the last outcome, its accepted candidate and the archive link. Its next action is the human's next goal; it names no pending merge and no pending release. Write the closing briefing.
7. [Publish](publish.md) and send the [checkpoint](checkpoint.md).

Write the closeout so that it stays true after the merge and the release. State what was accepted and what the release plan is. Do not state that the merge or the release has not happened yet.

## 3. Merge

Merge only with the human's explicit authority and with required checks satisfied. If the default branch moved, update the workstream branch and recheck what the change affects. Use the project's merge method and never bypass branch protection. Afterwards, verify that the default branch contains the closeout.

If a merge triggers an automatic deployment, the merge is the release: open the release page and get release authority first.

## Variations

- Nothing to deploy. This page is the whole procedure.
- The human merges themselves. Give them the exact commit and the checks.
