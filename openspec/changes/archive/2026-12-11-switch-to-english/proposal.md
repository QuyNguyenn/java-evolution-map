# Proposal

## Why

The owner wants the whole project in English: source code, documentation, git messages and branches, and the web page itself (UI and content). English makes the project usable beyond Vietnamese readers, matches the language of the sources (JEPs, release notes), and avoids mixing languages inside agent instructions.

## What Changes

- **BREAKING (content format)**: feature body sections are renamed `## Vì sao` → `## Why`, `## Trước / sau` → `## Before / after`, `## Lưu ý` → `## Notes`.
- All 118 feature files, `tracks.yml` and `versions.yml` are rewritten in English (same facts, same ids, same stages).
- UI strings, `lang` attribute, validator/scaffold messages, coverage report and Excel workbook switch to English.
- README, AGENTS.md, CLAUDE.md, docs, skills, OpenSpec config and PR template switch to English; the content style guide states English as the content language.
- Git: commit messages, branch names and PR text in English (already the case for commits/branches; the open PR description is translated).

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `content-model`: section names of the feature body change to English.
- `evolution-map`: UI labels referenced by scenarios change to English.
- `contribution-workflow`: English becomes the required language for content, code, docs and git.

## Impact

Every file under `content/`, `src/components/`, `src/model/labels.ts`, `src/model/stages.ts`, `scripts/`, `tests/`, `docs/`, `.agents/skills/` (project skills only), `README.md`, `AGENTS.md`, `CLAUDE.md`, `openspec/config.yaml`, `.github/pull_request_template.md`. Archived OpenSpec changes stay as written (history). No change to ids, so deep links keep working.
