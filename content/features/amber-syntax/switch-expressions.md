---
id: switch-expressions
title: "Switch expressions"
short: "Switch expr"
track: amber-syntax
summary: "Switch returns a value, `case X ->` syntax without fall-through, several labels per case, `yield`."
stages:
  - { version: 12, status: preview, jep: 325 }
  - { version: 13, status: preview, jep: 354 }
  - { version: 14, status: final, jep: 361 }
migration:
  impact: aware
  priority: low
related: [pattern-matching-switch, restricted-identifiers]
---

## Why

The switch statement inherited from C makes it easy to forget `break` and forces a temporary variable. Switch
expressions fix both and pave the way for pattern matching in switch (Java 21).

## Before / after

**Java 8**

```java
String label;
switch (day) {
    case SATURDAY:
    case SUNDAY:
        label = "Weekend";
        break;
    default:
        label = "Weekday";
}
```

**Java 14+**

```java
String label = switch (day) {
    case SATURDAY, SUNDAY -> "Weekend";
    default -> "Weekday";
};
```
