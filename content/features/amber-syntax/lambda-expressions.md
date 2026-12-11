---
id: lambda-expressions
title: "Lambda & method reference"
short: "Lambda"
track: amber-syntax
summary: "Hàm như giá trị: lambda, method reference, functional interface – mốc xuất phát của Java hiện đại."
stages:
  - { version: 8, status: final, note: "JSR 335" }
migration:
  impact: aware
  priority: low
related: [stream-api, default-methods]
---

## Vì sao

Trước Java 8, truyền hành vi cho một method phải dùng anonymous class dài dòng. Lambda giúp viết API kiểu hàm
(Stream, Optional, CompletableFuture) và là nền móng cho gần như mọi cải tiến API sau này.

## Trước / sau

**Java 7**

```java
Collections.sort(users, new Comparator<User>() {
    @Override
    public int compare(User a, User b) {
        return a.getName().compareTo(b.getName());
    }
});
```

**Java 8**

```java
users.sort(Comparator.comparing(User::getName));
```
