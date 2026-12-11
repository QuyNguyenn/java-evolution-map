---
id: zgc
title: "ZGC"
short: "ZGC"
track: gc
summary: "GC pause dưới mili giây với heap tới nhiều TB: experimental (11), production (15), generational (21)."
stages:
  - { version: 11, status: experimental, jep: 333 }
  - { version: 15, status: final, jep: 377 }
  - { version: 21, status: final, jep: 439, note: "Generational ZGC" }
  - { version: 23, status: default-change, jep: 474, note: "generational mặc định" }
  - { version: 24, status: removed, jep: 490, note: "chế độ non-generational" }
migration:
  impact: adjust
  at: [24]
  scope: runtime
  priority: low
  action: "Nếu đang dùng ZGC: gỡ `-XX:+/-ZGenerational` (từ 24 chỉ còn generational)."
---

## Vì sao

Heap hàng trăm GB và yêu cầu latency mili giây (trading, game, search) vượt khả năng của GC truyền thống. ZGC làm
gần như mọi việc concurrent với ứng dụng.
