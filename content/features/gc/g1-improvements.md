---
id: g1-improvements
title: "Continuous G1 improvements"
short: "G1 improvements"
track: gc
summary: "Parallel full GC (10), returning memory to the OS (12), NUMA (14), region pinning (22), late barrier expansion (24), less synchronization (26)."
stages:
  - { version: 10, status: final, jep: 307 }
  - { version: 12, status: final, jep: 346, note: "return unused memory to the OS" }
  - { version: 14, status: final, jep: 345, note: "NUMA-aware" }
  - { version: 22, status: final, jep: 423, note: "region pinning" }
  - { version: 24, status: final, jep: 475, note: "late barrier expansion" }
  - { version: 26, status: final, jep: 522, note: "higher throughput, less synchronization" }
migration:
  impact: aware
  priority: low
related: [g1-default]
---

## Why

G1 is the default collector, so it gets steady investment. An example of continuous improvement: no named project,
but each release is faster – a free benefit of upgrading.

## Notes

Returning memory to the OS (12) especially helps containers billed by RAM.
