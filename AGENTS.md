# AGENTS.md

Instructions for any AI coding agent working in this repository. Humans: see README.md.

## What this project is

An interactive single-page map of how Java changed from Java 8 to 25 (plus direction for later releases), organised by OpenJDK project and by release, with each change marked as "adjust" (must change code/build/runtime when migrating) or "aware". The owner uses it to plan a Java 8 → 25 migration of an enterprise application and extends it when new Java releases ship. The owner manages at a high level: **you do the implementation, the owner approves proposals and merges PRs.**

## Map of the repository

| Path | What it holds | Who edits |
|---|---|---|
| `content/versions.yml`, `content/tracks.yml` | Releases; groups and tracks (map rows) | Agents, via skills |
| `content/features/<track>/<id>.md` | One file per Java change (front matter + Markdown) | Agents, via skills |
| `schema/*.schema.json` | Shape of content files | Only through an OpenSpec change |
| `scripts/` | validate, build (site + Excel), new-feature scaffold | Through an OpenSpec change |
| `src/` | Preact + TypeScript page (model, state, components, styles) | Through an OpenSpec change |
| `tests/` | Vitest: content, schema sync, layout | With the code they test |
| `openspec/specs/` | Living specs – the source of truth for behaviour | Only by archiving a change |
| `openspec/changes/` | Proposals in flight; `archive/` = decision history | Agents |
| `docs/` | Architecture, conventions, domain glossary, sources | Agents, with the change that needs it |
| `.agents/skills/` | Procedures (Agent Skills standard); mirrored in `.claude/skills/` | Agents |
| `dist/` | Build output (git-ignored) | Never by hand |

## Commands

```bash
npm ci                     # install
npm run validate           # schema + semantic checks on content/
npm run coverage           # validate + coverage report (gaps per version/track)
npm run new-feature -- --track <track> --id <kebab-id> [--version N]
npm run build              # dist/index.html + dist/coverage.md + dist/java-evolution-checklist.xlsx
npm run check              # validate, typecheck, lint, test, build  ← definition of done
npx openspec validate --all --strict --no-interactive
npx openspec list          # changes in flight
```

## Golden rules

1. **Read before you write.** Start every session with `openspec list` and `openspec list --specs`; read the relevant spec and `docs/` before changing anything.
2. **Never invent facts.** Every stage, JEP number, date and claim must come from a source in `docs/domain/sources.md` (openjdk.org JEP pages, `openjdk.org/projects/jdk/<N>/`, release notes). If you cannot verify a JEP number, omit `jep`; do not guess. Do not add JDK bug ids unless you opened the bug page.
3. **Content changes go through skills**: `add-feature`, `add-java-version`, `review-content`. Follow them step by step.
4. **Behaviour, convention or model changes go through OpenSpec**: propose → owner approves → apply → archive. Content-only additions use a change with `skip_specs: true`.
5. **Never edit generated output** (`dist/`, the Excel file) or `openspec/specs/` directly.
6. **English everywhere**: content, UI, code, comments, docs, specs, commit messages, branch names and PR text – see `docs/conventions/content-style.md`.
7. **Work on a branch, open a PR** to `master`; never push to `master`.

## Definition of done

- `npm run check` passes and `npx openspec validate --all --strict --no-interactive` passes, run in this session.
- The OpenSpec change for the work is archived (`openspec archive <name>`) in the same PR.
- `npm run coverage` shows no new gaps you introduced (or the PR says why).
- The PR description follows `.github/pull_request_template.md`.

## Where to read more

- Architecture and data flow: `docs/architecture.md`
- Content style (the most important convention): `docs/conventions/content-style.md`
- Code style: `docs/conventions/coding-style.md` · Git: `docs/conventions/git.md`
- Domain terms (stage statuses, impact, tracks): `docs/domain/glossary.md`
- Trusted sources: `docs/domain/sources.md`
- Behaviour contracts: `openspec/specs/*/spec.md`
