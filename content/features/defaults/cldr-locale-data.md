---
id: cldr-locale-data
title: "CLDR is the default locale data"
short: "CLDR"
track: defaults
summary: "Locale-sensitive date/number/currency formatting switches to Unicode CLDR data (9); CLDR 42 uses NNBSP (20); COMPAT removed (23)."
stages:
  - { version: 9, status: default-change, jep: 252 }
  - { version: 20, status: behavior-change, note: "CLDR 42: U+202F before AM/PM" }
  - { version: 21, status: deprecated, note: "startup warning when COMPAT/JRE is selected" }
  - { version: 23, status: removed, note: "COMPAT locale provider" }
migration:
  impact: adjust
  at: [9, 20, 23]
  scope: test
  priority: high
  action: "Use explicit patterns for exchanged data; update tests that compare formatted strings. `-Djava.locale.providers=COMPAT` is only a stopgap and is gone from 23."
  restore:
    - { at: 9, where: "java", how: "-Djava.locale.providers=COMPAT,CLDR", until: 22, note: "Startup warning from 21; no effect from 23 (JDK-8174269)" }
related: [utf8-default]
---

## Why

The JDK's own locale data was outdated and differed from other platforms. CLDR is the Unicode standard and is updated
continuously – in exchange, formatted output can differ from Java 8.

## Before / after

**May break on migration**

```java
// Output depends on locale data -> differs between Java 8 and 9+
String s = DateTimeFormatter.ofLocalizedDate(FormatStyle.MEDIUM)
        .withLocale(Locale.of("vi", "VN")).format(date);
LocalTime.parse("3:30 PM", DateTimeFormatter.ofLocalizedTime(FormatStyle.SHORT)); // fails from 20
```

**Safe**

```java
// Exchanged data: always use explicit patterns
DateTimeFormatter.ofPattern("dd/MM/yyyy");
DateTimeFormatter.ofPattern("h:mm a", Locale.US);
```
