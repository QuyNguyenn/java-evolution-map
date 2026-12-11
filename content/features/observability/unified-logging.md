---
id: unified-logging
title: "Unified JVM logging (-Xlog)"
short: "-Xlog"
track: observability
summary: "Replaces the old GC logging system; several old logging flags make the JVM refuse to start."
stages:
  - { version: 9, status: final, jep: 158 }
  - { version: 9, status: final, jep: 271, note: "GC logging" }
migration:
  impact: adjust
  at: [9]
  scope: runtime
  priority: high
  action: "Convert GC logging flags to `-Xlog`; update GC log analysis tools."
related: [obsolete-jvm-flags]
---

## Why

Every JVM subsystem used to have its own logging flags and formats. -Xlog unifies syntax, levels, outputs and
rotation.

## Before / after

**Java 8**

```bash
-XX:+PrintGCDetails -XX:+PrintGCDateStamps -Xloggc:gc.log
-XX:+UseGCLogFileRotation -XX:NumberOfGCLogFiles=5 -XX:GCLogFileSize=20M
```

**Java 9+**

```bash
-Xlog:gc*:file=gc.log:time,uptime,level,tags:filecount=5,filesize=20m
```
