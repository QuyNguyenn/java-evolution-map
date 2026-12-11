---
id: class-data-sharing
title: "Class Data Sharing (CDS)"
short: "CDS"
track: leyden
summary: "Share processed class metadata between runs: AppCDS (10), default archive (12), dynamic archive (13)."
stages:
  - { version: 10, status: final, jep: 310, note: "AppCDS" }
  - { version: 12, status: final, jep: 341, note: "default CDS archive" }
  - { version: 13, status: final, jep: 350, note: "dynamic archive" }
migration:
  impact: aware
  priority: low
related: [aot-cache]
---

## Why

On every start the JVM loads, parses and verifies thousands of classes exactly as it did last time. CDS stores the
result for reuse – the direct ancestor of Leyden's AOT cache.

## Notes

Create an archive: `java -XX:ArchiveClassesAtExit=app.jsa -jar app.jar`; use it: `-XX:SharedArchiveFile=app.jsa`.
