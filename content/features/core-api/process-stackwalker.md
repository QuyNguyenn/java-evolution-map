---
id: process-stackwalker
title: "Process API & StackWalker"
short: "Process/Stack"
track: core-api
summary: "ProcessHandle: pid, cây process, onExit (9); StackWalker duyệt stack hiệu quả (9)."
stages:
  - { version: 9, status: final, jep: 102, note: "Process API" }
  - { version: 9, status: final, jep: 259, note: "StackWalker" }
migration:
  impact: aware
  priority: low
---

## Vì sao

Lấy pid hay biết ai gọi method hiện tại từng phải dùng mẹo phụ thuộc OS hoặc API nội bộ `sun.reflect.Reflection`.

## Trước / sau

**Java 8**

```java
String pid = ManagementFactory.getRuntimeMXBean().getName().split("@")[0];
```

**Java 9+**

```java
long pid = ProcessHandle.current().pid();
Class<?> caller = StackWalker.getInstance(StackWalker.Option.RETAIN_CLASS_REFERENCE).getCallerClass();
```
