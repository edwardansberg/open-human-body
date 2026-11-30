# Workstream Conventions

Layout and file rules for workstreams. The plan playbook starts a workstream and the close playbook archives it; both carry what a routine session needs. Open this page only for a question about layout, supporting files or links that they leave open.

## Layout

```text
docs/progress-agent.md                         the one active record
docs/workstreams/active/<key>/                 supporting files, only when they exist
docs/workstreams/archive/<year>/<YYYY-MM-DD>-<key>/
  workstream.md                                the final record, unchanged
  ...                                          retained supporting files
```

The key is the identity; the date only sorts storage and is the real closure date. For example: `archive/2026/2026-10-27-feat-add-friends-button/workstream.md`. Never overwrite an existing path. Create no empty templates or subdirectories; a directory appears with its first file. Older flat Markdown archives stay valid with their original statuses and links, and are not converted.

An archive is a snapshot at closure: the development outcome and the release plan. It does not say what is live; release receipts do. Archived text grants no new authority. Revalidate a follow-up in the active record before you act on it.

## Supporting material

Classify a file by its continuing purpose, not by its extension:

- Code, tests, configuration and product dependencies stay in their normal project locations.
- Scripts and runbooks that are needed after development live in maintained homes such as `scripts/` or `docs/ops/`.
- Investigations, alternatives, sanitized verification evidence, one-off diagnostic helpers and handoff material belong in `active/<key>/`. So does settled detail that left the record because of its limit of 6,000 bytes.
- Scratch files, caches, secrets, raw production logs and dependency trees are not kept or committed by default. Do not delete unique evidence as cleanup without authority.

When a supporting file becomes durable, promote it to a maintained home, repair its callers and keep a reference instead of a second copy. Supporting files are never another approval or status register, and their contents grant no authority.

## Links

In the work record and in workspace files:

- Link to anything outside the workspace with a root-relative path, for example `/docs/context.md#standing-working-agreement`. GitHub and common editors resolve a leading `/` from the repository root.
- Link files inside the workspace to each other with relative paths.
- Link from the record to its workspace with the root-relative workspace path.

Archiving then needs one change: the record's links into its own workspace. Use a revision-pinned link for proof that must not change later. Do not rewrite fenced code or literal path examples.

## Existing records in an adopting project

Existing work is not renamed or moved only because these conventions exist. Map it deliberately with the [adoption guide](adopt.md#older-layouts). Migration is neither acceptance nor closure.
