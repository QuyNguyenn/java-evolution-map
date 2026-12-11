---
id: obsolete-jvm-flags
title: "JVM flags lỗi thời"
short: "JVM flags"
track: tooling
summary: "Nhiều flag cũ bị bỏ qua kèm cảnh báo hoặc khiến JVM không khởi động ('Unrecognized VM option')."
stages:
  - { version: 9, status: behavior-change, note: "GC logging flags" }
  - { version: 14, status: behavior-change, note: "CMS flags" }
  - { version: 17, status: behavior-change, note: "--illegal-access" }
  - { version: 24, status: behavior-change, note: "ZGenerational" }
migration:
  impact: adjust
  at: [9, 14, 17, 24]
  scope: runtime
  priority: high
  action: "Rà toàn bộ JAVA_OPTS/Dockerfile/script; chạy thử `java <flags> -version` trên JDK đích."
related: [unified-logging, cms-removal]
---

## Vì sao

JVM dọn dẹp flag theo vòng deprecated → obsolete (bỏ qua) → expired (lỗi). Cấu hình tích lũy nhiều năm trong
Dockerfile, systemd, script là nơi dễ sót.
