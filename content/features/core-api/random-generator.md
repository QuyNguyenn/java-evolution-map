---
id: random-generator
title: "Enhanced PRNGs & HexFormat"
short: "RandomGenerator"
track: core-api
summary: "The RandomGenerator interface and new algorithms (17); `java.util.HexFormat` (17)."
stages:
  - { version: 17, status: final, jep: 356, note: "RandomGenerator" }
  - { version: 17, status: final, note: "HexFormat" }
migration:
  impact: aware
  priority: low
---

## Why

The old Random classes had no common interface, so switching algorithms was hard. HexFormat replaces hand-written hex
helpers and `DatatypeConverter` (JAXB).
