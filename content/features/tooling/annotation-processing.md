---
id: annotation-processing
title: "javac no longer runs annotation processors implicitly"
short: "Annotation proc."
track: tooling
summary: "Processors found on the classpath (Lombok, MapStruct...) do not run unless configured explicitly."
stages:
  - { version: 21, status: behavior-change, note: "javac prints a note" }
  - { version: 23, status: default-change }
migration:
  impact: adjust
  at: [23]
  scope: build
  priority: high
  action: "Declare `annotationProcessorPaths` (Maven) / `annotationProcessor` (Gradle), or add `-proc:full`."
  restore:
    - { at: 23, where: "javac", how: "-proc:full", note: "Maven: maven.compiler.proc=full" }
---

## Why

Running every processor found on the classpath is a risk: a transitive dependency could execute code at compile time.

## Before / after

**Maven**

```xml
<plugin>
  <artifactId>maven-compiler-plugin</artifactId>
  <configuration>
    <annotationProcessorPaths>
      <path><groupId>org.projectlombok</groupId><artifactId>lombok</artifactId></path>
    </annotationProcessorPaths>
  </configuration>
</plugin>
```

**Or**

```bash
javac -proc:full ...
```
