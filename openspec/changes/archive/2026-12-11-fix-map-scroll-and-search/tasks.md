# Tasks

## 1. Map scrolling

- [x] 1.1 Make `.map-body` the single scroller and lay out corner / axis / labels / stations in a grid
- [x] 1.2 Move the axis into its own sticky SVG built from `layout.columns`; keep station y-coordinates unchanged
- [x] 1.3 Make the label column sticky on the left; keep the selection scroll (`focusTick`) working against the new scroller
- [x] 1.4 Verify in a browser at 1024×768: scroll down and right, labels and axis stay aligned

## 2. Search reveals matches

- [x] 2.1 Add `revealKeys` to `src/model/filter.ts` with unit tests (≤ 20 matches → feature level, otherwise track level; both views)
- [x] 2.2 Merge reveal keys into `open` on filter change (debounced) and scroll the map to the first matching station
- [x] 2.3 Verify "JEP 444" shows Virtual threads in the view and its station on the map

## 3. Small screens and details

- [x] 3.1 Under 720 px: static toolbar, filters in a "Filters" fold, map min-height 60vh
- [x] 3.2 Backport label truncation with "…" in `src/model/labels.ts`, with a unit test
- [x] 3.3 Bring the top of the chosen view into sight on view switch
- [x] 3.4 Verify at 390×800 (Chrome) and in WebKit (owner checked in Safari)

## 4. Done

- [x] 4.1 `npm run check` and `openspec validate --all --strict` pass
- [x] 4.2 Archive the change in the same PR
