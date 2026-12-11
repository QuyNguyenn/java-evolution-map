---
id: unsafe-memory-access
title: "sun.misc.Unsafe memory-access bị loại bỏ"
short: "Unsafe memory"
track: integrity
summary: "Deprecated for removal (23), cảnh báo lúc chạy ở lần dùng đầu tiên (24)."
stages:
  - { version: 23, status: deprecated-for-removal, jep: 471 }
  - { version: 24, status: behavior-change, jep: 498, note: "cảnh báo lúc chạy" }
migration:
  impact: adjust
  at: [23, 24]
  scope: build
  priority: medium
  action: "Nâng cấp thư viện dùng Unsafe (Netty, Kryo, Chronicle, Hazelcast...). Tạm ẩn cảnh báo: `--sun-misc-unsafe-memory-access=allow`."
related: [foreign-function-memory, var-handles]
---

## Vì sao

`Unsafe` cho phép đọc/ghi bộ nhớ tùy ý – nguồn gốc của crash JVM và lỗ hổng. Đã có thay thế chính thống: VarHandle
(9) cho on-heap, FFM API (22) cho off-heap. Lộ trình sẽ tiến tới ném exception.
