---
id: sealed-classes
title: "Sealed classes & interfaces"
short: "Sealed"
track: amber-data
summary: "Restrict the set of subclasses with `sealed ... permits ...`."
stages:
  - { version: 15, status: preview, jep: 360 }
  - { version: 16, status: preview, jep: 397 }
  - { version: 17, status: final, jep: 409 }
migration:
  impact: aware
  priority: low
related: [records, pattern-matching-switch]
---

## Why

Inheritance in Java was either open to everyone or fully closed (`final`). Many domain models are closed sets (a
`PaymentResult` is only `Success` or `Failure`). Sealed types tell the compiler the set, so switch can check
exhaustiveness – add a subtype and the compiler points to every place that must handle it.

## Before / after

**Java 8**

```java
// Nothing stops another class from implementing PaymentResult
interface PaymentResult {}
final class Success implements PaymentResult { ... }
final class Failure implements PaymentResult { ... }
```

**Java 17+**

```java
sealed interface PaymentResult permits Success, Failure {}
record Success(String txId) implements PaymentResult {}
record Failure(String reason) implements PaymentResult {}
```
