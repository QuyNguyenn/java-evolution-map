---
id: g1-default
title: "G1 là GC mặc định"
short: "G1 mặc định"
track: defaults
summary: "G1 thay Parallel GC làm mặc định (9); từ 27 là mặc định trong mọi môi trường."
stages:
  - { version: 9, status: default-change, jep: 248 }
  - { version: 27, status: default-change, jep: 523, note: "mọi môi trường" }
migration:
  impact: aware
  priority: high
related: [g1-improvements]
---

## Vì sao

Ứng dụng hiện đại ưu tiên pause time ổn định hơn throughput tối đa. G1 cân bằng tốt hơn cho phần lớn workload.

## Lưu ý

Đặc tính throughput/pause thay đổi khi migrate từ 8 – kiểm tra lại tuning; batch cần throughput có thể giữ `-XX:+UseParallelGC`.
