# Proposal

## Why

Read as a first-time visitor, the page does not answer "where do I start?". Its main audience – a team migrating from Java 8 – has no obvious path: "⚠ Migration only" is one of eleven identical chips, the "41 changes ⚠" in the lead is not clickable, and OpenJDK code names and stage statuses are explained only in hover tooltips (unreadable on touch screens). The lead also still says "direction for 26–28" although 26 and 27 have shipped.

## What Changes

Behaviour and presentation change of the page (not content-only); no schema change.

- A "Start here" block with three entry points: *Migrating from Java 8* (turns on migration-only, opens the release view with the LTS hop summaries), *What's new in Java* (goes to the map), *Look something up* (focuses search).
- The "N changes need adjustment" count in the lead becomes a link that starts the migration path.
- "How to read this map" becomes a reading guide that also defines the four colours, the stage statuses, *adjust* vs *aware*, what *preview* means for production, and each OpenJDK project and guiding principle (from `tracks.yml`), readable without hover.
- Stations whose status is `behavior-change` or `default-change` get a distinct marker, explained in the legend, because they change behaviour without a code change.
- The title and lead derive release status from the data: released up to the latest GA before the build date, planned releases named as planned.
- A cue that the map scrolls horizontally (edge fade and a "scroll →" hint) while more of the map lies to the right.

No item has migration impact `adjust` (no feature content changes).

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `evolution-map`: new requirements for entry points, reading guide, behaviour-change marker, release status in the header and the horizontal-scroll cue.

## Impact

- `src/components/App.tsx` (header, Start here, guide), `MetroMap.tsx` (marker, legend, scroll cue), `Toolbar.tsx` (focus hook); `src/styles/app.css`.
- `src/model/stages.ts`: a helper telling which statuses get the marker; `src/model/` helper for "released vs planned" from `versions.yml` and the build date. Both unit-tested.
- Reads existing `tracks.yml` descriptions; no content or schema change.
- Independent of `fix-map-scroll-and-search`, but best applied after it (both touch `MetroMap.tsx` and the toolbar).
