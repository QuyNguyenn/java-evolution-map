---
id: module-system
title: "Java Platform Module System"
short: "JPMS"
track: jigsaw
summary: "Module hóa JDK và cho phép ứng dụng khai báo module (`module-info.java`)."
stages:
  - { version: 9, status: final, jep: 261 }
migration:
  impact: aware
  priority: low
related: [strong-encapsulation, modular-runtime-image, jlink]
---

## Vì sao

JDK 8 là một khối `rt.jar` khổng lồ; ai cũng dùng được API nội bộ; classpath không biết phụ thuộc thật sự giữa các
JAR ("classpath hell"). Jigsaw chia JDK thành module với ranh giới rõ ràng – điều kiện tiên quyết để đóng gói mạnh
nội bộ JDK và tạo runtime rút gọn.

## Lưu ý

Không bắt buộc modularize ứng dụng: code trên classpath vẫn chạy (unnamed module). Phần lớn app enterprise vẫn dùng classpath.
