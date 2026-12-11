# Spec Delta

## ADDED Requirements

### Requirement: Entry points by goal
The page SHALL offer, above the map, entry points for migrating from Java 8, for exploring what is new, and for looking up a change. The migration entry SHALL turn on "adjustment needed only" and show the release view with LTS hop summaries.

#### Scenario: Starting a migration
- **WHEN** a first-time reader chooses "Migrating from Java 8"
- **THEN** the release view is shown with only adjustment features, Java 11 is open with its hop summary, and the view is scrolled into sight

#### Scenario: Adjustment count in the lead
- **WHEN** the reader clicks the "41 changes need adjustment" text in the lead
- **THEN** the same migration view is shown

### Requirement: Reading guide
The page SHALL provide a reading guide, without relying on hover, that defines the four stage colours, every stage status, migration impact *adjust* and *aware*, what *preview* means for production use, and each group and track with its description.

#### Scenario: Reading on a touch screen
- **WHEN** a reader on a phone opens the reading guide
- **THEN** the description of "Loom · Concurrency" and the meaning of "Preview" are readable without hovering

### Requirement: Behaviour-change marker
Stations whose stage status is `behavior-change` or `default-change` SHALL carry a marker that distinguishes them from other stations of the same colour, and the legend SHALL explain the marker.

#### Scenario: Clock precision in Java 15
- **WHEN** the reader looks at the Java 15 station of "Higher-precision Instant.now()"
- **THEN** it shows the behaviour-change marker, and the legend explains that this kind of change alters behaviour without a code change

### Requirement: Release status in the header
The page title and lead SHALL state, from the release data and the build date, the latest released version covered and which later versions are planned.

#### Scenario: Built in December 2026
- **WHEN** the page is built on 2026-12-11 with Java 28 planned for 2027-03
- **THEN** the lead says releases up to Java 27 are covered and Java 28 is planned, and does not call 26 or 27 "direction"

### Requirement: Horizontal scroll cue
While part of the map lies beyond the right edge of the map area, the page SHALL show a visible cue that the map can be scrolled horizontally.

#### Scenario: First view on a laptop
- **WHEN** the page opens at 1024 px wide
- **THEN** a cue at the right edge of the map indicates more releases to the right, and it disappears once the reader has scrolled to the end
