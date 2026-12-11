# Proposal

## Why

The owner wants to scan quickly what an upgrade from Java A to Java B requires when the goal is only that the project compiles and runs as before – not modernisation – in the style of changelogs that tag each change as new, changed, deprecated or removed. The page today offers fixed LTS hops only, names 11 stage statuses instead of a few plain kinds, and does not separate what blocks compiling or running from the rest. Default changes are the riskiest kind for this goal: code compiles and starts but behaves differently, and the quickest way to keep it running – switching the old default back – often has an expiry date (`-Djava.locale.providers=COMPAT` has no effect from Java 23; `--illegal-access=permit` stops working in 17). The data does not record these switches today.

## What Changes

Behaviour, presentation, schema and content change.

- **Schema:** optional `migration.restore` – a list of ways back to a previous default, each with the stage it undoes (`at`), where it is set (`java`, `javac`, `security`), the switch (`how`), the last release where it still works (`until`, optional) and a short `note`.
- **Content:** `restore` filled for the ten default changes whose switch was verified on the JEP or release-notes page (sources in the table below); left out where no source could be read.
- **Upgrade view:** a third view next to "By project" and "By release". The reader picks From and To (or an LTS preset) and a mode:
  - **Keep it compiling and running** (default): every adjustment due in the range, plus every default change in the range (adjust or aware – aware ones marked "Check");
  - **Everything that changed**: every change with a stage in the range.
  Changes are grouped by kind in order of risk – **Removed**, **Default changed**, **Behaviour changed**, **Deprecated**, **New** – one line each (release · kind · title · where it bites · what to do), expandable to the details. A default change shows its switch and how long it works; if it no longer works in Java B, the line says the change must be fixed instead.
- **Ways back box:** the switches for the range, grouped as JVM options, javac options and `java.security` edits, with copy buttons; switches that no longer work in Java B are listed apart. **Copy checklist** exports the plan as Markdown.
- **Start here → Migrating from Java 8** (and the adjustment count in the lead) opens the Upgrade view from 8 to the latest LTS in "Keep it compiling and running".

### Sources for `restore`

| Feature (stage) | Switch | Until | Source |
|---|---|---|---|
| cldr-locale-data (9) | `-Djava.locale.providers=COMPAT,CLDR` | 22 | JEP 252; JDK 23 release notes (JDK-8174269) |
| g1-default (9) | `-XX:+UseParallelGC` | – | JEP 248 (Parallel was the default); `java` man page (JDK 17) |
| g1-default (27) | `-XX:+UseSerialGC` | – | JEP 523 ("you can still select Serial explicitly"); `java` man page |
| properties-utf8 (9) | `-Djava.util.PropertyResourceBundle.encoding=ISO-8859-1` | – | JEP 226 |
| helpful-npe (15) | `-XX:-ShowCodeDetailsInExceptionMessages` | – | JEP 358 |
| strong-encapsulation (16) | `--illegal-access=permit` | 16 | JEP 396; JEP 403 (obsolete in 17) |
| tls-legacy-disabled (16) | remove `TLSv1`, `TLSv1.1` from `jdk.tls.disabledAlgorithms` | – | JDK 16 release notes (JDK-8202343) |
| sha1-jar-signing (18) | remove the SHA1 `SignedJAR` entries from `jdk.certpath.disabledAlgorithms` / `jdk.jar.disabledAlgorithms` | – | JDK 18 release notes (JDK-8269039) |
| utf8-default (18) | `-Dfile.encoding=COMPAT` | – | JEP 400 |
| annotation-processing (23) | `-proc:full` (javac) | – | JDK 23 release notes (JDK-8321314) |
| zgc (23) | `-XX:-ZGenerational` | 23 | JEP 474; non-generational mode removed in 24 (JEP 490, already a stage) |

Not filled (no page could be verified): pkcs12-keystore (JEP 229 names no switch), unlimited-crypto, compact-object-headers (JEP 534 page not reachable), shenandoah 28 (JEP 535 page not reachable).

No feature's `impact` changes.

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `content-model`: new requirement Ways back to a previous default.
- `evolution-map`: new requirements Upgrade view and Ways back in the Upgrade view; Entry points by goal now opens the Upgrade view.

## Impact

- `schema/feature.schema.json`, `scripts/lib/content.ts` (semantic checks), `src/model/types.ts`, `docs/conventions/content-style.md`, `docs/domain/glossary.md`.
- New `src/model/upgrade.ts` (pure plan builder) with tests; new `src/components/UpgradeView.tsx`; `Toolbar.tsx` (third view), `DetailsSection.tsx`, `context.ts` (`startMigration`), store fields `upgrade`.
- Eleven feature files gain `restore`.
