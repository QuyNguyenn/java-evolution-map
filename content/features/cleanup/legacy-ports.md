---
id: legacy-ports
title: "Gỡ các port cũ"
short: "Port cũ"
track: cleanup
summary: "Solaris/SPARC (15), Windows 32-bit (24), mọi port 32-bit x86 (25)."
stages:
  - { version: 14, status: deprecated-for-removal, jep: 362 }
  - { version: 15, status: removed, jep: 381, note: "Solaris/SPARC" }
  - { version: 21, status: deprecated-for-removal, jep: 449, note: "Windows 32-bit" }
  - { version: 24, status: removed, jep: 479, note: "Windows 32-bit" }
  - { version: 24, status: deprecated-for-removal, jep: 501, note: "x86 32-bit" }
  - { version: 25, status: removed, jep: 503, note: "x86 32-bit" }
migration:
  impact: adjust
  at: [15, 24, 25]
  scope: runtime
  priority: low
  action: "Chuyển hạ tầng sang 64-bit (x64/AArch64)."
---

## Vì sao

Mỗi port tốn công sức bảo trì cho mọi tính năng mới (Loom, Leyden…). Nền tảng ít người dùng bị cắt để tập trung.
