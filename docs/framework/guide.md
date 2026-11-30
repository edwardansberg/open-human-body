# Working With Your Agent

A guide for the human. Your agent follows [AGENTS.md](../../AGENTS.md); you do not need to read it. Unfamiliar word? See the [glossary](#glossary).

## The five steps

1. **Plan.** Tell the agent your goal and anything it must respect. It inspects the project and writes a plan. You approve it or say what to change.
2. **Build.** The agent builds and checks the work on its own branch. It sends short progress notes that need no reply. It asks you only about choices that matter: how the product should behave, security, data, cost, or anything that cannot be undone.
3. **Try.** The agent tells you what to try and what you should see. It shows you the result in a way you can use: a preview it starts for you, a test version, or screenshots. You accept the result or describe the correction.
4. **Close.** After you accept, the agent files the work in the project's history and asks whether to merge it into the main version.
5. **Release.** When you say so, the merged version goes live. The agent checks it and marks the release.

## What to say

- Start something: "My next goal is: …"
- Approve a plan: "Plan approved." Or say what to change.
- Let it work: nothing. Routine notes need no reply.
- Accept a result: "Accepted." Or describe the correction.
- Merge: "Merge it."
- Go live: "Deploy it to live."
- Interrupt: "Pause." stops new actions. "Stop." ends the work and keeps what exists.
- Ask where things stand: "Where are we?"
- Change permissions: "From now on you may also …" or "Do not upload anything; keep the work local."

Praise or "sounds good" is not an approval. The agent waits for a clear answer. For accepting, merging and going live it offers no button: you type the word, so that none of them is given by reflex.

## Your permissions at a glance

After you send the kickoff or adoption prompt, the agent may do these without asking:

- Work on its own development branch, never on the main version.
- Plan, build, check, fix and update the project documents.
- Use helper agents of its own for research, parallel work and review. They get no extra permissions.
- Save its work (commit), upload it to that branch (push) and keep a draft pull request up to date.

The agent always asks you first before it would:

- start a different goal or change the scope in a way that matters;
- treat a result as accepted;
- merge, or mark a pull request ready for others;
- deploy to live, touch live data, delete or do anything irreversible;
- spend money.

To let the agent use a test version without asking each time, say: "You may deploy to the test environment `<name>` whenever a result is ready to try." Your choices are written in [docs/context.md](../context.md#standing-working-agreement) and stay valid until you change them.

## Where to look

- [docs/progress.md](../progress.md): the latest briefing, in plain language.
- The pull request on your code host: every change the agent made for the current goal.
- Tags named `live-…` on your code host: what has been released, and when.

The other files in `docs/` are your project's memory; the agent keeps them. The folder `docs/framework/` is the rulebook. Apart from this guide you do not need to open it, and nobody edits it.

The project files never say "uploaded", "merged" or "live". Those facts change after a file is saved, so the agent reads them from the code host and tells you in its message.

## Adopt or update

Send this in a session opened on an existing repository. It works for a first adoption, an update to a newer version and an unclear earlier adoption.

```text
Adapt THIS existing repository to Progress-Driven SDLC.

Source: https://github.com/edwardansberg/progress-driven-sdlc, at its latest
release unless I name another revision. Pin the exact commit, read
docs/framework/adopt.md at that commit and follow it. Work out from
evidence whether this is a first adoption, an update or an uncertain earlier
adoption. Never guess an earlier version.

Keep my product files, existing rules, active work, history and uncommitted
changes. Stop and ask me about real conflicts.

I authorize a migration plan and its implementation without a separate plan
approval, on a dedicated branch, with checks, document updates, commits,
ordinary pushes to that branch and a draft pull request. Record this
agreement in docs/context.md and keep any stricter rule I already have.
This adds no permission for application work, interface changes, merging
or deployment.

Finish with a result I can review and a briefing saved in docs/progress.md.
```

## Glossary

- Repository: the project's folder together with its full history.
- Commit: one saved step in that history.
- Branch: a separate line of work. It does not affect the main version until it is merged.
- Push: upload commits to the shared copy of the repository, for example on GitHub.
- Pull request: a page that shows a branch's changes so they can be reviewed and merged. A draft pull request is marked as not ready.
- Merge: join a branch into the main version.
- Deploy, release: put a version where people use it. Test is a private trial copy; live is the real one.
- Tag: a permanent label on one commit. A `live-…` tag is this framework's receipt for a release.
- Workstream: one goal, carried from plan to acceptance.
- Briefing, checkpoint: the short message the agent sends when it needs your review or decision.
- Working agreement: the routine permissions you gave the agent.
