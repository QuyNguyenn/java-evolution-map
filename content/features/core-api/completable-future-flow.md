---
id: completable-future-flow
title: "CompletableFuture & Flow API"
short: "CF & Flow"
track: core-api
summary: "orTimeout, completeOnTimeout, delayedExecutor (9); Reactive Streams `java.util.concurrent.Flow` (9)."
stages:
  - { version: 9, status: final, jep: 266 }
migration:
  impact: aware
  priority: low
---

## Why

CompletableFuture in Java 8 had no timeouts; reactive libraries needed a common set of interfaces.

## Before / after

**Java 8**

```java
future.get(2, TimeUnit.SECONDS);   // blocking
```

**Java 9+**

```java
future.orTimeout(2, TimeUnit.SECONDS)
      .exceptionally(ex -> fallback());
```
