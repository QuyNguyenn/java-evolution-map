# evolution-map Specification

## Purpose

Defines how a reader explores Java's evolution in the web page: a metro map of projects over time, expandable views by project and by release, filters, feature details and deep links, all on one page.

## Requirements

### Requirement: Metro map
The page SHALL show a map whose horizontal axis is release date and whose rows are tracks grouped by group, placing one station per feature per stage version, coloured by one of four stage categories, and connecting the stations of the same feature on one lane.

#### Scenario: Multi-stage feature
- **WHEN** the reader looks at the Records feature
- **THEN** stations at 14, 15 and 16 appear on the same lane of the Amber data-oriented track, joined by a line

#### Scenario: Collapsing a track
- **WHEN** the reader clicks a track label
- **THEN** that row collapses to dots and the map becomes shorter, and clicking again restores it

### Requirement: Java 8 backport lane
The map SHALL show a lane of Java 8 update releases placed at their release dates, for features back-ported to Java 8.

#### Scenario: Container support backport
- **WHEN** a feature lists a backport to 8u191
- **THEN** a marker labelled 8u191 appears in the backport lane at October 2018

### Requirement: Two expandable views
Below the map the page SHALL offer a view by project (group → track → feature) and a view by release (version → track → feature), each node expandable and collapsible in place, with controls to expand levels, expand all and collapse all.

#### Scenario: Switching view
- **WHEN** the reader selects "Theo phiên bản"
- **THEN** releases are listed in order with their feature counts and number of required adjustments

### Requirement: LTS hop summary
In the release view each LTS release after the first SHALL show what the hop from the previous LTS delivers and which adjustments it requires, derived from feature data.

#### Scenario: Hop 17 to 21
- **WHEN** the reader opens Java 21
- **THEN** a summary lists features finalised in 18–21 and adjustment features whose `at` falls in 18–21

### Requirement: Feature details
Expanding a feature SHALL show its summary, every stage with status, JEP link and note, its migration impact, any Java 8 backports, the rationale, code examples and related features.

#### Scenario: Related navigation
- **WHEN** the reader clicks a related feature
- **THEN** that feature is selected, expanded and scrolled into view

### Requirement: Search and filters
The page SHALL filter features by free text (title, summary, body, JEP number), by group, by stage category and by "adjustment needed only"; the map SHALL dim non-matching stations and the views SHALL hide them.

#### Scenario: Migration-only filter
- **WHEN** the reader turns on "⚠ Chỉ hiện cần migrate"
- **THEN** only features with `migration.impact: adjust` remain in the views

### Requirement: Deep links
The page SHALL select, expand and scroll to the feature named by a plain `#<feature-id>` hash on load and on hash change, and SHALL update the hash when a feature is selected.

#### Scenario: Opening a link
- **WHEN** the page opens with `#strong-encapsulation`
- **THEN** that feature is expanded and in view, and its stations are highlighted on the map
