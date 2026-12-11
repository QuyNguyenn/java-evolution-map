---
id: project-coin-milling
title: "Milling Project Coin"
short: "Project Coin+"
track: amber-syntax
summary: "Các tinh chỉnh nhỏ: diamond với anonymous class, try-with-resources dùng biến có sẵn, @SafeVarargs trên private method."
stages:
  - { version: 9, status: final, jep: 213 }
migration:
  impact: aware
  priority: low
related: [underscore-identifier]
---

## Vì sao

Java 7 (Project Coin) để lại vài chỗ gồ ghề. Java 9 làm mượt chúng để code đỡ lặp, không thay đổi ngữ nghĩa.

## Trước / sau

**Java 8**

```java
Connection conn = dataSource.getConnection();
try (Connection c = conn) {
    // ...
}
```

**Java 9**

```java
Connection conn = dataSource.getConnection();
try (conn) {          // biến effectively final dùng trực tiếp
    // ...
}
```
