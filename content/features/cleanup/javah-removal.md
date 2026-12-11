---
id: javah-removal
title: "Gỡ công cụ javah"
short: "Gỡ javah"
track: cleanup
summary: "Sinh header JNI bằng `javac -h`."
stages:
  - { version: 10, status: removed, jep: 313 }
migration:
  impact: adjust
  at: [10]
  scope: build
  priority: low
  action: "Dùng `javac -h <dir>`."
---

## Vì sao

Chức năng đã được tích hợp vào javac từ Java 8.
