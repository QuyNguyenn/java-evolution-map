---
id: class-file-versions
title: "Class-file version bumps every release"
short: "Class file ver."
track: tooling
summary: "Java 8 = 52, 11 = 55, 17 = 61, 21 = 65, 25 = 69 – old bytecode libraries cannot read newer classes."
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
  action: "Upgrade every bytecode-processing library and plugin to a version that supports the target JDK."
related: [class-file-api]
---

## Why

Each Java release increments the class-file major version. Every tool that reads bytecode (ASM, ByteBuddy, JaCoCo,
Lombok, Spring…) must know that version – the most common cause of failures when upgrading the JDK.

## Before / after

**Typical error**

```text
java.lang.IllegalArgumentException: Unsupported class file major version 69
```

**How to handle it**

```bash
# Upgrade: ASM, ByteBuddy, Javassist, Lombok, JaCoCo, Mockito, AspectJ,
# Spring, Hibernate, maven-compiler/surefire/shade plugins, Gradle
mvn versions:display-dependency-updates
```
