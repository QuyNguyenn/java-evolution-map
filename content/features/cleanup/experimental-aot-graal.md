---
id: experimental-aot-graal
title: "Gỡ jaotc & Graal JIT thử nghiệm"
short: "Gỡ jaotc"
track: cleanup
summary: "AOT compiler thử nghiệm (9) và Graal JIT (10) bị gỡ khỏi JDK chuẩn ở 17."
stages:
  - { version: 9, status: experimental, jep: 295, note: "jaotc" }
  - { version: 10, status: experimental, jep: 317, note: "Graal JIT" }
  - { version: 17, status: removed, jep: 410 }
migration:
  impact: adjust
  at: [17]
  scope: runtime
  priority: low
  action: "Bỏ flag `-XX:+UseJVMCICompiler`/jaotc; dùng GraalVM nếu cần native image."
related: [aot-cache]
---

## Vì sao

Ít người dùng, chi phí bảo trì lớn; GraalVM tiếp tục phát triển độc lập. Leyden về sau chọn hướng AOT khác.
