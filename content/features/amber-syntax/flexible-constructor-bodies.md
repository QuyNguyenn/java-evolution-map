---
id: flexible-constructor-bodies
title: "Flexible constructor bodies"
short: "Flexible ctor"
track: amber-syntax
summary: "Statements are allowed before `super(...)`/`this(...)` (validation, computing arguments) as long as they do not use `this`."
stages:
  - { version: 22, status: preview, jep: 447, note: "statements before super(...)" }
  - { version: 23, status: preview, jep: 482 }
  - { version: 24, status: preview, jep: 492 }
  - { version: 25, status: final, jep: 513 }
migration:
  impact: aware
  priority: low
---

## Why

The rule "super() must be the first statement" forced developers to write static helpers just to validate
arguments. The rule actually needed is "do not use `this` before the superclass is initialised" – Java 25 keeps only
that constraint.

## Before / after

**Java 8**

```java
class Employee extends Person {
    Employee(String name, int age) {
        super(validate(name), age);           // a static helper is required
    }
    private static String validate(String n) {
        if (n.isBlank()) throw new IllegalArgumentException();
        return n;
    }
}
```

**Java 25**

```java
class Employee extends Person {
    Employee(String name, int age) {
        if (name.isBlank()) throw new IllegalArgumentException();
        super(name, age);
    }
}
```
