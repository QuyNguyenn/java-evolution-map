---
id: container-awareness
title: "JVM nhận biết container"
short: "Container aware"
track: gc
summary: "JVM đọc giới hạn CPU/RAM từ cgroup; hỗ trợ cgroup v2 từ 15."
stages:
  - { version: 10, status: final, note: "UseContainerSupport" }
  - { version: 15, status: final, note: "cgroup v2" }
migration:
  impact: aware
  priority: high
backports:
  - { release: "8u191", date: 2018-10-16 }
---

## Vì sao

JVM trong Docker từng nhìn thấy RAM/CPU của cả máy host và bị OOM-kill. Container awareness là điều kiện để Java chạy
đúng trên Kubernetes.

## Lưu ý

Dùng `-XX:MaxRAMPercentage` thay `-Xmx` cố định trong container.
