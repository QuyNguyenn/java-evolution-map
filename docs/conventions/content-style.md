# Content style

The content is the product. These rules keep 100+ files written by different agents consistent. Rules a machine can check are enforced by `npm run validate`; the rest are listed here.

## Language

- Vietnamese prose; keep established technical terms in English (record, preview, virtual thread, classpath, GC…).
- Plain, precise sentences. No marketing ("tuyệt vời", "mạnh mẽ"). Explain cause and effect.

## Facts and sources (non-negotiable)

- Every stage (version + status + JEP) must match the JEP page or `openjdk.org/projects/jdk/<N>/`.
- **Never guess a JEP number.** If unsure, omit `jep` and add a `note`. Never add JDK bug ids you did not open.
- Dates of releases come from the JDK project page or the GA announcement.
- Future releases: `status: upcoming` in `versions.yml`; future stages carry `tentative: true` unless the JEP is Targeted/Integrated.
- Mark uncertainty in words ("dự kiến") rather than stating it as fact.

## Front matter

| Field | Rule |
|---|---|
| `id` | kebab-case, describes the change, stable forever (it is the deep link) |
| `title` | ≤ 90 chars, Vietnamese, may contain inline code |
| `short` | ≤ 16 chars, plain text (no Markdown) – the map label |
| `summary` | one sentence, ≤ 220 chars, what changed (not why) |
| `stages` | ascending by version; one entry per preview round; `note` ≤ 80 chars |
| `migration.impact` | `adjust` only if code/build/runtime/test must change when upgrading past `at`; otherwise `aware` |
| `migration.at` | versions where the action becomes necessary (drives hop summaries and Excel) |
| `migration.priority` | high = common & breaks build/startup; medium = specific situations; low = rare or warning only |
| `migration.action` | imperative, concrete: what to change and how, ≤ 400 chars |
| `related` | only real dependencies or successors, both directions where meaningful |

## Body sections

- `## Vì sao` (required): the problem before the change, then why this solution. 2–5 sentences. This is the heart of the project – the reader wants the "why".
- `## Trước / sau` (expected for language, API and Loom features): `**Java 8**` block then `**Java N+**` block. Code must compile on the stated version; keep it short (≤ 15 lines each); realistic enterprise names (Order, User, Payment). Use `java`, `bash`, `xml` or `text` fences correctly – error output is `text`.
- `## Lưu ý` (optional): pitfalls, interaction with frameworks (Spring Boot, Hibernate, Lombok…), flags.

## Granularity

- One feature = one idea a reader would look up. Merge tiny API additions of the same kind (e.g. "String API mới"); split when migration impact differs.
- A preview that changed name keeps one feature (note the rename in `note`).
