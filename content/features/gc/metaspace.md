---
id: metaspace
title: "PermGen replaced by Metaspace"
short: "Metaspace"
track: gc
summary: "Class metadata lives in native memory; `-XX:MaxPermSize` has no effect; elastic metaspace (16)."
stages:
  - { version: 8, status: final, jep: 122 }
  - { version: 16, status: final, jep: 387, note: "Elastic Metaspace" }
migration:
  impact: aware
  priority: low
  note: "If JVM options still contain -XX:PermSize/-XX:MaxPermSize, remove them; use -XX:MaxMetaspaceSize when a limit is needed."
---

## Why

`OutOfMemoryError: PermGen space` was a familiar error because PermGen had a fixed size. Metaspace grows as needed.
