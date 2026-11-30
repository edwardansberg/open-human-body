# Progress-Driven SDLC

**Short conversations. Clear progress. Human control.**

A project template for building software with an AI coding agent, made for people who are not programmers. You say what you want and make the decisions that matter. The agent investigates, plans, builds, checks its own work and keeps a written memory of the project, so each session continues where the last one stopped.

It is a set of documents, not a program. Nothing is installed and nothing runs by itself.

## What a session looks like

You do not read code or logs. When you are needed, the agent sends a short briefing like this one:

> Repeated clicks now reuse one report job, and the result is ready for you to try. Duplicate-request and error-recovery checks passed, but the waiting message still needs your team's review. Try repeated clicks and the waiting message in the review version, then accept the result or describe the correction you want.

The same text is saved in the project, so you can always see where things stand.

## How work moves

1. **Plan.** You describe a goal. The agent inspects the project and writes a plan for you to approve.
2. **Build.** The agent builds and checks the work on a separate line of work (a branch) and saves its progress as it goes.
3. **Try.** You try the result, in a test version if your project has one. You accept it or ask for changes.
4. **Close.** The agent files the finished work in the project's history. On your word, it joins the main version (a merge).
5. **Release.** On your word, the merged version goes live, and the release is marked.

The agent does routine work without asking: planning, building, checking, fixing, saving and uploading to its own branch. You keep every decision that matters: what to build, accepting a result, merging, going live, deleting data and spending money.

## Start a new project

1. On this repository's page, choose **Use this template**, then **Create a new repository**. Leave **Include all branches** unchecked.
2. Open the new repository with your coding agent. Most agent apps let you connect your GitHub account and pick the repository. With an agent that runs on your own computer, download the repository first (tools call this "clone") and open that folder in the agent.
3. Send this prompt with your goal filled in:

```text
Read AGENTS.md and follow it. My first goal for this project is:
<what you want to achieve, and anything the agent must respect>.

This is the first session. Initialize the project as docs/framework/start.md
describes, then plan the goal and show me the plan before you build.
Recommend a smaller solution if one meets the goal.

I authorize the routine actions of the default working agreement for this
repository: a separate development branch, planning, building, checks, fixes,
document updates, commits, ordinary pushes to that branch and a draft pull
request. Record this agreement in docs/context.md. It stays valid for later
goals I give you, until I change it.

Ask me before anything else: accepting results, merging, deploying, live
data, deleting or other irreversible actions, and spending money.
```

Sending the prompt is what gives the permission; the text sitting in a repository gives none. Edit it first if you want less, for example no uploads. If you want the agent to build straight after planning, replace "show me the plan before you build" with "carry it through to a result I can review".

The [guide](docs/framework/guide.md) explains each term and what to say at each step.

## Add it to an existing project, or update

Open your existing repository with your coding agent and send the [adoption prompt](docs/framework/guide.md#adopt-or-update). The agent works out whether this is a first adoption or an update. It keeps your product files, rules and history, and stops for your review.

## Learn more

- [Guide for humans](docs/framework/guide.md): the steps in plain language, what to say, a glossary.
- [AGENTS.md](AGENTS.md): the rules your agent follows. The playbooks and definitions behind them are in `docs/framework/`.
- [Changelog](docs/upstream/CHANGELOG.md): versions, and what changes for existing projects.
- [Maintaining this framework](docs/upstream/maintain-template.md): for contributors to this repository only.

## License

[MIT](LICENSE). A project created from this template keeps the notice with the framework's documents, as `docs/framework/LICENSE`. Your own product can use any licence you choose.
