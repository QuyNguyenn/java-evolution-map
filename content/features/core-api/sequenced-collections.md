---
id: sequenced-collections
title: "Sequenced collections"
short: "Sequenced"
track: core-api
summary: "Uniform getFirst/getLast/addFirst/reversed() for List, Deque, LinkedHashSet, SortedSet and LinkedHashMap."
stages:
  - { version: 21, status: final, jep: 431 }
migration:
  impact: adjust
  at: [21]
  scope: source
  priority: medium
  action: "Classes implementing List/Deque with their own `reversed()`/`getFirst()`... and a different return type fail to compile; Kotlin code calling `removeFirst()` now resolves to the new Java method."
---

## Why

Java had many ordered collections but no common type for "ordered": getting the last element of a List, a Deque or a
LinkedHashSet each worked differently.

## Before / after

**Java 8**

```java
String first = list.get(0);
String last = list.get(list.size() - 1);
String lastKey = new ArrayList<>(linkedMap.keySet()).get(linkedMap.size() - 1);
```

**Java 21+**

```java
String first = list.getFirst();
String last = list.getLast();
String lastKey = linkedMap.lastEntry().getKey();
for (var x : list.reversed()) { ... }
```
