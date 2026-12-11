---
id: shenandoah
title: "Shenandoah GC"
short: "Shenandoah"
track: gc
summary: "Low-pause concurrent compacting GC: experimental (12), production (15), generational (25)."
stages:
  - { version: 12, status: experimental, jep: 189 }
  - { version: 15, status: final, jep: 379 }
  - { version: 24, status: experimental, jep: 404, note: "generational" }
  - { version: 25, status: final, jep: 521, note: "Generational Shenandoah" }
  - { version: 28, status: default-change, jep: 535, note: "generational mode by default" }
migration:
  impact: aware
  priority: low
---

## Why

A Red Hat contribution – another approach to low latency, shipped in most OpenJDK builds (not in Oracle JDK).
