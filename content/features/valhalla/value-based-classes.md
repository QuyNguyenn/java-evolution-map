---
id: value-based-classes
title: "Value-based class warnings"
short: "Value-based"
track: valhalla
summary: "Wrapper constructors (`new Integer(..)`) deprecated; warnings for `synchronized` on value-based classes."
stages:
  - { version: 9, status: deprecated, note: "wrapper constructors" }
  - { version: 16, status: deprecated-for-removal, jep: 390 }
migration:
  impact: adjust
  at: [16]
  scope: source
  priority: low
  action: "Replace `new Integer/Long/...` with `valueOf` or autoboxing; never lock on value-based objects."
related: [value-classes]
---

## Why

Valhalla will turn `Integer`, `LocalDate`, `Optional` and others into value classes without identity. Code that relies
on identity (`==` comparison, `synchronized` locks, `new Integer`) will break. JEP 390 clears the way early.

## Before / after

**Java 8**

```java
Integer count = new Integer(5);
synchronized (count) { ... }
```

**Java 16+**

```java
Integer count = Integer.valueOf(5);   // or autoboxing
synchronized (lock) { ... }           // lock is a dedicated Object
```
