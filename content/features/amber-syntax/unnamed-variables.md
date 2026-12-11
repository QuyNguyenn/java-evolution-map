---
id: unnamed-variables
title: "Unnamed variables & patterns (`_`)"
short: "Unnamed _"
track: amber-syntax
summary: "Dùng `_` cho biến/pattern không dùng tới: `catch (Exception _)`, `case Point(var x, _)`."
stages:
  - { version: 21, status: preview, jep: 443 }
  - { version: 22, status: final, jep: 456 }
migration:
  impact: aware
  priority: low
related: [underscore-identifier, record-patterns]
---

## Vì sao

Biến bắt buộc khai báo nhưng không dùng (exception bị nuốt, tham số lambda thừa, thành phần record không cần) làm
nhiễu code và sinh cảnh báo. `_` nói rõ ý định "cố tình bỏ qua".

## Trước / sau

**Trước**

```java
try { ... } catch (NumberFormatException ignored) { return 0; }
map.forEach((key, value) -> System.out.println(key));
```

**Java 22+**

```java
try { ... } catch (NumberFormatException _) { return 0; }
map.forEach((key, _) -> System.out.println(key));
```
