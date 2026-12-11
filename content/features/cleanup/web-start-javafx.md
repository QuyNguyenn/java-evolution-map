---
id: web-start-javafx
title: "Java Web Start removed; JavaFX split from the JDK"
short: "Web Start/JavaFX"
track: cleanup
summary: "javaws, JNLP and appletviewer removed; JavaFX became the independent OpenJFX project."
stages:
  - { version: 11, status: removed }
migration:
  impact: adjust
  at: [11]
  scope: build
  priority: medium
  action: "JavaFX → `org.openjfx:javafx-*` dependencies; Web Start → jpackage or OpenWebStart."
---

## Why

Delivering desktop apps through the browser was obsolete; JavaFX evolves faster outside the JDK release cycle.
