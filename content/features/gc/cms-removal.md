---
id: cms-removal
title: "Gỡ CMS GC"
short: "Gỡ CMS"
track: gc
summary: "Concurrent Mark Sweep deprecated (9), bị gỡ (14)."
stages:
  - { version: 9, status: deprecated, jep: 291 }
  - { version: 14, status: removed, jep: 363 }
migration:
  impact: adjust
  at: [14]
  scope: runtime
  priority: high
  action: "Gỡ `-XX:+UseConcMarkSweepGC` và các flag `CMS*` (JVM bỏ qua kèm cảnh báo rồi dùng GC mặc định); tune lại với G1/ZGC."
---

## Vì sao

CMS phân mảnh heap và khó bảo trì; G1 (rồi ZGC, Shenandoah) thay thế tốt hơn. Duy trì nhiều GC làm chậm mọi thay
đổi trong HotSpot.
