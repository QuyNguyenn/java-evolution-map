---
id: default-methods
title: "Default & static methods in interfaces"
short: "Default method"
track: amber-syntax
summary: "Interfaces can contain method bodies (default/static); Java 9 adds private methods."
stages:
  - { version: 8, status: final, note: "JSR 335" }
  - { version: 9, status: final, jep: 213, note: "private interface methods" }
migration:
  impact: aware
  priority: low
related: [lambda-expressions]
---

## Why

To add `stream()`, `forEach()` and friends to `Collection` without breaking millions of existing implementations,
Java needed a backward-compatible way to evolve interfaces. Default methods are that mechanism; private methods (9)
let default methods share logic without exposing it.

## Before / after

**Java 8 – duplicated logic**

```java
interface Report {
    default String html() { return "<p>" + body().trim() + "</p>"; }
    default String text() { return body().trim(); }
    String body();
}
```

**Java 9 – private method**

```java
interface Report {
    default String html() { return "<p>" + clean() + "</p>"; }
    default String text() { return clean(); }
    private String clean() { return body().trim(); }
    String body();
}
```
