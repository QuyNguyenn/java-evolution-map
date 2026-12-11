# Design

## Context

`MetroMap` renders a flex row: `.map-labels` (absolutely positioned labels) and `.map-scroll` (the SVG, `overflow-x: auto`). The parent `.map-body` has `max-height: 78vh; overflow-y: auto`. Because `.map-scroll` sets `overflow-x: auto`, its `overflow-y` computes to `auto` as well, and its height is capped by the flex parent; the SVG (≈1 970 px tall) therefore scrolls vertically inside `.map-scroll` while the labels stay put. That is the misalignment seen in the browser. The axis (version numbers) is drawn inside the same SVG, so it scrolls away too.

Search state lives in the store (`query`, `hiddenGroups`, `hiddenCategories`, `migrateOnly`); accordion state is `open` (keys `g:`, `t:`, `v:`, `f:`, `vf:`). The map only scrolls on `focusTick` (a selection), never on a filter change.

## Goals / Non-Goals

**Goals:** one scroll context for the map; sticky labels and axis; reveal of matches; a usable phone layout.

**Non-Goals:** redesigning the map's visual language, virtualising the SVG, changing the layout algorithm in `src/model/layout.ts`, newcomer guidance (separate change `improve-newcomer-onboarding`).

## Decisions

1. **One scroll container, sticky edges.** `.map-body` becomes the only scroller (`overflow: auto` on both axes, `max-height: 78vh`). Inside it, a CSS grid: corner cell, axis row, label column, stations. The axis row is a separate small SVG with `position: sticky; top: 0`; the label column has `position: sticky; left: 0`; the corner is sticky on both. Alternative considered: keep two scrollers and sync `scrollTop` in JS – rejected, it lags on trackpads and needs listeners on both sides.
2. **Axis drawn from the same layout.** The axis SVG uses `layout.columns` and the same width, so columns cannot drift apart. The stations SVG starts at y = `L.axisH`, so no layout constant changes and `tests/layout.test.ts` keeps passing.
3. **Reveal as a pure helper.** `revealKeys(features, state, view)` in `src/model/filter.ts` returns the accordion keys to open: feature level when ≤ 20 matches, track level otherwise. A store effect merges them into `open` when the filter changes (debounced 300 ms so typing does not thrash), and the map scrolls its container to the first matching station by release order. It does not scroll the page, so the search box keeps focus and position.
4. **Phone layout in CSS first.** Under 720 px: `.toolbar { position: static }`, filters in a `<details class="filters-fold">` labelled "Filters" (native, accessible, no state), `.map-body { max-height: none; min-height: 60vh }`. Above 720 px the `<details>` is forced open and its summary hidden, so desktop is unchanged.
5. **Backport labels.** Truncate in `src/model/labels.ts` (already has label helpers) to fit the pill width, adding "…"; the `<title>` keeps the full text. Unit-tested.
6. **View switch.** After setting `view`, scroll the views container's top into sight (`block: 'start'`) only if it is above the viewport.

## Risks / Trade-offs

- [Sticky inside a scroller behaves differently in old Safari] → `position: sticky` in an overflow container is supported in all current browsers; check in Chrome and WebKit (Playwright) before merging.
- [Auto-expanding on every keystroke could jump the page] → debounce, and only open nodes; never call `scrollIntoView` on the page for filter changes.
- [Opening many nodes on broad searches is slow] → the 20-match cap keeps expansion at track level for broad queries.
