# Design

## Context

See proposal.md – Why. Constraints: the page must run as a single file inside a Claude artifact (no network, inline scripts only) and on GitHub Pages; the owner manages at a high level and agents do the implementation, possibly in different conversations and with different tools.

## Goals / Non-Goals

**Goals:**
- Adding a Java release or a feature is a content-only change (no UI or layout code).
- Every rule an agent might break is checked by a machine (schema, semantic checks, tests, CI).
- Knowledge needed to continue the work lives in the repository, in tool-neutral formats.

**Non-Goals:**
- Listing every bug fix or CVE; Java 8 update releases appear only as notable backports.
- A backend, accounts or persisted user state.
- Translating content to languages other than Vietnamese (UI strings are few and centralised).

## Decisions

1. **Feature is the unit, versions are references.** A feature lists its stages (`version`, `status`, `jep`). Organising by version would duplicate multi-release features (records: 14, 15, 16). The map and both accordion views are derived from this one model.
2. **Markdown + YAML front matter, one file per feature.** Content is mostly prose and code; JSON would need escaping and produce unreadable diffs. One file per feature keeps PRs small and conflict-free. Alternative rejected: one big JSON/YAML file.
3. **`migration.at` states when action becomes necessary.** Deriving it from stages was wrong (e.g. ZGC's 21 stage is a new feature; the action is needed at 24). LTS hop summaries and the Excel checklist read `at`.
4. **Four stage categories.** Eleven statuses map to early / preview / effective / removal so the legend stays readable.
5. **Layout computed from data.** x = GA date (true time scale, so the 3.5-year 8→9 gap is visible); each feature keeps one lane, lanes packed greedily by horizontal extent. No hand coordinates.
6. **Preact + TypeScript + esbuild, inlined at build time.** Vanilla JS gets tangled with map/accordion/filter state sync; React is heavy for a single file. Markdown rendering and syntax highlighting run at build time so the page has no runtime parser and no CDN dependency.
7. **Unidirectional state.** One store; components read with selectors and change state through `store.set`. Accordion open state is a set of keys, so "expand all", deep links and map selection all manipulate the same data.
8. **Deep links use a plain `#<feature-id>`.** Artifact hosts pass only plain hashes.
9. **Excel is derived output.** Generated from content by the build; never edited by hand.
10. **Agent layer on open standards.** AGENTS.md (Agentic AI Foundation), Agent Skills (`.agents/skills`, mirrored to `.claude/skills` via symlinks), OpenSpec for proposals/specs/archive. Claude-specific files only point to the neutral ones.

## Risks / Trade-offs

- [Facts go stale or are wrong] → content style requires a source per fact; `review-content` skill; JEP numbers never invented; JDK bug ids avoided unless verified.
- [Single file grows large] → currently ~280 KB; if it passes ~2 MB, split data and load lazily (GitHub Pages) while keeping the artifact build single-file.
- [Preview features churn] → stages record every round; `preview-mechanism` feature explains the risk.
- [Spec drift] → OpenSpec validate runs in CI; changes are archived into `openspec/specs` before merge.
