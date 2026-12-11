# Proposal

## Why

Groups 2 and 3 of the December 2026 hands-on review of the live page (group 1 was `migration-by-lts-hop`). The owner asked to proceed with them in chat after reading the review.

- **State and navigation:** an earlier selection follows the reader into full screen (the details panel opens by itself) and stays drawn on the map after a search; jumping to a change from a hop summary scrolls its title under the sticky toolbar and highlights it in two releases; at 1024 px "Fit" cannot fit while the details panel is open; ← / → jump between unrelated lines; once, a search left the map on an earlier selection instead of the match.
- **Access and colour:** tooltips and screen-reader names show raw codes ("behavior-change", backticks); inline map stations cannot be reached with the keyboard; white 11 px labels on blue and red stations in the dark theme are 3.6–3.7:1 (WCAG AA needs 4.5:1); red and blue stations differ only by hue (lightness ratio 1.05); grey text on the light hop panel is 4.1:1.

## What Changes

Behaviour and presentation change of the page (not content-only); no content or schema change.

- Selection follows context: opening full screen starts without details; a search or filter that hides the selected change clears the selection.
- Going to a change scrolls its title just below the toolbar and highlights only the place navigated to.
- At Fit, when the details panel would keep the whole history from fitting, the panel opens over the map instead of beside it.
- ← / → move along the selected change's line (track) in reading order.
- The map is one keyboard stop in both modes: arrow keys move between stations, Enter or Space opens one.
- Station descriptions (tooltips, accessible names) use status labels and plain titles.
- Dark-theme station fills darkened so labels reach 4.5:1; deprecated and removed stations get square corners (shape, not only colour), shown in the legend; light-theme muted grey darkened to reach 4.5:1 on panels.
- The map's scroll to a search match is immediate, so another scroll cannot cut it short.

No item has migration impact `adjust` (no feature content changes).

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `evolution-map`: new requirements for selection context, navigating to a change, keyboard access to the map, readable and distinguishable stations; Details beside the map gains the overlay at Fit.

## Impact

- `src/components/context.ts` (selection, scroll target), `MetroMap.tsx` (roving focus, arrows, overlay at Fit, immediate reveal scroll), `FeatureItem.tsx` (scroll target, single highlight), `App.tsx` (clear hidden selection), `src/model/layout.ts` (tooltip text), `src/styles/app.css` (tokens, square removal stations, overlay panel), store field `focusKey`.
- Tests for tooltip text and reading order.
