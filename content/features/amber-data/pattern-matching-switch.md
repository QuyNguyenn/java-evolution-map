---
id: pattern-matching-switch
title: "Pattern matching cho switch"
short: "Switch pattern"
track: amber-data
summary: "Type pattern, guard `when`, `case null`, kiểm tra exhaustiveness với sealed type."
stages:
  - { version: 17, status: preview, jep: 406 }
  - { version: 18, status: preview, jep: 420 }
  - { version: 19, status: preview, jep: 427 }
  - { version: 20, status: preview, jep: 433 }
  - { version: 21, status: final, jep: 441 }
migration:
  impact: aware
  priority: low
related: [switch-expressions, sealed-classes, record-patterns]
---

## Vì sao

Ghép records + sealed + switch thành "data-oriented programming": dữ liệu là record bất biến, tập kiểu là sealed, và
logic là switch trên kiểu – được compiler kiểm tra đầy đủ. Thay thế chuỗi `if-else instanceof` và nhiều chỗ dùng
Visitor pattern.

## Trước / sau

**Java 8**

```java
String describe(Object o) {
    if (o == null) return "null";
    if (o instanceof Integer && (Integer) o > 100) return "số lớn";
    if (o instanceof Integer) return "số";
    if (o instanceof String) return "chuỗi " + ((String) o).length();
    return "khác";
}
```

**Java 21+**

```java
String describe(Object o) {
    return switch (o) {
        case null -> "null";
        case Integer i when i > 100 -> "số lớn";
        case Integer i -> "số";
        case String s -> "chuỗi " + s.length();
        default -> "khác";
    };
}

// Với sealed type: không cần default, thêm subtype mới -> lỗi biên dịch
double fee(PaymentResult r) {
    return switch (r) {
        case Success s -> 0.01;
        case Failure f -> 0;
    };
}
```
