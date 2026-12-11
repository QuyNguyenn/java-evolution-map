---
id: new-ports
title: "Port mới"
short: "Port mới"
track: platform
summary: "Alpine/musl & Windows/AArch64 (16), macOS/AArch64 – Apple Silicon (17), Linux/RISC-V (19)."
stages:
  - { version: 16, status: final, jep: 386, note: "Alpine/musl" }
  - { version: 16, status: final, jep: 388, note: "Windows/AArch64" }
  - { version: 17, status: final, jep: 391, note: "macOS/AArch64" }
  - { version: 19, status: final, jep: 422, note: "Linux/RISC-V" }
migration:
  impact: aware
  priority: low
---

## Vì sao

Phần cứng ARM phổ biến trên cloud (Graviton) và laptop (Apple Silicon); image Alpine nhỏ gọn cho container.

## Lưu ý

Chạy native trên AWS Graviton có thể giảm chi phí đáng kể.
