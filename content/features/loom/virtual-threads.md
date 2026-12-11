---
id: virtual-threads
title: "Virtual threads"
short: "Virtual threads"
track: loom
summary: "Lightweight threads managed by the JVM – millions of threads, simple blocking code still scales."
stages:
  - { version: 19, status: preview, jep: 425 }
  - { version: 20, status: preview, jep: 436 }
  - { version: 21, status: final, jep: 444 }
migration:
  impact: aware
  priority: low
related: [virtual-thread-pinning, scoped-values, structured-concurrency, socket-reimplementation]
---

## Why

Each platform thread maps to an OS thread (~1 MB stack), so a server is limited to a few thousand concurrent
requests. The old workaround was reactive/async programming – hard to write, hard to debug, with meaningless stack
traces. Virtual threads keep the easy "one thread per request" style and still scale.

## Before / after

**Java 8 – bounded thread pool**

```java
ExecutorService pool = Executors.newFixedThreadPool(200);
for (Request r : requests) {
    pool.submit(() -> handle(r));   // at most 200 blocking requests at once
}
```

**Java 21+**

```java
try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
    for (Request r : requests) {
        executor.submit(() -> handle(r));   // one virtual thread per task
    }
}
Thread.ofVirtual().start(() -> handle(request));
```

## Notes

Do not pool virtual threads; avoid heavy ThreadLocals. Spring Boot 3.2+: `spring.threads.virtual.enabled=true`. On 21–23, blocking inside `synchronized` pins the carrier thread.
