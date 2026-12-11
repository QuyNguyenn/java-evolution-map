---
id: heap-profiling
title: "Low-overhead heap profiling & System.Logger"
short: "Heap profiling"
track: observability
summary: "Platform logging API (9); heap allocation sampling via JVMTI (11)."
stages:
  - { version: 9, status: final, jep: 264, note: "System.Logger" }
  - { version: 11, status: final, jep: 331, note: "heap sampling" }
migration:
  impact: aware
  priority: low
---

## Why

Profilers need low-overhead heap allocation sampling; JDK libraries need a common logging layer that can route to
SLF4J/Log4j.
