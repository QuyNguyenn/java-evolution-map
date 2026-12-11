---
id: epsilon-gc
title: "Epsilon GC"
short: "Epsilon"
track: gc
summary: "GC không thu hồi bộ nhớ – dùng để benchmark và test."
stages:
  - { version: 11, status: experimental, jep: 318 }
migration:
  impact: aware
  priority: low
---

## Vì sao

Cần một GC "không làm gì" để đo chi phí thật của GC và cho các job ngắn hạn.
