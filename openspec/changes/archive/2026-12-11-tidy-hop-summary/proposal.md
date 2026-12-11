# Proposal

## Why

Two leftovers from the December 2026 hands-on review:

- In the migration view, each hop shows its adjustments twice: as chips in the hop summary and, right below, as the list grouped by priority – the same 15–18 names in a row.
- At Fit, the "Backported to Java 8" lane draws its marks in the lane's own background colour, so the lane looks empty.

## What Changes

Presentation change of the page (not content-only); no content or schema change.

- In the migration view, the hop summary keeps "You gain" as chips and replaces the adjustment chips with their count per priority and a pointer to the list below ("15 changes, listed below: 5 high, 7 medium, 3 low"). The plain release view keeps the chips.
- At Fit, backport marks are drawn in the muted ink colour so the lane is visible.
- The zoom buttons no longer shrink, so "100%" is not cut at 1024 px.

No item has migration impact `adjust`.

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `evolution-map`: LTS hop summary – adjustments summarised as counts in the migration view.

## Impact

`src/components/VersionView.tsx` (`HopSummary` prop), `src/styles/app.css` (bar-mode backports). No new dependency.
