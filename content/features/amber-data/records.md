---
id: records
title: "Records"
short: "Records"
track: amber-data
summary: "Class dữ liệu bất biến: tự sinh constructor, accessor, equals/hashCode/toString."
stages:
  - { version: 14, status: preview, jep: 359 }
  - { version: 15, status: preview, jep: 384 }
  - { version: 16, status: final, jep: 395 }
migration:
  impact: aware
  priority: low
related: [sealed-classes, record-patterns]
---

## Vì sao

Một DTO đơn giản trong Java 8 cần hàng chục dòng (hoặc Lombok). Record không chỉ là "viết tắt": nó khai báo rằng
class *chính là* dữ liệu của nó, cho phép compiler hỗ trợ phân rã (record patterns) và serialization an toàn hơn.

## Trước / sau

**Java 8**

```java
public final class Point {
    private final int x;
    private final int y;
    public Point(int x, int y) { this.x = x; this.y = y; }
    public int getX() { return x; }
    public int getY() { return y; }
    @Override public boolean equals(Object o) { ... }
    @Override public int hashCode() { ... }
    @Override public String toString() { ... }
}
```

**Java 16+**

```java
public record Point(int x, int y) {
    public Point {                       // compact constructor để validate
        if (x < 0 || y < 0) throw new IllegalArgumentException();
    }
}
```

## Lưu ý

Jackson 2.12+, Hibernate 6 (embeddable), Spring Boot 3 hỗ trợ record. Record không dùng được làm JPA entity.
