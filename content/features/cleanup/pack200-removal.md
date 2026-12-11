---
id: pack200-removal
title: "Pack200 removed"
short: "Pack200 removed"
track: cleanup
summary: "The tools and the `java.util.jar.Pack200` API were removed."
stages:
  - { version: 11, status: deprecated-for-removal, jep: 336 }
  - { version: 14, status: removed, jep: 367 }
migration:
  impact: adjust
  at: [14]
  scope: source
  priority: low
  action: "Use standard compression (zip/gzip) or an external library."
---

## Why

Pack200 compressed JARs for applets/Web Start over slow networks – no longer a reason to exist.
