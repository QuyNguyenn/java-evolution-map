---
id: cldr-locale-data
title: "CLDR là locale data mặc định"
short: "CLDR"
track: defaults
summary: "Format ngày/số/tiền tệ theo locale đổi sang dữ liệu Unicode CLDR (9); CLDR 42 dùng NNBSP (20); gỡ COMPAT (23)."
stages:
  - { version: 9, status: default-change, jep: 252 }
  - { version: 20, status: behavior-change, note: "CLDR 42: U+202F trước AM/PM" }
  - { version: 23, status: removed, note: "locale provider COMPAT" }
migration:
  impact: adjust
  at: [9, 20, 23]
  scope: test
  priority: high
  action: "Dùng pattern tường minh cho dữ liệu trao đổi; cập nhật test so sánh chuỗi format. `-Djava.locale.providers=COMPAT` chỉ là tạm thời và không còn từ 23."
related: [utf8-default]
---

## Vì sao

Dữ liệu locale riêng của JDK lỗi thời và khác các nền tảng khác. CLDR là chuẩn chung của Unicode, được cập nhật
liên tục – đổi lại, output format có thể khác Java 8.

## Trước / sau

**Có thể vỡ khi migrate**

```java
// Output phụ thuộc locale data -> khác giữa Java 8 và 9+
String s = DateTimeFormatter.ofLocalizedDate(FormatStyle.MEDIUM)
        .withLocale(Locale.of("vi", "VN")).format(date);
LocalTime.parse("3:30 PM", DateTimeFormatter.ofLocalizedTime(FormatStyle.SHORT)); // lỗi từ 20
```

**An toàn**

```java
// Dữ liệu trao đổi: luôn dùng pattern tường minh
DateTimeFormatter.ofPattern("dd/MM/yyyy");
DateTimeFormatter.ofPattern("h:mm a", Locale.US);
```
