# Design

## Context

See proposal.md. `selectFeature` opens accordion keys, bumps `focusTick` and replaces the hash; every `FeatureItem` of the selected feature highlights and scrolls (`block: 'center'`) when `focusTick` changes. Stations are focusable only in full screen (`tabIndex 0` each). Station tooltips are built in `layout.ts` from raw status codes and Markdown titles.

## Goals / Non-Goals

**Goals:** no stale selection; one precise scroll and one highlight per navigation; keyboard parity for the map; WCAG AA text contrast and a non-colour cue on stations.

**Non-Goals:** redesigning the colours (four categories stay), changing content titles (e.g. "Nashorn … removed" under Java 11 is a content wording issue for a later review), mobile gesture work.

## Decisions

1. **`focusKey` in the store** names the accordion key navigated to (`f:…`, `vf:…`, `hf:…`). `selectFeature` sets it with the key it opens (in the migration view: the hop holding the chosen release, else the first hop holding the change). `FeatureItem` highlights and scrolls only when `nodeKey === focusKey`, with `block: 'start'` and `scroll-margin-top` equal to the toolbar height. The map still highlights every station of the selected change.
2. **Clearing selection**: `openMapFull` sets `selected: null`; the reveal effect in `App` clears `selected` when the selected change no longer matches the filters.
3. **Roving focus on the map**: stations get `tabIndex -1`; the stations SVG has `tabIndex 0` and forwards focus to the first station inside the visible area (or the selected one). Arrow keys move along the DOM order of stations (track by track, by time); Enter/Space selects. In full screen with details open, ←/→ when focus is not on a station step through changes in reading order: tracks in map order, then first station by time.
4. **Overlay at Fit**: when `zoom === 'fit'` and the fit with the panel beside the map would be clamped (needed scale below the 0.3 floor), the panel is positioned over the map's right edge with a shadow and the map fits the full width.
5. **Tooltip text** from `STATUS_LABEL` and a plain title in `layout.ts` (one place, used by tooltips and `aria-label`).
6. **Colour and shape**: dark `--effective` `#2f6fd6` (white 4.81:1) and `--removal` `#c7473f` (4.77:1); light `--muted` `#5f6673` (4.94:1 on the hop panel, 5.54:1 on the page). Removal-category pills and legend swatch use a 3 px radius instead of round ends; bars likewise. Values checked with the WCAG relative-luminance formula.
7. **Immediate reveal scroll**: the reveal scroll uses `behavior: 'auto'`; selection scrolls stay smooth.

## Risks / Trade-offs

- [Square removal pills read as a different kind of element] → explained in the legend and the reading guide.
- [Roving focus is less discoverable] → `aria-label` on the stations group: "Map stations – use arrow keys to move, Enter to open".
