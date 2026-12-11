---
name: add-java-version
description: Add a new Java release (e.g. Java 26, 27, 28) to java-evolution-map – versions, new stages of in-flight features, new features, removals and migration impact. Use when the owner asks to add or update a Java version.
license: MIT
---

# Add a Java release

The owner approves the plan; you do the rest. Work on branch `content/java-<N>`.

## 1. Propose (stop for approval)

1. `npx openspec list` and `npx openspec list --specs` – make sure no change for this release is in flight.
2. Read `https://openjdk.org/projects/jdk/<N>/` (JEP list, schedule, GA date) and the release notes (`https://jdk.java.net/<N>/release-notes`). For an upcoming release, note which JEPs are only *Proposed to Target*.
3. For each JEP classify: **new stage of an existing feature** (grep by JEP family/keyword in `content/features`), **new feature** (which track), or **ignore** (state why). From release notes pick non-JEP changes that matter for migration (defaults, removed options, behaviour changes).
4. Create the change: `npx openspec new change add-java-<N>`; set `skip_specs: true` in its `.openspec.yaml` unless the content model or behaviour must change. Write `proposal.md` (the classification table, migration-relevant items called out) and `tasks.md` (one checkbox per feature file to create/edit, plus verification).
5. `npx openspec validate add-java-<N> --strict`. **Show the proposal to the owner and wait for approval.**

## 2. Apply

1. `content/versions.yml`: add or update the release (`ga`, `lts`, `classFile` = previous + 1, `status`, `highlights` ≤ 160 chars). When a release ships, switch `upcoming` → `released` and drop `tentative` from its stages.
2. For each item follow the `add-feature` skill (extend existing features first).
3. If this is an LTS release, check `migration.at` of every feature whose action happens in the new hop; the hop summary and Excel derive from it.
4. Update `content/features/tooling/class-file-versions.md` when the release is LTS (stage + `at`).
5. Tick tasks in `tasks.md` as you go.

## 3. Verify and deliver

1. `npm run check` and `npx openspec validate --all --strict --no-interactive`.
2. `npm run coverage` – the new version has a sensible count; no new missing-code gaps in language/API tracks without a reason.
3. Open `dist/index.html`: the new column appears, in-flight features continue on their lanes, "Theo phiên bản" shows the release.
4. `npx openspec archive add-java-<N> --yes`, commit (`content: add Java <N>`), push, open a PR with the template. Optionally run the `release` skill to republish the artifact.
