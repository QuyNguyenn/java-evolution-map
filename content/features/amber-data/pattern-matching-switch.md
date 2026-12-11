---
id: pattern-matching-switch
title: "Pattern matching for switch"
short: "Switch pattern"
track: amber-data
summary: "Type patterns, `when` guards, `case null`, exhaustiveness checking with sealed types."
stages:
  - { version: 17, status: preview, jep: 406 }
  - { version: 18, status: preview, jep: 420 }
  - { version: 19, status: preview, jep: 427 }
  - { version: 20, status: preview, jep: 433 }
  - { version: 21, status: final, jep: 441 }
migration:
  impact: aware
  priority: low
related: [switch-expressions, sealed-classes, record-patterns]
---

## Why

Records + sealed + switch add up to data-oriented programming: data is immutable records, the set of types is
sealed, and logic is a switch over types – fully checked by the compiler. It replaces `if-else instanceof` chains
and many uses of the Visitor pattern.

## Before / after

**Java 8**

```java
String describe(Object o) {
    if (o == null) return "null";
    if (o instanceof Integer && (Integer) o > 100) return "large number";
    if (o instanceof Integer) return "number";
    if (o instanceof String) return "string " + ((String) o).length();
    return "other";
}
```

**Java 21+**

```java
String describe(Object o) {
    return switch (o) {
        case null -> "null";
        case Integer i when i > 100 -> "large number";
        case Integer i -> "number";
        case String s -> "string " + s.length();
        default -> "other";
    };
}

// With a sealed type: no default needed, a new subtype -> compile error
double fee(PaymentResult r) {
    return switch (r) {
        case Success s -> 0.01;
        case Failure f -> 0;
    };
}
```
