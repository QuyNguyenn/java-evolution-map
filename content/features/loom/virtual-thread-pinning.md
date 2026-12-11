---
id: virtual-thread-pinning
title: "synchronized không còn pin virtual thread"
short: "Hết pinning"
track: loom
summary: "Từ 24, block trong `synchronized` không còn giữ chặt carrier thread."
stages:
  - { version: 24, status: final, jep: 491 }
migration:
  impact: aware
  priority: low
related: [virtual-threads]
---

## Vì sao

Ở Java 21–23, virtual thread bị "ghim" (pinned) vào carrier thread khi block bên trong `synchronized`, làm mất lợi
ích scalability – một hạn chế lớn khi dùng thư viện cũ. Java 24 sửa tận gốc trong JVM.

## Lưu ý

Nếu dừng ở Java 21: đổi `synchronized` quanh I/O dài sang `ReentrantLock`, theo dõi JFR event `jdk.VirtualThreadPinned`.
