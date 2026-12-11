---
id: java-ee-corba-removal
title: "Gỡ module Java EE & CORBA"
short: "Gỡ Java EE"
track: cleanup
summary: "JAXB, JAX-WS, JAF, Common Annotations (`javax.annotation`), JTA subset, CORBA bị xóa khỏi JDK."
stages:
  - { version: 9, status: deprecated-for-removal, note: "không resolve mặc định" }
  - { version: 11, status: removed, jep: 320 }
migration:
  impact: adjust
  at: [11]
  scope: build
  priority: high
  action: "Thêm dependency thay thế. Chọn phiên bản `javax.*` (2.x) hay `jakarta.*` (3.x+) theo framework – Spring Boot 3 dùng `jakarta.*`."
related: [framework-baseline]
---

## Vì sao

Các API này thuộc Java EE, có vòng đời riêng và đã có bản standalone. Giữ chúng trong JDK khiến hai phiên bản xung đột
và JDK phải bảo trì code không thuộc về nó. Java EE sau đó chuyển sang Eclipse Foundation thành Jakarta EE.

## Trước / sau

**Lỗi điển hình**

```text
java.lang.ClassNotFoundException: javax.xml.bind.JAXBContext
java.lang.NoClassDefFoundError: javax/annotation/PostConstruct
```

**Thêm dependency (Maven)**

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
