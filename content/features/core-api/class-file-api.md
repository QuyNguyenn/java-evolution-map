---
id: class-file-api
title: "Class-File API"
short: "Class-File API"
track: core-api
summary: "A standard API to read, write and transform class files – replacing the JDK's internal ASM copy."
stages:
  - { version: 22, status: preview, jep: 457 }
  - { version: 23, status: preview, jep: 466 }
  - { version: 24, status: final, jep: 484 }
migration:
  impact: aware
  priority: low
related: [class-file-versions]
---

## Why

The JDK embedded its own copy of ASM, which always lagged one step behind the newest class-file format – a vicious
circle with six-month releases. An API owned by the JDK is always in sync with it; in the long run this reduces
"Unsupported class file major version" errors.
