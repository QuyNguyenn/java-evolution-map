---
id: version-string
title: "Định dạng version string mới"
short: "Version string"
track: defaults
summary: "`java.version` là \"9\", \"11.0.2\", \"25.0.1\" thay vì \"1.8.0_xxx\"."
stages:
  - { version: 9, status: behavior-change, jep: 223 }
migration:
  impact: adjust
  at: [9]
  scope: source
  priority: medium
  action: "Sửa code/script parse `java.version` kiểu `1.x`; dùng `Runtime.version()`."
---

## Vì sao

Đánh số `1.x` là di sản từ thời Java 1.2. Chuẩn hóa `$FEATURE.$INTERIM.$UPDATE` chuẩn bị cho mô hình phát hành mới.

## Trước / sau

**Có thể vỡ khi migrate**

```java
String v = System.getProperty("java.version");     // "1.8.0_202"
int major = Integer.parseInt(v.split("\\.")[1]);  // Java 25: "25.0.1" -> 0 hoặc lỗi
```

**Java 9+**

```java
int major = Runtime.version().feature();            // 25
```
