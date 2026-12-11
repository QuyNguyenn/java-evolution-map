---
id: stream-api
title: "Stream API & Optional"
short: "Stream/Optional"
track: core-api
summary: "Mốc 8, bổ sung ở 9 (takeWhile, ofNullable), 10 (orElseThrow), 11 (isEmpty), 16 (toList), 24 (gatherers)."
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

## Vì sao

Stream và Optional ở Java 8 còn thiếu những thao tác phổ biến. Các bản sau lấp dần khoảng trống mà trước đó phải dùng
Guava/StreamEx.

## Trước / sau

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
        .toList();                       // chú ý: kết quả KHÔNG sửa được
String name = opt.or(this::fallbackOpt).orElseThrow();
```

## Lưu ý

`Stream.toList()` trả về list unmodifiable, khác `Collectors.toList()` – đừng thay máy móc nếu code sau đó gọi `add/remove`.
