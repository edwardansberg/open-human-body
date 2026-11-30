# Plan

Read when you start a workstream, or re-plan one. A quick change needs none of this.

## 1. Inspect before you create anything

Inspect current authority, the repository, branch, HEAD, other worktrees and uncommitted work. Resume compatible work. Ask the human before you displace unrelated unfinished work.

Start from the stated goal and infer reversible details from evidence; do not open with a questionnaire. Before you propose building something, consider a process change, an existing capability, a smaller intervention, or not building at all. Do not manufacture baseline measurements.

## 2. Name and branch

1. Choose a stable key with a type prefix: `feat-add-friends-button`, `fix-landing-page-latency`, `chore-remove-stale-documentation`. Use lower-case letters, numbers and hyphens.
2. Create or resume one development branch or worktree for this work. Its name contains the key, optionally under a prefix such as `dev/`. Never use the default branch.
3. Inspect uncommitted work and ownership before you switch. Never overwrite a branch or directory and never combine unrelated work. Resolve a name collision with a distinct key.

A project without Git needs no invented branch and no Git setup. Creating a branch grants no right to merge or deploy.

## 3. Record the workstream

Fill the [scaffold](workstream-template.md) into `docs/progress-agent.md`. Remove the prompts and sections you do not need. Create the workspace `docs/workstreams/active/<key>/` only when supporting files exist: investigations, evidence or one-off helpers.

Record the human's request, the outcome it authorizes and whether it allows direct execution. Link the standing agreement in `docs/context.md`; do not copy it.

## 4. Write the plan

Write for two readers.

For the human: the outcome, constraints, material choices, observable acceptance criteria and the points where they review. The human may read the plan but does not write it and does not approve each internal step.

For the agent: dependencies, implementation slices, checks, recovery and publication points, and the precise next action.

- Detail the next work more than distant work.
- Name the evidence that will show each package is complete.
- List the important assumptions and a cheap early test for each.
- Where the approach is uncertain, name the alternative and the condition for switching or for consulting the human.
- Investigate foreseeable blockers and business choices before the work that depends on them.
- Scale the plan to the risk. A routine fix needs no branching analysis.

For a new interactive application, plan the first slice as one real workflow that works end to end inside a usable shell: the user can see where they are, move around, see what is happening and recover from an error. A decorative screen with disconnected controls is not a first slice. Show status from real system evidence, label what is only a prototype, and build controls that have labels and work with a keyboard. An API, library or command-line tool gets commands, results and observability, not an invented frontend. Before changing an existing interface, inspect its navigation, users and constraints.

If context does not yet say how the human tries a result, settle it in this plan: a preview that you start for them, a test address, or screenshots. A human who cannot run commands still has to see the result before accepting it.

For a consequential business, security, data, compatibility or cost choice, present the evidence and a recommendation before you cross that line. A recommendation, a roadmap entry or an unanswered question grants nothing.

## 5. Publish the plan and ask

[Publish](publish.md) the plan on the workstream branch and open its draft pull request if the agreement covers that. Then send a [checkpoint](checkpoint.md).

- Direct execution was requested: set Implementing and continue with [build](build.md).
- Otherwise: set Awaiting plan approval and wait. Open the build playbook when the approval arrives.

Revising a technical plan inside the authorized scope is not a new approval gate. A change of scope still needs the human.
