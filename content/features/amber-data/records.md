---
id: records
title: "Records"
short: "Records"
track: amber-data
summary: "Immutable data classes: constructor, accessors, equals/hashCode/toString generated."
stages:
  - { version: 14, status: preview, jep: 359 }
  - { version: 15, status: preview, jep: 384 }
  - { version: 16, status: final, jep: 395 }
migration:
  impact: aware
  priority: low
related: [sealed-classes, record-patterns]
---

## Why

A simple DTO in Java 8 takes dozens of lines (or Lombok). A record is not just shorthand: it declares that the class
*is* its data, which lets the compiler support deconstruction (record patterns) and safer serialization.

## Before / after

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
    public Point {                       // compact constructor for validation
        if (x < 0 || y < 0) throw new IllegalArgumentException();
    }
}
```

## Notes

Jackson 2.12+, Hibernate 6 (embeddables) and Spring Boot 3 support records. A record cannot be a JPA entity.
