---
id: unnamed-variables
title: "Unnamed variables & patterns (`_`)"
short: "Unnamed _"
track: amber-syntax
summary: "Use `_` for variables and patterns you do not need: `catch (Exception _)`, `case Point(var x, _)`."
stages:
  - { version: 21, status: preview, jep: 443 }
  - { version: 22, status: final, jep: 456 }
migration:
  impact: aware
  priority: low
related: [underscore-identifier, record-patterns]
---

## Why

Variables that must be declared but are never used (swallowed exceptions, extra lambda parameters, unneeded record
components) clutter code and trigger warnings. `_` states the intent: deliberately ignored.

## Before / after

**Before**

```java
try { ... } catch (NumberFormatException ignored) { return 0; }
map.forEach((key, value) -> System.out.println(key));
```

**Java 22+**

```java
try { ... } catch (NumberFormatException _) { return 0; }
map.forEach((key, _) -> System.out.println(key));
```
