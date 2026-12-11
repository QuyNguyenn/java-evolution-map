---
id: pattern-matching-instanceof
title: "Pattern matching cho instanceof"
short: "instanceof"
track: amber-data
summary: "`if (obj instanceof String s)` – kiểm tra kiểu và gán biến trong một bước."
stages:
  - { version: 14, status: preview, jep: 305 }
  - { version: 15, status: preview, jep: 375 }
  - { version: 16, status: final, jep: 394 }
migration:
  impact: aware
  priority: low
related: [pattern-matching-switch]
---

## Vì sao

Cặp `instanceof` + ép kiểu là boilerplate lặp lại khắp nơi và dễ ép sai kiểu. Đây là viên gạch đầu tiên của
pattern matching – hướng đi lớn nhất của Amber.

## Trước / sau

**Java 8**

```java
if (shape instanceof Circle) {
    Circle c = (Circle) shape;
    return Math.PI * c.radius() * c.radius();
}
```

**Java 16+**

```java
if (shape instanceof Circle c) {
    return Math.PI * c.radius() * c.radius();
}
```
