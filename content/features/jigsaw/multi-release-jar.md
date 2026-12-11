---
id: multi-release-jar
title: "Multi-release JAR"
short: "MR-JAR"
track: jigsaw
summary: "Một JAR chứa class riêng cho từng phiên bản Java (`META-INF/versions/N`)."
stages:
  - { version: 9, status: final, jep: 238 }
migration:
  impact: aware
  priority: low
---

## Vì sao

Tác giả thư viện muốn dùng API mới mà vẫn hỗ trợ Java 8. MR-JAR cho phép cùng một artifact chạy đúng trên nhiều
phiên bản.

## Lưu ý

Nhiều thư viện bạn đang dùng là MR-JAR – lý do chúng chạy được trên cả 8 và 25.
