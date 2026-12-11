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
In the release view each LTS release after the first SHALL show what the hop from the previous LTS delivers and which adjustments it requires, derived from feature data. The summary SHALL count from all changes regardless of search and filters, name each change by its full title, and order the adjustments by priority from high to low. In the migration view, where the adjustments are listed right below the summary, the summary SHALL give their number per priority instead of repeating their names.

#### Scenario: Hop 17 to 21
- **WHEN** the reader opens Java 21
- **THEN** a summary lists features finalised in 18–21 and adjustment features whose `at` falls in 18–21

#### Scenario: Summary under the migration filter
- **WHEN** "⚠ Migration only" is on and the reader opens the hop Java 8 → 11
- **THEN** the summary still lists what Java 9–11 deliver, so "You gain" is not zero

#### Scenario: No repeated names in the migration view
- **WHEN** the reader opens the hop Java 8 → 11 in the migration view
- **THEN** the summary states how many adjustments of each priority follow, and each adjustment's title appears once, in the list below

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

### Requirement: Entry points by goal
The page SHALL offer, above the map, entry points for migrating from Java 8, for exploring what is new, and for looking up a change. The migration entry SHALL show the Upgrade view from Java 8 to the latest LTS in "Keep it compiling and running" and scroll it into sight.

#### Scenario: Starting a migration
- **WHEN** a first-time reader chooses "Migrating from Java 8"
- **THEN** the Upgrade view is shown from Java 8 to the latest LTS in "Keep it compiling and running", in view

#### Scenario: Adjustment count in the lead
- **WHEN** the reader clicks the "41 changes need adjustment" text in the lead
- **THEN** the same Upgrade view is shown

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

### Requirement: Shortened long gaps on the time axis
When consecutive releases are more than 12 months apart, the map SHALL draw that stretch shortened, mark it with a visible axis break labelled with the real length, and keep every other stretch proportional to time.

#### Scenario: Java 8 to 9
- **WHEN** the reader looks between the Java 8 and Java 9 columns
- **THEN** the gap is drawn about as wide as nine months, a break labelled "≈ 3.5 years" marks it, and the Java 9 to 10 gap keeps its six-month width

#### Scenario: Backport inside a shortened gap
- **WHEN** a Java 8 update falls between the Java 8 and Java 9 releases, such as 8u121 in January 2017
- **THEN** its marker sits between the Java 8 and Java 9 columns, in date order with other updates

### Requirement: One-row toolbar with a Filters control
On screens wider than 720 px the toolbar SHALL fit in one row holding the search box, the view switch, a "Filters" control and the "⚠ Migration only" toggle. The group and category filters SHALL be reached through the Filters control, which SHALL show how many filters are active.

#### Scenario: Hiding a group
- **WHEN** the reader opens Filters and turns off "Continuous improvement"
- **THEN** the Filters control shows 1 active filter and the map dims that group's stations

### Requirement: Details section
The views below the map SHALL form a section with a heading that names the current view, a one-line explanation, and the expand-groups, expand-all and collapse-all controls. The map SHALL end with a control that moves to this section.

#### Scenario: First screen on a laptop
- **WHEN** the page opens at 1440×900
- **THEN** the bottom edge of the map, with its "↓ Details" control, is visible without scrolling

#### Scenario: Switching view renames the section
- **WHEN** the reader selects "By release"
- **THEN** the section heading reads "Details by release"

### Requirement: Page footer
The page SHALL end with a footer that names the data sources with a link to the full list, states when the data was built and which releases it covers, and links to the repository, to reporting a content error and to the licence.

#### Scenario: Reporting an error
- **WHEN** the reader looks for how to report a wrong date
- **THEN** the footer offers a "Report a content error" link to the repository's issue tracker

### Requirement: Full-screen map
The map SHALL offer a full-screen mode that covers the window and keeps search, filters, the migration-only toggle, the legend, zoom and a close control within reach. Esc, the close control and the browser's Back SHALL leave it, and opening the page with `#map` SHALL start in it.

