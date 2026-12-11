---
id: gc-combinations-removal
title: "Gỡ các tổ hợp GC deprecated"
short: "Tổ hợp GC cũ"
track: gc
summary: "DefNew+CMS, ParNew+SerialOld, incremental CMS (9); ParallelScavenge+SerialOld deprecated (14)."
stages:
  - { version: 9, status: removed, jep: 214 }
  - { version: 14, status: deprecated, jep: 366 }
migration:
  impact: adjust
  at: [9]
  scope: runtime
  priority: medium
  action: "Rà JAVA_OPTS, bỏ các tổ hợp này."
---

## Vì sao

Các tổ hợp hiếm dùng nhưng tốn chi phí kiểm thử cho mọi thay đổi.
