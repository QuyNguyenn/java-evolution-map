# Proposal

## Why

A UI review of the live page (December 2026) found that spacing, sizes and type follow no shared scale (seven different gaps between page blocks, seven font sizes, an undefined `--radius` that leaves panels square next to round chips), that the map and toolbar fill the first screen so readers do not see the details below, and that the 3.5-year gap between Java 8 and 9 leaves a quarter of the map empty. The owner approved a mockup of the refined layout: https://claude.ai/artifact/ENiVUYiwnQHYdAsLBw4nnx

## What Changes

Behaviour and presentation change of the page (not content-only); no content or schema change.

- Design tokens in CSS: one spacing scale (4/8/12/16/24/32/48), one type scale (12/14/16/20/28, 11 for station labels), radius 8 for panels and inputs, 999 for chips; controls 36 px (44 px on phones); reading text at most 680 px wide.
- Header: shorter lead; "Start here" as an overline above the three entry cards, aligned to the page edge; the reading guide toggled from a link in that row. Phones get a one-sentence lead and a stacked entry list.
- Toolbar in one row: search, view switch, a "Filters" control showing how many filters are on (group and category filters move into its panel), "⚠ Migration only".
- Map: legend on one line (behind a "Legend" control on phones), track names aligned to their first lane, station labels at 11 px, map height about half the screen, no scroll trapping, and a "↓ Details" bar at its bottom edge.
- Time axis: a gap of more than 12 months between consecutive releases (only Java 8 → 9 today) is drawn shortened, with a visible break labelled with its real length.
- Details section with a heading ("Details by project" / "Details by release"), a one-line explanation and its own Expand / Collapse controls (moved out of the toolbar); clearer heading hierarchy inside a feature.
- Footer with three parts: sources, last update and release status, project links (GitHub, report a content error, licence).

No item has migration impact `adjust` (no feature content changes).

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `evolution-map`: shortened long gaps on the time axis, one-row toolbar with a Filters control, details section with heading and controls, structured footer, first screen shows that details follow.

## Impact

- `src/styles/app.css` (tokens, nearly every rule's spacing and type), `src/components/App.tsx`, `Toolbar.tsx`, `MetroMap.tsx`, `TrackView.tsx`, `VersionView.tsx`, `ReadingGuide.tsx`, new `Footer.tsx` / `DetailsSection.tsx` as needed.
- `src/model/layout.ts`: piecewise time axis with breaks; `tests/layout.test.ts` gains break tests.
- No new dependency.
