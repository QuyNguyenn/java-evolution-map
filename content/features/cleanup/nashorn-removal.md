---
id: nashorn-removal
title: "Gỡ Nashorn JavaScript engine"
short: "Gỡ Nashorn"
track: cleanup
summary: "Deprecated ở 11, bị gỡ ở 15; `getEngineByName(\"nashorn\")` trả về null."
stages:
  - { version: 8, status: final, note: "Nashorn ra đời" }
  - { version: 11, status: deprecated-for-removal, jep: 335 }
  - { version: 15, status: removed, jep: 372 }
migration:
  impact: adjust
  at: [15]
  scope: build
  priority: high
  action: "Thêm `org.openjdk.nashorn:nashorn-core` (standalone) hoặc chuyển sang GraalJS."
---

## Vì sao

Tốc độ phát triển của ECMAScript vượt quá khả năng bảo trì của nhóm JDK. GraalJS là lựa chọn tốt hơn.
