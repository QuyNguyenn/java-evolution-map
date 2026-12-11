---
id: java-time
title: "java.time (JSR 310)"
short: "java.time"
track: core-api
summary: "LocalDate, ZonedDateTime, Instant, Duration... thay Date/Calendar – mốc 8; bổ sung ở 9."
stages:
  - { version: 8, status: final, note: "JSR 310" }
  - { version: 9, status: final, note: "datesUntil, ofInstant, toXxxPart" }
migration:
  impact: aware
  priority: low
---

## Vì sao

`java.util.Date` mutable, tháng đánh số từ 0, `SimpleDateFormat` không thread-safe. java.time (dựa trên Joda-Time) sửa
toàn bộ.

## Trước / sau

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
