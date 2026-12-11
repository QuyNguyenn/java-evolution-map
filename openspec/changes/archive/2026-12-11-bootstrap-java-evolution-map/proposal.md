# Proposal

## Why

The owner is preparing to migrate an enterprise application from Java 8 to Java 25 and needs a complete, navigable picture of how Java changed: not a flat list, but the OpenJDK projects behind the changes, the stages each feature went through per release, and which changes force code, build or runtime adjustments. The project must stay maintainable by AI agents across conversations, so new Java releases can be added consistently without re-deciding the architecture.

## What Changes

- Feature-centric content model: one Markdown file per feature with YAML front matter (track, stages per version, migration impact) plus `versions.yml` and `tracks.yml`; JSON Schema and semantic validation.
- Single-page web app: metro map (tracks × time), two accordion views (by project, by version), LTS hop summaries, search and filters, deep links.
- Build pipeline producing one self-contained `dist/index.html`, a coverage report and an Excel checklist derived from the same content.
- Delivery: Claude artifact (manual publish) and GitHub Pages (CI on `master`).
- Agent layer: `AGENTS.md` (canonical), `CLAUDE.md` pointer, Agent Skills for recurring procedures, conventions, OpenSpec for change tracking, CI as the hard gate.
- Initial content: 118 features from Java 8 to 25 with direction for 26–28.

## Capabilities

### New Capabilities

- `content-model`: the structure, rules and validation of the Java change data.
- `evolution-map`: how readers explore the data in the web page (map, views, filters, details, deep links).
- `site-delivery`: what the build produces and how it is published (single HTML file, Excel checklist, coverage report, Pages).
- `contribution-workflow`: how humans and agents change the project consistently (entry point, skills, gates).

### Modified Capabilities

(none – first change)

## Impact

New repository content: `content/`, `schema/`, `src/`, `scripts/`, `tests/`, `docs/`, `.agents/skills/`, `.github/workflows/`. Dependencies: Preact, esbuild, marked, highlight.js, Ajv, ExcelJS, Vitest, ESLint, Prettier, OpenSpec CLI.
