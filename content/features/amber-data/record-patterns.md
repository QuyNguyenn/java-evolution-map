---
id: record-patterns
title: "Record patterns"
short: "Record patterns"
track: amber-data
summary: "Deconstruct records directly in instanceof/switch, including nested patterns."
stages:
  - { version: 19, status: preview, jep: 405 }
  - { version: 20, status: preview, jep: 432 }
  - { version: 21, status: final, jep: 440 }
migration:
  impact: aware
  priority: low
related: [records, pattern-matching-switch, unnamed-variables]
---

## Why

Once a record is known to *be* its data, the compiler can pull the components out in the pattern itself – like
destructuring in functional languages.

## Before / after

**Java 16**

```java
if (obj instanceof Line l) {
    Point start = l.start();
    int x = start.x();
    ...
}
```

**Java 21+**

```java
if (obj instanceof Line(Point(var x, var y), Point end)) {
    ...
}
```
