---
id: socket-reimplementation
title: "Viết lại Socket & DatagramSocket API"
short: "Socket mới"
track: loom
summary: "Implementation mới cho java.net.Socket (13) và DatagramSocket (15) – nền móng cho virtual threads."
stages:
  - { version: 13, status: behavior-change, jep: 353 }
  - { version: 15, status: behavior-change, jep: 373 }
migration:
  impact: aware
  priority: low
related: [virtual-threads]
---

## Vì sao

Implementation cũ từ JDK 1.0 dùng native code và khóa theo cách không tương thích với virtual threads. Loom phải viết
lại tầng I/O trước khi có thể ra mắt virtual threads – ví dụ điển hình của việc một dự án lớn chuẩn bị nền móng nhiều
năm trước.

## Lưu ý

Hành vi biên (timeout, nội dung exception) có thể khác nhẹ so với Java 8.
