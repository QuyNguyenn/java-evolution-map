---
id: string-templates
title: "String Templates (đã bị rút)"
short: "String Templates"
track: amber-syntax
summary: "Nội suy chuỗi `STR.\"Hello \\{name}\"` – preview ở 21–22, bị gỡ khỏi JDK 23 để thiết kế lại."
stages:
  - { version: 21, status: preview, jep: 430 }
  - { version: 22, status: preview, jep: 459 }
  - { version: 23, status: withdrawn, note: "gỡ khỏi JDK để thiết kế lại" }
migration:
  impact: adjust
  at: [23]
  scope: source
  priority: high
  action: "Chỉ ảnh hưởng code bật --enable-preview: thay bằng `String.formatted()`, `MessageFormat` hoặc nối chuỗi."
related: [string-api]
---

## Vì sao

Ví dụ rõ nhất cho thấy preview feature có thể bị rút: sau phản hồi của cộng đồng, nhóm Amber kết luận thiết kế chưa
đúng và gỡ hẳn thay vì đóng băng một API chưa tốt. Đây là lý do không nên dùng preview feature trong production.
