---
id: final-means-final
title: "Prepare to make final mean final"
short: "Final = final"
track: integrity
summary: "Cảnh báo khi dùng deep reflection để sửa field `final` (sau Java 25)."
stages:
  - { version: 26, status: behavior-change, jep: 500 }
migration:
  impact: aware
  priority: low
related: [strong-encapsulation]
---

## Vì sao

Nếu field `final` có thể bị sửa qua reflection, JIT không dám tối ưu coi nó là hằng số. Bước tiếp theo của
integrity by default, mở đường cho tối ưu hiệu năng.

## Lưu ý

Ngoài phạm vi migrate lên 25, nhưng nên kiểm tra sớm: thư viện serialization/DI có thể sửa field final.
