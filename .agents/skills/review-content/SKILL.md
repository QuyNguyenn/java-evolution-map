---
name: review-content
description: Fact-check and style-check java-evolution-map content (stages, JEP numbers, dates, migration impact, code examples). Use when asked to review, audit or verify content, or before releasing a large content change.
license: MIT
---

# Review content

Prefer a reviewer that did not write the content (a fresh agent or subagent), so the work is not grading itself.

## Scope

Given a list of feature ids (or a track, or a version), for each feature:

1. **Stages**: open every JEP page cited. Check number, title match, release and status (preview round, final, etc.). Check versions without JEP against the JDK project page or release notes.
2. **Migration**: is `adjust` justified (something really breaks or must be configured)? Is `at` the version where it breaks, not where the feature first appeared? Is the `action` concrete and correct?
3. **Backports**: the 8uXX release and date are documented.
4. **Code**: compiles on the stated version (paste into `jshell` or a scratch file with the target JDK if available); before/after are equivalent in behaviour; fence language correct.
5. **Style**: `docs/conventions/content-style.md` – Vietnamese prose, `short` ≤ 16 chars, no marketing, "Vì sao" explains cause.

## Output

A table: feature id · problem · evidence (URL) · fix. Apply fixes only after the owner agrees, through the `add-feature` skill; then `npm run check`.
