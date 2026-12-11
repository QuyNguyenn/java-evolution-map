---
id: jfr
title: "Java Flight Recorder"
short: "JFR"
track: observability
summary: "JFR miễn phí trong OpenJDK (11), event streaming (14), CPU-time profiling & method tracing (25)."
stages:
  - { version: 11, status: final, jep: 328 }
  - { version: 14, status: final, jep: 349, note: "event streaming" }
  - { version: 25, status: experimental, jep: 509, note: "CPU-time profiling (Linux)" }
  - { version: 25, status: final, jep: 520, note: "method timing & tracing" }
migration:
  impact: aware
  priority: low
backports:
  - { release: "8u262", date: 2020-07-14 }
---

## Vì sao

Trước 11, JFR là tính năng thương mại của Oracle JDK. Mở nguồn biến nó thành công cụ profiling production chi phí thấp
cho mọi người.

## Lưu ý

`-XX:StartFlightRecording`; phân tích bằng JDK Mission Control.
