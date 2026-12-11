---
id: text-blocks
title: "Text blocks"
short: "Text blocks"
track: amber-syntax
summary: "Chuỗi nhiều dòng `\"\"\" ... \"\"\"`, tự xử lý indent, escape `\\` nối dòng và `\\s`."
stages:
  - { version: 13, status: preview, jep: 355 }
  - { version: 14, status: preview, jep: 368 }
  - { version: 15, status: final, jep: 378 }
migration:
  impact: aware
  priority: low
---

## Vì sao

SQL, JSON, HTML trong code Java trước đây là chuỗi nối bằng `+` và `\n`, rất khó đọc và dễ sai. Text block giữ
nguyên hình dạng văn bản.

## Trước / sau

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
