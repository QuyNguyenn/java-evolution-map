# Spec Delta

## ADDED Requirements

### Requirement: Selection follows context
Opening the full-screen map SHALL start without a change selected, and a search or filter that hides the selected change SHALL clear the selection.

#### Scenario: Full screen after reading a change
- **WHEN** the reader has opened a change in the list and then selects "⤢ Full screen"
- **THEN** the map opens without a details panel until a station is chosen

#### Scenario: Search hides the selection
- **WHEN** a change is selected and the reader searches for "jakarta", which does not match it
- **THEN** the change is no longer highlighted on the map, and the map shows the first match

### Requirement: Navigating to a change
Going to a change from the map, a hop summary or a related link SHALL scroll its title into view just below the sticky toolbar and SHALL highlight only the place navigated to.

#### Scenario: From a hop summary
- **WHEN** the reader selects "Higher-precision Instant.now()" in the hop summary of Java 11
- **THEN** its title is fully visible below the toolbar and it is highlighted once, not again under Java 15

### Requirement: Keyboard access to the map
The map SHALL be reachable as a single keyboard stop in both the inline and the full-screen mode; arrow keys SHALL move between stations and Enter or Space SHALL open the focused station. In full screen with details open, ← and → SHALL move to the previous or next change on the same line, continuing to the neighbouring line at its ends.

#### Scenario: Tabbing into the inline map
- **WHEN** the reader tabs to the map and presses → twice, then Enter
- **THEN** focus moves over two stations and the third station's change opens

#### Scenario: Next change on the line
- **WHEN** the details of "Virtual threads" are open in full screen and the reader presses →
- **THEN** the next change on the Loom · Concurrency line opens

### Requirement: Readable and distinguishable stations
Station descriptions SHALL use status labels and plain titles. Station labels SHALL have at least 4.5:1 contrast with their fill in both themes, and deprecated or removed stations SHALL differ from other stations by shape as well as colour, as shown in the legend.

#### Scenario: Describing a station
- **WHEN** a screen reader or tooltip describes the Java 15 station of "Higher-precision Instant.now()"
- **THEN** it reads "Higher-precision Instant.now() · Java 15 · Behaviour change · …", without codes or backticks

#### Scenario: Colour-blind reading
- **WHEN** a reader who cannot tell red from blue looks at the Java 9 stations of the Jigsaw line
- **THEN** the removed "No rt.jar" station has square corners while the final stations are rounded

## MODIFIED Requirements

### Requirement: Details beside the map
In full-screen mode, selecting a station SHALL show that change's details next to the map on wide screens and in a bottom sheet on screens 720 px wide or narrower, without leaving full screen, and SHALL offer to open the change in the list. At Fit, when the panel beside the map would keep every release from fitting, the panel SHALL open over the map instead.

#### Scenario: Reading a change in full screen
- **WHEN** the reader clicks the Java 15 station of "Higher-precision Instant.now()" in full screen
- **THEN** its summary, stages, migration impact and rationale appear beside the map and the station stays highlighted

#### Scenario: Back to the list
- **WHEN** the reader chooses "Open in the list" in the details
- **THEN** full screen closes and that change is expanded and in view in the list

#### Scenario: Details at Fit on a small laptop
- **WHEN** the window is 1024 px wide, the zoom is Fit and the reader opens a station's details
- **THEN** the map still shows every release from Java 8 to 28 and the details panel lies over its right side
