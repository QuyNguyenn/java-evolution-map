---
id: jni-restrictions
title: "Chuẩn bị hạn chế JNI"
short: "JNI warnings"
track: integrity
summary: "JVM cảnh báo khi load/gọi native chưa được cho phép; tương lai sẽ thành lỗi."
stages:
  - { version: 24, status: behavior-change, jep: 472 }
migration:
  impact: adjust
  at: [24]
  scope: runtime
  priority: medium
  action: "Thêm `--enable-native-access=ALL-UNNAMED` (hoặc tên module). Ảnh hưởng Netty native transport, RocksDB, sqlite-jdbc, JNA..."
related: [foreign-function-memory]
---

## Vì sao

Code native vượt qua mọi bảo đảm của Java. Nguyên tắc "integrity by default": thao tác vượt rào phải được người vận
hành cho phép tường minh, không để thư viện tự ý làm.
