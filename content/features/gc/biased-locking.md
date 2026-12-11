---
id: biased-locking
title: "Biased locking disabled"
short: "Biased locking"
track: gc
summary: "Disabled by default and deprecated (15)."
stages:
  - { version: 15, status: deprecated, jep: 374 }
migration:
  impact: aware
  priority: low
---

## Why

An optimisation for the Java 1.x-era `Vector`, `Hashtable` and `StringBuffer`; today it brings little benefit and a lot
of complexity in HotSpot.

## Notes

Code with heavy uncontended `synchronized` may be slightly slower; remove `-XX:+UseBiasedLocking` from configuration.
