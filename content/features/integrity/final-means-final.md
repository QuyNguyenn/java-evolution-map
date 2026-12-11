---
id: final-means-final
title: "Prepare to make final mean final"
short: "Final = final"
track: integrity
summary: "Warnings when deep reflection mutates `final` fields (after Java 25)."
stages:
  - { version: 26, status: behavior-change, jep: 500 }
migration:
  impact: aware
  priority: low
related: [strong-encapsulation]
---

## Why

If a `final` field can be changed through reflection, the JIT cannot treat it as a constant. The next step of
integrity by default, opening the way for performance optimisations.

## Notes

Outside the scope of a migration to 25, but worth checking early: serialization/DI libraries may mutate final fields.
