---
id: jpackage
title: "jpackage"
short: "jpackage"
track: tooling
summary: "Đóng gói ứng dụng thành installer native (msi, dmg, deb, rpm)."
stages:
  - { version: 14, status: incubator, jep: 343 }
  - { version: 16, status: final, jep: 392 }
migration:
  impact: aware
  priority: low
related: [web-start-javafx]
---

## Vì sao

Sau khi Web Start bị gỡ, cần cách chính thống để phân phối ứng dụng desktop Java.
