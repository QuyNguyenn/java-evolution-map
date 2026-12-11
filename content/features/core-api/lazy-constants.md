---
id: lazy-constants
title: "Lazy constants (stable values)"
short: "Lazy constants"
track: core-api
summary: "Values initialised lazily exactly once and treated by the JVM as constants – a replacement for double-checked locking. Still in preview."
stages:
  - { version: 25, status: preview, jep: 502, note: "Stable Values" }
  - { version: 26, status: preview, jep: 526, note: "renamed Lazy Constants" }
  - { version: 27, status: preview, jep: 531 }
  - { version: 28, status: preview, jep: 547 }
migration:
  impact: aware
  priority: low
---

## Why

Thread-safe lazy initialisation needs double-checked locking or a holder class – easy to get wrong, and the JIT
cannot optimise it like a `static final` constant.
