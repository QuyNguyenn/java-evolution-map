# Tasks

## 1. Model

- [ ] 1.1 `hopsOf` in `src/model/hops.ts` with tests (Instant.now() in 8→11 and 11→17; Applet not in 8→11; priority order; group after the last LTS only when needed)
- [ ] 1.2 `revealKeys` maps to `h:` / `hf:` keys in migration mode; tests

## 2. Views

- [ ] 2.1 `HopView` in the release view when Migration only is on; entries with the stage chip of their hop's release
- [ ] 2.2 Unfiltered hop summary with full titles and priority order
- [ ] 2.3 Details heading, explanation and "Expand hops" in migration mode
- [ ] 2.4 `startMigration` opens only the first hop, skips the next reveal, scrolls to it

## 3. Verify

- [ ] 3.1 Browser check: Start here → 8→11 open and in view, nothing else open; "You gain" non-zero; no entry without ⚠
- [ ] 3.2 `npm run check` and `openspec validate --all --strict` pass; archive the change
