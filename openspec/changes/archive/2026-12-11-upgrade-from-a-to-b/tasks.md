# Tasks

## 1. Schema and content

- [x] 1.1 `migration.restore` in the schema, types, semantic checks, content-style and glossary
- [x] 1.2 Fill `restore` for the eleven verified entries (sources in proposal.md)

## 2. Model

- [x] 2.1 `upgradePlan(data, from, to, mode)` in `src/model/upgrade.ts`: kinds, keep-running lens, ways back split by `where` and expiry, Markdown checklist; tests for the spec scenarios

## 3. View

- [x] 3.1 Third view "Upgrade" with From / To, LTS presets and mode; grouped one-line rows expanding to details
- [x] 3.2 Ways back box with copy controls; expired switches apart; Copy checklist
- [x] 3.3 Start here and the lead's adjustment count open the Upgrade view 8 → latest LTS

## 4. Verify

- [x] 4.1 Browser check of the spec scenarios at 1024×768 and 390×844
- [x] 4.2 `npm run check` and `openspec validate --all --strict` pass; archive the change
