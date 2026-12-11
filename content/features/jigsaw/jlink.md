---
id: jlink
title: "jlink – runtime tùy biến"
short: "jlink"
track: jigsaw
summary: "Tạo JRE rút gọn chỉ chứa module cần thiết; từ 24 không cần thư mục jmods."
stages:
  - { version: 9, status: final, jep: 282 }
  - { version: 24, status: final, jep: 493, note: "linking không cần JMOD" }
migration:
  impact: aware
  priority: low
related: [module-system]
---

## Vì sao

Khi JDK đã chia module, có thể đóng gói đúng phần cần dùng – giảm kích thước Docker image từ vài trăm MB xuống vài
chục MB.

## Lưu ý

`jdeps --print-module-deps app.jar` để biết module cần, rồi `jlink --add-modules ... --output jre`.
