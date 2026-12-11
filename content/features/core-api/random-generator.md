---
id: random-generator
title: "Enhanced PRNG & HexFormat"
short: "RandomGenerator"
track: core-api
summary: "Interface RandomGenerator và thuật toán mới (17); `java.util.HexFormat` (17)."
stages:
  - { version: 17, status: final, jep: 356, note: "RandomGenerator" }
  - { version: 17, status: final, note: "HexFormat" }
migration:
  impact: aware
  priority: low
---

## Vì sao

Các lớp Random cũ không có interface chung, khó thay thuật toán. HexFormat thay các hàm hex tự viết hoặc
`DatatypeConverter` (JAXB).
