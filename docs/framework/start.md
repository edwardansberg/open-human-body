# Start a New Project

Read in the first session of a repository that was generated from the template with **Use this template**, after the human's kickoff prompt. An existing project uses the adoption guide, `docs/framework/adopt.md`, instead; do not open it here. Nothing on this page is permission; the human's prompt is.

1. Inspect the repository, its origin and any existing files. Preserve what exists.
2. Fill `docs/context.md` from evidence and from what the human states. Unknown facts stay unknown. Remove setup-only comments from the files you initialize.
3. Record the standing agreement there exactly as the human gave it: reference and date, repository and origin, permitted branches, named test environments and exceptions.
4. Record the framework version: the upstream release tag or commit that the repository was generated from, if you can verify it; otherwise `Unknown`. The generated repository's first commit does not prove it.
5. Remove what belongs to the upstream repository only:
   - delete `docs/upstream/`, `docs/ops/adopt-framework.md` and `.github/workflows/framework-check.yml`;
   - remove the last line of `AGENTS.md`, the one about the upstream repository;
   - replace the root `README.md` with a short introduction to this product;
   - delete the root `LICENSE`. It is the framework's licence, and its copy in `docs/framework/LICENSE` stays. The product's own licence is the human's decision.
6. Leave `docs/framework/` exactly as it is. An application reads that folder and never edits it; the project's own rules belong in context.
7. Start the first workstream with the [plan playbook](plan.md). The initialization changes travel on that workstream's branch.

Cloning the upstream repository keeps the framework's history. It is for studying or developing the framework, not for starting a project.
