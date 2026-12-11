# Proposal

## Why

On a 13–14" laptop the inline map gets its 320 px minimum: about four of seventeen lines are visible, and only releases 8–18 fit across. The inline height is kept low on purpose so the first screen shows that details follow, so the map needs a separate place to be explored. The owner approved a mockup of a full-screen map with details beside it and zoom levels including a whole-history "Fit" view: https://claude.ai/artifact/ENiVUYiwnQHYdAsLBw4nnx (row "Map full screen and zoom").

## What Changes

Behaviour and presentation change of the page (not content-only); no content or schema change.

- A "⤢ Full screen" control on the map opens the map over the whole window, with its own bar: search, Filters, ⚠ Migration only, Legend, zoom (− / Fit / 100% / +), browser full screen where supported, and Close. Esc, Close and the browser's Back leave it; `#map` opens it.
- In full screen, clicking a station opens that change's details beside the map (desktop) or in a sheet from the bottom (phones), without leaving full screen; "Open in the list" leaves full screen at that change. ← / → move to the previous / next change.
- Zoom levels Fit, 50%, 75% and 100%. Fit draws every release from 8 to 28 in the available width as small bars without names; names show on hover. At 50% and 75% names are shortened with "…".
- The inline map keeps its compact height (minimum raised from 320 to 360 px); no drag-to-resize.
- The behaviour-change ring moves to the station's outer corner so it no longer covers the label.

No item has migration impact `adjust` (no feature content changes).

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `evolution-map`: new requirements for the full-screen map, details beside the map, and zoom levels.

## Impact

- `src/model/layout.ts`: geometry scaled by zoom (bars below 60%), returned with the layout; tests for scaled layouts.
- `src/components/MetroMap.tsx` (full-screen mode, bar, zoom, hover tip), new `MapDetails.tsx`, `FiltersControl` extracted from `Toolbar.tsx`, `FeatureItem.tsx` exports its detail body; `context.ts` selection in full screen; `src/state/store.ts` (`mapFull`, `zoom`); `src/styles/app.css`.
