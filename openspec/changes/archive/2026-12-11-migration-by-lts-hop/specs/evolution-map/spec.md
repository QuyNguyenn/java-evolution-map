# Spec Delta

## ADDED Requirements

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

## MODIFIED Requirements

### Requirement: LTS hop summary
In the release view each LTS release after the first SHALL show what the hop from the previous LTS delivers and which adjustments it requires, derived from feature data. The summary SHALL count from all changes regardless of search and filters, name each change by its full title, and order the adjustments by priority from high to low.

#### Scenario: Hop 17 to 21
- **WHEN** the reader opens Java 21
- **THEN** a summary lists features finalised in 18–21 and adjustment features whose `at` falls in 18–21

#### Scenario: Summary under the migration filter
- **WHEN** "⚠ Migration only" is on and the reader opens the hop Java 8 → 11
- **THEN** the summary still lists what Java 9–11 deliver, so "You gain" is not zero

### Requirement: Entry points by goal
The page SHALL offer, above the map, entry points for migrating from Java 8, for exploring what is new, and for looking up a change. The migration entry SHALL turn on "adjustment needed only", show the migration view by LTS hop, open only the first hop and scroll it into sight.

#### Scenario: Starting a migration
- **WHEN** a first-time reader chooses "Migrating from Java 8"
- **THEN** the migration view is shown, "Java 8 → 11" is open with its summary and in view, and no other hop is open

#### Scenario: Adjustment count in the lead
- **WHEN** the reader clicks the "41 changes need adjustment" text in the lead
- **THEN** the same migration view is shown
