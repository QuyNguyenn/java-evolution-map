---
id: javac-old-targets
title: "javac bỏ target cũ"
short: "Target cũ"
track: tooling
summary: "Bỏ hỗ trợ 1.5 (9), 6 (12), 7 (20)."
stages:
  - { version: 9, status: removed, note: "1.5" }
  - { version: 12, status: removed, note: "6" }
  - { version: 20, status: removed, note: "7" }
migration:
  impact: adjust
  at: [20]
  scope: build
  priority: low
  action: "Nâng target tối thiểu lên 8."
---

## Vì sao

Hỗ trợ target quá cũ tốn chi phí kiểm thử mà gần như không ai dùng.
