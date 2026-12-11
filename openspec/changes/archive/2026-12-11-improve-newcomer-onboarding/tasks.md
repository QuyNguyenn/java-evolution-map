# Tasks

## 1. Entry points

- [x] 1.1 Add the "Start here" row with three entry points in `App.tsx`; migration entry sets migrate-only, release view, opens Java 11 hop
- [x] 1.2 Make the adjustment count in the lead start the migration path
- [x] 1.3 Let the "Look something up" entry focus the search box

## 2. Understanding the map

- [x] 2.1 Reading guide built from `tracks.yml`, `STATUS_LABEL` and the glossary (adjust/aware, preview)
- [x] 2.2 `isSilentChange` in `src/model/stages.ts` with a unit test; draw the marker on those stations; add it to the legend
- [x] 2.3 Release-status helper (latest released, planned) with a unit test; use it in the title and lead
- [x] 2.4 Horizontal scroll cue on the map that hides at the right end

## 3. Verify

- [x] 3.1 Browser check as a first-time reader at 1024×768 and 390×800
- [x] 3.2 `npm run check` and `openspec validate --all --strict` pass
- [x] 3.3 Archive the change in the same PR
