---
id: collection-factories
title: "Collection factory methods"
short: "List.of"
track: core-api
summary: "`List.of`, `Set.of`, `Map.of` (9); `copyOf`, `toUnmodifiableList` (10)."
stages:
  - { version: 9, status: final, jep: 269 }
  - { version: 10, status: final, note: "List.copyOf, Collectors.toUnmodifiable*" }
migration:
  impact: aware
  priority: medium
---

## Why

Creating a small immutable collection in Java 8 took three or four lines, or `Arrays.asList` (whose elements can be
changed).

## Before / after

**Java 8**

```java
List<String> roles = Collections.unmodifiableList(Arrays.asList("ADMIN", "USER"));
Map<String, Integer> m = new HashMap<>();
m.put("a", 1); m.put("b", 2);
```

**Java 9+**

```java
List<String> roles = List.of("ADMIN", "USER");
Map<String, Integer> m = Map.of("a", 1, "b", 2);
```

## Notes

Nulls are rejected; iteration order of `Set.of`/`Map.of` changes between JVM runs – do not write tests that depend on it.
