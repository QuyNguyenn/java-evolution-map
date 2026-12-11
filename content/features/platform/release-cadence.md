---
id: release-cadence
title: "Phát hành 6 tháng/bản"
short: "Release 6 tháng"
track: platform
summary: "Bản feature mỗi tháng 3 và 9; LTS: 8, 11, 17, 21, 25 (từ 17 mỗi 2 năm)."
stages:
  - { version: 10, status: final, jep: 322 }
  - { version: 17, status: final, note: "LTS mỗi 2 năm" }
migration:
  impact: aware
  priority: low
---

## Vì sao

Java 9 trễ nhiều lần vì chờ Jigsaw – cả nền tảng bị giữ lại bởi một tính năng. Mô hình mới: tàu chạy đúng giờ, tính
năng nào xong thì lên tàu. Kết hợp với incubator/preview, một tính năng lớn được giao từng phần qua nhiều bản – đó là
lý do bản đồ này có các "tuyến" dài.

## Lưu ý

Production nên dùng LTS; bản non-LTS chỉ được hỗ trợ đến khi bản tiếp theo ra mắt.
