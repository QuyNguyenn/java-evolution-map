---
id: legacy-thread-methods
title: "Unsafe Thread methods removed"
short: "Thread.stop…"
track: cleanup
summary: "`destroy` and `stop(Throwable)` removed (11); `stop()`, `suspend()` and `resume()` throw UOE (20); `suspend/resume` removed (23)."
stages:
  - { version: 11, status: removed, note: "Thread.destroy, stop(Throwable)" }
  - { version: 20, status: behavior-change, note: "stop(), suspend(), resume() throw UOE" }
  - { version: 23, status: removed, note: "suspend, resume, ThreadGroup.stop" }
migration:
  impact: adjust
  at: [11, 20, 23]
  scope: source
  priority: medium
  action: "Use cooperative cancellation: `interrupt()` plus checking a flag."
---

## Why

These methods were deprecated in Java 1.2 because they are inherently unsafe: stopping a thread midway leaves objects
in a broken state. Virtual threads were the final reason to clean them up.
