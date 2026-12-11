# Design

## Context

Bootstrap shipped with Vietnamese content and UI. The owner decided the project language is English everywhere.

## Goals / Non-Goals

**Goals:** one language across content, UI, code, docs and git; no change to facts, ids or the data model beyond section names.

**Non-Goals:** multi-language support (i18n framework, per-locale content). If ever needed, it is a separate change.

## Decisions

1. **Translate, don't re-research.** Facts (versions, statuses, JEP numbers, dates) stay identical; only prose changes. A fact check is a separate `review-content` task.
2. **Rename section headings** to `Why`, `Before / after`, `Notes`. Validation keeps the same rules with the new names, so an old Vietnamese heading fails validation instead of silently disappearing.
3. **Keep feature ids** so deep links (`#records`) and Excel ids stay stable.
4. **Archived changes are history** and are not rewritten.

## Risks / Trade-offs

- [Translation drifts in meaning] → same author, same facts; reviewed by building and spot-reading rendered pages.
- [Owner reads Vietnamese faster] → accepted by the owner's request.
