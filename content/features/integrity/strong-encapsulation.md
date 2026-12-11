---
id: strong-encapsulation
title: "Strong encapsulation of JDK internals"
short: "Encapsulation"
track: integrity
summary: "Internal APIs (sun.*, com.sun.*) were locked down step by step: warnings in 9, denied by default in 16, no escape hatch in 17."
stages:
  - { version: 9, status: final, jep: 260, note: "internal APIs encapsulated, --illegal-access=permit" }
  - { version: 16, status: default-change, jep: 396, note: "--illegal-access=deny by default" }
  - { version: 17, status: removed, jep: 403, note: "--illegal-access option removed" }
migration:
  impact: adjust
  at: [16, 17]
  scope: build
  priority: high
  action: "Run `jdeps --jdk-internals`; replace internal APIs (e.g. `sun.misc.BASE64Encoder` → `java.util.Base64`); upgrade libraries; use targeted `--add-opens` only as a stopgap."
  restore:
    - { at: 16, where: "java", how: "--illegal-access=permit", until: 16, note: "Obsolete from 17: open single packages with --add-opens" }
related: [module-system, unsafe-memory-access]
---

## Why

Thousands of libraries used reflection to reach into JDK internals. As a result the JDK could not change or optimise
its internals without breaking the ecosystem, and every safety guarantee could be bypassed. The 9 → 16 → 17 path gave
the ecosystem four years to adapt. This is the change that breaks the most applications during migration.

## Before / after

**Typical error (Java 17+)**

```text
java.lang.reflect.InaccessibleObjectException:
  Unable to make field private final byte[] java.lang.String.value accessible:
  module java.base does not "opens java.lang" to unnamed module
```

**How to handle it**

```bash
# 1. Preferred: upgrade the library (Lombok, Mockito, Spring, Hibernate, Gson, XStream...)
# 2. Temporary: open exactly the package that is needed
java --add-opens java.base/java.lang=ALL-UNNAMED -jar app.jar
# Find dependencies on internal APIs
jdeps --jdk-internals app.jar
```
