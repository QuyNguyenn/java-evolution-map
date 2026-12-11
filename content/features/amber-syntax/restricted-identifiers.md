---
id: restricted-identifiers
title: "Từ khóa ngữ cảnh mới (var, yield, record, sealed, permits)"
short: "Từ khóa mới"
track: amber-syntax
summary: "Các tính năng ngôn ngữ mới đặt thêm restricted identifier/contextual keyword, có thể làm lỗi code cũ."
stages:
  - { version: 10, status: behavior-change, jep: 286, note: "var không dùng làm tên type" }
  - { version: 14, status: behavior-change, jep: 361, note: "yield() không qualifier" }
  - { version: 16, status: behavior-change, jep: 395, note: "record" }
  - { version: 17, status: behavior-change, jep: 409, note: "sealed, permits" }
migration:
  impact: adjust
  at: [10, 14, 16, 17]
  scope: source
  priority: low
  action: "Đổi tên type trùng `var`/`record`/`sealed`/`permits`; viết `Thread.yield()` thay vì `yield()`."
related: [local-var-inference, switch-expressions, records, sealed-classes]
---

## Vì sao

Để thêm cú pháp mà không phá code cũ, Java dùng "contextual keyword" – từ chỉ đặc biệt ở vị trí cú pháp nhất định.
Tuy vậy vẫn còn vài góc cạnh: không thể đặt tên class là `var`/`record`, và gọi method `yield(...)` không qualifier sẽ lỗi.
