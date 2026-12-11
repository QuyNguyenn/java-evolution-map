---
id: deprecated-constructors
title: "Locale & URL constructors deprecated"
short: "Locale/URL ctor"
track: cleanup
summary: "`new Locale(...)` (19) and `new URL(String)` (20) are deprecated."
stages:
  - { version: 19, status: deprecated, note: "Locale" }
  - { version: 20, status: deprecated, note: "URL" }
migration:
  impact: adjust
  at: [19, 20]
  scope: source
  priority: low
  action: "Use `Locale.of(...)`/`Locale.forLanguageTag(...)` and `URI.create(s).toURL()`."
---

## Why

`new URL(String)` parses inconsistently and does not validate; `Locale` has clearer factory methods.

## Before / after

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
