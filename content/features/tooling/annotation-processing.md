---
id: annotation-processing
title: "javac không tự chạy annotation processor"
short: "Annotation proc."
track: tooling
summary: "Processor trên classpath (Lombok, MapStruct...) không chạy nếu không cấu hình tường minh."
stages:
  - { version: 21, status: behavior-change, note: "cảnh báo" }
  - { version: 23, status: default-change }
migration:
  impact: adjust
  at: [23]
  scope: build
  priority: high
  action: "Khai báo `annotationProcessorPaths` (Maven) / `annotationProcessor` (Gradle), hoặc thêm `-proc:full`."
---

## Vì sao

Tự động chạy mọi processor tìm thấy trên classpath là rủi ro: một dependency bắc cầu có thể chạy code lúc biên dịch.

## Trước / sau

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

**Hoặc**

```bash
javac -proc:full ...
```
