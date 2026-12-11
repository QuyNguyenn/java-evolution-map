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

## Vì sao

Tạo một collection nhỏ bất biến trong Java 8 cần 3–4 dòng hoặc `Arrays.asList` (sửa được phần tử).

## Trước / sau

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

## Lưu ý

Không chấp nhận null; thứ tự lặp `Set.of`/`Map.of` thay đổi giữa các lần chạy JVM – không viết test phụ thuộc thứ tự.
