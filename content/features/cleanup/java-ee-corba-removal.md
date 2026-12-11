---
id: java-ee-corba-removal
title: "Java EE & CORBA modules removed"
short: "Java EE removed"
track: cleanup
summary: "JAXB, JAX-WS, JAF, Common Annotations (`javax.annotation`), the JTA subset and CORBA were removed from the JDK."
stages:
  - { version: 9, status: deprecated-for-removal, note: "not resolved by default" }
  - { version: 11, status: removed, jep: 320 }
migration:
  impact: adjust
  at: [11]
  scope: build
  priority: high
  action: "Add replacement dependencies. Choose the `javax.*` (2.x) or `jakarta.*` (3.x+) line to match your framework – Spring Boot 3 uses `jakarta.*`."
related: [framework-baseline]
---

## Why

These APIs belong to Java EE, have their own life cycle and already had standalone versions. Keeping them in the JDK
caused version conflicts and forced the JDK to maintain code that did not belong to it. Java EE then moved to the
Eclipse Foundation as Jakarta EE.

## Before / after

**Typical errors**

```text
java.lang.ClassNotFoundException: javax.xml.bind.JAXBContext
java.lang.NoClassDefFoundError: javax/annotation/PostConstruct
```

**Add dependencies (Maven)**

```xml
<dependency>
  <groupId>jakarta.xml.bind</groupId><artifactId>jakarta.xml.bind-api</artifactId>
</dependency>
<dependency>
  <groupId>org.glassfish.jaxb</groupId><artifactId>jaxb-runtime</artifactId>
</dependency>
<dependency>
  <groupId>jakarta.annotation</groupId><artifactId>jakarta.annotation-api</artifactId>
</dependency>
```
