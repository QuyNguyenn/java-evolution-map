---
id: metaspace
title: "PermGen bị thay bằng Metaspace"
short: "Metaspace"
track: gc
summary: "Metadata class lưu ở native memory; `-XX:MaxPermSize` hết tác dụng; elastic metaspace (16)."
stages:
  - { version: 8, status: final, jep: 122 }
  - { version: 16, status: final, jep: 387, note: "Elastic Metaspace" }
migration:
  impact: aware
  priority: low
  note: "Nếu cấu hình JVM còn sót -XX:PermSize/-XX:MaxPermSize, hãy gỡ; dùng -XX:MaxMetaspaceSize khi cần giới hạn."
---

## Vì sao

`OutOfMemoryError: PermGen space` là lỗi quen thuộc vì PermGen có kích thước cố định. Metaspace tự giãn theo nhu cầu.
