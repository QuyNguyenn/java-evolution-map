# Architecture

Decisions and their rationale are recorded in OpenSpec changes (`openspec/changes/archive/*/design.md`); this page is the current picture.

## Layers

```
content/  ──▶ scripts/lib/content.ts (load + JSON Schema + semantic checks)
                 │
                 ├─▶ scripts/build.ts  ── Markdown→HTML, highlight.js, esbuild bundle of src/ ──▶ dist/index.html
                 ├─▶ scripts/excel.ts  ──▶ dist/java-evolution-checklist.xlsx
                 └─▶ scripts/lib/coverage.ts ──▶ dist/coverage.md, CI step summary
```

Content never contains code; code never contains content. Adding a Java release or feature touches only `content/`.

## Data model (`src/model/types.ts`)

- **Version** – release: id, GA date, LTS, class-file major, `released | upcoming`.
- **Group → Track** – rows of the map. Groups: projects, principles, continuous.
- **Feature** – the unit. `stages[]` (version, status, jep?, note?, tentative?), `migration` (impact, at[], scope, priority, action/note), `backports[]` (8uXX + date), `related[]`, Markdown body with sections `Vì sao` (required), `Trước / sau`, `Lưu ý`.
- **Stage status → category** (`src/model/stages.ts`): 11 statuses map to 4 colours: early, preview, effective, removal.

## Page (`src/`)

- `model/` – pure functions: `layout.ts` (map geometry from data), `filter.ts`, `stages.ts`, `labels.ts`.
- `state/store.ts` – one store; components read with `useStore(store, selector)` and write with `store.set`. Accordion open state is a set of keys (`g:`, `t:`, `v:`, `f:`, `vf:`).
- `components/` – `MetroMap`, `TrackView`, `VersionView` (with derived LTS `HopSummary`), `FeatureItem`, `Toolbar`, `Disclosure`.
- Deep link: `#<feature-id>`; `selectFeature()` opens the path in the current view, scrolls the list and the map.

## Layout rules (`layout.ts`)

- x = GA date on a linear time scale (`pxPerMonth`), so gaps between releases are honest.
- Each feature occupies one lane in its track for all its stations; lanes are packed greedily by horizontal extent.
- Row height = lanes × pill height. Collapsed rows show dots.
- Backport lane sits below all groups, markers at the update's release date.

## Delivery

- GitHub Pages: `.github/workflows/pages.yml` on push to `master`.
- Claude artifact: published from `dist/index.html` by the `release` skill.
- CI: `.github/workflows/ci.yml` runs `npm run check`, OpenSpec strict validation and posts the coverage report.

## Limits to watch

- Page size (~280 KB now). Past ~2 MB consider lazy-loading feature bodies on Pages.
- Map width grows ~96 px per release; fine for many years.
