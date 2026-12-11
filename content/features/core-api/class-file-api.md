---
id: class-file-api
title: "Class-File API"
short: "Class-File API"
track: core-api
summary: "API chuẩn đọc/ghi/biến đổi class file – thay ASM nội bộ JDK."
stages:
  - { version: 22, status: preview, jep: 457 }
  - { version: 23, status: preview, jep: 466 }
  - { version: 24, status: final, jep: 484 }
migration:
  impact: aware
  priority: low
related: [class-file-versions]
---

## Vì sao

JDK nhúng một bản ASM nội bộ, luôn trễ một nhịp so với định dạng class file mới – vòng luẩn quẩn khi phát hành 6 tháng
một lần. API riêng của JDK luôn đồng bộ với chính nó; về lâu dài giảm lỗi "Unsupported class file major version".
