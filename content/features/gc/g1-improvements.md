---
id: g1-improvements
title: "Cải tiến G1 liên tục"
short: "G1 cải tiến"
track: gc
summary: "Full GC song song (10), trả bộ nhớ cho OS (12), NUMA (14), region pinning (22), late barrier (24)."
stages:
  - { version: 10, status: final, jep: 307 }
  - { version: 12, status: final, jep: 346, note: "trả bộ nhớ thừa cho OS" }
  - { version: 14, status: final, jep: 345, note: "NUMA-aware" }
  - { version: 22, status: final, jep: 423, note: "region pinning" }
  - { version: 24, status: final, jep: 475, note: "late barrier expansion" }
migration:
  impact: aware
  priority: low
related: [g1-default]
---

## Vì sao

G1 là GC mặc định nên được đầu tư đều đặn. Ví dụ "cải tiến liên tục": không có dự án tên riêng, nhưng mỗi bản đều
nhanh hơn – lợi ích miễn phí khi nâng cấp.

## Lưu ý

Trả bộ nhớ cho OS (12) đặc biệt có lợi cho container tính phí theo RAM.
