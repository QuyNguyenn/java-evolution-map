---
id: structured-concurrency
title: "Structured concurrency"
short: "Structured conc."
track: loom
summary: "Treat a group of subtasks as one unit: failure and cancellation propagate, no leaked threads – still in preview."
stages:
  - { version: 19, status: incubator, jep: 428 }
  - { version: 20, status: incubator, jep: 437 }
  - { version: 21, status: preview, jep: 453 }
  - { version: 22, status: preview, jep: 462 }
  - { version: 23, status: preview, jep: 480 }
  - { version: 24, status: preview, jep: 499 }
  - { version: 25, status: preview, jep: 505, note: "new API: StructuredTaskScope.open()" }
  - { version: 26, status: preview, jep: 525 }
  - { version: 27, status: preview, jep: 533 }
migration:
  impact: aware
  priority: low
related: [virtual-threads, scoped-values]
---

## Why

With `ExecutorService`, when one subtask fails the others keep running and may leak. Structured concurrency applies
the principle of structured programming to concurrency: subtasks never outlive the block that created them.

## Before / after

**Java 8**

```java
Future<User> user = pool.submit(() -> findUser(id));
Future<List<Order>> orders = pool.submit(() -> findOrders(id));
return new Page(user.get(), orders.get());   // findUser fails -> findOrders keeps running
```

**Java 25 (preview)**

```java
try (var scope = StructuredTaskScope.open()) {
    var user = scope.fork(() -> findUser(id));
    var orders = scope.fork(() -> findOrders(id));
    scope.join();                     // one subtask fails -> the other is cancelled
    return new Page(user.get(), orders.get());
}
```

## Notes

The API changed several times between preview rounds; code written against an older preview must be updated on upgrade.
