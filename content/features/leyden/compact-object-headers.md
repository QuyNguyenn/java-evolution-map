---
id: compact-object-headers
title: "Compact Object Headers (Project Lilliput)"
short: "Compact headers"
track: leyden
summary: "Object header giảm từ 12 xuống 8 byte trên 64-bit – giảm heap 10–20% với ứng dụng nhiều object nhỏ."
stages:
  - { version: 24, status: experimental, jep: 450 }
  - { version: 25, status: final, jep: 519, note: "product feature, bật thủ công" }
migration:
  impact: aware
  priority: low
related: [value-classes]
---

## Vì sao

Mỗi object Java tốn header 12–16 byte, nhiều khi lớn hơn chính dữ liệu. Lilliput thu nhỏ header để giảm memory và
tăng mật độ cache.

## Lưu ý

Bật bằng `-XX:+UseCompactObjectHeaders`; nên benchmark trước khi dùng production.
