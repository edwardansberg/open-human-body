# Evidence and Records

Open this page only when you need the exact form of a label, a check result or the records rule.

## Evidence labels

Use `Verified current behavior`, `Chosen target behavior`, `Inference requiring validation` and `Open decision`. Tie important claims to their source, revision and environment. Source, tests, configuration and runtime each establish their own facts, and none of them establishes permission. A checkout and a deployed system can differ.

## Check results

Record Check, Basis, Scope, Result and Limitations. Scope names the revision and environment that were checked. Results are Passed, Failed, Skipped or Pending. A waiver is not a pass. A check whose completion is unknown after a timeout or lost session stays Pending: inspect or reconnect before you repeat or stop the job.

Expected results come from requirements, not from the implementation's own values. A failed required check blocks successful closeout. Human checks need human evidence. A walkthrough of documents proves neither live behavior nor usability.

## Records and status

Repository documents record decisions and observations. Each is tied to the revision, environment and date it concerns, so it stays true: "Smoke checks passed on TEST for `abc1234`, 2026-11-30."

Documents never state the current status of something Git or the host already tracks: whether work is pushed, the state of a pull request, whether a branch is merged, what is deployed. Such a sentence is true in one commit and false in the next, and no commit can describe its own future. When you need that status, ask the tool:

- Pushed: `git status -sb` and `git log origin/<branch>..HEAD`.
- Pull request and merge: the host, for example `gh pr view`, or `git branch --merged`.
- Released: the newest release receipt, then `git log <receipt>..origin/<default branch>` for accepted work that is not live yet.

A dated note that something happened stays true and is allowed: "Released `abc1234` to live on 2026-11-30, receipt `live-2026-11-30`." A sentence about what is live now is status, and so is "no release exists yet".

A record names the commit it describes, never the commit that will contain it. A checkpoint message may end with a live status line; that line is not saved.
