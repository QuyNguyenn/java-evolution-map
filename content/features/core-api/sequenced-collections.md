---
id: sequenced-collections
title: "Sequenced Collections"
short: "Sequenced"
track: core-api
summary: "getFirst/getLast/addFirst/reversed() thống nhất cho List, Deque, LinkedHashSet, SortedSet, LinkedHashMap."
stages:
  - { version: 21, status: final, jep: 431 }
migration:
  impact: adjust
  at: [21]
  scope: source
  priority: medium
  action: "Class tự cài List/Deque có method `reversed()`/`getFirst()`... với kiểu trả về khác sẽ lỗi biên dịch; code Kotlin gọi `removeFirst()` giờ resolve sang method Java mới."
---

## Vì sao

Java có nhiều collection có thứ tự nhưng không có kiểu chung để biểu diễn "có thứ tự": lấy phần tử cuối của List,
Deque, LinkedHashSet mỗi loại một cách.

## Trước / sau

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
