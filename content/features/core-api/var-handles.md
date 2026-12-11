---
id: var-handles
title: "VarHandles"
short: "VarHandle"
track: core-api
summary: "Variable access with memory-ordering modes – a replacement for Unsafe and AtomicXxxFieldUpdater."
stages:
  - { version: 9, status: final, jep: 193 }
migration:
  impact: aware
  priority: low
related: [unsafe-memory-access]
---

## Why

Concurrency libraries need atomic operations and fences that were only available through `sun.misc.Unsafe`.
VarHandle is the supported, safe API – a prerequisite for gradually locking Unsafe down.
