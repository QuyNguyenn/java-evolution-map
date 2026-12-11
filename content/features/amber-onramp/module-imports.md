---
id: module-imports
title: "Module import declarations"
short: "import module"
track: amber-onramp
summary: "`import module java.base;` imports every package the module exports."
stages:
  - { version: 23, status: preview, jep: 476 }
  - { version: 24, status: preview, jep: 494 }
  - { version: 25, status: final, jep: 511 }
migration:
  impact: aware
  priority: low
related: [compact-source-files, module-system]
---

## Why

Complements compact source files: small scripts do not need a dozen imports. Production code should still import
explicitly.
