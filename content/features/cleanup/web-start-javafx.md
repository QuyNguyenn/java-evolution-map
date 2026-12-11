---
id: web-start-javafx
title: "Gỡ Java Web Start; JavaFX tách khỏi JDK"
short: "Web Start/JavaFX"
track: cleanup
summary: "javaws, JNLP, appletviewer bị gỡ; JavaFX thành dự án OpenJFX độc lập."
stages:
  - { version: 11, status: removed }
migration:
  impact: adjust
  at: [11]
  scope: build
  priority: medium
  action: "JavaFX → dependency `org.openjfx:javafx-*`; Web Start → jpackage hoặc OpenWebStart."
---

## Vì sao

Công nghệ phân phối desktop qua trình duyệt đã lỗi thời; JavaFX phát triển nhanh hơn khi tách khỏi chu kỳ JDK.
