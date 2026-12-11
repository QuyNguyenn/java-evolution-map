---
id: clock-precision
title: "Higher-precision Instant.now()"
short: "Clock µs/ns"
track: core-api
summary: "The system clock returns micro- or nanoseconds (OS-dependent) instead of milliseconds."
stages:
  - { version: 9, status: behavior-change }
migration:
  impact: adjust
  at: [9]
  scope: test
  priority: medium
  action: "Tests comparing an `Instant` with a value read back from the database (ms/µs) may fail: use `truncatedTo(ChronoUnit.MILLIS)` or inject a fixed `Clock`."
---

## Why

Modern operating system clocks are more precise than a millisecond; Java 9 takes advantage of that.
