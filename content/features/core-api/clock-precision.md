---
id: clock-precision
title: "Instant.now() độ chính xác cao hơn"
short: "Clock µs/ns"
track: core-api
summary: "Clock hệ thống trả micro/nano giây (tùy OS) thay vì mili giây."
stages:
  - { version: 9, status: behavior-change }
migration:
  impact: adjust
  at: [9]
  scope: test
  priority: medium
  action: "Test so sánh `Instant` với giá trị đọc lại từ DB (ms/µs) có thể fail: dùng `truncatedTo(ChronoUnit.MILLIS)` hoặc inject `Clock` cố định."
---

## Vì sao

Đồng hồ hệ điều hành hiện đại chính xác hơn mili giây; Java 9 tận dụng điều đó.
