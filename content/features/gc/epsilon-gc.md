---
id: epsilon-gc
title: "Epsilon GC"
short: "Epsilon"
track: gc
summary: "A GC that never reclaims memory – for benchmarks and tests."
stages:
  - { version: 11, status: experimental, jep: 318 }
migration:
  impact: aware
  priority: low
---

## Why

A do-nothing collector is needed to measure the real cost of GC and for short-lived jobs.
