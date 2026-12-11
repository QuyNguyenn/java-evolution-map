---
id: virtual-threads
title: "Virtual threads"
short: "Virtual threads"
track: loom
summary: "Thread nhẹ do JVM quản lý – hàng triệu thread, code blocking đơn giản vẫn scale."
stages:
  - { version: 19, status: preview, jep: 425 }
  - { version: 20, status: preview, jep: 436 }
  - { version: 21, status: final, jep: 444 }
migration:
  impact: aware
  priority: low
related: [virtual-thread-pinning, scoped-values, structured-concurrency, socket-reimplementation]
---

## Vì sao

Mỗi platform thread ứng với một OS thread (~1MB stack), nên server bị giới hạn vài nghìn request đồng thời. Giải pháp
cũ là lập trình reactive/async – khó viết, khó debug, stack trace vô nghĩa. Virtual thread cho phép giữ phong cách
"một request một thread" dễ hiểu mà vẫn scale.

## Trước / sau

**Java 8 – thread pool giới hạn**

```java
ExecutorService pool = Executors.newFixedThreadPool(200);
for (Request r : requests) {
    pool.submit(() -> handle(r));   // tối đa 200 request blocking cùng lúc
}
```

**Java 21+**

```java
try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
    for (Request r : requests) {
        executor.submit(() -> handle(r));   // mỗi task một virtual thread
    }
}
Thread.ofVirtual().start(() -> handle(request));
```

## Lưu ý

Không pool virtual thread; hạn chế ThreadLocal nặng. Spring Boot 3.2+: `spring.threads.virtual.enabled=true`. Trên 21–23, block lâu trong `synchronized` sẽ pin carrier thread.
