---
id: primitive-patterns
title: "Primitive types in patterns, instanceof and switch"
short: "Primitive pat."
track: amber-data
summary: "Patterns and switch over primitive types (long, float, double, boolean) – still in preview."
stages:
  - { version: 23, status: preview, jep: 455 }
  - { version: 24, status: preview, jep: 488 }
  - { version: 25, status: preview, jep: 507 }
  - { version: 26, status: preview, jep: 530 }
  - { version: 27, status: preview, jep: 532 }
migration:
  impact: aware
  priority: low
related: [pattern-matching-switch]
---

## Why

Completes the uniformity of pattern matching: today patterns work well only with reference types. It also prepares
for Valhalla (value types).

## Notes

Many preview rounds – not ready for production.
