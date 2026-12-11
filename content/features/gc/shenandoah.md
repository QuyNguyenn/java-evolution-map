---
id: shenandoah
title: "Shenandoah GC"
short: "Shenandoah"
track: gc
summary: "GC low-pause compaction concurrent: experimental (12), production (15), generational (25)."
stages:
  - { version: 12, status: experimental, jep: 189 }
  - { version: 15, status: final, jep: 379 }
  - { version: 24, status: experimental, jep: 404, note: "generational" }
  - { version: 25, status: final, jep: 521, note: "Generational Shenandoah" }
migration:
  impact: aware
  priority: low
---

## Vì sao

Đóng góp từ Red Hat – một hướng khác cho bài toán low-latency, có mặt trong hầu hết bản OpenJDK (không có trong
Oracle JDK).
