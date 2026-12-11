# Tasks

## 1. Layout

- [x] 1.1 `geometry(scale)` and scaled `computeLayout`; `MetroMap` reads sizes from the layout; tests for Fit width and no overlaps at 50 %
- [x] 1.2 Shortened labels at 50 / 75 %; bars without text below 60 %; hover tip in bar mode
- [x] 1.3 Behaviour-change ring on the station's outer corner; inline map minimum 360 px

## 2. Full screen

- [x] 2.1 Store `mapFull` and `zoom`; "⤢ Full screen" control; overlay mode with its own bar (search, Filters, Migration only, Legend, zoom, browser full screen, Close)
- [x] 2.2 `#map`, Esc, Back; focus trap, body scroll lock, focus return
- [x] 2.3 Details panel (desktop) / bottom sheet (phone) reusing the feature detail; Open in the list; ← / → navigation

## 3. Verify

- [x] 3.1 Browser check at 1440×900, 1100×670 and 390×800 against the mockup
- [x] 3.2 `npm run check` and `openspec validate --all --strict` pass; archive the change
