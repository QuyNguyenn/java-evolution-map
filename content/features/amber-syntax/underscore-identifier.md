---
id: underscore-identifier
title: "`_` is no longer an identifier"
short: "_ forbidden"
track: amber-syntax
summary: "Using `_` as a variable name is a compile error from Java 9; from Java 22 `_` means an unused variable."
stages:
  - { version: 8, status: deprecated, note: "javac warning" }
  - { version: 9, status: removed, jep: 213, note: "compile error" }
migration:
  impact: adjust
  at: [9]
  scope: source
  priority: medium
  action: "Rename every variable or parameter named `_` (common in lambdas and generated code)."
related: [unnamed-variables]
---

## Why

`_` was reserved so it could later mean "unnamed variable". Java 9 forbids it as a name, and Java 22 uses exactly this
symbol for unnamed variables.
