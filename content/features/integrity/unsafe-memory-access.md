---
id: unsafe-memory-access
title: "sun.misc.Unsafe memory access phased out"
short: "Unsafe memory"
track: integrity
summary: "Deprecated for removal (23); warning at run time on first use (24)."
stages:
  - { version: 23, status: deprecated-for-removal, jep: 471 }
  - { version: 24, status: behavior-change, jep: 498, note: "run-time warning" }
migration:
  impact: adjust
  at: [23, 24]
  scope: build
  priority: medium
  action: "Upgrade libraries that use Unsafe (Netty, Kryo, Chronicle, Hazelcast...). To silence the warning temporarily: `--sun-misc-unsafe-memory-access=allow`."
related: [foreign-function-memory, var-handles]
---

## Why

`Unsafe` allows arbitrary memory reads and writes – a source of JVM crashes and vulnerabilities. Supported
replacements exist: VarHandle (9) on-heap and the FFM API (22) off-heap. The path leads to throwing exceptions.
