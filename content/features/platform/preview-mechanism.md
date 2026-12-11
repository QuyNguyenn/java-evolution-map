---
id: preview-mechanism
title: "Preview & incubator mechanism"
short: "Preview/Incub."
track: platform
summary: "Incubator modules (JEP 11) and preview language features (JEP 12) allow experimentation before features are locked in."
stages:
  - { version: 9, status: final, jep: 11, note: "incubator modules" }
  - { version: 12, status: final, jep: 12, note: "preview features" }
migration:
  impact: adjust
  at: [12]
  scope: build
  priority: medium
  action: "Code compiled with `--enable-preview` only runs on that exact major version; on upgrade, recompile and update to any changed preview APIs."
related: [string-templates, structured-concurrency]
---

## Why

Once part of Java SE, an API can practically never change. Preview lets the community try and comment while changes
or withdrawal are still possible (as with String Templates).
