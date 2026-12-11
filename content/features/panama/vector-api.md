---
id: vector-api
title: "Vector API"
short: "Vector API"
track: panama
summary: "SIMD computation on the CPU from Java – an incubator since 16, waiting for Valhalla."
stages:
  - { version: 16, status: incubator, jep: 338 }
  - { version: 17, status: incubator, jep: 414 }
  - { version: 18, status: incubator, jep: 417 }
  - { version: 19, status: incubator, jep: 426 }
  - { version: 20, status: incubator, jep: 438 }
  - { version: 21, status: incubator, jep: 448 }
  - { version: 22, status: incubator, jep: 460 }
  - { version: 23, status: incubator, jep: 469 }
  - { version: 24, status: incubator, jep: 489 }
  - { version: 25, status: incubator, jep: 508 }
  - { version: 26, status: incubator, jep: 529 }
  - { version: 27, status: incubator, jep: 537 }
  - { version: 28, status: incubator, jep: 548 }
migration:
  impact: aware
  priority: low
related: [value-classes]
---

## Why

Machine learning, image processing and cryptography need SIMD instructions. The JIT auto-vectorises some code, but
not reliably. The API stays in incubation because it waits for Valhalla: vectors should be value types with no object
overhead.

## Notes

Use with `--add-modules jdk.incubator.vector`. The clearest example of a dependency between projects (Panama waits for Valhalla).
