---
id: post-quantum
title: "Mật mã hậu lượng tử (PQC)"
short: "Post-quantum"
track: security
summary: "ML-KEM, ML-DSA (24); KDF API (25); PEM (25, preview); hybrid key exchange cho TLS 1.3 (27)."
stages:
  - { version: 24, status: final, jep: 496, note: "ML-KEM" }
  - { version: 24, status: final, jep: 497, note: "ML-DSA" }
  - { version: 24, status: preview, jep: 478, note: "KDF" }
  - { version: 25, status: final, jep: 510, note: "KDF API" }
  - { version: 25, status: preview, jep: 470, note: "PEM encodings" }
  - { version: 27, status: final, jep: 527, note: "hybrid key exchange TLS 1.3" }
migration:
  impact: aware
  priority: low
---

## Vì sao

Máy tính lượng tử tương lai có thể phá RSA/ECC; dữ liệu mã hóa hôm nay có thể bị lưu lại để giải mã sau
("harvest now, decrypt later"). Chuyển dịch sang thuật toán chuẩn FIPS 203/204 cần bắt đầu sớm.
