---
id: module-imports
title: "Module import declarations"
short: "import module"
track: amber-onramp
summary: "`import module java.base;` import mọi package mà module export."
stages:
  - { version: 23, status: preview, jep: 476 }
  - { version: 24, status: preview, jep: 494 }
  - { version: 25, status: final, jep: 511 }
migration:
  impact: aware
  priority: low
related: [compact-source-files, module-system]
---

## Vì sao

Bổ trợ cho compact source files: script nhỏ không cần chục dòng import. Với code production vẫn nên import tường
minh.
