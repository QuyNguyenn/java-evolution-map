---
id: new-ports
title: "New ports"
short: "New ports"
track: platform
summary: "Alpine/musl & Windows/AArch64 (16), macOS/AArch64 – Apple Silicon (17), Linux/RISC-V (19)."
stages:
  - { version: 16, status: final, jep: 386, note: "Alpine/musl" }
  - { version: 16, status: final, jep: 388, note: "Windows/AArch64" }
  - { version: 17, status: final, jep: 391, note: "macOS/AArch64" }
  - { version: 19, status: final, jep: 422, note: "Linux/RISC-V" }
migration:
  impact: aware
  priority: low
---

## Why

ARM hardware is common in the cloud (Graviton) and on laptops (Apple Silicon); Alpine images are small for containers.

## Notes

Running natively on AWS Graviton can cut costs significantly.
