---
id: java-time
title: "java.time (JSR 310)"
short: "java.time"
track: core-api
summary: "LocalDate, ZonedDateTime, Instant, Duration... replace Date/Calendar – introduced in 8, extended in 9."
stages:
  - { version: 8, status: final, note: "JSR 310" }
  - { version: 9, status: final, note: "datesUntil, ofInstant, toXxxPart" }
migration:
  impact: aware
  priority: low
---

## Why

`java.util.Date` is mutable, months start at 0, and `SimpleDateFormat` is not thread-safe. java.time (based on
Joda-Time) fixes all of it.

## Before / after

**Java 7**

```java
Calendar c = Calendar.getInstance();
c.add(Calendar.DAY_OF_MONTH, 7);
Date nextWeek = c.getTime();
```

**Java 8+**

```java
LocalDate nextWeek = LocalDate.now().plusWeeks(1);
```
