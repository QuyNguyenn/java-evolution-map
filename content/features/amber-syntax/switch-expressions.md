---
id: switch-expressions
title: "Switch expressions"
short: "Switch expr"
track: amber-syntax
summary: "Switch trả về giá trị, cú pháp `case X ->` không fall-through, nhiều nhãn trên một case, `yield`."
stages:
  - { version: 12, status: preview, jep: 325 }
  - { version: 13, status: preview, jep: 354 }
  - { version: 14, status: final, jep: 361 }
migration:
  impact: aware
  priority: low
related: [pattern-matching-switch, restricted-identifiers]
---

## Vì sao

Switch statement kế thừa từ C dễ quên `break` và buộc phải gán biến trung gian. Switch expression sửa hai lỗi đó và
là bước đệm cho pattern matching trong switch (Java 21).

## Trước / sau

**Java 8**

```java
String label;
switch (day) {
    case SATURDAY:
    case SUNDAY:
        label = "Cuối tuần";
        break;
    default:
        label = "Ngày thường";
}
```

**Java 14+**

```java
String label = switch (day) {
    case SATURDAY, SUNDAY -> "Cuối tuần";
    default -> "Ngày thường";
};
```
