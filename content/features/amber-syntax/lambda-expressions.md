---
id: lambda-expressions
title: "Lambdas & method references"
short: "Lambda"
track: amber-syntax
summary: "Functions as values: lambdas, method references and functional interfaces – the starting point of modern Java."
stages:
  - { version: 8, status: final, note: "JSR 335" }
migration:
  impact: aware
  priority: low
related: [stream-api, default-methods]
---

## Why

Before Java 8, passing behaviour to a method required a verbose anonymous class. Lambdas made functional-style APIs
(Stream, Optional, CompletableFuture) practical and underpin almost every later API improvement.

## Before / after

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
