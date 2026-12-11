---
id: javac-release
title: "javac --release"
short: "--release"
track: tooling
summary: "Biên dịch cho phiên bản đích với đúng API của phiên bản đó."
stages:
  - { version: 9, status: final, jep: 247 }
migration:
  impact: aware
  priority: low
---

## Vì sao

`-source 8 -target 8` trên JDK mới vẫn cho phép gọi API không tồn tại trong Java 8 – lỗi chỉ lộ ra lúc chạy.
`--release` kiểm tra cả API.

## Lưu ý

Maven: `<maven.compiler.release>`. Rất hữu ích ở giai đoạn 1 của migrate: chạy JDK 25 nhưng vẫn build `--release 8`.
