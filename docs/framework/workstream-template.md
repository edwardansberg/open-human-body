<!-- The one workstream scaffold. Inspect existing state first; resume compatible
work and never overwrite unrelated unfinished work. Replace the prompts with
evidence. Delete the sections and comments you do not need. Link to files
outside the workspace with root-relative paths such as /docs/context.md, so
that archiving needs no link rewriting. Keep the record under 6,000 bytes:
settled detail moves to the workspace. -->

# Active workstream: [type]-[short-name]

State revision: [plan or candidate revision, for example plan-1]
Status: Planning
Current gate: Investigation and plan
Next action: [owner and action]
Workspace: [/docs/workstreams/active/[key]/; omit until supporting files exist]
Repository / branch: [identity; the branch name contains the key]
Implementation base: [full inspected revision]
Snapshot observation: [date, source and actor; HEAD or complete artifact; uncommitted and pre-existing work]

## Goal and scope

[Outcome, included changes and material exclusions.]

## Decisions and authorization

[Human reference and date; the scope or revision approved; direct execution, or
pending or partial approval. Link the standing agreement in /docs/context.md and
record only this outcome's scope and exceptions. Separate proposals from
decisions. Name any action that still needs authority.]

## Acceptance criteria and plan

Human-facing scope: [Outcomes, material choices, constraints, observable acceptance criteria and review points.]

- [ ] [One coherent package: implementation, checks, corrections, documents and publication; the evidence that completes it.]

Agent execution: [Next slice and action; later dependencies; assumptions and a cheap early test for each; alternatives and the trigger for switching or consulting the human; recovery and publication points.]

## Evidence and unresolved risks

[Important sources and their revision. Label claims: Verified current behavior,
Chosen target behavior, Inference requiring validation, Open decision. Record
results as Check / Basis / Scope / Result / Limitations, with the commit and
environment in Scope. Add migration, rollout, recovery or specialist detail only
when the risk needs it. Keep bulky and superseded evidence in the workspace.]

## Human review and next gate

[The next human decision or review, the candidate commit it concerns and, for a
repeated review, the commit reviewed before; how the human tries the result; the
evidence it needs and the next owner.]

<!-- At closeout, add the three closeout lines that /docs/framework/close.md
lists: Development outcome, Release plan, Release receipts. Write nothing about
whether a merge or a release has happened. -->
