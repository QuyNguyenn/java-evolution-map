---
id: tls-legacy-disabled
title: "Tắt TLS 1.0 và 1.1 mặc định"
short: "Tắt TLS 1.0/1.1"
track: defaults
summary: "TLS 1.0/1.1 bị thêm vào `jdk.tls.disabledAlgorithms`."
stages:
  - { version: 16, status: default-change }
migration:
  impact: adjust
  at: [16]
  scope: runtime
  priority: medium
  action: "Kết nối tới server cũ có thể lỗi SSLHandshakeException: nâng cấp server; tạm thời chỉnh `java.security`."
backports:
  - { release: "8u291", date: 2021-04-20 }
related: [tls-13]
---

## Vì sao

TLS 1.0/1.1 có điểm yếu đã biết và bị các chuẩn (RFC 8996) loại bỏ.
