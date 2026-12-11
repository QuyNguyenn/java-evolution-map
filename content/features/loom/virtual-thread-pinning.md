---
id: virtual-thread-pinning
title: "synchronized no longer pins virtual threads"
short: "No pinning"
track: loom
summary: "From 24, blocking inside `synchronized` no longer holds on to the carrier thread."
stages:
  - { version: 24, status: final, jep: 491 }
migration:
  impact: aware
  priority: low
related: [virtual-threads]
---

## Why

In Java 21–23 a virtual thread was pinned to its carrier thread when it blocked inside `synchronized`, losing the
scalability benefit – a major limitation with older libraries. Java 24 fixes it in the JVM itself.

## Notes

If you stop at Java 21: switch `synchronized` around long I/O to `ReentrantLock` and watch the JFR event `jdk.VirtualThreadPinned`.
