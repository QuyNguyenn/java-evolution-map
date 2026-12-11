---
id: javac-old-targets
title: "javac drops old targets"
short: "Old targets"
track: tooling
summary: "Support for 1.5 (9), 6 (12) and 7 (20) removed."
stages:
  - { version: 9, status: removed, note: "1.5" }
  - { version: 12, status: removed, note: "6" }
  - { version: 20, status: removed, note: "7" }
migration:
  impact: adjust
  at: [20]
  scope: build
  priority: low
  action: "Raise the minimum target to 8."
---

## Why

Supporting very old targets costs testing effort while almost nobody uses them.
