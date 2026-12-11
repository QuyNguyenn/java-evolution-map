---
id: underscore-identifier
title: "`_` không còn là identifier"
short: "_ bị cấm"
track: amber-syntax
summary: "Dùng `_` làm tên biến là lỗi biên dịch từ Java 9; từ Java 22 `_` mang nghĩa biến không dùng tới."
stages:
  - { version: 8, status: deprecated, note: "javac cảnh báo" }
  - { version: 9, status: removed, jep: 213, note: "lỗi biên dịch" }
migration:
  impact: adjust
  at: [9]
  scope: source
  priority: medium
  action: "Đổi tên mọi biến/tham số tên `_` (hay gặp trong lambda và code sinh tự động)."
related: [unnamed-variables]
---

## Vì sao

`_` được giữ lại để sau này dùng làm ký hiệu "biến không đặt tên". Java 9 cấm dùng nó làm tên biến, và Java 22
dùng đúng ký hiệu này cho unnamed variables.
