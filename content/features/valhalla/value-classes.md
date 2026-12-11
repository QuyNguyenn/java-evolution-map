---
id: value-classes
title: "Value classes & objects"
short: "Value classes"
track: valhalla
summary: "Class không có identity, JVM được lưu trữ phẳng như kiểu nguyên thủy – chưa có trong Java 25."
stages:
  - { version: 28, status: preview, note: "dự kiến: những tính năng Valhalla đầu tiên", tentative: true }
migration:
  impact: aware
  priority: low
related: [value-based-classes, vector-api, compact-object-headers]
---

## Vì sao

Mỗi object Java có header và được truy cập qua con trỏ: một `Point[]` là mảng con trỏ trỏ đi khắp heap, gây cache miss
và tốn bộ nhớ. Valhalla muốn "code như class, chạy như int". Đây là thay đổi sâu nhất về mô hình bộ nhớ từ Java 1.0,
được nghiên cứu hơn 10 năm.

## Lưu ý

Ngoài phạm vi Java 25, nhưng là lý do của nhiều thay đổi đã có (JEP 390, Vector API chờ đợi).
