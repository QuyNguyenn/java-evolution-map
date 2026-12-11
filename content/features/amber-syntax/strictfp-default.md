---
id: strictfp-default
title: "Always-strict floating-point"
short: "strictfp"
track: amber-syntax
summary: "Mọi phép toán floating-point đều strict; modifier `strictfp` thừa."
stages:
  - { version: 17, status: behavior-change, jep: 306 }
migration:
  impact: aware
  priority: low
---

## Vì sao

Khác biệt giữa strict và default floating-point chỉ còn ý nghĩa với phần cứng x87 cũ. Thống nhất về một chế độ giúp
kết quả giống nhau trên mọi nền tảng và đơn giản hóa đặc tả.

## Lưu ý

javac cảnh báo khi gặp `strictfp`; có thể xóa an toàn.
