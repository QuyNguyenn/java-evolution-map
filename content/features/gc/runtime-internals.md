---
id: runtime-internals
title: "Tối ưu runtime nội bộ"
short: "Runtime nội bộ"
track: gc
summary: "Nối chuỗi qua invokedynamic (9), thread-local handshakes (10), nest-based access (11), reflection qua method handles (18)."
stages:
  - { version: 9, status: final, jep: 280, note: "indify string concat" }
  - { version: 10, status: final, jep: 312, note: "thread-local handshakes" }
  - { version: 11, status: final, jep: 181, note: "nest-based access" }
  - { version: 18, status: final, jep: 416, note: "reflection dùng method handles" }
migration:
  impact: aware
  priority: low
---

## Vì sao

Các thay đổi vô hình nhưng tích lũy: mỗi bản JVM nhanh hơn khi chạy cùng một bytecode. Một phần lý do "nâng cấp JDK
là tăng hiệu năng miễn phí".

## Lưu ý

Stack trace qua reflection có thể khác từ 18.
