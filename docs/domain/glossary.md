# Glossary

## Stage statuses (`stages[].status`) and map categories

| Status | Meaning | Category (colour) |
|---|---|---|
| `incubator` | API in a `jdk.incubator.*` module (JEP 11); may change or disappear | early |
| `experimental` | VM feature behind `-XX:+UnlockExperimentalVMOptions` | early |
| `preview` | Language/API feature behind `--enable-preview` (JEP 12); may change between rounds or be withdrawn | preview |
| `final` | Permanent part of Java SE / JDK | effective |
| `default-change` | A default value or default component changed (GC, charset, locale data…) | effective |
| `behavior-change` | Existing code behaves differently without an API change | effective |
| `ecosystem` | Not a JDK change but a platform-level event that affects migration (framework baselines, licensing) | effective |
| `deprecated` | Marked `@Deprecated` | removal |
| `deprecated-for-removal` | `@Deprecated(forRemoval = true)` – will be removed | removal |
| `removed` | Gone from the JDK (or permanently disabled) | removal |
| `withdrawn` | A preview feature taken out before finalisation | removal |

## Migration impact

- **adjust** – upgrading past one of the versions in `migration.at` requires a change in source code, build/dependencies, JVM flags/runtime config, or tests (`scope`).
- **aware** – no change required; new capability to adopt later or behaviour worth knowing.

## Groups and tracks

- **OpenJDK projects** – long-running projects delivering in stages: Amber (language), Loom (concurrency), Panama (native interop, SIMD), Valhalla (value types), Leyden & Lilliput (startup, footprint), Jigsaw (modules).
- **Guiding principles** – cross-cutting directions: Integrity by default, legacy cleanup, modern defaults.
- **Continuous improvement** – steady improvements without a named project: GC & runtime, core API, tooling, security, observability, platform & release.

## Other terms

- **LTS hop** – upgrade between consecutive LTS releases (8→11, 11→17, 17→21, 21→25).
- **Backport** – a change also shipped in a Java 8 update release (8uXX), so it may already affect a "Java 8" application.
- **Class file major version** – bytecode format version (8 = 52 … 25 = 69); tools reading bytecode must support the target.

## Way back (`migration.restore`)

A switch that brings a previous default back – a JVM option (`java`), a compiler option (`javac`) or a `java.security` edit (`security`). It is a temporary measure to keep an application running during an upgrade; `until` names the last release where it still works. The Upgrade view lists ways back for the chosen range and marks those that no longer work in the target release.

## Change kinds (Upgrade view)

Derived from stage statuses: **Removed** (removed, withdrawn), **Default changed** (default-change), **Behaviour changed** (behavior-change, ecosystem), **Deprecated** (deprecated, deprecated-for-removal), **New** (final, preview, incubator, experimental).

