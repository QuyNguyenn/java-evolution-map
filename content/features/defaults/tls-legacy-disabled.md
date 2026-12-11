---
id: tls-legacy-disabled
title: "TLS 1.0 and 1.1 disabled by default"
short: "TLS 1.0/1.1 off"
track: defaults
summary: "TLS 1.0/1.1 are added to `jdk.tls.disabledAlgorithms`."
stages:
  - { version: 16, status: default-change }
migration:
  impact: adjust
  at: [16]
  scope: runtime
  priority: medium
  action: "Connections to old servers may fail with SSLHandshakeException: upgrade the server; adjust `java.security` only temporarily."
backports:
  - { release: "8u291", date: 2021-04-20 }
related: [tls-13]
---

## Why

TLS 1.0/1.1 have known weaknesses and have been deprecated by the standards (RFC 8996).
