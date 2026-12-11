---
id: system-class-loader
title: "System class loader không còn là URLClassLoader"
short: "ClassLoader"
track: jigsaw
summary: "Cast `(URLClassLoader) ClassLoader.getSystemClassLoader()` ném ClassCastException."
stages:
  - { version: 9, status: behavior-change, jep: 261 }
migration:
  impact: adjust
  at: [9]
  scope: source
  priority: medium
  action: "Tạo `URLClassLoader` riêng cho plugin, hoặc dùng `Instrumentation.appendToSystemClassLoaderSearch`."
related: [module-system]
---

## Vì sao

Hệ thống class loader được thiết kế lại theo module (boot, platform, application). Mẹo thêm JAR vào classpath lúc
runtime bằng `addURL` qua reflection không còn hợp lệ.