#### Scenario: Opening and leaving
- **WHEN** the reader selects "⤢ Full screen" on the map and then presses Esc
- **THEN** the map covers the window while open, and afterwards the page is back where it was with focus on the "⤢ Full screen" control

#### Scenario: Back button on a phone
- **WHEN** a phone reader opens full screen and uses the browser's Back
- **THEN** full screen closes and the page stays loaded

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

### Requirement: Migration view by LTS hop
When the release view is shown with "adjustment needed only" on, the page SHALL group adjustments by LTS hop (each LTS release from the previous one, then any later releases as a final group), list each adjustment once in every hop that contains one of its `migration.at` releases, order each hop's adjustments by priority from high to low, and list no change outside these groups.

#### Scenario: Adjustment at two releases
- **WHEN** the reader views the migration view and "Higher-precision Instant.now()" must be adjusted at Java 9 and Java 15
- **THEN** it appears once under "Java 8 → 11" with the Java 9 stage and once under "Java 11 → 17" with the Java 15 stage

#### Scenario: No unrelated entries
- **WHEN** the reader opens "Java 8 → 11" in the migration view
- **THEN** every change listed there carries the ⚠ adjustment badge, and "Applet API" is not listed there because its adjustment is due at a later release

#### Scenario: High priority first
- **WHEN** a hop contains adjustments of high and low priority
- **THEN** all high-priority adjustments are listed before the low-priority ones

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

### Requirement: Upgrade view
The page SHALL offer an Upgrade view where the reader picks a From and a To release (or an LTS preset) and a mode. In "Keep it compiling and running" it SHALL list every change with an adjustment due after From up to To, and every default change in that range whether or not it needs an adjustment; in "Everything that changed" it SHALL list every change with a stage in that range.

#### Scenario: Java 8 to 17, keep it running
- **WHEN** the reader picks From 8, To 17 and "Keep it compiling and running"
- **THEN** "Java EE & CORBA modules removed" is listed under Removed, "CLDR is the default locale data" under Default changed, and "Records" is not listed

#### Scenario: A default change that needs no adjustment
- **WHEN** the range includes Java 9 in "Keep it compiling and running"
- **THEN** "G1 is the default GC" is listed under Default changed and marked "Check"

#### Scenario: Everything that changed
- **WHEN** the reader switches to "Everything that changed" for 8 → 17
- **THEN** "Records" is listed under New

#### Scenario: Release order
- **WHEN** the reader picks a To earlier than or equal to From
- **THEN** the view asks for a later To instead of listing changes

### Requirement: Upgrade view layout
The Upgrade view SHALL group changes by kind in the order Removed, Default changed, Behaviour changed, Deprecated, New, show one line per change with the release, the kind in words, the title, where it bites and what to do, and expand a line to the change's details. Search and the group and category filters SHALL apply.

#### Scenario: Scanning a line
- **WHEN** the reader looks at the Removed group for 8 → 11
- **THEN** a line reads like "Java 11 · Removed · Java EE & CORBA modules removed · Build" followed by what to do, and selecting it opens the details

### Requirement: Ways back in the Upgrade view
For the selected range the Upgrade view SHALL show each default change's way back and how long it works, SHALL collect the ways back that still work in the To release as JVM options, javac options and `java.security` edits with a copy control, and SHALL list apart those that no longer work in the To release. The view SHALL offer the whole plan as a Markdown checklist to copy.

#### Scenario: A way back that has expired
- **WHEN** the reader upgrades from 8 to 25
- **THEN** `-Djava.locale.providers=COMPAT,CLDR` is listed as no longer working in Java 25 (last in 22), and the locale-data line says the change must be fixed

#### Scenario: A way back that still works
- **WHEN** the reader upgrades from 17 to 21
- **THEN** `-Dfile.encoding=COMPAT` appears among the JVM options to keep the old behaviour
