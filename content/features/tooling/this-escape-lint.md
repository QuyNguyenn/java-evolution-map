---
id: this-escape-lint
title: "Cảnh báo this-escape"
short: "this-escape"
track: tooling
summary: "javac cảnh báo khi constructor để lộ `this` trước khi khởi tạo xong."
stages:
  - { version: 21, status: final }
migration:
  impact: aware
  priority: low
---

## Vì sao

Gọi method có thể override trong constructor là lỗi tinh vi kinh điển.

## Lưu ý

Build dùng `-Werror` kèm `-Xlint:all` có thể fail vì cảnh báo mới.
