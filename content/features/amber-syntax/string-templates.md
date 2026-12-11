---
id: string-templates
title: "String Templates (withdrawn)"
short: "String Templates"
track: amber-syntax
summary: "String interpolation `STR.\"Hello \\{name}\"` – preview in 21–22, removed from JDK 23 for a redesign."
stages:
  - { version: 21, status: preview, jep: 430 }
  - { version: 22, status: preview, jep: 459 }
  - { version: 23, status: withdrawn, note: "removed from the JDK for redesign" }
migration:
  impact: adjust
  at: [23]
  scope: source
  priority: high
  action: "Only affects code compiled with --enable-preview: replace with `String.formatted()`, `MessageFormat` or concatenation."
related: [string-api]
---

## Why

The clearest example that a preview feature can be withdrawn: after community feedback the Amber team concluded the
design was not right and removed it rather than freeze a weak API. This is why preview features do not belong in
production.
