---
id: executor-autocloseable
title: "ExecutorService implements AutoCloseable"
short: "Executor close"
track: core-api
summary: "`close()` chờ các task hoàn tất – dùng trong try-with-resources."
stages:
  - { version: 19, status: final }
migration:
  impact: aware
  priority: low
related: [virtual-threads]
---

## Vì sao

Quên `shutdown()` executor là lỗi phổ biến gây rò rỉ thread; cùng với virtual threads, executor thường là ngắn hạn.
