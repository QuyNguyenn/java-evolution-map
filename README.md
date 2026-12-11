# java-evolution-map

An interactive map of how Java changed from **Java 8 to Java 25** (plus direction for 26–28), organised by **OpenJDK project** (Amber, Loom, Panama, Valhalla, Leyden, Jigsaw), **guiding principle** and **continuous improvement**. Every change is marked either *adjust* (something must change when migrating) or *aware*.

- **Web page:** GitHub Pages (once enabled, see below) – one self-contained HTML file that works offline.
- **Excel checklist:** generated from the same content (`dist/java-evolution-checklist.xlsx`).

## Quick start

```bash
npm ci
npm run build        # dist/index.html, dist/java-evolution-checklist.xlsx, dist/coverage.md
open dist/index.html
```

## Layout

```
content/   data: versions.yml, tracks.yml, features/<track>/<id>.md
schema/    JSON Schemas for the content
src/       the page (Preact + TypeScript)
scripts/   validate, build, excel, new-feature
tests/     Vitest
openspec/  specs (source of truth for behaviour) and changes (decision history)
docs/      architecture, conventions, glossary, sources
.agents/   skills for AI agents (Agent Skills standard)
```

## Working with AI agents

The repository is designed to be implemented by agents while the owner manages at a high level. Agents start from [`AGENTS.md`](AGENTS.md). A typical request in a new conversation:

> "Add Java 26 to java-evolution-map."

The agent follows the `add-java-version` skill: it opens an OpenSpec change (you approve the proposal) → updates the content → runs `npm run check` → opens a PR (you merge).

## Enable GitHub Pages (once)

Settings → Pages → Build and deployment → Source: **GitHub Actions**. Every merge to `master` then runs the `Deploy to GitHub Pages` workflow.

## License

MIT
