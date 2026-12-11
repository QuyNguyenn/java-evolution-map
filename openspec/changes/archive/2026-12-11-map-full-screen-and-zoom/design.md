# Design

## Context

See proposal.md and the approved mockup. `computeLayout` uses the constant geometry `L`; `MetroMap` reads `L` for sizes. Selection (`selectFeature`) opens accordion nodes, bumps `focusTick` (scrolls the list) and rewrites the hash.

## Goals / Non-Goals

**Goals:** a full-screen map that works on desktop and phones, details without leaving it, and a whole-history view.

**Non-Goals:** drag-to-resize; pinch-zoom gestures; changing the inline map's layout; persisting zoom between visits.

## Decisions

1. **One map component, two modes.** `MetroMap` adds class `map--full` (fixed, inset 0, z-index above the toolbar) when `mapFull` is set in the store; the same SVG renders in both modes, so filters, search and selection stay in sync. Alternative: a second component instance – rejected, duplicate scroll and selection logic.
2. **Geometry scales with zoom.** `geometry(scale)` derives every size from `L`; at Fit (and below 50 %) it switches to bars (9 px high, 3 px gap, no text) and a 40 px axis. `computeLayout(data, collapsed, scale)` returns its geometry, and `MetroMap` reads sizes from it. Fit = available width ÷ width at 100 %, refined against the real width (pills keep a minimum gap), clamped to 0.3–1; fixed levels below Fit are not offered. Zoom only applies in full screen; the inline map is always 100 %.
3. **Labels at 50 / 75 %** are shortened with `fitLabel` to the characters that fit (`(pillW − 8) / 6`); the existing squeeze stays as a guard.
4. **Selection in full screen** sets `selected` only: no hash rewrite, no accordion changes, no list scrolling behind the overlay. "Open in the list" closes full screen, then calls the normal `selectFeature`. ← / → step through features ordered by their first station.
5. **History and focus.** Opening pushes `#map`; closing goes back if the entry is ours, else replaces the hash. `popstate` / `hashchange` close it. The overlay is a modal dialog: Tab cycles inside it, body scroll is locked, and focus returns to the opener.
6. **Browser full screen** via `Element.requestFullscreen` on the overlay, offered only when `document.fullscreenEnabled` (so not on iPhone).
7. **Hover tip in bar mode**: a small positioned label from the hovered or focused station; elsewhere the SVG `<title>` remains.

## Risks / Trade-offs

- [Overlay plus history can leave a stray `#map` entry] → closing checks whether the current entry is the one we pushed.
- [Bars are small targets] → 9 px bars with a 44 px wide hit area via transparent stroke; "+" zooms into the clicked region later if needed.
