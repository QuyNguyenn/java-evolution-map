---
id: process-stackwalker
title: "Process API & StackWalker"
short: "Process/Stack"
track: core-api
summary: "ProcessHandle: pid, process tree, onExit (9); StackWalker for efficient stack walking (9)."
stages:
  - { version: 9, status: final, jep: 102, note: "Process API" }
  - { version: 9, status: final, jep: 259, note: "StackWalker" }
migration:
  impact: aware
  priority: low
---

## Why

Getting the pid or finding out who called the current method used to require OS-specific tricks or the internal
`sun.reflect.Reflection` API.

## Before / after

**Java 8**

```java
String pid = ManagementFactory.getRuntimeMXBean().getName().split("@")[0];
```

**Java 9+**

```java
long pid = ProcessHandle.current().pid();
Class<?> caller = StackWalker.getInstance(StackWalker.Option.RETAIN_CLASS_REFERENCE).getCallerClass();
```
