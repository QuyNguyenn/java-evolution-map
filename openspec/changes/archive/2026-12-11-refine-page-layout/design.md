# Design

## Context

See proposal.md. The approved mockup (Design canvas, three artboards: desktop 1440, phone 390, tokens) is the visual reference. Current CSS hard-codes sizes per rule; `var(--radius)` is used in nine rules but never declared.

## Goals / Non-Goals

**Goals:** one token set used everywhere; the first screen shows that details follow; the map uses its width for releases rather than for the 2014–2017 gap.

**Non-Goals:** a light/dark redesign (colour tokens stay), new content, changing the four-colour scheme, virtualising the map.

## Decisions

1. **Tokens as CSS custom properties** on `:root`: `--s-1..--s-7` (4…48), `--fs-xs..--fs-xl` (12…28), `--radius: 8px`, `--control-h: 36px` (44 px under 720 px), `--read-w: 680px`. Rules reference tokens only; a lint-free grep for `font-size: 13` etc. in review keeps it honest. Alternative: a CSS-in-JS theme – rejected, the page is plain CSS by design (`docs/architecture.md`).
2. **Piecewise time axis.** `computeLayout` builds knots at each GA date; a stretch longer than `BREAK_AFTER_MONTHS = 12` gets `L.breakW = 144` px (nine months) and a `breaks[]` entry `{x1, x2, label}`; `xOfDate` interpolates between knots, so backports inside the stretch keep date order. The axis draws a hatched band and the label; stations and links are unaffected. Alternative: drop Java 8's column – rejected, Java 8 is the migration baseline.
3. **Filters panel in the toolbar.** A button toggles a full-width panel under the toolbar row (component state, closes on Escape); on phones the "⚠ Migration only" toggle moves into the panel. Replaces the `<details>` fold from `fix-map-scroll-and-search` so desktop and phone share one control.
4. **Details section component** wraps the view: heading from the view, explanation line, and the three expand controls moved from the toolbar. The map's bottom bar is an `<a href="#details">`.
5. **Map height** `max-height: clamp(320px, 48vh, 640px)` on desktop; phones keep the 60vh minimum from the previous change. `overscroll-behavior: contain` is removed so wheel scrolling continues to the page at the map's ends.
6. **Station labels 11 px.** Measured against the longest `short` labels; if any overflows the 90 px pill, the pill width grows to fit the longest label and the column spacing rule (`pillW + 6`) follows.
7. **Footer component** reads `builtAt` and `releaseStatus`; links: `docs/domain/sources.md` on GitHub, `/issues/new`, `LICENSE`.

## Risks / Trade-offs

- [A shortened axis could mislead about time] → labelled break, explained in the reading guide.
- [Wider pills widen the map] → only if 11 px labels do not fit; measured before deciding.
