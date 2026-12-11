---
id: properties-utf8
title: "File .properties đọc bằng UTF-8"
short: "Properties UTF-8"
track: defaults
summary: "ResourceBundle đọc file .properties bằng UTF-8 (fallback ISO-8859-1)."
stages:
  - { version: 9, status: default-change, jep: 226 }
migration:
  impact: aware
  priority: low
---

## Vì sao

Bắt buộc `native2ascii` để viết tiếng Việt trong file message là trải nghiệm tệ không cần thiết.
