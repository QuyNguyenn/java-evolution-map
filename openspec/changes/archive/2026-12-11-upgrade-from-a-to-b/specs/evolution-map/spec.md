# Spec Delta

## ADDED Requirements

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

## MODIFIED Requirements

### Requirement: Entry points by goal
The page SHALL offer, above the map, entry points for migrating from Java 8, for exploring what is new, and for looking up a change. The migration entry SHALL show the Upgrade view from Java 8 to the latest LTS in "Keep it compiling and running" and scroll it into sight.

#### Scenario: Starting a migration
- **WHEN** a first-time reader chooses "Migrating from Java 8"
- **THEN** the Upgrade view is shown from Java 8 to the latest LTS in "Keep it compiling and running", in view

#### Scenario: Adjustment count in the lead
- **WHEN** the reader clicks the "41 changes need adjustment" text in the lead
- **THEN** the same Upgrade view is shown
