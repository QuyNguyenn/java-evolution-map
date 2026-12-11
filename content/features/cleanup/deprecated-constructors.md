---
id: deprecated-constructors
title: "Constructor Locale & URL deprecated"
short: "Locale/URL ctor"
track: cleanup
summary: "`new Locale(...)` (19) và `new URL(String)` (20) bị deprecated."
stages:
  - { version: 19, status: deprecated, note: "Locale" }
  - { version: 20, status: deprecated, note: "URL" }
migration:
  impact: adjust
  at: [19, 20]
  scope: source
  priority: low
  action: "Dùng `Locale.of(...)`/`Locale.forLanguageTag(...)` và `URI.create(s).toURL()`."
---

## Vì sao

`new URL(String)` parse không nhất quán và không validate; `Locale` có factory method rõ nghĩa hơn.

## Trước / sau

**Java 8**

```java
Locale vi = new Locale("vi", "VN");
URL url = new URL("https://example.com/api");
```

**Java 20+**

```java
Locale vi = Locale.of("vi", "VN");
URL url = URI.create("https://example.com/api").toURL();
```
