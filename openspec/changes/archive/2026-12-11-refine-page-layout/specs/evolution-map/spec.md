# Spec Delta

## ADDED Requirements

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
