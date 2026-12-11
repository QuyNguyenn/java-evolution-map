## MODIFIED Requirements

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
