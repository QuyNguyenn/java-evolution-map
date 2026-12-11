---
id: gc-combinations-removal
title: "Deprecated GC combinations removed"
short: "Old GC combos"
track: gc
summary: "DefNew+CMS, ParNew+SerialOld, incremental CMS (9); ParallelScavenge+SerialOld deprecated (14)."
stages:
  - { version: 9, status: removed, jep: 214 }
  - { version: 14, status: deprecated, jep: 366 }
migration:
  impact: adjust
  at: [9]
  scope: runtime
  priority: medium
  action: "Review JAVA_OPTS and remove these combinations."
---

## Why

Rarely used combinations that cost testing effort on every change.
