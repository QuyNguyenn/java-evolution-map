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
  restore:
    - { at: 16, where: "security", how: "Remove TLSv1, TLSv1.1 from jdk.tls.disabledAlgorithms", note: "At your own risk; upgrade the server instead" }
backports:
  - { release: "8u291", date: 2021-04-20 }
related: [tls-13]
---

## Why

TLS 1.0/1.1 have known weaknesses and RFC 8996 formally deprecates them. Before Java 16 the JDK still offered them
by default, so a client could silently negotiate a weak protocol with an old server. Disabling them by default makes
the handshake fail instead, so the weak endpoint is found and upgraded.

## Notes

The change (JDK-8202343) also reached OpenJDK 8u292 and 11.0.11.
