---
id: serialization-filters
title: "Serialization filters"
short: "Serial filter"
track: security
summary: "Lọc class khi deserialize (9); filter theo ngữ cảnh (17)."
stages:
  - { version: 9, status: final, jep: 290 }
  - { version: 17, status: final, jep: 415, note: "context-specific" }
migration:
  impact: aware
  priority: high
backports:
  - { release: "8u121", date: 2017-01-17 }
---

## Vì sao

Java deserialization là nguồn của rất nhiều lỗ hổng RCE nghiêm trọng. Filter cho phép allow-list class được phép.

## Lưu ý

Nếu ứng dụng còn dùng Java serialization, nên cấu hình `jdk.serialFilter`.
