---
id: socket-reimplementation
title: "Reimplemented Socket & DatagramSocket APIs"
short: "New sockets"
track: loom
summary: "New implementation of java.net.Socket (13) and DatagramSocket (15) – groundwork for virtual threads."
stages:
  - { version: 13, status: behavior-change, jep: 353 }
  - { version: 15, status: behavior-change, jep: 373 }
migration:
  impact: aware
  priority: low
related: [virtual-threads]
---

## Why

The legacy implementation from JDK 1.0 used native code and locking that did not work with virtual threads. Loom had
to rewrite the I/O layer before virtual threads could ship – a typical example of a large project laying groundwork
years in advance.

## Notes

Edge behaviour (timeouts, exception messages) may differ slightly from Java 8.
