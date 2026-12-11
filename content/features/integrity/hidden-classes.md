---
id: hidden-classes
title: "Hidden classes thay Unsafe.defineAnonymousClass"
short: "Hidden classes"
track: integrity
summary: "API chuẩn cho framework sinh class lúc runtime (15); `Unsafe.defineAnonymousClass` bị gỡ (17)."
stages:
  - { version: 15, status: final, jep: 371 }
  - { version: 17, status: removed, note: "Unsafe.defineAnonymousClass" }
migration:
  impact: adjust
  at: [17]
  scope: build
  priority: medium
  action: "Nâng cấp framework sinh class runtime (ByteBuddy, cglib, Groovy, Javassist...)."
related: [strong-encapsulation]
---

## Vì sao

Framework (lambda, proxy, Groovy, ByteBuddy…) cần sinh class tạm thời. Trước đây chỉ có API nội bộ của Unsafe. Hidden
classes cung cấp cách chính thống, sau đó lối cũ bị đóng.
