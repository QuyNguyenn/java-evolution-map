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

## Vì sao

CompletableFuture ở Java 8 không có timeout; các thư viện reactive cần một bộ interface chung.

## Trước / sau

**Java 8**

```java
future.get(2, TimeUnit.SECONDS);   // blocking
```

**Java 9+**

```java
future.orTimeout(2, TimeUnit.SECONDS)
      .exceptionally(ex -> fallback());
```
