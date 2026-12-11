---
id: zgc
title: "ZGC"
short: "ZGC"
track: gc
summary: "Sub-millisecond GC pauses with multi-terabyte heaps: experimental (11), production (15), generational (21)."
stages:
  - { version: 11, status: experimental, jep: 333 }
  - { version: 15, status: final, jep: 377 }
  - { version: 21, status: final, jep: 439, note: "Generational ZGC" }
  - { version: 23, status: default-change, jep: 474, note: "generational by default" }
  - { version: 24, status: removed, jep: 490, note: "non-generational mode" }
migration:
  impact: adjust
  at: [24]
  scope: runtime
  priority: low
  action: "If you use ZGC: remove `-XX:+/-ZGenerational` (from 24 only generational mode exists)."
  restore:
    - { at: 23, where: "java", how: "-XX:-ZGenerational", until: 23, note: "Deprecated in 23; non-generational mode removed in 24" }
---

## Why

Heaps of hundreds of GB with millisecond latency requirements (trading, games, search) exceed what traditional
collectors can do. ZGC does almost all of its work concurrently with the application.
