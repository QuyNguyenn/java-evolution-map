---
id: vector-api
title: "Vector API"
short: "Vector API"
track: panama
summary: "Tính toán SIMD trên CPU từ Java – incubator suốt từ 16, chờ Valhalla."
stages:
  - { version: 16, status: incubator, jep: 338 }
  - { version: 17, status: incubator, jep: 414 }
  - { version: 18, status: incubator, jep: 417 }
  - { version: 19, status: incubator, jep: 426 }
  - { version: 20, status: incubator, jep: 438 }
  - { version: 21, status: incubator, jep: 448 }
  - { version: 22, status: incubator, jep: 460 }
  - { version: 23, status: incubator, jep: 469 }
  - { version: 24, status: incubator, jep: 489 }
  - { version: 25, status: incubator, jep: 508 }
  - { version: 26, status: incubator, jep: 529 }
migration:
  impact: aware
  priority: low
related: [value-classes]
---

## Vì sao

Machine learning, xử lý ảnh, mã hóa cần tận dụng lệnh SIMD. JIT tự vector hóa được một phần nhưng không đáng tin.
API vẫn ở incubator vì chờ Valhalla: vector nên là value type để không tốn chi phí object.

## Lưu ý

Dùng với `--add-modules jdk.incubator.vector`. Ví dụ rõ nhất về sự phụ thuộc giữa các dự án (Panama chờ Valhalla).
