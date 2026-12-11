---
id: javac-old-targets
title: "javac drops old targets"
short: "Old targets"
track: tooling
summary: "Support for 1.5 and older (9), 6 (12) and 7 (20) removed."
stages:
  - { version: 9, status: removed, note: "1.5 and older" }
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

Every `-source`/`-target`/`--release` value javac keeps must be tested, while almost nobody still compiles for very
old releases. JEP 182 (a draft policy) set the pattern: an old value is first deprecated with a warning, then
removed in a later release. Builds that still set 7 or lower (for example `<maven.compiler.target>1.7`) fail on
JDK 20+.
