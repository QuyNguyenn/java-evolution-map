---
id: aot-cache
title: "AOT cache (Project Leyden)"
short: "AOT cache"
track: leyden
summary: "Store loaded/linked classes and method profiles from a training run for faster startup and warm-up."
stages:
  - { version: 24, status: final, jep: 483, note: "AOT class loading & linking" }
  - { version: 25, status: final, jep: 514, note: "one-step cache creation" }
  - { version: 25, status: final, jep: 515, note: "AOT method profiling" }
  - { version: 26, status: final, jep: 516, note: "AOT object caching with any GC" }
migration:
  impact: aware
  priority: low
related: [class-data-sharing]
---

## Why

On cloud, serverless and containers, startup and warm-up time is real money. GraalVM native image solves it by
giving up Java's dynamism. Leyden takes an incremental path: gradually shift work from run time to before run time
while keeping full Java semantics.

## Before / after

**Step 1 – training run**

```bash
java -XX:AOTCacheOutput=app.aot -jar app.jar   # Java 25
```

**Step 2 – production run**

```bash
java -XX:AOTCache=app.aot -jar app.jar
```

## Notes

Spring Boot applications see clear startup improvements.
