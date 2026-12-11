---
id: runtime-internals
title: "Internal runtime optimisations"
short: "Runtime opt."
track: gc
summary: "String concatenation via invokedynamic (9), thread-local handshakes (10), nest-based access (11), reflection via method handles (18)."
stages:
  - { version: 9, status: final, jep: 280, note: "indify string concat" }
  - { version: 10, status: final, jep: 312, note: "thread-local handshakes" }
  - { version: 11, status: final, jep: 181, note: "nest-based access" }
  - { version: 18, status: final, jep: 416, note: "reflection via method handles" }
migration:
  impact: aware
  priority: low
---

## Why

Invisible but cumulative changes: each JVM release runs the same bytecode faster. Part of why "upgrading the JDK is a
free performance boost".

## Notes

Stack traces through reflection may look different from 18.
