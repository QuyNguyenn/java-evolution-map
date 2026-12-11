---
id: stream-api
title: "Stream API & Optional"
short: "Stream/Optional"
track: core-api
summary: "Introduced in 8, extended in 9 (takeWhile, ofNullable), 10 (orElseThrow), 11 (isEmpty), 16 (toList), 24 (gatherers)."
stages:
  - { version: 8, status: final, note: "JSR 335" }
  - { version: 9, status: final, note: "takeWhile, dropWhile, ofNullable, Optional.or/stream" }
  - { version: 10, status: final, note: "Optional.orElseThrow()" }
  - { version: 11, status: final, note: "Optional.isEmpty, Predicate.not" }
  - { version: 16, status: final, note: "Stream.toList(), mapMulti" }
migration:
  impact: aware
  priority: low
related: [stream-gatherers, collection-factories]
---

## Why

Stream and Optional in Java 8 lacked common operations. Later releases closed the gaps that previously required Guava
or StreamEx.

## Before / after

**Java 8**

```java
List<String> names = users.stream()
        .map(User::getName)
        .filter(n -> !n.trim().isEmpty())
        .collect(Collectors.toList());
String name = opt.isPresent() ? opt.get() : fallback();
```

**Java 16+**

```java
List<String> names = users.stream()
        .map(User::getName)
        .filter(Predicate.not(String::isBlank))
        .toList();                       // note: the result is NOT modifiable
String name = opt.or(this::fallbackOpt).orElseThrow();
```

## Notes

`Stream.toList()` returns an unmodifiable list, unlike `Collectors.toList()` – do not replace it blindly when later code calls `add/remove`.
