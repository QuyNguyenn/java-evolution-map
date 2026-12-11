---
id: pack200-removal
title: "Gỡ Pack200"
short: "Gỡ Pack200"
track: cleanup
summary: "Công cụ và API `java.util.jar.Pack200` bị gỡ."
stages:
  - { version: 11, status: deprecated-for-removal, jep: 336 }
  - { version: 14, status: removed, jep: 367 }
migration:
  impact: adjust
  at: [14]
  scope: source
  priority: low
  action: "Dùng nén chuẩn (zip/gzip) hoặc thư viện ngoài."
---

## Vì sao

Pack200 nén JAR cho applet/Web Start qua mạng chậm – không còn lý do tồn tại.
