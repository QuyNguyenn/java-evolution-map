## MODIFIED Requirements

### Requirement: Two expandable views
Below the map the page SHALL offer a view by project (group → track → feature) and a view by release (version → track → feature), each node expandable and collapsible in place, with controls to expand levels, expand all and collapse all.

#### Scenario: Switching view
- **WHEN** the reader selects "By release"
- **THEN** releases are listed in order with their feature counts and number of required adjustments

### Requirement: Search and filters
The page SHALL filter features by free text (title, summary, body, JEP number), by group, by stage category and by "adjustment needed only"; the map SHALL dim non-matching stations and the views SHALL hide them.

#### Scenario: Migration-only filter
- **WHEN** the reader turns on "⚠ Migration only"
- **THEN** only features with `migration.impact: adjust` remain in the views
