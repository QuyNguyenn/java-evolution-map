---
id: scoped-values
title: "Scoped values"
short: "Scoped values"
track: loom
summary: "Share immutable data within a call scope – a replacement for ThreadLocal that suits virtual threads."
stages:
  - { version: 20, status: incubator, jep: 429 }
  - { version: 21, status: preview, jep: 446 }
  - { version: 22, status: preview, jep: 464 }
  - { version: 23, status: preview, jep: 481 }
  - { version: 24, status: preview, jep: 487 }
  - { version: 25, status: final, jep: 506 }
migration:
  impact: aware
  priority: low
related: [virtual-threads, structured-concurrency]
---

## Why

ThreadLocal has three problems: the value can be changed anywhere, its lifetime is unclear (easy to leak in thread
pools), and it costs memory when millions of virtual threads inherit it. A scoped value is immutable and expires when
the scope ends.

## Before / after

**ThreadLocal**

```java
static final ThreadLocal<User> CURRENT = new ThreadLocal<>();
CURRENT.set(user);
try { handle(request); } finally { CURRENT.remove(); }
```

**Java 25**

```java
static final ScopedValue<User> CURRENT = ScopedValue.newInstance();
ScopedValue.where(CURRENT, user).run(() -> handle(request));
// inside: CURRENT.get()
```
