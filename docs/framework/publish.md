# Publish

Read before you commit, push or update a pull request. It applies to ordinary publication under the standing agreement in `docs/context.md` or the current request. Publication is not acceptance.

## 1. Verify the target

Verify the repository, the origin, the development branch and the known hook and pipeline effects. Never silently change the remote, account or destination. If a push would trigger an unapproved deployment, a sensitive distribution or new spending, resolve that with the human first. Permission to run tests does not cover untrusted hooks with unrestricted credentials.

## 2. Inspect, then stage

Inspect the working changes and the index. Stage the in-scope code, tests, configuration, documents and retained evidence. Leave unrelated staged and unstaged edits exactly as they are. If you cannot isolate your own changes safely, do not make that commit. Never stage blindly. Exclude secrets, sensitive raw data and caches.

## 3. Commit coherent units

Commit a meaningful verified increment: not one commit per edit, and not everything at the end of the session. A change to the work record alone travels with the next increment, unless a review point, a handoff or the end of the session comes first. Run the required checks and inspect the staged diff first; stop when a check fails. Never bypass hooks or gates.

A safe unfinished checkpoint is allowed where branch policy permits it. Its message states the failed or pending checks, and it claims no readiness.

For attribution, follow the policy recorded in `docs/context.md`; with none recorded, use the agent tool's own default. Preserve the configured committer, signing and credentials. Before the first push of a session, inspect the metadata with `git show -s --format=fuller HEAD`. Never rewrite another actor's attribution unless they ask.

## 4. Push and confirm

Push normally, then verify that the remote branch contains the intended commits.

- Acknowledgement uncertain: inspect the remote before you retry.
- Commits absent: find the cause and recheck the guards above.
- Remote moved ahead: reconcile ownership and compatible changes without overwriting anyone.
- Material conflict or missing authority: stop this publication and report.

Never force-push, rewrite shared history or create duplicate commits to retry.

## 5. Keep one draft pull request

Where the host supports pull requests and the agreement covers it, keep one draft pull request from the workstream branch to the default branch.

Write its description once: the outcome in a few sentences, what the human should look at, and that the work record on the branch holds the result under review, its checks and its limits. Change the description when the outcome or the scope changes. Do not copy check results into it; they have their home in the record.

Marking it ready, requesting reviewers and merging need the human's authority.

## When to publish

After meaningful verified increments, before a planned handoff and before the session ends where possible. An offline or authentication failure blocks publication, not independent local work. Report local-only changes and the last verified remote commit accurately. No promise covers a crash before a checkpoint exists.

## What records may say

A record or briefing names a commit that already exists and that you inspected: the candidate. Commit the record afterwards and do not chase the hash of its own commit. Whether something is pushed, open or merged is never written into a tracked file.
