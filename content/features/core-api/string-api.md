---
id: string-api
title: "String API mới"
short: "String API"
track: core-api
summary: "isBlank, lines, strip, repeat (11); indent, transform (12); formatted (15); StringBuilder.repeat (21)."
stages:
  - { version: 11, status: final }
  - { version: 12, status: final }
  - { version: 15, status: final, note: "formatted, stripIndent" }
  - { version: 21, status: final, note: "StringBuilder.repeat, splitWithDelimiters" }
migration:
  impact: aware
  priority: low
---

## Vì sao

Các thao tác chuỗi phổ biến nhất trước đây cần Apache Commons Lang.

## Trước / sau

**Java 8**

```java
if (s == null || s.trim().isEmpty()) { ... }
String line = new String(new char[20]).replace("\0", "-");
String msg = String.format("Hello %s", name);
```

**Java 11+/15+**

```java
if (s == null || s.isBlank()) { ... }
String line = "-".repeat(20);
String msg = "Hello %s".formatted(name);
```

## Lưu ý

`strip()` hiểu khoảng trắng Unicode, khác `trim()`.
