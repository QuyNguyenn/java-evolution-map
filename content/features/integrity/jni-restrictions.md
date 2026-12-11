---
id: jni-restrictions
title: "Prepare to restrict JNI"
short: "JNI warnings"
track: integrity
summary: "The JVM warns when native code is loaded or called without permission; this will become an error."
stages:
  - { version: 24, status: behavior-change, jep: 472 }
migration:
  impact: adjust
  at: [24]
  scope: runtime
  priority: medium
  action: "Add `--enable-native-access=ALL-UNNAMED` (or the module name). Affects Netty native transport, RocksDB, sqlite-jdbc, JNA..."
related: [foreign-function-memory]
---

## Why

Native code bypasses every Java guarantee. Integrity by default: operations that break the rules must be explicitly
allowed by the operator, not done silently by a library.
