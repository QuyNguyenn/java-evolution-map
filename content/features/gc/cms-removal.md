---
id: cms-removal
title: "CMS GC removed"
short: "CMS removed"
track: gc
summary: "Concurrent Mark Sweep deprecated (9), removed (14)."
stages:
  - { version: 9, status: deprecated, jep: 291 }
  - { version: 14, status: removed, jep: 363 }
migration:
  impact: adjust
  at: [14]
  scope: runtime
  priority: high
  action: "Remove `-XX:+UseConcMarkSweepGC` and `CMS*` flags (the JVM ignores them with a warning and uses the default GC); retune with G1/ZGC."
---

## Why

CMS fragments the heap and is hard to maintain; G1 (then ZGC and Shenandoah) replace it. Maintaining many collectors
slows down every change in HotSpot.
