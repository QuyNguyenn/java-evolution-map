# content-model Specification

## Purpose

Defines how Java changes are recorded as data: features with per-version stages, tracks and versions, migration impact, and the validation that keeps this data consistent as new releases are added.

## Requirements

### Requirement: Feature-centric records
Each Java change SHALL be stored as exactly one feature file at `content/features/<track>/<id>.md`, whose front matter lists every stage of the feature with its Java version and status.

#### Scenario: Feature spanning several releases
- **WHEN** a feature went through preview in 14 and 15 and became final in 16
- **THEN** one file lists three stages (14 preview, 15 preview, 16 final) and no other file repeats them

#### Scenario: File location mismatch
- **WHEN** a feature's `id` differs from its file name or its `track` differs from its folder
- **THEN** validation fails and names the file

### Requirement: Referential integrity
Every reference in the content SHALL resolve: stage versions to `versions.yml`, tracks to `tracks.yml`, groups to groups, and `related` ids to existing features other than itself.

#### Scenario: Unknown version
- **WHEN** a stage names a version absent from `versions.yml`
- **THEN** validation fails with a message naming that version

### Requirement: Ordered stages
Stages of a feature SHALL be listed in ascending version order.

#### Scenario: Out-of-order stages
- **WHEN** a stage for version 8 follows a stage for version 9
- **THEN** validation fails

### Requirement: Migration impact
Every feature SHALL declare `migration.impact` as `adjust` or `aware`. An `adjust` feature SHALL also declare `scope`, `action` and `at`, where every version in `at` is one of the feature's stage versions.

#### Scenario: Adjust without timing
- **WHEN** a feature is `adjust` but has no `at`
- **THEN** validation fails

#### Scenario: Action version without stage
- **WHEN** `at` contains 11 but the feature has no stage in 11
- **THEN** validation fails

### Requirement: Required explanation
Every feature body SHALL contain a `## Why` section, and SHALL use only the sections `Why`, `Before / after` and `Notes`.

#### Scenario: Missing rationale
- **WHEN** a feature file has no `## Why` section
- **THEN** validation fails

#### Scenario: Old section name
- **WHEN** a feature file uses a section heading that is not `Why`, `Before / after` or `Notes`
- **THEN** validation fails and names the heading

### Requirement: Coverage report
The build SHALL produce a coverage report listing feature counts per version and per track and the features in language and API tracks that lack a code example.

#### Scenario: Missing example reported
- **WHEN** a core-api feature has no `## Before / after` section
- **THEN** its id appears under the missing-code list of the report
