---
id: local-var-inference
title: "Local-variable type inference (`var`)"
short: "var"
track: amber-syntax
summary: "Type inference for local variables with an initializer; Java 11 allows `var` in lambda parameters."
stages:
  - { version: 10, status: final, jep: 286 }
  - { version: 11, status: final, jep: 323, note: "var in lambda parameters" }
migration:
  impact: aware
  priority: low
related: [restricted-identifiers]
---

## Why

Writing a type twice (`Map<String, List<Order>> m = new HashMap<String, List<Order>>()`) is pure noise. `var` applies
only to local variables so public APIs always keep explicit types. `var` in lambdas (11) exists mainly to allow
annotations on parameters.

## Before / after

**Java 8**

```java
Map<String, List<Order>> ordersByCustomer = new HashMap<>();
for (Map.Entry<String, List<Order>> e : ordersByCustomer.entrySet()) { ... }
```

**Java 10+**

```java
var ordersByCustomer = new HashMap<String, List<Order>>();
for (var e : ordersByCustomer.entrySet()) { ... }

BiFunction<String, String, String> f = (@NonNull var a, @NonNull var b) -> a + b; // Java 11
```

## Notes

Use `var` when the type is obvious from the right-hand side; avoid it when it hurts readability (e.g. `var x = service.process();`).
