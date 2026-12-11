# Spec Delta

## MODIFIED Requirements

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
