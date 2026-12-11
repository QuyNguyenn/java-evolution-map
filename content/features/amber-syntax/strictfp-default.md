---
id: strictfp-default
title: "Always-strict floating point"
short: "strictfp"
track: amber-syntax
summary: "All floating-point operations are strict; the `strictfp` modifier is redundant."
stages:
  - { version: 17, status: behavior-change, jep: 306 }
migration:
  impact: aware
  priority: low
---

## Why

The difference between strict and default floating point only mattered on old x87 hardware. Unifying on one mode
gives identical results on every platform and simplifies the specification.

## Notes

javac warns about `strictfp`; it can be removed safely.
