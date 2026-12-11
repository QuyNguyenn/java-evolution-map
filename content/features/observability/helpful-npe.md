---
id: helpful-npe
title: "Helpful NullPointerExceptions"
short: "Helpful NPE"
track: observability
summary: "NPE messages name the variable or expression that was null."
stages:
  - { version: 14, status: final, jep: 358 }
  - { version: 15, status: default-change, note: "enabled by default" }
migration:
  impact: aware
  priority: low
  restore:
    - { at: 15, where: "java", how: "-XX:-ShowCodeDetailsInExceptionMessages", note: "Only if messages must not show variable names" }
---

## Why

A `NullPointerException` on `a.b().c().d()` did not say which part was null.

## Before / after

**Java 8**

```text
Exception in thread "main" java.lang.NullPointerException
    at App.main(App.java:5)
```

**Java 15+**

```text
Exception in thread "main" java.lang.NullPointerException:
  Cannot invoke "Address.city()" because the return value of "User.address()" is null
```

## Notes

Tests asserting on NPE messages may need updating.
