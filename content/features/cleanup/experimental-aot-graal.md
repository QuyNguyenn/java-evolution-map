---
id: experimental-aot-graal
title: "jaotc & experimental Graal JIT removed"
short: "jaotc/Graal JIT"
track: cleanup
summary: "The experimental AOT compiler (9) and Graal JIT (10) were removed from the standard JDK in 17."
stages:
  - { version: 9, status: experimental, jep: 295, note: "jaotc" }
  - { version: 10, status: experimental, jep: 317, note: "Graal JIT" }
  - { version: 17, status: removed, jep: 410 }
migration:
  impact: adjust
  at: [17]
  scope: runtime
  priority: low
  action: "Drop `-XX:+UseJVMCICompiler`/jaotc flags; use GraalVM if you need native images."
related: [aot-cache]
---

## Why

Few users and a large maintenance cost; GraalVM continues independently. Leyden later chose a different AOT
direction.
