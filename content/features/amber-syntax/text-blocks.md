---
id: text-blocks
title: "Text blocks"
short: "Text blocks"
track: amber-syntax
summary: "Multi-line strings `\"\"\" ... \"\"\"` with automatic indentation handling, `\\` line joins and `\\s`."
stages:
  - { version: 13, status: preview, jep: 355 }
  - { version: 14, status: preview, jep: 368 }
  - { version: 15, status: final, jep: 378 }
migration:
  impact: aware
  priority: low
---

## Why

SQL, JSON and HTML embedded in Java used to be strings glued together with `+` and `\n`, hard to read and easy to
get wrong. A text block keeps the shape of the text.

## Before / after

**Java 8**

```java
String sql = "SELECT id, name\n" +
             "FROM users\n" +
             "WHERE status = 'ACTIVE'";
```

**Java 15+**

```java
String sql = """
    SELECT id, name
    FROM users
    WHERE status = 'ACTIVE'
    """;
```
