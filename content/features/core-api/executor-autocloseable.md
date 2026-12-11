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

Forgetting to `shutdown()` an executor is a common thread leak; with virtual threads, executors are often short-lived.
