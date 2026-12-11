---
id: primitive-patterns
title: "Primitive types trong pattern, instanceof, switch"
short: "Primitive pat."
track: amber-data
summary: "Pattern và switch trên kiểu nguyên thủy (long, float, double, boolean) – vẫn đang preview."
stages:
  - { version: 23, status: preview, jep: 455 }
  - { version: 24, status: preview, jep: 488 }
  - { version: 25, status: preview, jep: 507 }
  - { version: 26, status: preview, jep: 530 }
  - { version: 27, status: preview, jep: 532 }
migration:
  impact: aware
  priority: low
related: [pattern-matching-switch]
---

## Vì sao

Hoàn thiện tính đồng nhất của pattern matching: hiện tại pattern chỉ hoạt động tốt với kiểu tham chiếu. Tính năng
này cũng là bước chuẩn bị cho Valhalla (value types).

## Lưu ý

Preview qua nhiều vòng – chưa nên dùng cho production.
