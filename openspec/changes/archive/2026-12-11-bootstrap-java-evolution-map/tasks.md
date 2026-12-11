# Tasks

## 1. Setup

- [x] 1.1 Initialise npm project, TypeScript, ESLint, Prettier, EditorConfig and verify `npm run typecheck` and `npm run lint` pass
- [x] 1.2 Initialise OpenSpec with Claude and universal skills and verify `openspec list` finds the root

## 2. Content model

- [x] 2.1 Write JSON Schemas for features, versions and tracks and verify `npm run validate` rejects an invalid file (tests/content.test.ts)
- [x] 2.2 Implement semantic checks (references, ordering, required sections, `migration.at`) with unit tests
- [x] 2.3 Author versions.yml (8–28), tracks.yml (3 groups, 17 tracks) and 118 feature files; verify `npm run validate` passes
- [x] 2.4 Generate the coverage report and verify `npm run coverage` lists features missing code examples

## 3. Web page

- [x] 3.1 Implement layout computation with tests for single-lane features and non-overlapping pills (tests/layout.test.ts)
- [x] 3.2 Build metro map, track view, version view with LTS hop summaries, toolbar filters and deep links; verify in a browser with no console errors
- [x] 3.3 Build pipeline to a single self-contained `dist/index.html`; verify the file opens offline

## 4. Delivery

- [x] 4.1 Generate the Excel checklist from content and verify hop counts match `migration.at`
- [x] 4.2 Add CI (check + OpenSpec validate + coverage summary) and GitHub Pages workflows
- [x] 4.3 Publish the page as a Claude artifact

## 5. Agent layer and documentation

- [x] 5.1 Write AGENTS.md, CLAUDE.md, README and docs (architecture, conventions, domain) and verify every command they mention runs
- [x] 5.2 Write skills add-feature, add-java-version, review-content, release in `.agents/skills` and link them into `.claude/skills`

## Workflow follow-up

- Archive this change so its specs become `openspec/specs/`, then open the PR.
- Owner enables GitHub Pages (Settings → Pages → Source: GitHub Actions) after merge.
