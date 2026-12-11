---
id: nashorn-removal
title: "Nashorn JavaScript engine removed"
short: "Nashorn removed"
track: cleanup
summary: "Deprecated in 11, removed in 15; `getEngineByName(\"nashorn\")` returns null."
stages:
  - { version: 8, status: final, note: "Nashorn introduced" }
  - { version: 11, status: deprecated-for-removal, jep: 335 }
  - { version: 15, status: removed, jep: 372 }
migration:
  impact: adjust
  at: [15]
  scope: build
  priority: high
  action: "Add `org.openjdk.nashorn:nashorn-core` (standalone) or move to GraalJS."
---

## Why

ECMAScript evolved faster than the JDK team could maintain the engine. GraalJS is a better option.
