# site-delivery Specification

## Purpose

Defines what the build produces from the content and where it is published, so the same data reaches readers as a web page and as a migration checklist.

## Requirements

### Requirement: Self-contained page
The build SHALL produce `dist/index.html` as one file containing all styles, scripts and data, with Markdown and code highlighting already rendered, requiring no network access.

#### Scenario: Offline open
- **WHEN** `dist/index.html` is opened from disk without network
- **THEN** the map, views and feature details all work

### Requirement: Build refuses invalid content
The build SHALL fail without writing output when content validation reports any problem.

#### Scenario: Broken reference
- **WHEN** a feature references an unknown track
- **THEN** `npm run build` exits non-zero and lists the problem

### Requirement: Derived Excel checklist
The build SHALL produce an Excel workbook from the same content, with a checklist per LTS hop built from `migration.at`, a sheet of all changes and a sheet of releases.

#### Scenario: Checklist row placement
- **WHEN** a feature has `at: [16, 17]`
- **THEN** it appears in the 11 → 17 hop of the checklist twice, once per version

### Requirement: Continuous integration
Every pull request and every push to `master` SHALL run content validation, type checking, linting, unit tests, the build and OpenSpec validation, and SHALL fail on any error.

#### Scenario: Failing test
- **WHEN** a pull request breaks a unit test
- **THEN** the CI check fails

### Requirement: Publication
Every push to `master` SHALL deploy `dist/` to GitHub Pages; the page MAY additionally be published as a Claude artifact by an agent.

#### Scenario: Merge to master
- **WHEN** a pull request is merged
- **THEN** the Pages workflow builds and deploys the new site
