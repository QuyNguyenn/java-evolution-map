---
id: serialization-filters
title: "Serialization filters"
short: "Serial filter"
track: security
summary: "Filter classes during deserialization (9); context-specific filters (17)."
stages:
  - { version: 9, status: final, jep: 290 }
  - { version: 17, status: final, jep: 415, note: "context-specific" }
migration:
  impact: aware
  priority: high
backports:
  - { release: "8u121", date: 2017-01-17 }
---

## Why

Java deserialization has been the source of many critical RCE vulnerabilities. Filters allow an allow-list of
permitted classes.

## Notes

If the application still uses Java serialization, configure `jdk.serialFilter`.
