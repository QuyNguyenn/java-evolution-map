---
id: record-patterns
title: "Record patterns"
short: "Record patterns"
track: amber-data
summary: "Phân rã record ngay trong instanceof/switch, hỗ trợ lồng nhau."
stages:
  - { version: 19, status: preview, jep: 405 }
  - { version: 20, status: preview, jep: 432 }
  - { version: 21, status: final, jep: 440 }
migration:
  impact: aware
  priority: low
related: [records, pattern-matching-switch, unnamed-variables]
---

## Vì sao

Khi đã biết record "chính là dữ liệu của nó", compiler có thể tách các thành phần ra ngay trong pattern – giống
destructuring ở các ngôn ngữ hàm.

## Trước / sau

**Java 16**

```java
if (obj instanceof Line l) {
    Point start = l.start();
    int x = start.x();
    ...
}
```

**Java 21+**

```java
if (obj instanceof Line(Point(var x, var y), Point end)) {
    ...
}
```
