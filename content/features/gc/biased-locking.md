---
id: biased-locking
title: "Biased locking bị tắt"
short: "Biased locking"
track: gc
summary: "Tắt mặc định và deprecated (15)."
stages:
  - { version: 15, status: deprecated, jep: 374 }
migration:
  impact: aware
  priority: low
---

## Vì sao

Tối ưu cho `Vector`, `Hashtable`, `StringBuffer` thời Java 1.x, nay ít lợi ích nhưng rất phức tạp trong HotSpot.

## Lưu ý

Code nặng `synchronized` không tranh chấp có thể chậm nhẹ; gỡ `-XX:+UseBiasedLocking` khỏi cấu hình.
