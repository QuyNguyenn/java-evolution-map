# contribution-workflow Specification

## Purpose

Defines how humans and AI agents change this repository consistently across sessions and tools: where they start, which procedures they follow, and which checks gate their work.

## Requirements

### Requirement: Single neutral entry point
The repository SHALL provide `AGENTS.md` as the canonical instructions for any agent, and tool-specific files (such as `CLAUDE.md`) SHALL only reference it plus tool-specific notes.

#### Scenario: New agent session
- **WHEN** an agent opens the repository for the first time
- **THEN** `AGENTS.md` tells it the purpose, layout, commands, rules, definition of done and where detailed docs and skills live

### Requirement: Recurring procedures as skills
Recurring procedures (adding a feature, adding a Java release, reviewing content, releasing) SHALL be written as Agent Skills under `.agents/skills/` and made visible to Claude under `.claude/skills/`.

#### Scenario: Adding Java 26
- **WHEN** the owner asks an agent to add a new Java release
- **THEN** the agent follows the add-java-version skill, which starts an OpenSpec change before editing content

### Requirement: Changes tracked as proposals
Any change to behavior, conventions or the content model SHALL go through an OpenSpec change (proposal, delta specs, tasks) that the owner approves before implementation and that is archived before merge.

#### Scenario: Content-only addition
- **WHEN** a change only adds or corrects feature files within existing rules
- **THEN** an OpenSpec change with `skip_specs: true` is enough

### Requirement: Machine-checked definition of done
Work SHALL be considered done only when `npm run check` and `openspec validate --all --strict` pass.

#### Scenario: Agent finishes a task
- **WHEN** an agent reports a change as complete
- **THEN** both commands have been run and passed in that session

### Requirement: English as the project language
Content, user interface, source code, comments, documentation, skills, specs, commit messages, branch names and pull request text SHALL be written in English.

#### Scenario: Adding a feature
- **WHEN** an agent adds a feature file
- **THEN** its title, summary, body and migration text are in English

#### Scenario: Opening a pull request
- **WHEN** an agent pushes a branch and opens a pull request
- **THEN** the branch name, commit messages and pull request description are in English
