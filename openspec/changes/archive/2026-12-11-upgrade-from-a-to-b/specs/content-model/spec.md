# Spec Delta

## ADDED Requirements

### Requirement: Ways back to a previous default
A feature MAY list in `migration.restore` the ways to get a previous default back. Each entry SHALL name the stage it undoes (`at`, one of the feature's stage versions), where the switch is set (`java`, `javac` or `security`), the switch itself (`how`), and MAY give the last release where it still works (`until`, not earlier than `at`) and a short note. Validation SHALL reject entries whose `at` is not a stage version or whose `until` is earlier than `at`.

#### Scenario: Locale data
- **WHEN** `cldr-locale-data` lists `{ at: 9, where: java, how: "-Djava.locale.providers=COMPAT,CLDR", until: 22 }`
- **THEN** validation passes, and the page can say that this switch no longer works from Java 23

#### Scenario: Switch for a stage that does not exist
- **WHEN** a feature lists a restore entry with `at: 12` but has no stage in Java 12
- **THEN** `npm run validate` fails and names the feature and the entry
