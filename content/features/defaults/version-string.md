---
id: version-string
title: "New version-string format"
short: "Version string"
track: defaults
summary: "`java.version` is \"9\", \"11.0.2\", \"25.0.1\" instead of \"1.8.0_xxx\"."
stages:
  - { version: 9, status: behavior-change, jep: 223 }
migration:
  impact: adjust
  at: [9]
  scope: source
  priority: medium
  action: "Fix code/scripts that parse `java.version` as `1.x`; use `Runtime.version()`."
---

## Why

The `1.x` numbering was a leftover from Java 1.2. The `$FEATURE.$INTERIM.$UPDATE` scheme prepared for the new release
model.

## Before / after

**May break on migration**

```java
String v = System.getProperty("java.version");     // "1.8.0_202"
int major = Integer.parseInt(v.split("\\.")[1]);  // Java 25: "25.0.1" -> 0 or an error
```

**Java 9+**

```java
int major = Runtime.version().feature();            // 25
```
