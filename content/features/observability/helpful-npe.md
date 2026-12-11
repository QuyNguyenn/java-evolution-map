---
id: helpful-npe
title: "Helpful NullPointerExceptions"
short: "Helpful NPE"
track: observability
summary: "Message NPE chỉ rõ biến/biểu thức nào null."
stages:
  - { version: 14, status: final, jep: 358 }
  - { version: 15, status: default-change, note: "bật mặc định" }
migration:
  impact: aware
  priority: low
---

## Vì sao

`NullPointerException` ở dòng `a.b().c().d()` không cho biết phần nào null.

## Trước / sau

**Java 8**

```text
Exception in thread "main" java.lang.NullPointerException
    at App.main(App.java:5)
```

**Java 15+**

```text
Exception in thread "main" java.lang.NullPointerException:
  Cannot invoke "Address.city()" because the return value of "User.address()" is null
```

## Lưu ý

Test assert trên message của NPE có thể cần cập nhật.
