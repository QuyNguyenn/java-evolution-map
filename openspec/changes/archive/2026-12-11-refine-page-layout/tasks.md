# Tasks

## 1. Tokens and page frame

- [x] 1.1 Declare spacing, type, radius, control-height and reading-width tokens; move existing rules onto them
- [x] 1.2 Header: shorter lead (phone: one sentence), Start here overline and aligned cards, reading guide toggled from the row
- [x] 1.3 Footer component: sources, update and release status, project links

## 2. Toolbar and details section

- [x] 2.1 One-row toolbar; Filters control with active count and panel (Migration only inside it on phones)
- [x] 2.2 Details section: heading by view, explanation, expand controls moved from the toolbar; heading hierarchy inside a feature

## 3. Map

- [x] 3.1 Piecewise time axis with breaks in `layout.ts`, drawn as a labelled hatched band; tests for the 8→9 break and the 8u121 backport
- [x] 3.2 One-line legend (Legend control on phones), labels aligned to the first lane, 11 px station labels, map height, no scroll trapping, "↓ Details" bar
- [x] 3.3 Update the reading guide text about the time axis

## 4. Verify

- [x] 4.1 Browser check against the mockup at 1440×900 and 390×800 (first screen shows the Details bar)
- [x] 4.2 `npm run check` and `openspec validate --all --strict` pass; archive the change
