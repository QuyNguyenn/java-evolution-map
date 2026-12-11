---
id: flexible-constructor-bodies
title: "Flexible constructor bodies"
short: "Flexible ctor"
track: amber-syntax
summary: "Cho phép câu lệnh trước `super(...)`/`this(...)` (validate, tính tham số) miễn không dùng `this`."
stages:
  - { version: 22, status: preview, jep: 447, note: "statements before super(...)" }
  - { version: 23, status: preview, jep: 482 }
  - { version: 24, status: preview, jep: 492 }
  - { version: 25, status: final, jep: 513 }
migration:
  impact: aware
  priority: low
---

## Vì sao

Quy tắc "super() phải là câu lệnh đầu tiên" buộc developer viết helper static chỉ để validate tham số. Quy tắc thật
sự cần là "không dùng `this` trước khi lớp cha được khởi tạo" – Java 25 chỉ giữ đúng ràng buộc đó.

## Trước / sau

**Java 8**

```java
class Employee extends Person {
    Employee(String name, int age) {
        super(validate(name), age);           // phải gọi helper static
    }
    private static String validate(String n) {
        if (n.isBlank()) throw new IllegalArgumentException();
        return n;
    }
}
```

**Java 25**

```java
class Employee extends Person {
    Employee(String name, int age) {
        if (name.isBlank()) throw new IllegalArgumentException();
        super(name, age);
    }
}
```
