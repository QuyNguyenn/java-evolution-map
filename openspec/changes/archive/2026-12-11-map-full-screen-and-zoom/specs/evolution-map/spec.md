# Spec Delta

## ADDED Requirements

### Requirement: Full-screen map
The map SHALL offer a full-screen mode that covers the window and keeps search, filters, the migration-only toggle, the legend, zoom and a close control within reach. Esc, the close control and the browser's Back SHALL leave it, and opening the page with `#map` SHALL start in it.

#### Scenario: Opening and leaving
- **WHEN** the reader selects "⤢ Full screen" on the map and then presses Esc
- **THEN** the map covers the window while open, and afterwards the page is back where it was with focus on the "⤢ Full screen" control

#### Scenario: Back button on a phone
- **WHEN** a phone reader opens full screen and uses the browser's Back
- **THEN** full screen closes and the page stays loaded

### Requirement: Details beside the map
In full-screen mode, selecting a station SHALL show that change's details next to the map on wide screens and in a bottom sheet on screens 720 px wide or narrower, without leaving full screen, and SHALL offer to open the change in the list.

#### Scenario: Reading a change in full screen
- **WHEN** the reader clicks the Java 15 station of "Higher-precision Instant.now()" in full screen
- **THEN** its summary, stages, migration impact and rationale appear beside the map and the station stays highlighted

#### Scenario: Back to the list
- **WHEN** the reader chooses "Open in the list" in the details
- **THEN** full screen closes and that change is expanded and in view in the list

### Requirement: Map zoom levels
In full-screen mode the map SHALL offer the zoom levels Fit, 50%, 75% and 100%. Fit SHALL show every release in the data within the available width, drawing stations as unnamed bars whose names appear on hover or focus.

#### Scenario: Whole history at a glance
- **WHEN** the reader chooses Fit on a 1440 px wide window
- **THEN** the columns from Java 8 to Java 28 are all visible without horizontal scrolling

#### Scenario: Stepping the zoom
- **WHEN** the reader presses "+" at Fit on a 1100 px wide window
- **THEN** the zoom becomes 50%, and station names are shortened with "…" where they do not fit

#### Scenario: No level below Fit
- **WHEN** Fit is already wider than 50% because the window is wide
- **THEN** the zoom offers only Fit and the levels above it
