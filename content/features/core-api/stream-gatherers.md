---
id: stream-gatherers
title: "Stream Gatherers"
short: "Gatherers"
track: core-api
summary: "`Stream.gather()` cho intermediate operation tùy biến: windowFixed, windowSliding, fold, scan, mapConcurrent."
stages:
  - { version: 22, status: preview, jep: 461 }
  - { version: 23, status: preview, jep: 473 }
  - { version: 24, status: final, jep: 485 }
migration:
  impact: aware
  priority: low
related: [stream-api]
---

## Vì sao

Collector cho phép tùy biến thao tác kết thúc, nhưng thao tác trung gian bị giới hạn ở tập có sẵn. Gatherer mở rộng
Stream theo cách Collector đã làm.

## Trước / sau

**Java 8 – chia batch**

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
