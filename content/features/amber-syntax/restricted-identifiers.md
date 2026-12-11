---
id: restricted-identifiers
title: "New contextual keywords (var, yield, record, sealed, permits)"
short: "New keywords"
track: amber-syntax
summary: "New language features introduce restricted identifiers/contextual keywords, which can break old code."
stages:
  - { version: 10, status: behavior-change, jep: 286, note: "var not allowed as a type name" }
  - { version: 14, status: behavior-change, jep: 361, note: "unqualified yield()" }
  - { version: 16, status: behavior-change, jep: 395, note: "record" }
  - { version: 17, status: behavior-change, jep: 409, note: "sealed, permits" }
migration:
  impact: adjust
  at: [10, 14, 16, 17]
  scope: source
  priority: low
  action: "Rename types called `var`/`record`/`sealed`/`permits`; write `Thread.yield()` instead of `yield()`."
related: [local-var-inference, switch-expressions, records, sealed-classes]
---

## Why

To add syntax without breaking old code, Java uses contextual keywords – words that are special only in certain
syntactic positions. A few edges remain: a class cannot be named `var`/`record`, and calling a method `yield(...)`
without a qualifier fails to compile.
