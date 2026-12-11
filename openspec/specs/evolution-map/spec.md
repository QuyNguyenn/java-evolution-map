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
The map SHALL show a lane of Java 8 update releases placed at their release dates, for features back-ported to Java 8. A marker label that does not fit SHALL end with "…", and the full text SHALL be available on hover.

#### Scenario: Container support backport
- **WHEN** a feature lists a backport to 8u191
- **THEN** a marker labelled 8u191 appears in the backport lane at October 2018

#### Scenario: Long backport label
- **WHEN** the marker text "8u121 · Serial filter" does not fit its marker
- **THEN** the marker shows a shortened label ending in "…" and hovering it shows the feature title and release

### Requirement: Two expandable views
Below the map the page SHALL offer a view by project (group → track → feature) and a view by release (version → track → feature), each node expandable and collapsible in place, with controls to expand levels, expand all and collapse all. Switching view SHALL bring the top of the chosen view into sight.

#### Scenario: Switching view
- **WHEN** the reader selects "By release"
- **THEN** releases are listed in order with their feature counts and number of required adjustments

#### Scenario: Switching view from deep in the list
- **WHEN** the reader has scrolled to the middle of the project view and selects "By release"
- **THEN** the page shows the first release of the release view, not the middle of the list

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
The page SHALL filter features by free text (title, summary, body, JEP number), by group, by stage category and by "adjustment needed only"; the map SHALL dim non-matching stations and the views SHALL hide them. When a search or filter is active, the views SHALL expand the nodes that contain matching features and the map SHALL scroll to show the first matching station.

#### Scenario: Migration-only filter
- **WHEN** the reader turns on "⚠ Migration only"
- **THEN** only features with `migration.impact: adjust` remain in the views

#### Scenario: Search reveals the match
- **WHEN** the reader types "JEP 444"
- **THEN** the Virtual threads feature is visible in the view below the map without further clicks, and its Java 21 station is inside the visible map area

#### Scenario: Many matches
- **WHEN** a search matches more than 20 features
- **THEN** the views expand only down to the track level, and the map scrolls to the first match

### Requirement: Deep links
The page SHALL select, expand and scroll to the feature named by a plain `#<feature-id>` hash on load and on hash change, and SHALL update the hash when a feature is selected.

#### Scenario: Opening a link
- **WHEN** the page opens with `#strong-encapsulation`
- **THEN** that feature is expanded and in view, and its stations are highlighted on the map

### Requirement: Map orientation while scrolling
While the reader scrolls the map in any direction, each track name SHALL stay level with its row of stations and the release axis (version numbers and dates) SHALL stay visible above the stations.

#### Scenario: Scrolling down inside the map
- **WHEN** the reader scrolls the map down until the GC & Runtime row is at the top of the map area
- **THEN** the label beside that row reads "GC & Runtime" and the version numbers are still shown above it

#### Scenario: Scrolling right inside the map
- **WHEN** the reader scrolls the map right to Java 25
- **THEN** the track names stay visible on the left

### Requirement: Small-screen layout
On screens 720 px wide or narrower the toolbar SHALL NOT stay fixed at the top, the group, category and migration filters SHALL be reachable through a single "Filters" control, and the map area SHALL be at least 60% of the screen height.

#### Scenario: Phone width
- **WHEN** the page is opened at 390×800
- **THEN** the search box and the "Filters" control fit in the first screen and at least 480 px of height shows the map
