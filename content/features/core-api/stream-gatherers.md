---
id: stream-gatherers
title: "Stream gatherers"
short: "Gatherers"
track: core-api
summary: "`Stream.gather()` for custom intermediate operations: windowFixed, windowSliding, fold, scan, mapConcurrent."
stages:
  - { version: 22, status: preview, jep: 461 }
  - { version: 23, status: preview, jep: 473 }
  - { version: 24, status: final, jep: 485 }
migration:
  impact: aware
  priority: low
related: [stream-api]
---

## Why

Collectors made terminal operations extensible, but intermediate operations were limited to the built-in set.
Gatherers extend Stream the way Collectors did.

## Before / after

**Java 8 – batching**

```java
List<List<Order>> batches = new ArrayList<>();
for (int i = 0; i < orders.size(); i += 100)
    batches.add(orders.subList(i, Math.min(i + 100, orders.size())));
```

**Java 24+**

```java
List<List<Order>> batches = orders.stream()
        .gather(Gatherers.windowFixed(100))
        .toList();
```
