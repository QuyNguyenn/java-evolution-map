# Proposal

## Why

A browser review of the live page (December 2026, 1024×768 and 390×800) found four usability defects. The worst: scrolling vertically inside the map moves the stations but not the track names, so labels end up next to the wrong rows, and the release axis scrolls out of sight. Search dims non-matching stations but never brings a match into view, and on a phone the sticky toolbar leaves a strip of about 100 px for the map.

## What Changes

Behaviour change of the page (not content-only); no content or schema change.

- The track names and the release axis stay aligned with the stations and stay visible whatever direction the map is scrolled.
- When a search or filter is active, matching features are revealed: the views expand to show them and the map scrolls to the first match.
- On narrow screens (≤ 720 px) the toolbar no longer sticks to the top, the filters fold behind a "Filters" button, and the map keeps a usable height.
- Labels in the Java 8 backport lane that do not fit end with "…" instead of being cut mid-word.
- Switching between "By project" and "By release" brings the top of the chosen view into sight.

No item has migration impact `adjust` (this change touches no feature content).

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `evolution-map`: map orientation while scrolling (new), search reveals matches, small-screen layout (new), backport label truncation, view switch position.

## Impact

- `src/components/MetroMap.tsx`, `Toolbar.tsx`, `App.tsx`, `TrackView.tsx`, `VersionView.tsx`; `src/styles/app.css`.
- Possibly a small helper in `src/model/` for "which accordion nodes contain the matches" (unit-tested).
- `tests/`: new tests for the reveal helper and for label truncation; layout tests unchanged.
- No new dependency; single-file build size roughly unchanged.
