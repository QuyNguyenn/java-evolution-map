---
name: add-feature
description: Add or correct one Java change (feature) in java-evolution-map content. Use when asked to add a feature, JEP, removal, default change or backport, or to fix the facts of an existing feature.
license: MIT
---

# Add or correct a feature

Read `docs/conventions/content-style.md` and `docs/domain/glossary.md` first if you have not in this session.

## Steps

1. **Check it is not already there.** `grep -ril "<jep number or keyword>" content/features`. If it exists, extend that feature (add a stage) instead of creating a new one.
2. **Collect facts from sources** (`docs/domain/sources.md`): for every stage – release, status, JEP number; for removals/defaults – the release notes entry. Write the URLs down; you will put JEP numbers in front matter. If a fact cannot be verified, leave it out.
3. **Pick the track** from `content/tracks.yml` (the OpenJDK project if there is one; otherwise the principle or continuous track that explains *why* the change exists).
4. **Scaffold** (new feature only): `npm run new-feature -- --track <track> --id <kebab-id> --version <first version>`.
5. **Fill front matter**: `title`, `short` (≤ 16 chars, plain), `summary`, every `stages` entry in ascending order, `migration`. Decide `adjust` vs `aware` with the glossary; for `adjust` set `at`, `scope`, `priority`, `action`. Add `backports` only for verified 8uXX releases with dates. Add `related` both ways when meaningful.
6. **Write the body**: `## Why` (problem → why this solution), `## Before / after` for language/API/Loom features (Java 8 vs new, compiling code, correct fence language), optional `## Notes`.
7. **Verify**: `npm run validate`, then `npm run build:site` and open `dist/index.html#<id>`: the feature appears on the right track at the right versions; the detail renders.
8. **Gate**: `npm run check`.

## Done when

- Validation and check pass; the feature shows correctly on the map and in both views.
- Every JEP number in the file was read on its JEP page in this session.
