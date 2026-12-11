---
id: class-data-sharing
title: "Class Data Sharing (CDS)"
short: "CDS"
track: leyden
summary: "Chia sẻ metadata class đã xử lý giữa các lần chạy: AppCDS (10), archive mặc định (12), dynamic archive (13)."
stages:
  - { version: 10, status: final, jep: 310, note: "AppCDS" }
  - { version: 12, status: final, jep: 341, note: "archive CDS mặc định" }
  - { version: 13, status: final, jep: 350, note: "dynamic archive" }
migration:
  impact: aware
  priority: low
related: [aot-cache]
---

## Vì sao

Mỗi lần khởi động, JVM phải load, parse, verify hàng nghìn class giống hệt lần trước. CDS lưu kết quả lại để dùng
chung – tiền thân trực tiếp của AOT cache trong Leyden.

## Lưu ý

Tạo archive: `java -XX:ArchiveClassesAtExit=app.jsa -jar app.jar`, dùng: `-XX:SharedArchiveFile=app.jsa`.
