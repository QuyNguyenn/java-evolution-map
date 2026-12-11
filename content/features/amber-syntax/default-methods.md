---
id: default-methods
title: "Default & static method trong interface"
short: "Default method"
track: amber-syntax
summary: "Interface có thể chứa method có thân (default/static); Java 9 thêm private method."
stages:
  - { version: 8, status: final, note: "JSR 335" }
  - { version: 9, status: final, jep: 213, note: "private method trong interface" }
migration:
  impact: aware
  priority: low
related: [lambda-expressions]
---

## Vì sao

Để thêm `stream()`, `forEach()`… vào `Collection` mà không phá vỡ hàng triệu implementation có sẵn, Java cần một cách
tiến hóa interface tương thích ngược. Default method ra đời vì lý do đó; private method (9) giúp các default method
dùng chung logic mà không lộ ra ngoài.

## Trước / sau

**Java 8 – logic trùng lặp**

```java
interface Report {
    default String html() { return "<p>" + body().trim() + "</p>"; }
    default String text() { return body().trim(); }
    String body();
}
```

**Java 9 – private method**

```java
interface Report {
    default String html() { return "<p>" + clean() + "</p>"; }
    default String text() { return clean(); }
    private String clean() { return body().trim(); }
    String body();
}
```
