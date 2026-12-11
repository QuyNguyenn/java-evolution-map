---
id: heap-profiling
title: "Low-overhead heap profiling & System.Logger"
short: "Heap profiling"
track: observability
summary: "Platform logging API (9); lấy mẫu cấp phát heap qua JVMTI (11)."
stages:
  - { version: 9, status: final, jep: 264, note: "System.Logger" }
  - { version: 11, status: final, jep: 331, note: "heap sampling" }
migration:
  impact: aware
  priority: low
---

## Vì sao

Profiler cần lấy mẫu cấp phát heap với chi phí thấp; thư viện JDK cần một lớp logging chung có thể nối vào SLF4J/Log4j.
