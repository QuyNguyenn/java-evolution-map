# Proposal

## Why

A hands-on review of the live page (December 2026) found that the migration path – the page's main purpose – misleads and scatters:

- With "⚠ Migration only" on, the LTS hop summary is computed from the filtered list, so "Hop Java 8 → 11" says **"You gain (0)"**.
- "Migrating from Java 8" also triggers the search/filter reveal, which opens Java 9, 10, 11, 12, 14, 15… at once; the reader lands on Java 8 and the 8 → 11 summary is far below.
- In migration mode a change is listed under every release where it has a stage, so Java 9 shows "Applet API · Deprecated" and "Strong encapsulation · Final" without ⚠ – their adjustment belongs to another release.
- The hop summary's chips use short map labels ("Old GC combos", "Preview/Incub.") in no particular order.

## What Changes

Behaviour and presentation change of the page (not content-only); no content or schema change.

- **Migration view by LTS hop.** In the release view with "⚠ Migration only" on, changes are grouped by the LTS upgrade where they bite (8 → 11, 11 → 17, 17 → 21, 21 → 25, then anything later). Each adjustment appears once per hop whose versions include one of its `migration.at` releases, with the stage chip of that release, ordered by priority (high, medium, low). Releases outside the hop structure are not listed in this mode.
- **"Migrating from Java 8"** (and the adjustment count in the lead) opens only the 8 → 11 hop and scrolls to it; the filter reveal does not open other hops.
- **Hop summary** counts from all changes, whatever the filters, and names changes by their full titles; adjustments are ordered by priority and show it.
- The details heading and its explanation name the mode ("Migration, LTS by LTS").

No item has migration impact `adjust` (no feature content changes).

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `evolution-map`: LTS hop summary (unfiltered, full titles, priority order), Entry points by goal (opens only the first hop), new requirement Migration view by LTS hop.

## Impact

- `src/components/VersionView.tsx` (hop summary; migration grouping), `DetailsSection.tsx` (heading and expand controls for hops), `context.ts` (`startMigration`), `src/model/filter.ts` (`revealKeys` for hops) and a small pure helper for hop grouping in `src/model/` with tests.
- No new dependency.
