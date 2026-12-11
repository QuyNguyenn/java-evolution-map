---
id: value-based-classes
title: "Cảnh báo value-based class"
short: "Value-based"
track: valhalla
summary: "Deprecate constructor của wrapper (`new Integer(..)`), cảnh báo `synchronized` trên value-based class."
stages:
  - { version: 9, status: deprecated, note: "constructor wrapper" }
  - { version: 16, status: deprecated-for-removal, jep: 390 }
migration:
  impact: adjust
  at: [16]
  scope: source
  priority: low
  action: "Thay `new Integer/Long/...` bằng `valueOf`/autoboxing; không dùng value-based object làm lock."
related: [value-classes]
---

## Vì sao

Valhalla sẽ biến `Integer`, `LocalDate`, `Optional`… thành value class – không có identity. Code dựa vào identity
(so sánh `==`, khóa `synchronized`, `new Integer`) sẽ hỏng. JEP 390 là bước dọn đường từ sớm.

## Trước / sau

**Java 8**

```java
Integer count = new Integer(5);
synchronized (count) { ... }
```

**Java 16+**

```java
Integer count = Integer.valueOf(5);   // hoặc autoboxing
synchronized (lock) { ... }           // lock là Object riêng
```
