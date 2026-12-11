---
id: oracle-licensing
title: "Thay đổi license Oracle JDK"
short: "License"
track: platform
summary: "Oracle JDK 11–16 cần subscription cho production; từ 17 theo NFTC. OpenJDK build (Temurin, Corretto, Zulu...) miễn phí."
stages:
  - { version: 11, status: ecosystem }
  - { version: 17, status: ecosystem, note: "NFTC" }
migration:
  impact: aware
  priority: high
  note: "Chọn distribution phù hợp chính sách công ty trước khi migrate."
---

## Vì sao

Oracle chuyển sang mô hình thương mại cho Oracle JDK, đồng thời OpenJDK trở thành bản tham chiếu đầy đủ tính năng.
