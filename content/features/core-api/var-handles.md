---
id: var-handles
title: "VarHandles"
short: "VarHandle"
track: core-api
summary: "Truy cập biến với các chế độ memory ordering – thay Unsafe và AtomicXxxFieldUpdater."
stages:
  - { version: 9, status: final, jep: 193 }
migration:
  impact: aware
  priority: low
related: [unsafe-memory-access]
---

## Vì sao

Thư viện concurrency cần thao tác atomic/fence mà trước đây chỉ có qua `sun.misc.Unsafe`. VarHandle là API chính
thống, an toàn – điều kiện để dần khóa Unsafe.
