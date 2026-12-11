# Tasks

## 1. Content

- [x] 1.1 Rewrite all feature files in English with sections Why / Before / after / Notes; verify `npm run validate`
- [x] 1.2 Rewrite tracks.yml and versions.yml in English; verify `npm run validate`

## 2. Code

- [x] 2.1 Section names and messages in scripts (validate, build, coverage, excel, new-feature) in English; update tests; verify `npm test`
- [x] 2.2 UI strings, labels and `lang="en"` in the page; verify in a browser with no console errors

## 3. Docs and agent layer

- [x] 3.1 README, AGENTS.md, CLAUDE.md, docs/, project skills, openspec/config.yaml, PR template in English; content style states English
- [x] 3.2 Verify no Vietnamese remains outside archived changes (`grep` for Vietnamese diacritics)

## 4. Verify and deliver

- [x] 4.1 `npm run check` and `openspec validate --all --strict` pass
- [x] 4.2 Republish the artifact; translate the PR title/description
