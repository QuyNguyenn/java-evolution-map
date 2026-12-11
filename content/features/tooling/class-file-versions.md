---
id: class-file-versions
title: "Class file version tăng theo từng bản"
short: "Class file ver."
track: tooling
summary: "Java 8 = 52, 11 = 55, 17 = 61, 21 = 65, 25 = 69 – thư viện bytecode cũ không đọc được class mới."
stages:
  - { version: 11, status: behavior-change, note: "55" }
  - { version: 17, status: behavior-change, note: "61" }
  - { version: 21, status: behavior-change, note: "65" }
  - { version: 25, status: behavior-change, note: "69" }
migration:
  impact: adjust
  at: [11, 17, 21, 25]
  scope: build
  priority: high
  action: "Nâng cấp mọi thư viện/plugin thao tác bytecode lên bản hỗ trợ JDK đích."
related: [class-file-api]
---

## Vì sao

Mỗi bản Java mới tăng major version của class file. Mọi công cụ đọc bytecode (ASM, ByteBuddy, JaCoCo, Lombok, Spring…)
phải biết phiên bản đó – nguyên nhân phổ biến nhất của lỗi khi nâng cấp JDK.

## Trước / sau

**Lỗi điển hình**

```text
java.lang.IllegalArgumentException: Unsupported class file major version 69
```

**Cách xử lý**

```bash
# Nâng cấp: ASM, ByteBuddy, Javassist, Lombok, JaCoCo, Mockito, AspectJ,
# Spring, Hibernate, maven-compiler/surefire/shade plugin, Gradle
mvn versions:display-dependency-updates
```
