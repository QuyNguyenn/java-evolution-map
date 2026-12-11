---
id: simple-json-api
title: "Simple JSON API"
short: "JSON API"
track: core-api
summary: "API chuẩn parse/tạo JSON không cần thư viện ngoài (incubator)."
stages:
  - { version: 28, status: incubator, jep: 540, tentative: true }
migration:
  impact: aware
  priority: low
---

## Vì sao

JSON là định dạng phổ biến nhất nhưng JDK chưa có API nào – mọi project đều kéo Jackson/Gson.

## Lưu ý

Đã được target cho JDK 28 – hướng đi tương lai, không ảnh hưởng migrate lên 25.
