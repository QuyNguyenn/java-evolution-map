# Design

## Context

`VersionView` renders one accordion node per release (`v:<id>`) and, inside LTS releases, a `HopSummary` computed from the *filtered* list. `startMigration` sets `migrateOnly` and `view: 'version'` and opens `v:11`; the reveal effect from `fix-map-scroll-and-search` then opens every release holding a match (41 matches > 20 → release level). `revealKeys` knows only `v:` and `vf:` keys.

## Goals / Non-Goals

**Goals:** a migration reading that follows the LTS upgrades a team actually performs, with nothing unrelated in it; a truthful hop summary.

**Non-Goals:** changing the project view, content, priorities or the map; per-team checklists (the Excel checklist covers that).

## Decisions

1. **Pure grouping helper** `hopsOf(versions, features)` in `src/model/hops.ts` returns `[{ from, to, label, adjust: [{ feature, at: number[] }] }]`: LTS pairs in order, then one group "After Java <last LTS>" when any `at` lies beyond the last LTS. Adjustments sorted by priority (high → low), then title. Unit-tested on real content.
2. **Migration mode is a rendering of the release view**, not a third view: `VersionView` switches to `HopView` when `migrateOnly` is on, so the toolbar's view switch stays two-state. Accordion keys `h:<to>` and `hf:<to>:<feature>` keep open state separate from the per-release keys.
3. **Hop summary is unfiltered**: it reads `data.features`, never the visible list. Chips use the plain title (HTML title stripped of tags) and show a small priority marker for adjustments.
4. **Reveal in migration mode** maps to hop keys: `revealKeys` returns `h:` (and `hf:` when ≤ 20 matches) in this mode. `startMigration` sets state and opens only `h:<first LTS after 8>`; the reveal effect skips its next run when the change came from the entry point (a `revealSkip` flag in the store set by `startMigration`), so no other hop opens.
5. **Heading**: "Migration, LTS by LTS" with "Only what you must change, grouped by the LTS upgrade where it bites – most urgent first. Turn off ⚠ Migration only to see every release."; expand controls read "Expand hops".

## Risks / Trade-offs

- [Readers who want a non-LTS hop, e.g. 8 → 17 directly] → the hops are cumulative and in order; a direct 8 → 17 upgrade reads the first two groups. Stated in the explanation line.
- [A change listed in several hops looks duplicated] → each entry shows the release chip for that hop, which is the point: the action is due again.
