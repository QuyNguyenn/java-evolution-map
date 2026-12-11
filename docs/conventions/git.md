# Git conventions

- Default branch: `master`. Never push to it directly; always a branch + PR.
- Branch names: `feat/<topic>`, `content/<topic>` (e.g. `content/java-26`), `fix/<topic>`, `docs/<topic>`, `chore/<topic>`.
- Commits: [Conventional Commits](https://www.conventionalcommits.org/) – `feat:`, `fix:`, `content:`, `docs:`, `test:`, `chore:`, `ci:`. Subject ≤ 72 chars, imperative. One feature file per `content:` commit when practical.
- PR: one OpenSpec change per PR, archived in the same PR; fill `.github/pull_request_template.md`; CI must be green before asking the owner to merge.
- Never commit `dist/`, secrets, or generated Excel files.
