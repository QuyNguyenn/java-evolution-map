---
id: tls-13
title: "TLS 1.3"
short: "TLS 1.3"
track: security
summary: "Faster handshakes and weak algorithms removed."
stages:
  - { version: 11, status: final, jep: 332 }
migration:
  impact: aware
  priority: low
backports:
  - { release: "8u261", date: 2020-07-14 }
related: [tls-legacy-disabled, post-quantum]
---

## Why

TLS 1.3 (RFC 8446) is the current standard – noticeably faster and safer.

## Notes

Check compatibility with older proxies and load balancers. In Java 8 updates from 8u261, TLS 1.3 is available but disabled by default for client connections; enable it with `-Djdk.tls.client.protocols=TLSv1.3,TLSv1.2`.
