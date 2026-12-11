---
id: jpackage
title: "jpackage"
short: "jpackage"
track: tooling
summary: "Package an application as a native installer (msi, dmg, deb, rpm)."
stages:
  - { version: 14, status: incubator, jep: 343 }
  - { version: 16, status: final, jep: 392 }
migration:
  impact: aware
  priority: low
related: [web-start-javafx]
---

## Why

After Web Start was removed, a supported way to distribute Java desktop applications was needed.
