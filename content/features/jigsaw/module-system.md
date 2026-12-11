---
id: module-system
title: "Java Platform Module System"
short: "JPMS"
track: jigsaw
summary: "Modularises the JDK and lets applications declare modules (`module-info.java`)."
stages:
  - { version: 9, status: final, jep: 261 }
migration:
  impact: aware
  priority: low
related: [strong-encapsulation, modular-runtime-image, jlink]
---

## Why

JDK 8 was one huge `rt.jar`; anyone could use internal APIs; the classpath did not know the real dependencies
between JARs ("classpath hell"). Jigsaw split the JDK into modules with clear boundaries – a prerequisite for
strongly encapsulating JDK internals and building trimmed runtimes.

## Notes

Modularising your application is optional: code on the classpath still runs (unnamed module). Most enterprise apps stay on the classpath.
