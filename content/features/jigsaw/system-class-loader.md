---
id: system-class-loader
title: "System class loader is no longer a URLClassLoader"
short: "ClassLoader"
track: jigsaw
summary: "Casting `(URLClassLoader) ClassLoader.getSystemClassLoader()` throws ClassCastException."
stages:
  - { version: 9, status: behavior-change, jep: 261 }
migration:
  impact: adjust
  at: [9]
  scope: source
  priority: medium
  action: "Create a dedicated `URLClassLoader` for plugins, or use `Instrumentation.appendToSystemClassLoaderSearch`."
related: [module-system]
---

## Why

The class loader hierarchy was redesigned around modules (boot, platform, application). The trick of adding JARs to
the classpath at run time via `addURL` and reflection no longer works.
