---
id: security-manager
title: "Security Manager removed"
short: "Security Manager"
track: integrity
summary: "Deprecated for removal in 17, permanently disabled in 24."
stages:
  - { version: 17, status: deprecated-for-removal, jep: 411 }
  - { version: 24, status: removed, jep: 486, note: "permanently disabled" }
migration:
  impact: adjust
  at: [17, 24]
  scope: source
  priority: high
  action: "`System.setSecurityManager` throws UnsupportedOperationException from 24; `-Djava.security.manager=...` (other than `disallow`) makes the JVM fail to start. Remove sandboxing code; check old libraries and app servers."
related: [applet-api]
---

## Why

The Security Manager was designed for applets running untrusted code. It was rarely used correctly, added cost to
every JDK operation, and does not defend against modern threats. Isolation at the container/OS level is more
effective.
