---
id: pattern-matching-instanceof
title: "Pattern matching for instanceof"
short: "instanceof"
track: amber-data
summary: "`if (obj instanceof String s)` – test the type and bind a variable in one step."
stages:
  - { version: 14, status: preview, jep: 305 }
  - { version: 15, status: preview, jep: 375 }
  - { version: 16, status: final, jep: 394 }
migration:
  impact: aware
  priority: low
related: [pattern-matching-switch]
---

## Why

The `instanceof` + cast pair is boilerplate repeated everywhere and easy to cast wrongly. This is the first brick of
pattern matching – Amber's biggest direction.

## Before / after

**Java 8**

```java
if (shape instanceof Circle) {
    Circle c = (Circle) shape;
    return Math.PI * c.radius() * c.radius();
}
```

**Java 16+**

```java
if (shape instanceof Circle c) {
    return Math.PI * c.radius() * c.radius();
}
```
