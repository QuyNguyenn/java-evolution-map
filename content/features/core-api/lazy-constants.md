---
id: lazy-constants
title: "Lazy constants (Stable Values)"
short: "Lazy constants"
track: core-api
summary: "Giá trị khởi tạo lười một lần, JVM coi như hằng số – thay double-checked locking. Vẫn preview."
stages:
  - { version: 25, status: preview, jep: 502, note: "Stable Values" }
  - { version: 26, status: preview, note: "đổi tên Lazy Constants" }
  - { version: 27, status: preview, jep: 531 }
migration:
  impact: aware
  priority: low
---

## Vì sao

Khởi tạo lười an toàn đa luồng cần double-checked locking hoặc holder class – dễ sai, và JIT không tối ưu như hằng
số `static final`.
