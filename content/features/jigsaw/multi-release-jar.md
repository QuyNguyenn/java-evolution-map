---
id: multi-release-jar
title: "Multi-release JARs"
short: "MR-JAR"
track: jigsaw
summary: "One JAR containing classes specific to each Java version (`META-INF/versions/N`)."
stages:
  - { version: 9, status: final, jep: 238 }
migration:
  impact: aware
  priority: low
---

## Why

Library authors want to use new APIs while still supporting Java 8. A multi-release JAR lets one artifact run
correctly on several versions.

## Notes

Many of your dependencies are MR-JARs – which is why they run on both 8 and 25.
