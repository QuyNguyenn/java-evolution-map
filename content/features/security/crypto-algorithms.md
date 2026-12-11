---
id: crypto-algorithms
title: "Thuật toán mật mã mới"
short: "Crypto mới"
track: security
summary: "DRBG, SHA-3 (9); X25519, ChaCha20 (11); EdDSA (15); KEM API (21)."
stages:
  - { version: 9, status: final, jep: 273, note: "DRBG" }
  - { version: 9, status: final, jep: 287, note: "SHA-3" }
  - { version: 11, status: final, jep: 324, note: "X25519/X448" }
  - { version: 11, status: final, jep: 329, note: "ChaCha20-Poly1305" }
  - { version: 15, status: final, jep: 339, note: "EdDSA" }
  - { version: 21, status: final, jep: 452, note: "KEM API" }
migration:
  impact: aware
  priority: low
---

## Vì sao

Chuẩn mật mã liên tục thay đổi; JDK phải hỗ trợ thuật toán hiện đại để ứng dụng không phụ thuộc Bouncy Castle.
