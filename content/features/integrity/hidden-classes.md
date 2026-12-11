---
id: hidden-classes
title: "Hidden classes replace Unsafe.defineAnonymousClass"
short: "Hidden classes"
track: integrity
summary: "A standard API for frameworks that generate classes at run time (15); `Unsafe.defineAnonymousClass` removed (17)."
stages:
  - { version: 15, status: final, jep: 371 }
  - { version: 17, status: removed, note: "Unsafe.defineAnonymousClass" }
migration:
  impact: adjust
  at: [17]
  scope: build
  priority: medium
  action: "Upgrade frameworks that generate classes at run time (ByteBuddy, cglib, Groovy, Javassist...)."
related: [strong-encapsulation]
---

## Why

Frameworks (lambdas, proxies, Groovy, ByteBuddy…) need to generate short-lived classes. Previously only an internal
Unsafe API could do it. Hidden classes provide the supported way, after which the old path was closed.
