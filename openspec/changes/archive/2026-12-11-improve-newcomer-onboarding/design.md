# Design

## Context

The header (`App.tsx`) is static text plus a `<details>` "How to read this map". Track descriptions exist in `tracks.yml` (`why`) but are shown only as `title` tooltips. Stage statuses map to four colour categories in `src/model/stages.ts`; `behavior-change` and `default-change` both fall under `effective` (blue), the same as `final`. Release status per version comes from `versions.yml` (`status: upcoming` for 28) and the GA date.

## Goals / Non-Goals

**Goals:** a first-time reader can reach the migration view in one click and understand every colour, status and code name without hover.

**Non-Goals:** onboarding tours or pop-ups; changing the four-colour scheme; rewriting feature content; the scroll and search fixes (change `fix-map-scroll-and-search`).

## Decisions

1. **Start here as three buttons, not a tour.** Each sets store state (`migrateOnly`, `view`, `open`) and scrolls; no extra screens to dismiss. Alternative: a modal walkthrough – rejected, it blocks returning readers and needs dismissal state.
2. **Marker, not a fifth colour.** `stages.ts` keeps at most four colours by design. A small "↻"-style glyph or a notch at the pill's left edge marks `behavior-change`/`default-change`; `isSilentChange(status)` decides which statuses get it. Alternative: fifth colour – rejected, breaks the legend's four-item rule.
3. **Reading guide from data.** The guide lists groups and tracks from `tracks.yml` and statuses from `STATUS_LABEL`, so it cannot drift from the content. Short fixed text explains *adjust*/*aware* and *preview*, taken from `docs/domain/glossary.md`.
4. **Release status computed at build time.** A helper returns `{ lastReleased, planned[] }` from versions and `builtAt`; the title keeps "Java 8 → 25" (the migration target is the latest LTS) and the lead states "released up to 27, 28 planned". Alternative: hard-coded text – rejected, it goes stale with every release.
5. **Scroll cue with CSS.** A gradient overlay plus "scroll →" label at the right edge of the map scroller, hidden when `scrollLeft + clientWidth ≥ scrollWidth - 8` (one scroll listener, passive).

## Risks / Trade-offs

- [More text above the map pushes it down] → Start here is one compact row; the guide stays collapsed by default.
- [Marker could be mistaken for a warning] → legend entry with explicit wording; marker is neutral, not the ⚠ glyph.
