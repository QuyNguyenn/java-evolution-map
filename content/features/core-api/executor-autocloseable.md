---
id: executor-autocloseable
title: "ExecutorService implements AutoCloseable"
short: "Executor close"
track: core-api
summary: "`close()` waits for submitted tasks to finish – usable in try-with-resources."
stages:
  - { version: 19, status: final }
migration:
  impact: aware
  priority: low
related: [virtual-threads]
---

## Why

Before Java 19 an `ExecutorService` had to be shut down by hand with `shutdown()` and `awaitTermination()`, usually in
a `finally` block; forgetting it leaks threads and can keep the JVM from exiting. The new default `close()` method
does both (JDK-8285450), so try-with-resources scopes an executor to a block. This matters more with virtual threads,
where a short-lived executor per request is normal.

## Before / after

**Java 8**

```java
ExecutorService pool = Executors.newFixedThreadPool(4);
try {
    orders.forEach(order -> pool.submit(() -> paymentService.charge(order)));
} finally {
    pool.shutdown();
    pool.awaitTermination(1, TimeUnit.MINUTES);
}
```

**Java 19+**

```java
try (ExecutorService pool = Executors.newFixedThreadPool(4)) {
    orders.forEach(order -> pool.submit(() -> paymentService.charge(order)));
} // close(): shutdown, then wait for submitted tasks
```
