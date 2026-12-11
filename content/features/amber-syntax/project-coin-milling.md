---
id: project-coin-milling
title: "Milling Project Coin"
short: "Project Coin+"
track: amber-syntax
summary: "Small refinements: diamond with anonymous classes, try-with-resources on existing variables, @SafeVarargs on private methods."
stages:
  - { version: 9, status: final, jep: 213 }
migration:
  impact: aware
  priority: low
related: [underscore-identifier]
---

## Why

Java 7 (Project Coin) left a few rough edges. Java 9 smooths them so code repeats itself less, without changing
semantics.

## Before / after

**Java 8**

```java
Connection conn = dataSource.getConnection();
try (Connection c = conn) {
    // ...
}
```

**Java 9**

```java
Connection conn = dataSource.getConnection();
try (conn) {          // effectively final variable used directly
    // ...
}
```
