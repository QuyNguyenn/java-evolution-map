---
id: clock-precision
title: "Higher-precision Instant.now()"
short: "Clock µs/ns"
track: core-api
summary: "The system clock returns up to microsecond precision (OS-dependent) instead of milliseconds; on Linux nanoseconds from 15."
stages:
  - { version: 9, status: behavior-change, note: "up to microseconds" }
  - { version: 15, status: behavior-change, note: "Linux: nanoseconds (clock_gettime)" }
migration:
  impact: adjust
  at: [9, 15]
  scope: test
  priority: medium
  action: "Tests comparing an `Instant` with a value read back from the database (ms/µs) may fail: use `truncatedTo(ChronoUnit.MILLIS)` or inject a fixed `Clock`."
---

## Why

In Java 8, `Clock.systemUTC()` was built on `System.currentTimeMillis()`, so every `Instant.now()` ended in whole
milliseconds even though `Instant` can hold nanoseconds. Java 9 reads the OS clock directly and returns up to
microseconds (JDK-8068730); Java 15 switches Linux to `clock_gettime`, which can return nanoseconds (JDK-8242504).
Finer timestamps order events more precisely, but values no longer survive a round trip through millisecond or
microsecond database columns unchanged.

## Before / after

**Java 8**

```java
Instant createdAt = Instant.now();
System.out.println(createdAt); // 2026-12-11T07:05:15.123Z
```

**Java 15+** (Linux)

```java
Instant createdAt = Instant.now();
System.out.println(createdAt); // 2026-12-11T07:05:15.123456789Z
Instant stored = createdAt.truncatedTo(ChronoUnit.MICROS); // what a TIMESTAMP(6) column keeps
System.out.println(stored.equals(createdAt));               // usually false
```
