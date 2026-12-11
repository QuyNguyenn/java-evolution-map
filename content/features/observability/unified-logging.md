---
id: unified-logging
title: "Unified JVM Logging (-Xlog)"
short: "-Xlog"
track: observability
summary: "Thay hệ thống GC log cũ; nhiều flag log cũ làm JVM không khởi động."
stages:
  - { version: 9, status: final, jep: 158 }
  - { version: 9, status: final, jep: 271, note: "GC logging" }
migration:
  impact: adjust
  at: [9]
  scope: runtime
  priority: high
  action: "Chuyển flag GC log sang `-Xlog`; cập nhật công cụ phân tích GC log."
related: [obsolete-jvm-flags]
---

## Vì sao

Mỗi subsystem của JVM từng có flag log riêng, format riêng. -Xlog thống nhất cú pháp, mức log, đầu ra và rotation.

## Trước / sau

**Java 8**

```bash
-XX:+PrintGCDetails -XX:+PrintGCDateStamps -Xloggc:gc.log
-XX:+UseGCLogFileRotation -XX:NumberOfGCLogFiles=5 -XX:GCLogFileSize=20M
```

**Java 9+**

```bash
-Xlog:gc*:file=gc.log:time,uptime,level,tags:filecount=5,filesize=20m
```
